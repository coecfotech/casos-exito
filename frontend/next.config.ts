import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';
// Solo desarrollo: permite embeber el sitio en un iframe del mismo origen para probar anchos mobile.
const allowSelfFraming = isDev && process.env.ALLOW_SELF_FRAMING === '1';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: allowSelfFraming ? 'SAMEORIGIN' : 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(isDev
    ? []
    : [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }]),
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.clarity.ms https://c.clarity.ms https://scripts.clarity.ms https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      `img-src 'self' data: blob: https://www.google-analytics.com https://c.clarity.ms ${isDev ? 'http://localhost:1337 http://localhost:1338 http://strapi:1337' : [process.env.NEXT_PUBLIC_STRAPI_URL, process.env.NEXT_PUBLIC_S3_HOSTNAME ? `https://${process.env.NEXT_PUBLIC_S3_HOSTNAME}` : ''].filter(Boolean).join(' ')}`,
      "connect-src 'self' https://*.clarity.ms https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com",
      `frame-ancestors ${allowSelfFraming ? "'self'" : "'none'"}`,
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      // Always allow local and Docker-internal Strapi (dev + Docker Compose)
      { protocol: 'http' as const, hostname: 'localhost', port: '1337', pathname: '/uploads/**' },
      { protocol: 'http' as const, hostname: 'localhost', port: '1338', pathname: '/uploads/**' },
      { protocol: 'http' as const, hostname: 'strapi', port: '1337', pathname: '/uploads/**' },
      // Production: HTTPS CDN/domain (set NEXT_PUBLIC_STRAPI_HOST in prod env)
      ...(process.env.NEXT_PUBLIC_STRAPI_HOST
        ? [{ protocol: 'https' as const, hostname: process.env.NEXT_PUBLIC_STRAPI_HOST, pathname: '/uploads/**' }]
        : []),
      // Production: S3 bucket for Strapi uploads (set NEXT_PUBLIC_S3_HOSTNAME, e.g. "cfo-tech-casos-exito-uploads-xxxx.s3.us-east-1.amazonaws.com")
      ...(process.env.NEXT_PUBLIC_S3_HOSTNAME
        ? [{ protocol: 'https' as const, hostname: process.env.NEXT_PUBLIC_S3_HOSTNAME, pathname: '/**' }]
        : []),
    ],
  },
};

export default nextConfig;
