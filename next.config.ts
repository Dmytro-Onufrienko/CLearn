import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Root layout sits under app/[lang]; this serves a server-rendered 404 for URLs that match no route.
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        // Runtime files live under a versioned path (src/runtime/assets.ts), so they never change in place.
        source: "/rt/:path+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
