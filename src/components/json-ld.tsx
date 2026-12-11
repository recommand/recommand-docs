/**
 * A JSON-LD block. `<` is escaped because the payload is interpolated into a
 * script element, where a literal `</script>` inside a string would end it.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD has to be inlined as script content
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
