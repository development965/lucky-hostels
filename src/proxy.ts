import { NextResponse, type NextRequest } from "next/server";
import { hostels } from "@/lib/data/hostels";

const slugs = new Set(hostels.map((h) => h.slug));

/**
 * Property pages are partially prerendered, so an unknown slug would stream the
 * not-found page with a 200 status. Sending it to a path with no route gives
 * search engines a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/hostels/:slug" };
