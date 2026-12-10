"use client";

import { createCodeUsageGeneratorRegistry } from "fumadocs-openapi/requests/generators";
import { curl } from "fumadocs-openapi/requests/generators/curl";
import { javascript } from "fumadocs-openapi/requests/generators/javascript";
import { python } from "fumadocs-openapi/requests/generators/python";
import { createOpenAPIPage } from "fumadocs-openapi/ui";
import { OperationLayout } from "@/components/api/operation-layout";
import { Schema } from "@/components/api/schema";
import { codeThemes } from "@/lib/code-theme";

/**
 * Request samples in the three languages the guides use as well, so a
 * reader sees the same choice everywhere in the docs.
 */
const codeUsages = createCodeUsageGeneratorRegistry();
codeUsages.add("curl", curl);
codeUsages.add("js", javascript);
codeUsages.add("python", python);

/**
 * API reference page. A client component: the reference page preloads the
 * OpenAPI document on the server and passes it in (see
 * `openapi.preloadOpenAPIPage()` in src/app/(docs)/reference).
 *
 * The page keeps fumadocs-openapi's data model and schema rendering, and lays
 * an operation out with its own components (src/components/api/
 * operation-layout.tsx): parameters and responses on the left, request and
 * response samples in a sticky column on the right.
 *
 * `shikiOptions` brands every highlight on the page with the same themes as
 * the rest of the docs (src/lib/code-theme.ts).
 */
export const OpenAPIPage = createOpenAPIPage({
  components: {
    // Local copy of the Schema UI, see src/components/api/schema/client.tsx.
    SchemaUI: Schema,
  },
  codeUsages,
  generateTypeScriptDefinitions: false,
  playground: { enabled: false },
  shikiOptions: {
    themes: codeThemes,
  },
  content: {
    renderOperationLayout: (slots, context) => (
      <OperationLayout
        description={slots.description}
        callbacks={slots.callbacks}
        path={context.path}
        method={context.method}
      />
    ),
  },
});
