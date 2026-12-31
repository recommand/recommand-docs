import type { CountryId } from "@/lib/country-guides-data";

/**
 * The facts strip at the top of each country guide. Every value restates
 * something the country's own fragment in `content/guides/country/` says, so
 * when that text changes, this list has to follow. Example addresses are the
 * ones used in those fragments.
 */
export type CountryFact = { label: string; value: string; mono?: boolean };

export const countryFacts: Record<CountryId, CountryFact[]> = {
  belgium: [
    { label: "Example address", value: "0208:0123456848", mono: true },
    { label: "Format", value: "Peppol BIS 3 UBL" },
    { label: "B2B mandate", value: "Since 1 Jan 2026" },
    { label: "Names checked in", value: "The CBE" },
  ],
  france: [
    { label: "Identifier scheme", value: "0225", mono: true },
    { label: "Formats", value: "UBL, CII, Factur-X" },
    { label: "Receiving required", value: "From 1 Sep 2026" },
    { label: "Before going live", value: "A signed mandate" },
  ],
  germany: [
    { label: "Example address", value: "9930:DE123456788", mono: true },
    { label: "Formats", value: "BIS 3 and XRechnung" },
    { label: "Receiving required", value: "Since 1 Jan 2025" },
    { label: "Public authorities", value: "Leitweg-ID" },
  ],
  netherlands: [
    { label: "Example address", value: "0106:12345678", mono: true },
    { label: "Formats", value: "BIS 3 and SI-UBL 2.0" },
    { label: "B2B mandate", value: "None yet" },
    { label: "VAT number scheme", value: "9944", mono: true },
  ],
  norway: [
    { label: "Example address", value: "0192:123456785", mono: true },
    { label: "Format", value: "Peppol BIS 3 UBL" },
    { label: "Issuing required", value: "From 1 Jan 2027" },
    { label: "Receivers listed in", value: "ELMA" },
  ],
  other: [
    { label: "Format", value: "Peppol BIS 3 UBL" },
    { label: "Access point", value: "Recommand's own" },
    { label: "Identifiers", value: "The country's own schemes" },
  ],
};
