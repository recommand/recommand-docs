---
title: What counts as a document?
category: General usage
excerpt: Invoices, business responses, email deliveries and e-reporting submissions count towards your volume. Transport receipts are free.
updatedAt: 2026-12-17
---

Each invoice or credit note you send or receive counts as one document. If you send an invoice over Peppol and email a copy to three recipients, you use four documents in total.

## What else counts?

- Each email delivery counts separately.
- Each French B2C or cross-border e-reporting submission counts as one document.
- Each invoice response you send or receive counts as one document. For example, receiving an invoice and sending an acceptance uses two documents.
- Each French processing status (CDAR) you send or receive counts as one document. These are codes `204` through `212`, `214`, `220` and `224` through `228`. If a buyer pays in two instalments and you report each payment with `212`, the two reports count separately.

## What is free?

- Message level responses acknowledge receipt at the network level.
- French transmission statuses (`200`, `201`, `202`, `203`, `213`, `221`, `501` and `601`) record what a platform did with a file. For example, a platform rejecting an invoice (`213`) is free. A buyer refusing it (`210`) counts as a processing status.
- Generating XML with the generate endpoint is free. The document counts when you send it.
