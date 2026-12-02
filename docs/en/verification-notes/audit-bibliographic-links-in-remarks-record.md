# Audit: Bibliographic links in remarks — record (2026-09-21)

Task origin: the user saw the remarks for Section 2, Item 1 (smoking cessation) on the search page, where a long string of English citations was embedded, and asked, “这里怎么还有啊，读者都是中国人，你整个一长串这些放着”.

Two items had already been handled earlier that same day (Section 2, Item 41, night shifts; Section 6, Item 26, breakfast). At the time only the two items with the most links were fixed; the entire book was not audited. This round completed the audit.

## Criteria and method

- **Bibliographic links belong in the “Sources” field, not in remarks.** Remarks may contain at most one link, and it must be a relative link to a long-form document under docs/.
- Rationale: CLAUDE.md’s plain-language rules expressly say “**来源栏除外**，文献题录和条款号照原样留着才能核对” — in other words, the Sources field is where English citations belong. Remarks are Chinese prose for Chinese readers; inserting a string of English article titles and DOIs is neither readable nor appropriate.
- Scan command: `grep -c http` across all `- 备注：` lines in the book.

## Before and after

| | Before | After |
|---|---|---|
| Items whose remarks contained links | 19 items (11 had full English citations embedded in Chinese prose) | **0 items** |
| Maximum links in a single item’s remarks | 3 | 0 |
| Total bibliographic links in the book | 1234 | **1234 (unchanged)** |

The unchanged total number of links is the key invariant for this round: **citations were moved from remarks to the Sources field, not deleted**. A short Chinese note was added to each citation in Sources to explain which claim it supports (for example, “（争议方）” and “（备注里那项高纯度处方鱼油试验）”), so the Sources field would not become a string of citations with no indication of their relevance.

## Item-by-item list

Section 1: Item 20 (influenza vaccine Cochrane), Item 28 (PrEP, Fonner 2016), Item 29 (window period, Guangdong CDC page).
Section 2: Item 1 (secondhand smoke, Oberg 2011), Item 9 (low-sodium salt opposing evidence, PURE), Item 19 (processed meat opposing evidence, NutriRECS guideline), Item 20 (alcohol opposing evidence, Di Castelnuovo 2006), Item 34 (BMI opposing evidence, Flegal 2013), Item 41 (two night-shift cancer papers + lighting, Czeisler; handled in the first round).
Section 3: Item 9 (two opposing-evidence papers, Grubbs 2018 and Prause & Pfaus 2015).
Section 5: Item 17 (index funds opposing evidence, Harvey & Liu 2022).
Section 6: Item 1 (multivitamins, Gaziano 2012), Item 2 (fish oil, Bhatt 2019 REDUCE-IT), Item 26 (three breakfast papers; handled in the first round).
Section 10: Item 3 (Perilloux & Kurzban 2015), Item 6 (Dargie 2015).
Section 20: Item 12 (EAT general-infant trial, Perkin 2016).
Section 29: Item 4 (Kristensen 2012), Item 9 (Stroebe 2007).

## Titles added to citations

Five citations had originally appeared in the remarks in abbreviated form (author, year, and journal only). Their titles were added when they were moved to Sources. **No titles were supplied from memory**; each was retrieved from Crossref by DOI:

| DOI | Retrieved title |
|---|---|
| 10.1097/QAD.0000000000001145 | Effectiveness and safety of oral HIV preexposure prophylaxis for all populations（AIDS, 2016） |
| 10.1001/jama.2012.14641 | Multivitamins in the Prevention of Cancer in Men（JAMA, 2012） |
| 10.1056/NEJMoa1812792 | Cardiovascular Risk Reduction with Icosapent Ethyl for Hypertriglyceridemia（NEJM, 2019） |
| 10.1007/s10508-018-1248-x | Pornography Problems Due to Moral Incongruence: An Integrative Model with a Systematic Review and Meta-Analysis（Arch Sex Behav，**Crossref records the year as 2018, not 2019 as in the original text; the year was corrected to 2018**） |
| 10.1002/sm2.58 | Viewing Sexual Stimuli Associated with Greater Sexual Responsiveness, Not Erectile Dysfunction（Sexual Medicine, 2015） |

## Checks

- Number of `- 备注：` lines containing http across the book: **0**.
- Punctuation was checked after removing citations; no doubled full stops, empty parentheses, or isolated “。” remained.
- `node tools/check-refs.mjs --check`: all 454 references pointed to the correct targets and had anchors; the count was unchanged.
- `sync-stats.ps1`: 600 items, 404 A-grade items, 1234 links; none of the eight statistics fields changed.
