import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    reactStrictMode: true,
    output: 'export',
    distDir: isDev ? '.next' : 'dist',
    images: {
      unoptimized: true,
    },
  };
};

export default nextConfig;

