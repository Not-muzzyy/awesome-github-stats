/**
 * Rate Limiting + CORS Middleware
 *
 * - 100 requests/minute per IP on /api/* routes
 * - CORS headers for cross-origin SVG embedding
 */

import { NextRequest, NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 100;

// In-memory rate limit store (resets on cold start — acceptable for free tier)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only rate-limit API routes
  if (pathname.startsWith('/api/')) {
    const key = getRateLimitKey(request);
    const now = Date.now();
    const entry = rateLimitStore.get(key);

    if (entry && now < entry.resetAt) {
      entry.count++;
      if (entry.count > RATE_LIMIT_MAX) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Try again later.' },
          {
            status: 429,
            headers: {
              'Retry-After': String(Math.ceil((entry.resetAt - now) / 1000)),
              'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
              'X-RateLimit-Remaining': '0',
              'X-RateLimit-Reset': String(Math.ceil(entry.resetAt / 1000)),
            },
          }
        );
      }
    } else {
      rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    }

    // Clean up old entries periodically (every 1000 requests)
    if (rateLimitStore.size > 1000) {
      for (const [k, v] of rateLimitStore) {
        if (now > v.resetAt) rateLimitStore.delete(k);
      }
    }
  }

  // CORS headers for SVG endpoints
  const response = NextResponse.next();
  if (pathname.startsWith('/api/card/')) {
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
