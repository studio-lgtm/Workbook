#!/usr/bin/env node
// Generates css/tokens.css from design-system/tokens.json.
// design-system/tokens.json is a copy of the Claude Design System's project/tokens.json
// ("Nate J Minnick design system"). To roll a design change into the site:
// replace that file with the latest export, run `npm run tokens`, commit both files.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'design-system', 'tokens.json');
const out = path.join(root, 'css', 'tokens.css');
const tokens = JSON.parse(fs.readFileSync(src, 'utf8'));

const lines = [];
const firstTheme = tokens.color?.themes?.[0]?.id;
const colorValue = v => {
  const raw = typeof v === 'string' ? v : (v[firstTheme] ?? Object.values(v)[0]);
  const alias = /^\{(.+)\}$/.exec(raw);
  return alias ? `var(--${alias[1]})` : raw;
};

for (const t of tokens.color?.tokens || []) lines.push(`    --${t.name}: ${colorValue(t.value)};`);
for (const [key, stack] of Object.entries(tokens.type?.families || {})) lines.push(`    --font-${key}: ${stack};`);

for (const [family, group] of Object.entries(tokens)) {
  if (['name', 'version', 'meta', 'color', 'type'].includes(family)) continue;
  if (!group || !Array.isArray(group.tokens)) continue;
  lines.push('', `    /* ${family} */`);
  for (const t of group.tokens) lines.push(`    --${t.name}: ${t.value};`);
}

const css = `/* ${tokens.name} — generated from design-system/tokens.json by scripts/build-tokens.js. Do not edit by hand. */
:root {
${lines.join('\n')}
}
`;
fs.writeFileSync(out, css);
console.log(`Wrote ${path.relative(root, out)} (${lines.filter(l => l.includes('--')).length} tokens)`);
