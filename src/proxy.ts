import { type NextRequest, NextResponse } from "next/server";
import { isProductionHost } from "@/lib/hosts";

/**
 * Marks every response on a host other than the public docs as not to be
 * indexed. robots.txt keeps crawlers away from such a host, but a page that
 * is linked from elsewhere can still be listed without being crawled; this
 * header keeps it out.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (!isProductionHost(request.headers.get("host"))) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
