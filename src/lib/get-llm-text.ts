import { flattenMdx } from "@/lib/flatten-mdx";

/** What getLLMText reads from a page of any collection. */
type TextPage = {
  url: string;
  data: {
    title: string;
    getText: (type: "processed") => Promise<string>;
  };
};

export async function getLLMText(page: TextPage): Promise<string> {
  const processed = await page.data.getText("processed");

  return `# ${page.data.title} (${page.url})

${flattenMdx(processed)}`;
}
