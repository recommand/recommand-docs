import type { MetadataRoute } from "next";
import { headers } from "next/headers";

/**
 * Hosts that serve the public docs. Anything else (staging, a preview, a
 * container reached by its internal name) is kept out of search indexes.
 */
const PRODUCTION_HOSTS = new Set(["docs.recommand.eu"]);

/**
 * Decided per request from the Host header, not at build time, so one image
 * is safe to run on both production and staging hosts.
 */
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";

  if (!PRODUCTION_HOSTS.has(host)) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://docs.recommand.eu/sitemap.xml",
  };
}
