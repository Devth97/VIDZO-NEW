import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ['@electric-sql/pglite', 'pg'],
  output: process.env.VIDZO_PLATFORM === 'cloudflare' ? undefined : 'standalone',
  async headers() {
    const base = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];
    return [
      { source: '/:path((?!ad-templates/).*)', headers: [...base, { key: 'X-Frame-Options', value: 'DENY' }] },
      // The Ad studio previews these templates in a sandboxed iframe on our own pages only.
      { source: '/ad-templates/:path*', headers: [...base, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" }] },
    ];
  },
};
export default config;
