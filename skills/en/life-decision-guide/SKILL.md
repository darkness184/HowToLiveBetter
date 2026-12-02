---
name: life-decision-guide
description: Use the text of The High-Value Life Guide (github.com/darkness184/HowToLiveBetter) to answer practical life decisions: whether to do something, whether it is worth it, what to choose, what to do first in an emergency, what benefits can be claimed, and whether an action is legal. Find relevant entries first, then rank them by cost (money/time/effort), benefit size, and evidence grade A/B/C. Cite every entry by section and item number.
---

# Life decisions: look it up in The High-Value Life Guide first

## What this skill does

When someone asks what to do about a specific life situation, first find the relevant entries in *The High-Value Life Guide*, then rank them using the book’s cost-benefit method.

**If you cannot find it, do not claim the book says it.** Every figure, legal provision, and conclusion in the answer must point to an entry in the book. If it does not, say the book does not cover it. You may offer general knowledge, but label it as such. Do not invent figures, DOIs, or legal article numbers from memory.

The book measures four kinds of returns: lifespan, time and energy, money, and personal freedom. **Keep the four separate; do not convert one into another.** A 12% reduction in overall mortality and saving 500 yuan a year are not directly comparable.

## Step 0: Check whether to stop and act immediately

- **A medical emergency is happening now** (someone has collapsed and is not breathing, severe bleeding, fire, drowning, electric shock, poisoning, or symptoms of stroke or heart attack): first say to call 120 or 119 and give the immediate first action. The source is Section 13. Do not start with cost-effectiveness.
- **The user mentions suicidal thoughts or says they cannot go on**: first provide China’s national psychological support hotline, 12356. Then use the relevant entries in Sections 1 and 29. Do not analyze or judge their motives.
- **A legal process is already underway** (the person has been summoned, detained, or sued): first point to the relevant entry in Section 8. Explain that the book gives general guidance and that a lawyer should advise on the individual case.
- For other situations, follow the steps below.

## Step 1: Get the book text

**Local copy**: If the current directory or a parent directory contains `docs/en/README.md` and `book/en/01-avoiding-early-death.md`, read the English edition there. The Chinese source in `book/cn/` governs if a translation differs.

**Remote copy**: If the files are not available locally, fetch the repository. A shallow clone is simplest and lets you use all the commands below:

```bash
git clone --depth 1 https://github.com/darkness184/HowToLiveBetter.git "${TMPDIR:-/tmp}/hltb"
```

If Git is unavailable, fetch a file directly:

```bash
curl -fsSL --compressed "https://raw.githubusercontent.com/darkness184/HowToLiveBetter/main/book/en/02-long-term-health.md"
```

If neither method works, say you cannot access the book. Do not summarize it from memory.

## Step 2: Find the relevant section

Start with 1 to 3 chapters. In `docs/en/README.md`, find the table of questions the book aims to answer. Each row describes a chapter and links to its file in `book/en/`. Match the user's question to those descriptions.

Long-form guides are listed in `docs/en/README.md` and stored beside it.

## Step 3: Find the entries

The largest section file is about 110 KB. Do not read the entire file; search for keywords. Use Grep / Read tools if available, or shell commands:

```bash
grep -rn '^### ' book/en/ | grep -E 'keyword1|keyword2'
grep -rn -B2 -A8 'keyword' book/en/08-legal-and-financial-safety.md
sed -n '/^### 16\. /,/^### 17\. /p' book/en/08-legal-and-financial-safety.md
```

**Read each matching entry in full**, especially the “Notes” field, where the book explains who an item applies to, disputes, and exceptions. Reading only the title can hide important conditions.

An entry looks like this:

```markdown
### 5. Replace table salt with lower-sodium salt (potassium salt)
<!-- 成本标签: 钱=少 时间=少 毅力=否 收益=中 口径=死亡率 -->
- Cost: A few yuan more per bag
- In plain language: ...the chance of dying was about 12% lower...
- Benefit: Stroke fell 14%, cardiovascular events fell 13%, overall mortality fell 12%
- Evidence grade: A
- Sources: Neal B, et al. (2021). NEJM. https://doi.org/10.1056/NEJMoa2105675
- Notes: Contested. Do not use if you have impaired kidney function or take potassium-sparing diuretics. ...
```

The machine-readable tags stay in Chinese in every edition. In order, the keys in the example mean money, time, persistence, benefit size, and measure. The optional `人群=` tag identifies audiences such as pregnancy, infant or toddler, school-age child, older adult, age 35+, age 60+, and woman. Commas mean “or” and plus signs mean “and.” Do not recommend an entry when the user clearly does not belong to any of its listed groups.

## Step 4: Rank the entries

Use the book’s algorithm rather than guessing:

1. The authoritative rating algorithm is in the root `index.html`. Extract its two relevant lines and calculate from them rather than relying on memory:

   ```bash
   grep -n 'COST_W = \|e\.ratio = ' index.html
   ```

   The first line gives the weights for the three cost dimensions. Add the money, time, and persistence weights to get the cost score. The second line shows how benefit size and cost score map to “very high / high / general.”
2. If you fetched only the text files and do not have `index.html`, do not assign a value-for-money tier. List the benefit size and all three cost tags exactly as written so the user can weigh them.
3. Rank by value-for-money tier first. Within a tier, rank evidence A > B > C, then how closely the entry fits the user’s circumstances.
4. **Do not rank entries with different measures against each other.** Rank money-related entries separately from lifespan-related entries.
5. “General” does not mean “not worth doing”; it means the user must decide whether the cost is worthwhile. The value-for-money tier is the author’s judgment and is evidence grade C. It is separate from the evidence grade.

## Step 5: Write the answer

After ranking, use this structure:

1. **One-sentence conclusion**: Is it worth doing? Should the user do it? What is the first step?
2. **Do these first**: 3 to 7 items, in the order above. Use 1 to 3 lines per item: action (start with a verb), cost, return, evidence grade, and source in the form “Section 8, item 17 (loans and guarantees).” The words in parentheses must come from the entry title so the user can find it.
3. **Avoid / not necessary**: List items the book says are not worthwhile or for which it gives contrary evidence.
4. **Not covered by the book**: Say so plainly. Do not present general knowledge as if it came from the book.
5. If useful, add a follow-up point: when to review the decision or what signal should change it.

Follow these rules when writing:

- **Say who benefits.** The book ranks beneficiaries by how likely the return is to come back to the reader: (1) the reader; (2) their spouse and direct family; (3) friends, coworkers, and other relatives; (4) strangers. For actions involving strangers—rescuing someone, guaranteeing a loan, or transferring money—explain both the possible benefit and the risks: being blamed, drawn into a case, or retaliated against. Do not describe only the benefit, and do not say to ignore every stranger.
- **When the law supports the reader, include the cost of the process.** An outcome without the process makes the chance of winning look like a benefit. State whether a lawsuit is needed and the statutory review period (up to 6 months for an ordinary first-instance procedure, extendable; 3 months for a simplified procedure). Also say who pays attorney fees: they are not court costs, and the rule that the losing party pays court costs does not cover them.
- **Copy figures from the entry without changing them.** Keep confidence intervals, populations, and years. Explain terms such as HR, RR, and OR in plain language beside the original value; do not remove the original. Do not add figures, symptoms, or explanations of mechanisms that are absent from the entry.
- **Use plain language.** Write so an adult without specialist training can understand it on the first read. Explain technical terms in everyday language when they appear. Translate legal provisions into practical consequences and actions. Preserve the source links so readers can verify them.
- **Stay measured.** Do not preach or use exclamation marks. The Chinese source is written in simplified Chinese; this English translation uses English. If the user chooses not to follow a recommendation, do not keep pressuring them.
- **Policies change.** For amounts, deadlines, and lists in Sections 7, 19, 21, 24, 31, and 32, include the date stated in the book and remind the user to verify the current rule with an official source.
- For entries marked “Contested,” mention the opposing evidence too. Do not present items marked “TODO / needs verification” as established conclusions.
- Do not cite secondhand sources such as Zhihu, WeChat public accounts, Sohu, or similar sites. Use only links already listed in the entry’s “Sources” field.

## Boundaries

The book gives general guidance; it does not replace a doctor, lawyer, or accountant. For a specific medical condition, legal case, or tax matter, use the book to identify a direction and the right professional to consult. Do not make a professional judgment on their behalf. Do not give personalized investment advice.

The book’s views and value-for-money ratings are the author’s judgments. If a user disagrees with an item, present the book’s evidence and leave it at that; do not argue.
