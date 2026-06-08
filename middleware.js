import { NextResponse } from 'next/server'

export function middleware(request) {
  const path = request.nextUrl.pathname

  // 1. Define public paths (Routes that don't require login)
  // Based on your code, your login/signup is at '/auth'
  const isPublicPath = path === '/login';

  // 2. Get the token from the cookie
  const token = request.cookies.get('auth_token')?.value || ''

  // 3. SCENARIO 1: User is already logged in (has token) but visits Login page
  // Redirect them to the dashboard (e.g., '/orders')
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/orders', request.nextUrl))
  }

  // 4. SCENARIO 2: User is NOT logged in (no token) and visits a protected page
  // Redirect them to the Login page
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl))
  }
  
  // 5. If neither scenario matches, allow the request to proceed
  return NextResponse.next()
}

// 6. Configure which paths the middleware should run on
export const config = {
  matcher: [
  
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}