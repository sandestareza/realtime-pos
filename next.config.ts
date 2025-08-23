import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  devIndicators: false,
  images: {
    domains: ['https://rrryynqdskifbeiwxmdl.supabase.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rrryynqdskifbeiwxmdl.supabase.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
