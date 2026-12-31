/**
 * The facts row at the top of each integration guide, keyed by page slug.
 * Every value restates what that guide in `content/integrations/` says, so
 * when the guide changes, this list has to follow. A guide without an entry
 * simply has no facts row.
 */
export type IntegrationFact = { label: string; value: string };

export const integrationFacts: Record<string, IntegrationFact[]> = {
  harvest: [
    { label: "Direction", value: "Outgoing" },
    { label: "Works through", value: "Personal access token" },
    { label: "Client lookup", value: "Belgium only" },
    { label: "Plan", value: "Paid plans" },
  ],
  "business-central": [
    { label: "Direction", value: "Outgoing and incoming" },
    { label: "Works through", value: "E-Document extension" },
    { label: "Requires", value: "Business Central 27.0+" },
    { label: "Availability", value: "On request" },
  ],
  erpnext: [
    { label: "Type", value: "Community integration" },
    { label: "Maintained by", value: "Prilk Consulting" },
    { label: "Direction", value: "Outgoing and incoming" },
  ],
  "exact-online": [
    { label: "Direction", value: "Incoming" },
    { label: "Works through", value: "Digital postbox email" },
    { label: "Attachment", value: "UBL XML" },
  ],
  yuki: [
    { label: "Direction", value: "Incoming" },
    { label: "Works through", value: "Administration email" },
    { label: "Processed by", value: "Yuki IDR" },
  ],
  clearfacts: [
    { label: "Direction", value: "Incoming" },
    { label: "Works through", value: "Dossier email" },
    { label: "Attachment", value: "UBL XML" },
  ],
};
