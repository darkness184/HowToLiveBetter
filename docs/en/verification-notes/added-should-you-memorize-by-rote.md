# Added: “Should You Memorize by Rote?” · Verification Record (2026-09-21)

Task source: A reader asked whether content about “whether you should memorize by rote” had been added.

Existing coverage: Items 14 to 18 in Section 23 (added the same day in a parallel session) covered **how to study**: self-test with the book closed, spread study over several days, do not rely mainly on highlighting and rereading, mix different question types, and the lack of evidence for learning styles. None directly answered **whether to memorize**. Item 16 could also be misread: it rejects repeated input such as “rereading and copying the book,” not “memorizing.” The everyday phrase “rote memorization” mixes two different things (repeated input versus active retrieval); without distinguishing them, the question cannot be answered clearly.

Placement: One item (Item 19) was added at the end of Section 23. No item numbers shifted. The three in-section references are all in the new item and point to Items 14, 15, and 16. The diff of the cross-reference table shows only these three added rows; none were displaced.

## Section 23, Item 19

| Paper | Checked | Figures |
|---|---|---|
| Pan SC, Rickard TC (2018). Transfer of test-enhanced learning: Meta-analytic review and synthesis. Psychological Bulletin 144(7):710-756. <https://doi.org/10.1037/bul0000151> (full abstract obtained from Europe PMC, PMID 29733621) | Yes | 67 published and unpublished papers, 122 experiments, 192 transfer effect sizes, N=10382; versus a control that “restudied but was not tested,” the random-effects model found d=0.40 (95% CI 0.31–0.50). Transfer was strongest across test formats, to application and reasoning questions, medical-diagnosis questions, and cues involving mediating and related words; it was weakest for reordered stimulus-response items, material seen during initial study but not tested, and example problems. Moderators included consistency of response format, elaborative retrieval practice, and initial-test performance. After publication-bias adjustments using PET-PEESE and several selection models, the effect sizes of the moderators changed little, but the intercept prediction dropped substantially, “often indicating no positive transfer when none of the above moderators are present.” |

Grade A: a meta-analysis, with effect size and confidence interval verifiable word for word, and its own publication-bias adjustment. Benefit magnitude “medium,” measured as time: it does not save time, but improves what can be achieved in the same amount of time, consistent with the measure used for Items 14, 15, and 16 in the same cluster. The effort label is “some”: the practice method changes, but the amount of study does not increase.

The evidence supports **retrieving information in the form in which it will later be used**, not a binary choice between memorizing and not memorizing. The reduction in the intercept prediction must be stated in the benefit field: it is direct evidence that transfer may be zero when material is memorized in its original form and practice does not match the test. Removing it would make the item sound as if “anything memorized can be applied.”

**Title revised once (same day):** The draft read “「要不要死记硬背」问错了：该背的照背，但要按将来用的形式背.” The user immediately pointed out that this answered the person asking, rather than advising the reader: the reader does not have that question, so “asked the wrong question” has no referent. The item format already requires a recommendation title beginning with an action verb. It was changed to “要背的内容按将来的用法出题考自己，别原样背一遍就算完”. The ending of the plain-language text, “所以该问的不是背不背，是按什么形式背,” and the note saying that everyday “rote memorization” “deserves the criticism,” were both removed for the same reason: they addressed the person asking and added a judgment. The benefit field, evidence grade, and sources were not changed.

While revising the note, the `tools/check-refs.mjs` script caused a problem: it skips a reference in the form “第 N 条” if “法,” “办法,” “规定,” or similar wording appears in the preceding 16 Chinese characters, since that usually indicates a legal provision. The revised note said “the review that ranks it lowest, see Item 16” and “the method being discussed also needs to be spread over several days, see Item 15.” “学法” and “做法” fell within that window, so the three in-section references were silently omitted from the table; `--check` still passed because there were no references to check. The missing three rows in the comparison table revealed the issue. After changing the wording to “for the rating itself, see Item 16,” “see Item 14 for details,” and “it also needs to be spread over several days, see Item 15,” the 423 references were restored. “学法” and “做法” occur frequently in this section about study methods, so references in this section need particular care.

## Not included

This round did not find a source at the level of a meta-analysis that could be checked verbatim for the claim that “some foundational knowledge must be memorized because it supports later skills” (the role of background knowledge in comprehension, or basic facts becoming automatic to free working memory). Under the repository rules, it was better to omit it than to add a C-grade claim.

## Statistics

Whole book: 594 → 595 items; grade A 400 → 401, grade B 144 and grade C 50 unchanged; controversies 53 and TODOs 38 unchanged; links 1213 → 1214; “very high” value-for-cost 106 and “high” 272 unchanged, “general” 216 → 217. README, index.html, and tools/og.html were updated, and og.png was regenerated.
