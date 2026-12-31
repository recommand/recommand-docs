import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import {
  allAnswers,
  countries,
  countryUrl,
  GUIDE_BASE_URL,
  guideHeading,
  guideUrl,
} from "@/lib/country-guides-data";
import { getCategories, getFaqCategories } from "@/lib/faq";
import { OG_IMAGE_SIZE } from "@/lib/og";
import {
  changelogSource,
  docsSource,
  faqSource,
  integrationsSource,
  referenceSource,
} from "@/lib/source";

/**
 * The Open Graph image of a docs page, at /og/<page path>/image.png (see
 * ogImageUrl in src/lib/og.ts). Every image is drawn at build time from the
 * page's section and title; a path that is not a page is a 404.
 *
 * Design: Paper file "Recommand docs", page "OpenGraph", artboards
 * "OG · Docs page template". Satori needs static TrueType fonts, so
 * _fonts holds instances of the brand's variable fonts at the two weights
 * used here.
 */

export const dynamic = "force-static";
export const dynamicParams = false;

const IMAGE_FILE = "image.png";

type Card = {
  section: string;
  title: string;
  endpoint?: { method: string; path: string };
};

const root = process.cwd();
// Read at build time only: every image is prerendered, so the server never
// needs these files and they stay out of its trace.
const file = (...parts: string[]) =>
  readFileSync(join(/*turbopackIgnore: true*/ root, ...parts));
const dataUri = (type: string, data: Buffer) =>
  `data:${type};base64,${data.toString("base64")}`;

const fonts = [
  { name: "Schibsted Grotesk", weight: 400, file: "schibsted-grotesk-400" },
  { name: "Schibsted Grotesk", weight: 600, file: "schibsted-grotesk-600" },
  { name: "Geist Mono", weight: 400, file: "geist-mono-400" },
  { name: "Geist Mono", weight: 600, file: "geist-mono-600" },
].map((font) => ({
  name: font.name,
  weight: font.weight as 400 | 600,
  style: "normal" as const,
  data: file("src/app/og/_fonts", `${font.file}.ttf`),
}));

const logo = dataUri(
  "image/svg+xml",
  file("node_modules/@recommand/brand/logo/recommand-docs-evergreen.svg"),
);
const field = dataUri("image/png", file("public/brand/field-light.png"));

/** Method and path of a reference page, from its generated MDX. */
function endpointOf(pagePath: string, method?: string) {
  if (!method) return undefined;
  const source = file("content/reference", pagePath).toString("utf8");
  const path = source.match(/"path":"([^"]+)"/)?.[1];
  return path ? { method: method.toUpperCase(), path } : undefined;
}

/** Every page with an image, keyed by its URL path. */
function cards(): Map<string, Card> {
  const map = new Map<string, Card>();

  for (const page of docsSource.getPages()) {
    map.set(page.url, { section: "Guides", title: page.data.title });
  }
  for (const page of integrationsSource.getPages()) {
    map.set(page.url, { section: "Integrations", title: page.data.title });
  }
  for (const page of referenceSource.getPages()) {
    const openapi = (page.data as { _openapi?: { method?: string } })._openapi;
    map.set(page.url, {
      section: "API reference",
      title: page.data.title,
      endpoint: endpointOf(page.path, openapi?.method),
    });
  }

  map.set("/changelog", { section: "Changelog", title: "Changelog" });
  for (const page of changelogSource.getPages()) {
    map.set(page.url, { section: "Changelog", title: page.data.title });
  }

  map.set("/faq", { section: "FAQ", title: "Frequently asked questions" });
  for (const category of getFaqCategories()) {
    map.set(`/faq/${category.slug}`, { section: "FAQ", title: category.label });
  }
  const categories = new Set(getCategories());
  for (const page of faqSource.getPages()) {
    if (!categories.has(page.slugs[0])) continue;
    map.set(page.url, { section: "FAQ", title: page.data.title });
  }

  map.set(GUIDE_BASE_URL, {
    section: "Country guides",
    title: "Go live in your country",
  });
  for (const country of countries) {
    map.set(countryUrl(country), {
      section: "Country guides",
      title: `Peppol e-invoicing in ${country.prose}`,
    });
  }
  for (const answers of allAnswers()) {
    map.set(guideUrl(answers), {
      section: "Country guides",
      title: guideHeading(answers),
    });
  }

  return map;
}

export function generateStaticParams() {
  return [...cards().keys()].map((path) => ({
    slug: [...path.split("/").filter(Boolean), IMAGE_FILE],
  }));
}

/** The largest title size at which the title fits on two lines. */
function titleSize(title: string): number {
  const width = 960;
  for (const size of [80, 64, 56, 48]) {
    const perLine = width / (size * 0.5);
    if (title.length <= perLine * 2 * 0.9) return size;
  }
  return 44;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await params;
  if (slug.at(-1) !== IMAGE_FILE) return new Response(null, { status: 404 });

  const path = `/${slug.slice(0, -1).join("/")}`;
  const card = cards().get(path);
  if (!card) return new Response(null, { status: 404 });

  const size = titleSize(card.title);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#FFFFFF",
        fontFamily: "Schibsted Grotesk",
        position: "relative",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: drawn by Satori, not the browser */}
      <img
        src={field}
        alt=""
        width={2252}
        height={630}
        style={{ position: "absolute", top: 0, left: -631 }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          backgroundImage:
            "linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.9) 40%, rgba(255,255,255,0) 72%)",
        }}
      />
      {/* biome-ignore lint/performance/noImgElement: drawn by Satori, not the browser */}
      <img src={logo} alt="" width={309} height={36} />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 15,
            lineHeight: "20px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#5E6B64",
          }}
        >
          {card.section}
        </div>
        <div
          style={{
            display: "block",
            width: 960,
            fontSize: size,
            lineHeight: `${Math.round(size * 1.05)}px`,
            fontWeight: 600,
            letterSpacing: "-0.045em",
            color: "#0B0E0C",
            lineClamp: 2,
          }}
        >
          {card.title}
        </div>
        {card.endpoint && (
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                fontFamily: "Geist Mono",
                fontSize: 18,
                lineHeight: "24px",
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "#FFFFFF",
                backgroundColor: "#0E3B2C",
                borderRadius: 4,
                padding: "6px 14px",
              }}
            >
              {card.endpoint.method}
            </div>
            <div
              style={{
                fontFamily: "Geist Mono",
                fontSize: 24,
                lineHeight: "32px",
                color: "#0B0E0C",
              }}
            >
              {card.endpoint.path}
            </div>
          </div>
        )}
      </div>
    </div>,
    { ...OG_IMAGE_SIZE, fonts },
  );
}
