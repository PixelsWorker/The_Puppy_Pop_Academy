# Repository instructions

Before coding, read `D:\Projects\TPPA\AGENTS.md` and follow its workspace instructions.

## Project context

- This repository contains The Puppy Pop Academy's independent static-first marketing and education website. The current work is a local full-site G00 UI/UX demo; it is not a production release.
- Before coding, read `D:\Projects\TPPA\AGENTS.md`. Review `SETUP.md`, `ARCHITECTURE.md` and `DECISIONS.md` for project-specific context.
- The app is a Next.js static export with version-controlled content. Do not add a backend, database, CMS, app API integration, store destinations, or unverified release claims without an approved requirement.
- Use clearly labelled placeholders for missing release screenshots, store listings, legal/support details and pending editorial review. Keep the demo noindex.
- Cloudflare hosting is planned, but the product path and live project are not yet configured. Do not connect the production domain, change DNS or deploy without explicit approval.
- Development takes place on `dev` or branches based on `dev`. Never push directly to `main`; update `main` only by merging from `dev`.
- Keep this file current as the project develops. Record what the project does, its architecture, important decisions, current work, and relevant setup or verification instructions when those details are known.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
