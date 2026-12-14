import { NextRequest, NextResponse } from "next/server";

/* ============================================================
   JANUS security middleware (round-two §6).

   Generates a per-request nonce and serves a nonce-based CSP:
   script-src has NO 'unsafe-inline' — Next.js reads the CSP from
   the request headers and automatically stamps the nonce onto
   every script tag it renders (bootstrap, chunks, server-action
   payloads). JSON-LD blocks are data (never executed) and are not
   affected by script-src.

   'strict-dynamic' was removed after live verification: the ZCode
   platform injects its site-badge (an inline bootstrap + the
   same-origin /.__zcode/zcode-site.js) WITHOUT a nonce — strict-
   dynamic ignores host allowlists, so the badge script was blocked
   (platform policy requires the badge on every site). With 'self'
   the same-origin badge script loads; the platform's fixed inline
   bootstrap is pinned by its sha256 hash below (recomputed and
   verified stable across requests; update if the platform changes
   its badge bootstrap).

   frame-ancestors 'none' (clickjacking) ships on EVERY response.
   The remaining security headers (COOP / CORP / X-Frame-Options /
   nosniff / HSTS / Referrer-Policy / Permissions-Policy /
   X-Permitted-Cross-Domain-Policies) stay in next.config.ts.

   Development keeps 'unsafe-eval' (HMR). Admin areas get the same
   policy — the admin routes additionally set X-Robots-Tag/noindex
   in next.config.ts.
   ============================================================ */

const isDev = process.env.NODE_ENV !== "production";

/* sha256 hash of the platform-injected badge bootstrap — content:
   window.__zcodeSiteConfig={...};(function(){...}) (2359 bytes,
   stable across requests as of 2026-12-14). Quoted per CSP
   hash-source grammar. */
const ZCODE_BADGE_HASH = "'sha256-cHY+4n7cWy8+S2Ef/dWZ8tsjW27JS7xw+A5mSABtk90='";

function cspWithNonce(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' ${ZCODE_BADGE_HASH}${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    /* ZCode badge: the platform injects a badge whose logo loads from
       z-cdn.chatglm.cn (platform policy — every site shows it). */
    "img-src 'self' data: blob: https://z-cdn.chatglm.cn",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-src https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = cspWithNonce(nonce);

  /* Setting the CSP on the REQUEST headers is what makes Next.js pick
     up the nonce and apply it to the scripts it renders. */
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

/* everything except the image optimizer + immutable static chunks
   (those carry the header too when hit directly — harmless) */
export const config = {
  matcher: ["/((?!_next/image).*)"],
};
