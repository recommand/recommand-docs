import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import type { RootProviderProps } from "fumadocs-ui/provider/next";
import StructuredSearchDialog from "@/components/search-dialog";

export const searchOptions: RootProviderProps["search"] = {
  SearchDialog: StructuredSearchDialog,
};

/**
 * Options shared by the outer layouts. The top bar itself is DocsHeader,
 * passed as the layout's header slot, so fumadocs' own links stay empty.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: undefined,
    links: [],
  };
}
