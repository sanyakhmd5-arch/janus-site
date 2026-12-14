import type { NextConfig } from "next";

/* ── Content-Security-Policy ─────────────────────────────────────────
 * CSP itself moved to src/middleware.ts (round-two §6.2): a
 * per-request NONCE replaces 'unsafe-inline' in script-src; Next.js
 * stamps the nonce on every script it renders. frame-ancestors 'none'
 * ships on every response from there too.
 * · 'unsafe-eval' in development only (HMR/refresh).
 * · frames limited to youtube-nocookie (the two click-to-load videos).
 * The admin area gets X-Frame-Options + noindex headers here. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  /* round-two §6.1 / §6.6 — framing fully blocked (clickjacking) */
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  /* Isolated test instances (e.g. DATABASE_URL=<copy> NEXT_DIST_DIR=.next-test
   * next dev -p 3001) share nothing with the running dev/prod build. */
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  /* ── Preview-proxy Server Actions fix (2026-12-01) ───────────────
   * The platform preview proxy serves the app at
   * preview-chat-<id>.space-z.ai but forwards requests with an
   * internal x-forwarded-host (…fcapp.run). Next.js compares origin
   * vs forwarded-host for every Server Action POST and aborts with
   * "Invalid Server Actions request" on the mismatch — which broke
   * the first-admin setup form and would break every admin action.
   * allowedOrigins is the documented escape hatch for exactly this
   * reverse-proxy situation. space-z.ai is the platform's own domain
   * (subdomains are platform-controlled), so this is safe. */
  experimental: {
    serverActions: {
      allowedOrigins: ["*.space-z.ai"],
    },
  },
  /* Same-origin dev assets when browsing through the preview proxy. */
  allowedDevOrigins: ["*.space-z.ai"],
  images: {
    /* ── Image loading restoration (cinematic-v3, 2026-12-15) ──────────
     * AVIF was REMOVED on purpose: libheif AVIF encoding in this
     * runtime takes 1.4–3.3s at w=640 and 24–33s at w=1920/3840 for
     * the /pages/*.webp artwork. On the cloud gateway (request timeout
     * ≈ far below that) a cold-cache AVIF conversion is killed
     * mid-flight → the <img> request fails → "missing image" on
     * /about/story («يانوس؛ الوجهان اللذان صنعا اسمًا») and
     * /about/mission («رسالتنا في يانوس») — intermittently, depending
     * on whether a background attempt happened to finish and warm the
     * cache. WebP encodes in 20ms–900ms at the same widths and is
     * supported by every browser AVIF is, so the artwork now loads
     * reliably on first visit.
     * deviceSizes is capped at 1920 (the widest real asset on the
     * site): this also removes the w=3840 fallback src next/image
     * generated for small figures (a 24-second AVIF / multi-second
     * WebP upscale that no slot on the site ever needs). */
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [70, 75, 85],
  },
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async headers() {
    return [
      {
        /* baseline security headers for every response (the CSP itself
           comes from the nonce middleware — src/middleware.ts) */
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        /* the dashboard: never framed, never indexed (CSP via middleware) */
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/api/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
