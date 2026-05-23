import { z } from "zod";

const publicSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1)
});

const serverSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  STORE_CONTACT_ENQUIRIES: z.enum(["true", "false"]).optional(),
  CONTACT_STORE_ENQUIRIES: z.enum(["true", "false"]).optional(),
  CONTACT_EMAIL_PROVIDER: z.string().trim().min(1).optional(),
  CONTACT_EMAIL_TO: z.string().trim().min(1).optional(),
  CONTACT_EMAIL_FROM: z.string().trim().min(1).optional(),
  CONTACT_EMAIL_REPLY_TO: z.string().trim().min(1).optional(),
  RESEND_API_KEY: z.string().trim().min(1).optional()
});

export function getSupabasePublicConfig() {
  return publicSchema.parse(process.env);
}

export function isSupabasePublicConfigured(): boolean {
  return publicSchema.safeParse(process.env).success;
}

export function getSupabaseServerConfig() {
  return serverSchema.parse(process.env);
}
