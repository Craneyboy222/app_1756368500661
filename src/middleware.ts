import type { NextRequest } from 'next/server'
export function middleware(_req: NextRequest) {
  return Response.next({
    headers: {
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Content-Type-Options': 'nosniff'
    }
  })
}
export const config = { matcher: '/:path*' }