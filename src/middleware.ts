import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Auth middleware template — uncomment after wiring NextAuth.
 * See docs/AUTH.md for full setup.
 */
export function middleware(_request: NextRequest) {
  // const session = await auth();
  // if (!session && request.nextUrl.pathname.startsWith("/dashboard")) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
