#!/usr/bin/env node
// One-shot field-label normalization for book/en and book/vi.
// Canonical labels = majority usage (decided 2026-12):
//   en: Cost / In plain language / Benefit / Evidence grade / Sources / Notes
//   vi: Chi phí / Nói dễ hiểu / Lợi ích / Cấp độ bằng chứng / Nguồn / Ghi chú
// Also fixes: untranslated `- 来源：` labels, fullwidth colons, missing space
// after the colon. Only rewrites the label part of a line, never the value,
// so prose and citations are untouched. Dry-run by default; --apply writes.
// Run: node tools/fix-labels.mjs           (dry-run)
//      node tools/fix-labels.mjs --apply   (write files)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(import.meta.url), '../..');
const APPLY = process.argv.includes('--apply');

// canonical label per language, and every non-canonical variant found in the wild
const CANON = {
  en: {
    'Cost':             ['- Cost'],
    'In plain language': ['- Plain language'],
    'Benefit':          ['- Benefit'],
    'Evidence grade':   ['- Evidence level'],
    'Sources':          ['- Source', '- 来源'],
    'Notes':            ['- Note'],
  },
  vi: {
    'Chi phí':           ['- Chi phí'],
    'Nói dễ hiểu':       ['- Nói đơn giản'],
    'Lợi ích':           ['- Lợi ích'],
    'Cấp độ bằng chứng': ['- Mức độ bằng chứng', '- Mức độ chứng cứ'],
    'Nguồn':             ['- 来源'],
    'Ghi chú':           ['- Ghi chú'],
  },
};

const counts = new Map();
let filesChanged = 0;
for (const [lang, canon] of Object.entries(CANON)) {
  for (const [label, variants] of Object.entries(canon)) {
    // line-start match: canonical + variants (prefix stripped, deduped), then optional digits + colon
    const bare = [label, ...variants].map(v => v.replace(/^- /, ''));
    const labels = [...new Set(bare)].map(v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp(`^- (${labels.join('|')})[0-9]*[：:]\\s*(\\S[^\\n]*)$`, 'gm');
    const files = readdirSync(join(ROOT, 'book', lang)).filter(f => /^\d{2}-.+\.md$/.test(f)).sort();
    for (const f of files) {
      const path = join(ROOT, 'book', lang, f);
      let text = readFileSync(path, 'utf8');
      const before = text;
      text = text.replace(re, (m, lab, rest) => {
        if (lab !== label) counts.set(`${lang} → - ${label}:`, (counts.get(`${lang} → - ${label}:`) || 0) + 1);
        return `- ${label}: ${rest}`;
      });
      if (text !== before) {
        filesChanged++;
        if (APPLY) writeFileSync(path, text);
        else console.log(`dry-run: would change book/${lang}/${f}`);
      }
    }
  }
}

for (const [k, v] of counts) console.log(String(v).padStart(4), k);
console.log(APPLY ? `applied, ${filesChanged} files changed` : `dry-run, ${filesChanged} files would change (re-run with --apply)`);
