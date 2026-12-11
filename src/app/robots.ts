import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isProductionHost } from "@/lib/hosts";

/**
 * Decided per request from the Host header, not at build time, so one image
 * is safe to run on both production and staging hosts (see src/lib/hosts.ts).
 */
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!isProductionHost((await headers()).get("host"))) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://docs.recommand.eu/sitemap.xml",
  };
}
