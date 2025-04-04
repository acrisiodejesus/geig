import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  console.log("🔍 Token encontrado no middleware:", token);

  if (!token && req.nextUrl.pathname.startsWith("/members")) {
    console.log("🔴 Token não encontrado, redirecionando...");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/members/:path*", "/congregation/:path*"], // Protege todas as rotas dentro de /members
};