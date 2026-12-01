import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const noStoreHeaders = [
      { key: "Cache-Control", value: "private, no-store, no-cache, must-revalidate, max-age=0" },
      { key: "Pragma", value: "no-cache" },
      { key: "Expires", value: "0" },
    ];

    return [
      { source: "/dashboard/:path*", headers: noStoreHeaders },
      { source: "/api/me", headers: noStoreHeaders },
    ];
  },
};

export default nextConfig;
