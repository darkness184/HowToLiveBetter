# Change in accounting basis: Four tiers of beneficiaries · Record (2026-09-09)

Task source: after Section 13, Item 38 (coming across a fight) was completed, a reader asked, “That person on the ground has nothing to do with me and zero impact on my life—why should I help?” The question pointed to an issue with the book's overall accounting basis: the book says every item answers “what you spend and what you get in return,” with the reader as the implied subject. But for a number of items in Section 13, the “benefit” field actually gave the survival rate of the person rescued, switching the subject without saying so. The author therefore set a beneficiary standard.

## New rule

There are four beneficiary tiers, ranked from highest to lowest by “the expected chance that this benefit will eventually come back to the reader”: ① the reader; ② spouse and immediate family (parents, children, grandparents, grandchildren); ③ friends, colleagues, and other relatives—reciprocity means help given may come back later; ④ strangers—the lowest tier, but not zero: the likelihood of return is small, and because you do not know the person's character, there is also a risk of being falsely accused, betrayed, or retaliated against. Benefits from different tiers are not combined. When writing about tier ④, include both its risks and its benefits. The beneficiary tier does not change the benefit magnitude (which is still mechanically determined from the item's “Benefit” field); it affects whether the item is worth its cost, and should be stated in the note. The rule was also added to CLAUDE.md (a new “Who benefits? (beneficiary standard)” section, including a three-step format for items involving other people) and README (two paragraphs after “How to read this book”). It was synchronized in two places in index.html: the <noscript> fallback (visible only when JavaScript is disabled or to crawlers) and the visible subtitle in doc-head. The first update changed only the noscript section; the author said, “On the page I can only see ‘Every item answers two questions’,” so doc-head was updated too. By convention, the doc-head sentence does not include numbers.

The first version said “count only yourself and immediate family; friends, colleagues, and strangers do not count at all.” This misread the author's words and was corrected the same day to the four tiers above. Traces of the misreading were removed from CLAUDE.md, README, index.html, the introduction to Section 13, and the notes to Items 2 and 15. During the misunderstanding, the title of Item 38 had lost “call 110”; it was restored this round as “Move to a safe distance before calling 110 if you want to report the fight.” The note's sentence “You are protecting the person on the ground, not yourself” was rewritten as “This falls in the lowest beneficiary tier; you can decide whether this use of your time is worthwhile.”

## Whole-book audit results

Searching all 471 item titles for “someone | other people | another person | stranger | bystander | passerby | other party | colleague | friend | neighbor | intervene heroically | help | people around you” returned 37 matches. After reviewing them one by one, only 9 needed changes:

- Most matched items already concerned self-interest: their main purpose was to prevent the reader from being penalized or scammed (do not take covert photos, lend your ID card, carry items for strangers, accept candy from strangers, run programs on someone else's device, leave if someone at a venue offers you something, etc.). None were changed.
- Items about children (car seats, window locks, children near water), as well as items in the elder care, parenting, and pregnancy sections, benefit children and parents and already fall into the second tier. No changes were needed.
- Section 13, Item 40 (money after being injured while helping someone) calculates how the reader can recover money after being injured; it is a self-interest item and was not changed.

The 9 changes:

| Location | Change |
|---|---|
| Section 13 introduction | Added the beneficiary standard: the main focus is the reader and their spouse or immediate family; friends and colleagues come next; helping strangers is not zero-benefit but is the lowest tier and carries risks of false accusations and being drawn into a case |
| Section 13, Item 1 (CPR) | Rewrote the start of the plain-language summary as “The person you are most likely to perform CPR on is a family member”; added the proportion of cases occurring at home to the benefit field |
| Section 13, Item 2 (someone collapsed; an older person has fallen) | Note clarifies that this assessment is primarily for the reader's own older family member; with a stranger, what remains is the liability protection and “do not move them unnecessarily” |
| Section 13, Item 15 (seizure) | Note clarifies that the main scenario is a family member with epilepsy; doing the same for a stranger lowers the benefit tier but does not create liability |
| Section 13, Item 16 (low blood sugar) | Note clarifies that the default person is the reader or a family member with diabetes |
| Section 13, Item 17 (electric shock) | Note states that “cut power before touching the person” is a purely self-protective rule |
| Section 13, Item 26 (drowning) | Note says “do not enter the water” is a self-protective rule and that the person who needs rescuing is most likely the reader's own child |
| Section 13, Item 27 (choking) | Note clarifies that this most often happens at the reader's own dinner table |
| Section 13, Item 38 (coming across a fight) | Title changed to “Step away and leave …; if you want to report it, move to a safe distance and call 110.” Reporting is optional in the main text and left to the reader's judgment; the note says the benefit of reporting falls in the lowest tier. |
| Section 8, Item 14 (a person nearby makes threats) | Note clarifies that the calculation concerns a cohabiting spouse, parent, or child, and that the legal right to arrange medical care is limited to close relatives |

## Additional verification

The proportion of cardiac arrests occurring at home was added from the same paper already cited; the figure was newly retrieved this round: Zheng J et al. (2023), BASIC-OHCA registry, *The Lancet Public Health*, <https://doi.org/10.1016/S2468-2667(23)00173-1> — among 38,227 cases of non-traumatic out-of-hospital cardiac arrest, “30 282 (79.2%) had a cardiac arrest at home”; in the same paper, “7121 (20.3%) received bystander cardiopulmonary resuscitation” and “441 (1.2%) of 38 227 survived.” The PubMed page returned only a cookie notice this time; the figures were verified in the abstractText returned by the Europe PMC REST API.

## Not done

No “beneficiary” filter was added to the items (that would require changing the cost-tag format and the parsing and filter panel in index.html), and no items were deleted: even the lowest of the four tiers is not zero benefit, so there is no basis to delete an item. The number of items and all statistics are unchanged: 471 items; A 299 / B 123 / C 49; cost-effectiveness tiers: very high 83 / high 236 / general 152.
