import { NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
// Specify public routes
const publicRoutes = ["/login", "/resetPassword"];
export default async function middleware(req) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isAdminRoute = path.startsWith("/admin/queries");
  // Get and decode the token
  const cookie = (await cookies()).get("token")?.value;
  let user = cookie ? jwtDecode(cookie) : null;
  // Redirect unauthenticated users trying to access admin routes
  if (isAdminRoute && !isPublicRoute && !user?.id) {
    return NextResponse.redirect(
      new URL("/login", req.nextUrl)
    );
  }
  // Redirect authenticated users from login page to admin dashboard
  if (isPublicRoute && user?.id) {
    return NextResponse.redirect(new URL("/admin/queries", req.nextUrl));
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};


