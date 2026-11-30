# Setup plan and local development

Status: implemented locally for G00 review; deployment setup is proposed and not configured.

## Minimum project setup

- Node.js 24 LTS, npm, TypeScript, Next.js 16 App Router, React 19 and CSS Modules/global CSS. Exact dependency versions are pinned in `package.json` and `package-lock.json`; recheck advisories before release.
- `next build` generates static HTML in `out/`. Image optimization is disabled for export. No server runtime, API, database, CMS, user data, or app credentials are required.
- Content stays in `src/content/pages.ts` and `src/content/longform.ts` as source-controlled page copy. The client brand board supplies the exact palette: Emerald Green `#075B45`, Deep Emerald `#043D30`, Royal Blue `#142B55`, Champagne Gold `#B99A59`, Warm Taupe `#D2B48C`, Warm Ivory `#F7F5EF`, Charcoal `#252A28`.
- Keep generated output, local environment files, credentials and dependency folders out of Git.

## Cloudflare deployment decision

No Academy Cloudflare project exists in the connected account. Cloudflare currently recommends Workers with Static Assets for new websites. The static export is compatible in principle with an asset-serving deployment; the exact build/deploy integration, GitHub connection, preview access and custom-domain configuration remain unvalidated. Pages remains a possible alternative if the owner prefers its static-site integration.

Before any live configuration, confirm account ownership/permissions, account plan, deployment product, preview protection, domain ownership, current DNS and production release approval. Never change DNS or attach `thepuppypopacademy.com` as part of G00. Verify a staging preview first. Local preview is the only deployment-like environment currently available.

No Cloudflare credentials or production environment variables belong in the repository. Choose one supported CLI/workflow after the hosting decision; the current project has no Wrangler configuration and no Cloudflare CLI integration configured.

## Minimum quality checks

- `npm run typecheck`
- `npm run build` and inspect generated route output under `out/`.
- Check every navigation and internal content link, the custom 404 route and the two labelled `/go/` placeholders.
- Review desktop and mobile layouts, keyboard navigation, visible focus, semantic headings, ordered steps, accessible details/summary FAQ controls, contrast, reduced-motion behavior and image alternatives.
- Confirm the demo remains noindex. Before G01, replace placeholders only with verified store listings, genuine release-build screenshots, reviewed copy and legal/support URLs; then test exact fixed 302 redirects and destination behavior.

## Content reconciliation

Routes are present for all 26 supplied items: How It Works; five feature pages; Training plus seven topic pages; five Premium/subscription pages; About, Meet LUX, Training Philosophy and FAQs; and three guide articles. The separate “View All Training” instruction is handled as an app-download CTA, not an editorial page.

All 26 content items now have full page-specific draft copy and a complete content layout. The three guide articles use the supplied PDF material; How It Works follows the source brief's section order, six goal links, five steps and SEO requirements. Copy is implemented for review; release-specific claims, source links and legal statements still need owner/editorial approval before publication.

## Setup approval checklist

- [ ] Approve current Node 24 patch and exact framework/dependency baseline after security review.
- [ ] Select Workers Static Assets or Pages and approve the Git integration and preview-access model.
- [ ] Confirm Cloudflare account/project ownership and production-domain/DNS ownership without changing records during G00.
- [ ] Provide Appy source/license if adoption is still desired; otherwise confirm it remains inspiration only.
- [ ] Review the supplied logo/brand-board use and page copy; keep store and release evidence as G01 gates.
- [ ] Review the full G00 desktop/mobile demo and explicitly accept UI/UX before functional delivery work.
- [ ] Separately approve any push, PR, merge, Cloudflare configuration, production domain connection or deployment.
