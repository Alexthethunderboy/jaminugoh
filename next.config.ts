import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/archive', destination: '/#work', permanent: true },
      { source: '/projects/visual-expressions-volume-1', destination: '/visual-expressions', permanent: false },
    ];
  },
  async headers() {
    return [{ source: '/film/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
};

export default nextConfig;
