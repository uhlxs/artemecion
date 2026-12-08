# AGENTS.md

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill if it's installed, and read
`node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md`
by heading, and read `rendering.md` next to it.

The shadcn components in `src/components/ui` are styled wrappers around ui-sdk
parts (not Radix). Keep the shadcn Tailwind classes and theme tokens in
`src/styles/globals.css`; style state with ui-sdk's `data-*` attributes
(`data-open`, `data-highlighted`, `data-checked`, ...).

## Auth

Authentication uses better-auth (`src/server/auth.ts`, client in
`src/lib/auth-client.ts`). Docs: https://better-auth.com/llms.txt

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
