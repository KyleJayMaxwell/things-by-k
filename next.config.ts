// next.config.ts
import type { NextConfig } from 'next'

// Standard browser safety headers, sent on every page and API response.
const securityHeaders = [
  // Browsers only ever use HTTPS for the site (2 years)
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  // Stop other sites from embedding the shop in a frame (clickjacking)
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Keep full URLs (like the checkout success link) out of other sites' logs
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  images: {
    // Vercel's free plan includes 5,000 image transformations a month, and every
    // resized copy costs one each time its cache runs out. Photo URLs never change
    // (uploads get a new file name, hero photos are content-hashed), so keep each
    // copy for 31 days instead of Next's default 4 hours.
    minimumCacheTTL: 2678400,
    // Fewer widths means fewer copies of each photo. 3840 stays for the full-screen
    // hero on Retina and phone screens; 384 covers the small thumbnails at 3x.
    deviceSizes: [640, 828, 1080, 1920, 3840],
    imageSizes: [64, 128, 256, 384],
    // 90 is used by the full-screen hero photos so they stay crisp
    qualities: [75, 90],
    // `npm run dev:mock` serves photos from localhost, which the image optimizer won't fetch
    unoptimized: process.env.MOCK_DATA === '1',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
}

export default nextConfig
