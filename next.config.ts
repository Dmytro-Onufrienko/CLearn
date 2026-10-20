import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Root layout sits under app/[lang]; this serves a server-rendered 404 for URLs that match no route.
    globalNotFound: true,
  },
};

export default nextConfig;
