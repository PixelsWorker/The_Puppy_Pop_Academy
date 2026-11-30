# Architecture

Status: proposed baseline implemented as a local G00 demo. Production hosting path awaits setup approval.

## Product and boundaries

The Academy is an independent public marketing and educational website for prospective dog owners. It introduces the Academy, organizes training and guide content, explains app capabilities and directs visitors toward the mobile app.

The first release is static, public content rendered to HTML at build time. Visitors do not authenticate. The website does not call Flutter app services, Firebase, the authenticated FastAPI backend, subscriptions, or the e-commerce checkout. It stores no visitor or dog profile data. There is no dedicated backend, database, contact submission service, or CMS.

## Frontend and content

Next.js App Router, React, TypeScript and CSS provide the shared responsive shell and reusable content templates. Structured page summaries live in `src/content/pages.ts`; full draft article sections and FAQs live in `src/content/longform.ts`. Next static export creates route HTML in `out/`. The 26 supplied items map to the routes listed in SETUP.md. Home and category index pages are navigation surfaces, not additional supplied editorial items.

Primary journeys: discover the Academy from home; follow How It Works from dog profile to lesson; browse by training goal; inspect a capability or Premium information; read public guides; use an app download CTA. The How It Works flow uses an ordered five-step list, a screenshot placeholder beside Step 2, six paired training goal links, tool-specific feature links, reward-based references, one Premium section and accessible FAQ disclosures.

## Hosting and external links

Static output is intended for Cloudflare. Cloudflare currently recommends Workers Static Assets for new sites; Pages can also serve static Next.js exports. Choose the product and build integration after reviewing account access and preview behavior. Preview deployments must be access controlled for stakeholder review. Production domain/DNS changes are excluded from G00.

The store interface is `/go/app-store` and `/go/google-play`. Until official listing destinations are verified, the routes show a labelled G00 placeholder. For G01, replace them with fixed allowlisted 302 redirects; never accept a user-controlled destination. RSPCA Australia and AVSAB links are public external references.

## Security, accessibility and SEO

No secrets, authenticated application endpoints, visitor records, arbitrary article HTML, or executable editor uploads are part of the design. Keep the review build noindex. Use semantic page headings, keyboard operable native FAQ disclosure controls, visible focus, reduced-motion support, descriptive link text, responsive paired goal rows, and reviewed color contrast. Validate claims and training advice with a human owner before production publication.

## Delivery boundaries

G00 is one complete UI/UX demo for the entire approved site, with How It Works as the first review checkpoint. G00 may use labelled mock UI and placeholders; it does not prove release availability, subscription behavior or backend operation. G01 is the complete public site release group and depends on verified content, app claims, store destinations, domain setup and explicit release approval. A CMS or any functional application integration requires a separate demonstrated need and decision.
