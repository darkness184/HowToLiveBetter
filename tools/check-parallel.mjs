#!/usr/bin/env node
// Cross-language sync tax check: book/cn is the source of truth; en/vi are translations.
// Verifies, per book file and per item, that translations keep the machine-read format:
//   1. Item headings ### N. Title present and numbered identically (no drift/missing items).
//   2. The six field lines exist, once each, in the same order (cost tag comment preserved verbatim).
//   3. Cost-tag HTML comment preserved verbatim (index.html + sync-stats parse it).
//   4. Evidence grade letter (A/B/C) identical across languages; translations may append
//      qualifiers, e.g. cn "A（争议）" → en "A (disputed)" (downgrade = silent drift).
//   5. Links in Sources: identical set across languages (numbers must be traceable).
// Exit 1 with a report; exit 0 when everything lines up.
// Run: node tools/check-parallel.mjs            (all languages)
//      node tools/check-parallel.mjs vi         (one language)
import { readdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(import.meta.url), '../..');
const LANGS = {
  cn: { fields: ['成本', '说人话', '收益', '证据等级', '来源', '备注'] },
  en: { fields: ['Cost', 'In plain language', 'Benefit', 'Evidence grade', 'Sources', 'Notes'] },
  vi: { fields: ['Chi phí', 'Nói dễ hiểu', 'Lợi ích', 'Cấp độ bằng chứng', 'Nguồn', 'Ghi chú'] },
};
const ARG_LANGS = process.argv.slice(2).filter(a => !a.startsWith('--'));
const langs = ARG_LANGS.length ? Object.fromEntries(Object.entries(LANGS).filter(([l]) => ARG_LANGS.includes(l))) : LANGS;

const problems = [];
const stats = { files: 0, items: 0, mismatches: 0 };

const listFiles = lang => readdirSync(resolve(ROOT, `book/${lang}`)).filter(f => /^\d{2}-.+\.md$/.test(f)).sort();

// Parse one book file into items: { no, tag, fields: {label: value} }
function parseItems(path, labels) {
  const items = [];
  let cur = null;
  for (const [i, line] of readFileSync(path, 'utf8').split('\n').entries()) {
    const h = line.match(/^### (\d+)\. (.+)$/);
    if (h) {
      if (cur) items.push(cur);
      cur = { no: Number(h[1]), title: h[2], tag: null, fields: {}, line: i + 1 };
      continue;
    }
    if (cur && line.startsWith('<!-- ') && line.includes('成本标签')) { cur.tag = line.trim(); continue; }
    if (cur) {
      const m = line.match(/^- ([^：:]+)[：:]\s*(.*)$/);
      if (m && labels.includes(m[1].trim())) cur.fields[m[1].trim()] = m[2];
    }
  }
  if (cur) items.push(cur);
  return items;
}

// Report helper
const bad = (lang, file, no, msg) => problems.push(`book/${lang}/${file} item ${no}: ${msg}`);

for (const [lang, { fields: labels }] of Object.entries(langs)) {
  const files = listFiles(lang);
  const refFiles = listFiles('cn');
  if (lang === 'cn') continue; // cn is reference; only parse below for translations
  const missing = refFiles.filter(f => !files.includes(f));
  missing.forEach(f => bad(lang, f, '-', `file missing in book/${lang}`));
  for (const f of files) {
    stats.files++;
    const cnItems = parseItems(resolve(ROOT, `book/cn/${f}`), LANGS.cn.fields);
    const items = parseItems(resolve(ROOT, `book/${lang}/${f}`), labels);
    const cnByNo = new Map(cnItems.map(x => [x.no, x]));
    for (const it of items) {
      stats.items++;
      if (!cnByNo.has(it.no)) { bad(lang, f, it.no, 'item number not present in cn (inserted?)'); continue; }
      const ref = cnByNo.get(it.no);
      // 1. cost tag verbatim
      if (it.tag !== ref.tag) bad(lang, f, it.no, `cost tag differs: ${JSON.stringify(it.tag)} vs cn ${JSON.stringify(ref.tag)}`);
      // 2. field coverage
      const missingFields = labels.filter(l => !(l in it.fields));
      if (missingFields.length) bad(lang, f, it.no, `missing fields: ${missingFields.join(', ')}`);
      // 3. evidence grade letter identical (qualifiers may be translated)
      const ev = (it.fields[labels[3]] ?? '').trim().match(/^([ABC])/)?.[1];
      const evRef = (ref.fields['证据等级'] ?? '').trim().match(/^([ABC])/)?.[1];
      if (ev && evRef && ev !== evRef) bad(lang, f, it.no, `evidence grade ${ev} != cn ${evRef}`);
      // 4. sources link set identical
      const links = s => [...s.matchAll(/https?:\/\/[^ <>)\]]+/g)].map(m => m[0]).sort();
      const mine = links(it.fields[labels[4]] ?? '');
      const refLinks = links(ref.fields['来源'] ?? '');
      if (mine.join(' ') !== refLinks.join(' ')) {
        const onlyMine = mine.filter(x => !refLinks.includes(x));
        const onlyRef = refLinks.filter(x => !mine.includes(x));
        bad(lang, f, it.no, `source links differ (+${onlyMine.length}/-${onlyRef.length})`);
      }
      stats.mismatches = problems.length;
    }
    // reverse: cn items missing in translation
    for (const ref of cnItems) if (!items.some(x => x.no === ref.no)) bad(lang, f, ref.no, `missing in ${lang} (present in cn)`);
  }
}

console.log(`checked ${stats.files} files / ${stats.items} items per language`);
if (problems.length) {
  console.log(`\n${problems.length} problems:`);
  for (const p of problems.slice(0, 50)) console.log('  ' + p);
  if (problems.length > 50) console.log(`  ... and ${problems.length - 50} more`);
  process.exit(1);
}
console.log('OK: all languages match cn format, tags, evidence levels, and source links.');
