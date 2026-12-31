/**
 * Hosts that serve the public docs. Anything else (staging, a preview, a
 * container reached by its internal name) is kept out of search indexes.
 *
 * Decided per request from the Host header, never at build time: one image
 * is built once and runs on both production and staging hosts.
 */
const PRODUCTION_HOSTS = new Set(["docs.recommand.eu"]);

export function isProductionHost(host: string | null | undefined): boolean {
  return PRODUCTION_HOSTS.has(host?.split(":")[0].toLowerCase() ?? "");
}
