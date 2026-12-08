import path from 'node:path';
import type { NextConfig } from 'next';

const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
const r2RemotePatterns: NonNullable<NextConfig['images']>['remotePatterns'] = [
  {
    protocol: 'https',
    hostname: '**.r2.dev',
  },
];

if (r2PublicUrl) {
  try {
    const parsed = new URL(r2PublicUrl);
    r2RemotePatterns.push({
      protocol: parsed.protocol.replace(':', '') as 'https' | 'http',
      hostname: parsed.hostname,
    });
  } catch {
    // Ignore malformed optional R2 URL during build
  }
}

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: r2RemotePatterns,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
