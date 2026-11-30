import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['172.28.32.1', '192.168.100.6'],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
