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

function basicAuthHeader(value: unknown) {
  const { username = "", password = "" } =
    (value as { username?: string; password?: string } | null) ?? {};
  if (!username && !password) {
    return "Basic base64(your_api_key:your_api_secret)";
  }
  return `Basic ${btoa(`${username}:${password}`)}`;
}

/**
 * API reference page. A client component: the reference page preloads the
 * OpenAPI document on the server and passes it in (see
 * `openapi.preloadOpenAPIPage()` in src/app/(docs)/reference).
 *
 * The page keeps fumadocs-openapi's data model and schema rendering, and lays
 * an operation out with its own components (src/components/api/
 * operation-layout.tsx): parameters and responses on the left, request and
 * response samples in a sticky column on the right, with the TypeScript
 * definitions of fumadocs-openapi below them.
 *
 * The interactive playground is off: the API does not accept requests from
 * the docs' origin, and relaying them through the docs would pass API keys
 * through a second server.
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
  playground: {
    enabled: false,
    // With the key fields empty, request samples show where the credentials
    // go instead of the encoding of an empty key.
    transformAuthInputs: (fields) =>
      fields.map((field) =>
        field.scheme.type === "http" && field.scheme.scheme === "basic"
          ? { ...field, mapOutput: basicAuthHeader }
          : field,
      ),
  },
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
