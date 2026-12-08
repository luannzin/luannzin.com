import { type NextRequest, NextResponse } from "next/server";
import { wantsPortuguese } from "@/lib/pt-redirect";

// /pt is the Portuguese address of a page: the path is served without /pt,
// with the locale cookie set to pt on the request and the response. A bare
// page stays English unless the visitor asked for Portuguese (the cookie, or
// Accept-Language when they have not chosen). That request 307s to /pt, and
// the response is not cached, so Googlebot (no language header) keeps the
// English page. Files and the generated images are left where they are.

const FILE = /\.[a-z0-9]+$/i;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    request.cookies.set("locale", "pt");
    const response = NextResponse.rewrite(url, {
      request: { headers: request.headers },
    });
    response.cookies.set("locale", "pt", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  const redirectable =
    (request.method === "GET" || request.method === "HEAD") &&
    !FILE.test(pathname) &&
    !pathname.endsWith("/opengraph-image");
  if (
    redirectable &&
    wantsPortuguese(
      request.cookies.get("locale")?.value,
      request.headers.get("accept-language"),
    )
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/pt${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  // The page still reads Accept-Language. On a bare address that header must
  // not reach it, or a non-GET request renders Portuguese there.
  const headers = new Headers(request.headers);
  headers.delete("accept-language");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
