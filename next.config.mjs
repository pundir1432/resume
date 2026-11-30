import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  webpack: (config, { dev }) => {
    if (config.output) {
      config.output.chunkLoadTimeout = 300000;
    }
    if (dev) {
      config.cache = { type: 'memory' };
    }
    return config;
  },
});

export default nextConfig;
