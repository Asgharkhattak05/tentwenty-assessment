import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isAuthPage = req.nextUrl.pathname.startsWith('/login')

  // --------------------------------------------------------
  // If not logged in and trying to access dashboard → redirect to login
  // --------------------------------------------------------
  if (!isLoggedIn && !isAuthPage) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // --------------------------------------------------------
  // If logged in and trying to access login → redirect to dashboard
  // --------------------------------------------------------
  if (isLoggedIn && isAuthPage) {
    return NextResponse.redirect(new URL('/timesheets', req.url))
  }

  return NextResponse.next()
})

// --------------------------------------------------------
// Which routes this middleware runs on
// --------------------------------------------------------
export const config = {
  matcher: ['/timesheets/:path*', '/login'],
}