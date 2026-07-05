import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['image.tmdb.org'],
    unoptimized: true
  },
  trailingSlash: true,
  env: {
    TMDB_API_KEY_V4: process.env.TMDB_API_KEY_V4,
    TMDB_API_KEY: process.env.TMDB_API_KEY,
    SITE_URL: "https://cinehive.watch"
  }
};

export default nextConfig;