# Architecture decision register

| ID | Status | Decision | Rationale / follow-up |
|---|---|---|---|
| DD-001 | Confirmed | Use the client-supplied brand board as the visual source of truth: Emerald Green `#075B45`, Deep Emerald `#043D30`, Royal Blue `#142B55`, Champagne Gold `#B99A59`, Warm Taupe `#D2B48C`, Warm Ivory `#F7F5EF`, and Charcoal `#252A28`. | Apply consistently across the Academy site. Supplied logo reference included in the home hero. |
| DD-002 | Proposed | Use a static-first, multi-page Next.js and TypeScript website with structured content in Git. | Meets SEO and public education needs without application services. Versions are pinned locally; revalidate current advisories before release. |
| DD-003 | Proposed / pending validation | Deploy static output on Cloudflare; evaluate Workers Static Assets first and Pages as an alternative. | Cloudflare currently recommends Workers Static Assets for new sites. No Academy project or account deployment config exists. Confirm integration and preview requirements. |
| DD-004 | Pending | Adopt Appy only if its licensed source and commercial rights pass review. | No source package or license was available for this implementation. The current design uses Academy-specific components and CSS. |
| DD-005 | Confirmed | G00 covers the full website; How It Works is the first checkpoint within that single group. | Missing production screenshots and store listings are represented by labelled placeholders and do not block UI/UX review. |
| DD-006 | Confirmed | Use developer-assisted publishing with version-controlled content initially. | No CMS requirement has been demonstrated. Revisit only if independent editorial publishing becomes a requirement. |
| DD-007 | Proposed | No dedicated backend, database, CMS or app API for the initial public site. | Static content and download links do not require them. Any later service requires a separate architecture/security decision. |
| DD-008 | Proposed | Store links use fixed `/go/app-store` and `/go/google-play` paths. | Show labelled placeholders in G00; enable fixed 302 redirects only after verified listings are supplied. |
