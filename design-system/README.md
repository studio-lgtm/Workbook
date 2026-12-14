# Design system

`tokens.json` is a copy of `project/tokens.json` from the Claude Design System
"Nate J Minnick design system" (https://claude.ai/artifact/1gg7gZnTqV2uG5QfoQZMhu).
It is the source of truth for the site's colours, type, spacing, layout and motion.

To roll a change from the design system into the site:

1. Replace `design-system/tokens.json` with the system's latest `project/tokens.json`.
2. Run `npm run tokens` (or `node scripts/build-tokens.js`) to regenerate `css/tokens.css`.
3. Commit both files and open a PR. Netlify deploys on merge.

Never edit `css/tokens.css` by hand. `css/styles.css` and `js/app.js` read every value through
`var(--token-name)`; media-query breakpoints are the one exception (CSS can't use variables there),
so a breakpoint change also means editing the two `@media` lines in `styles.css`.
