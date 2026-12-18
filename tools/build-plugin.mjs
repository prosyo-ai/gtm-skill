#!/usr/bin/env node
// Builds plugin/ : the Claude Code plugin that Anthropic's directory and the
// marketplace install. It holds only what an agent needs (the skills, the
// manifest, a README and the license) so nothing else in the repo (tools, CI,
// images) is part of the plugin. The directory refuses a new plugin that ships
// images, so the icon stays out too. It also refuses a plugin with more text
// than it can scan, so the plugin carries each skill's SKILL.md without its
// reference pages (those stay in skills/ on GitHub) and a short README.
// Zero dependencies.
// Run from anywhere: node tools/build-plugin.mjs [--check]
//   --check  exits 1 when plugin/ is out of date (CI)

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SKILLS_DIR, CATEGORIES, parseFrontmatter, listSkills, walk } from './lib.mjs';

const OUT = path.join(ROOT, 'plugin');
const CHECK = process.argv.includes('--check');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'plugin.json'), 'utf8'));

// Every file the plugin should contain: relative path -> Buffer.
const files = new Map();
const text = (rel, body) => files.set(rel, Buffer.from(body.replace(/\r\n/g, '\n'), 'utf8'));

text('.claude-plugin/plugin.json', `${JSON.stringify(manifest, null, 2)}\n`);
text('LICENSE', fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8'));

// The reference pages are not shipped, so drop the sentences that point to them.
// Most read "Read [references/x.md](references/x.md) for ...."; two are worded
// differently. Anything still naming references/ stops the build.
const REFERENCE_SENTENCE = /Read \[references\/[^\]\n]+\]\(references\/[^)\n]+\) for [^.\n]*\./g;
const REFERENCE_REWORDS = [
  ['Use the matrix in [references/teardown-template.md](references/teardown-template.md):', 'Map it as a matrix:'],
  [' using [references/review-rubric.md](references/review-rubric.md):', ':'],
  // A short lead-in that follows the sentence needs its own context.
  ['Read [references/aeo-checklist.md](references/aeo-checklist.md) for the page-level checklist. The core:', 'For each page:'],
  ['Read [references/profile-templates.md](references/profile-templates.md) for the About structure and three examples. Short version:', 'For the About section:'],
  ['Read [references/onboarding-plan.md](references/onboarding-plan.md) for the week-by-week plan. The shape:', 'The plan, week by week:'],
  ['Read [references/brief-template.md](references/brief-template.md) for the full template. It covers:', 'The brief covers:'],
];
const withoutReferences = (name, body) => {
  let out = body.replace(/\r\n/g, '\n');
  for (const [from, to] of REFERENCE_REWORDS) out = out.split(from).join(to);
  // At the start of a line the sentence goes with the space after it; mid-line, with the space before it.
  out = out.replace(/^Read \[references\/[^\]\n]+\]\(references\/[^)\n]+\) for [^.\n]*\. ?/gm, '');
  out = out.replace(new RegExp(` ?${REFERENCE_SENTENCE.source}`, 'g'), '');
  out = out.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
  if (out.includes('references/')) throw new Error(`${name}/SKILL.md still points to references/; reword it in REFERENCE_REWORDS`);
  return out;
};

const byCat = new Map(CATEGORIES.map((c) => [c.slug, []]));
for (const name of listSkills()) {
  const dir = path.join(SKILLS_DIR, name);
  if (!fs.existsSync(path.join(dir, 'SKILL.md'))) continue;
  const raw = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  text(`skills/${name}/SKILL.md`, withoutReferences(name, raw));
  const parsed = parseFrontmatter(raw);
  const meta = (parsed && parsed.data.metadata) || {};
  (byCat.get(meta.category) || []).push(meta.title || name);
}

const count = [...byCat.values()].reduce((n, list) => n + list.length, 0);
let readme = `# ${manifest.displayName}

${count} open-source go-to-market skills for Claude: research, prospecting, buying signals, cold email, LinkedIn, deliverability, reply handling, deals, positioning, RevOps, SEO and AEO.

Each skill teaches Claude how a strong operator runs one play, including what good output looks like and the common mistakes. Skills draft, research and analyse; anything that would send messages or change records in bulk waits for your approval.

## Install

In Claude Code (2.1.275 or later):

\`\`\`
/plugin install ${manifest.name} --marketplace prosyo-ai/gtm-skill
\`\`\`

On older versions: \`/plugin marketplace add prosyo-ai/gtm-skill\`, then \`/plugin install ${manifest.name}@prosyo\`.

## Use it

Ask in plain words. Claude loads the right skill on its own, for example:

- "Write a cold email to the Head of SDR at Lumen. They're hiring four SDRs."
- "Build our ICP from these 40 closed-won deals."
- "Audit our email deliverability. Reply rates dropped this month."

You can also call a skill directly: \`/${manifest.name}:cold-email-writer\`.

## Skills
`;
for (const cat of CATEGORIES) {
  const list = byCat.get(cat.slug);
  if (!list || !list.length) continue;
  readme += `\n- **${cat.name}:** ${list.join(', ')}.`;
}
readme += `

## Source and contributions

Skills are maintained in the open at ${manifest.repository}, where each one also has reference pages with rubrics and worked examples. Browse them at ${manifest.homepage}. MIT licensed.
`;
text('README.md', readme);

/* Write or check ---------------------------------------------------------------- */

const existing = fs.existsSync(OUT)
  ? new Map(walk(OUT).map((f) => [path.relative(OUT, f).split(path.sep).join('/'), fs.readFileSync(f)]))
  : new Map();

const stale = [];
for (const [rel, body] of files) {
  if (!existing.has(rel) || !existing.get(rel).equals(body)) stale.push(rel);
}
for (const rel of existing.keys()) {
  if (!files.has(rel)) stale.push(rel);
}

if (CHECK) {
  if (stale.length) {
    console.error(`plugin/ out of date (${stale.length} files, e.g. ${stale.slice(0, 3).join(', ')}) — run: node tools/build-plugin.mjs`);
    process.exit(1);
  }
  console.log('plugin/ is up to date');
} else {
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const [rel, body] of files) {
    const full = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, body);
  }
  console.log(`plugin/: ${count} skills, ${files.size} files`);
}
