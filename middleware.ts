import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  // Get the token from the request
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET 
  })

  // Define paths that require authentication
  const adminPaths = ['/admin', '/api/submissions']

  // Check if the current path requires authentication
  const isAdminPath = adminPaths.some(path => 
    request.nextUrl.pathname.startsWith(path)
  )

  // If trying to access admin path without authentication
  if (isAdminPath) {
    if (!token) {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Check if user has admin role
    if (token.role !== 'admin') {
      // Redirect to login or show unauthorized page
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // If login path and already authenticated, redirect to admin
  if (request.nextUrl.pathname === '/login' && token) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  return NextResponse.next()
}

// Specify which routes this middleware should run on
export const config = {
  matcher: ['/admin/:path*', '/login', '/api/submissions/:path*']
}
