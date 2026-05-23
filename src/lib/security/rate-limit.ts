import "server-only";
import { createHash } from "crypto";
import { Ratelimit, type Duration } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const localIpRequests = new Map<string, { count: number; resetAt: number }>();
const limiterCache = new Map<string, Ratelimit>();

export class RateLimitConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitConfigurationError";
  }
}

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production";
}

function getUpstashCredentials() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return { url, token };
}

function toWindowSpec(windowMs: number): Duration {
  const seconds = Math.max(1, Math.ceil(windowMs / 1000));
  return `${seconds} s`;
}

function getDistributedLimiter(maxRequests: number, windowMs: number): Ratelimit | null {
  const credentials = getUpstashCredentials();
  if (!credentials) return null;

  const cacheKey = `${maxRequests}:${windowMs}`;
  const existingLimiter = limiterCache.get(cacheKey);
  if (existingLimiter) return existingLimiter;

  const limiter = new Ratelimit({
    redis: new Redis({ url: credentials.url, token: credentials.token }),
    limiter: Ratelimit.fixedWindow(maxRequests, toWindowSpec(windowMs)),
    analytics: false,
    prefix: "ratelimit:jagrut-law:contact",
  });

  limiterCache.set(cacheKey, limiter);
  return limiter;
}

function pruneExpiredLocalEntries(now: number) {
  for (const [key, value] of localIpRequests.entries()) {
    if (value.resetAt <= now) {
      localIpRequests.delete(key);
    }
  }
}

function checkLocalRateLimit(identifier: string, maxRequests: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  pruneExpiredLocalEntries(now);
  const current = localIpRequests.get(identifier);

  if (!current || current.resetAt < now) {
    localIpRequests.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, retryAfterSeconds: 0 };
  }

  if (current.count >= maxRequests) {
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  current.count += 1;
  localIpRequests.set(identifier, current);
  return { allowed: true, remaining: maxRequests - current.count, retryAfterSeconds: 0 };
}

function hashIdentifier(rawIdentifier: string): string {
  return createHash("sha256").update(rawIdentifier).digest("hex");
}

function buildContactIdentifier(ip: string): string {
  return `contact:${hashIdentifier(ip)}`;
}

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp && realIp.trim().length > 0) {
    return realIp.trim();
  }

  return "unknown";
}

export async function checkRateLimit(
  request: Request,
  maxRequests = 10,
  windowMs = 60_000,
): Promise<RateLimitResult> {
  const ip = getClientIp(request);
  const identifier = buildContactIdentifier(ip);
  const distributedLimiter = getDistributedLimiter(maxRequests, windowMs);

  if (!distributedLimiter) {
    if (isProductionRuntime()) {
      throw new RateLimitConfigurationError(
        "Distributed rate limiting is not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.",
      );
    }

    return checkLocalRateLimit(identifier, maxRequests, windowMs);
  }

  const result = await distributedLimiter.limit(identifier);
  const retryAfterSeconds = result.success
    ? 0
    : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));

  return {
    allowed: result.success,
    remaining: Math.max(0, result.remaining),
    retryAfterSeconds,
  };
}
