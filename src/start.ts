import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

// ---------------------------------------------------------------------------
// Security headers middleware
//
// Applied to all responses from the TanStack Start SSR layer.
//
// Note: Some headers (HSTS, X-Frame-Options) are most effective when set at
// the hosting/CDN layer (Cloudflare). These are documented in
// DEPLOYMENT_AND_RELEASES.md. We set them here as a defense-in-depth measure
// so they are present regardless of hosting configuration.
// ---------------------------------------------------------------------------
const CSP_DIRECTIVES = [
  "default-src 'self'",
  // Google Fonts stylesheet
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  // Google Fonts font files
  "font-src 'self' https://fonts.gstatic.com",
  // React 19 + TanStack Start bundle requires 'unsafe-inline' for inline scripts
  // injected during SSR hydration. The nonce approach is not yet supported by
  // TanStack Start's script injection model. Track:
  // https://github.com/TanStack/router/issues
  "script-src 'self' 'unsafe-inline'",
  // SeeClickFix API (server function only; browser never fetches this directly)
  // No connect-src needed for browser-direct XHR since all SeeClickFix calls
  // happen server-side via the getOak311Encampments server function.
  // Lovable Cloud (Supabase) REST endpoint for the CTI guide signup insert.
  "connect-src 'self' https://bvjgbrjltpxxzcckfoye.supabase.co",
  // Editorial images plus YouTube thumbnails used by the video library
  "img-src 'self' data: https://storage.googleapis.com https://images.unsplash.com https://i.ytimg.com https://img.youtube.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

function addSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", CSP_DIRECTIVES);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set(
    "Permissions-Policy",
    "geolocation=(), camera=(), microphone=(), payment=(), usb=(), interest-cohort=()",
  );
  // HSTS: 1 year, include subdomains. Also set at the Cloudflare layer — see
  // DEPLOYMENT_AND_RELEASES.md. Omitting preload here; add once the domain is
  // enrolled in the preload list.
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const securityMiddleware = createMiddleware().server(async ({ next }) => {
  const result = await next();
  const secured = addSecurityHeaders(result.response);
  return { ...result, response: secured };
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityMiddleware, errorMiddleware],
}));
