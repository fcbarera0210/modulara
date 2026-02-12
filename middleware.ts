import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

const publicPaths = ["/", "/login", "/register", "/onboarding"]
const authPaths = ["/login", "/register"]

export default auth((req) => {
  const path = req.nextUrl.pathname
  const isPublic =
    publicPaths.includes(path) ||
    path.startsWith("/api/auth") ||
    path.startsWith("/_next") ||
    path.includes(".")

  if (isPublic) {
    const isAuth = !!req.auth
    if (isAuth && authPaths.includes(path)) {
      return NextResponse.redirect(new URL("/", req.url))
    }
    return NextResponse.next()
  }

  if (!req.auth) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.).*)"],
}
