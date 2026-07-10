import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '094vdmb7lw.ufs.sh'
      },
      {
        protocol: 'https',
        hostname: 'zfv7erzuj2.ufs.sh'
      },
      {
        protocol: 'https',
        hostname: 'utfs.io'
      },
      {
        protocol: 'https',
        hostname: '**.ufs.sh'
      }
    ],
  },
};

export default nextConfig;
