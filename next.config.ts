import type { NextConfig } from "next";

const supabaseStorageRemotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "**.supabase.co",
    pathname: "/storage/v1/object/public/**",
  },
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

if (supabaseUrl) {
  try {
    const { hostname } = new URL(supabaseUrl);
    if (!hostname.endsWith(".supabase.co")) {
      supabaseStorageRemotePatterns.push({
        protocol: "https",
        hostname,
        pathname: "/storage/v1/object/public/**",
      });
    }
  } catch {
    // Invalid local env values should not break config loading.
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    localPatterns: [
      {
        pathname: "/**",
        search: ""
      }
    ],
    remotePatterns: supabaseStorageRemotePatterns,
    qualities: [100, 75]
  }
};

export default nextConfig;
