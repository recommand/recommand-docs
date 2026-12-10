import { DOCS_ORIGIN } from "@/lib/seo";

const publisher = {
  "@type": "Organization",
  name: "Recommand",
  url: "https://recommand.eu",
};

/** A trail of named pages, ending with the page itself. */
export type Crumb = { name: string; path: string };

function breadcrumbList(trail: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${DOCS_ORIGIN}${crumb.path}`,
    })),
  };
}

/**
 * Structured data of a guide, an endpoint or an integration guide: the
 * article and the trail that leads to it. The last crumb is the page itself.
 */
export function techArticle({
  title,
  description,
  trail,
}: {
  title: string;
  description?: string;
  trail: Crumb[];
}) {
  const url = `${DOCS_ORIGIN}${trail[trail.length - 1]?.path ?? ""}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: title,
        ...(description ? { description } : {}),
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        publisher,
      },
      breadcrumbList(trail),
    ],
  };
}

/** Structured data of a changelog entry. */
export function changelogPosting({
  title,
  description,
  path,
  datePublished,
}: {
  title: string;
  description?: string;
  path: string;
  datePublished: string | null;
}) {
  const url = `${DOCS_ORIGIN}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        ...(description ? { description } : {}),
        url,
        mainEntityOfPage: url,
        ...(datePublished ? { datePublished } : {}),
        inLanguage: "en",
        author: publisher,
        publisher,
      },
      breadcrumbList([
        { name: "Changelog", path: "/changelog" },
        { name: title, path },
      ]),
    ],
  };
}
