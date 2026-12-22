import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blogs/1",
        destination: "/blogs/nextjs-lighthouse-score-53-to-91",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
