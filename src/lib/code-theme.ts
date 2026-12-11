import type { ThemeRegistration } from "shiki";

/**
 * Recommand code theme, built from the @recommand/brand palette.
 *
 * Code blocks are dark in light and dark mode alike: the ink "code" ground
 * with a restrained palette on top of it.
 * - plain text: body-dark, the reading colour on dark grounds
 * - strings (the data in every sample): mint-300
 * - object keys and tags: evergreen-200
 * - comments: neutral-500
 * - keywords, numbers and constants: evergreen-300, so the structure reads
 *   without adding another hue
 *
 * shiki needs hex values, so the brand colours are written out here. fumadocs
 * emits the theme as `--shiki-light` / `--shiki-dark` variables; both point
 * at the same theme because the blocks do not change with the mode.
 */

const text = "#CAD4CE"; // body-dark
const bright = "#ECF1EE"; // ink-dark
const string = "#83D8AA"; // mint-300
const key = "#C0DFCE"; // evergreen-200
const structure = "#A2CEB8"; // evergreen-300
const comment = "#808D86"; // neutral-500

export const recommandCode: ThemeRegistration = {
  name: "recommand-code",
  displayName: "Recommand",
  type: "dark",
  colors: {
    "editor.background": "#0B0E0C", // code
    "editor.foreground": text,
  },
  settings: [
    { settings: { foreground: text } },
    {
      scope: "comment, punctuation.definition.comment",
      settings: { foreground: comment, fontStyle: "" },
    },
    {
      scope: "keyword, storage, keyword.control",
      settings: { foreground: structure },
    },
    {
      scope: "keyword.operator, punctuation",
      settings: { foreground: text },
    },
    {
      scope: "string, punctuation.definition.string",
      settings: { foreground: string },
    },
    {
      scope: "constant.numeric, constant.language, constant.other",
      settings: { foreground: structure },
    },
    {
      scope: "constant.character.escape, string.regexp",
      settings: { foreground: key },
    },
    {
      scope:
        "entity.name.function, support.function, meta.function-call.generic",
      settings: { foreground: bright },
    },
    {
      scope: "entity.name.type, entity.name.class, support.class, support.type",
      settings: { foreground: structure },
    },
    // JSON object keys: quiet green, so the mint string values carry the data.
    {
      scope: "support.type.property-name, meta.object-literal.key",
      settings: { foreground: key },
    },
    // Shell: the command and its flags read as plain text.
    {
      scope: "entity.name.command, support.function.builtin.shell",
      settings: { foreground: bright },
    },
    // XML: UBL documents are the product. Tags take the key colour.
    {
      scope: "entity.name.tag, punctuation.definition.tag",
      settings: { foreground: key },
    },
    {
      scope: "entity.other.attribute-name",
      settings: { foreground: structure },
    },
  ],
};

/** Shared pair for fumadocs-mdx (rehype-code) and fumadocs-openapi. */
export const codeThemes = {
  light: recommandCode,
  dark: recommandCode,
};
