import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { isTeaserMode } from "./config/site";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow Sanity Studio, API, poster capture, and static assets
  if (
    pathname.startsWith("/studio") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/hero-poster-capture") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (isTeaserMode()) {
    const isRoot =
      pathname === "/" ||
      pathname === "/en" ||
      pathname === "/ar" ||
      pathname === "/en/" ||
      pathname === "/ar/";
    const isTeaserAsset = pathname.startsWith("/teaser");

    if (!isRoot && !isTeaserAsset) {
      const locale = pathname.startsWith("/ar") ? "ar" : "en";
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}`;
      return NextResponse.redirect(url, 307);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
