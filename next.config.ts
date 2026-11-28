import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are already optimised WebP files; serve them directly (reliable on all devices, no quota).
    unoptimized: true,
    // Book covers uploaded from the admin dashboard live in Supabase Storage
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  async headers() {
    // Reader and its data must never be cached or framed by other sites
    const secure = [
      { key: "Cache-Control", value: "private, no-store, max-age=0" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Robots-Tag", value: "noindex" },
    ];
    return [
      { source: "/reader/:path*", headers: secure },
      { source: "/api/read/:path*", headers: secure },
    ];
  },
};

export default nextConfig;
