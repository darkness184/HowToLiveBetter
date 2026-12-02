# Population-tagging rules (issue #122)

In issue #122, a reader suggested filtering entries by life stage: people who have not had children could skip entries about children for now; people under 35 could skip screenings that only start at age 35. The search page therefore added “My situation” to the sidebar. Readers select the groups they belong to, and entries useful only to other groups are hidden. If none apply, select “None of the above.” Entries are tagged using the `人群=` field at the end of the cost-tag comment.

## Format

```
<!-- 成本标签: 钱=0 时间=少 毅力=否 收益=大 口径=死亡率 人群=婴幼儿,孩子 -->
```

- Add it after `口径=…` and before ` -->`, with one ASCII space before it. Do not change a single character in any other field.
- A comma `,` means “or”: the entry appears if the reader matches any one of the listed groups.
- A plus sign `+` means “and”: `女性+60岁` means the entry appears only if both conditions apply. Use ASCII commas and plus signs, with no spaces.
- **Entries without `人群=` are shown to everyone. The vast majority of entries do not need it.**

## Only these 7 values are allowed; do not make up new ones

| Value | Meaning (as shown when readers select it) |
|---|---|
| 怀孕 | The reader or their partner is pregnant, trying to conceive, within one year after giving birth, or breastfeeding |
| 婴幼儿 | There is a child under 3 years old in the household |
| 孩子 | There is a child aged 3 to 18 in the household |
| 老人 | The reader has an older family member to care for (parent or grandparent) |
| 35岁 | The reader is 35 or older |
| 60岁 | The reader is 60 or older |
| 女性 | The reader is a woman |

On the search page, readers who select `60岁` are automatically treated as also having selected `35岁`.

## When to add a tag

Criterion: **Readers outside this group would get no use from following the advice now and do not need to know about it in advance.** If unsure, do not add a tag—the cost of hiding the wrong entry (a reader missing something they should see) is much greater than showing an extra entry.

- Add a tag if the recommended action applies only to a certain group. Examples: “After age 35, get a fasting blood glucose test if you are overweight” → `35岁`; “If you have a child at home, install window restrictors on windows and balconies” → `婴幼儿,孩子`; “Get the first dose of hepatitis B vaccine within 24 hours of birth” → `婴幼儿,怀孕` (expectant parents need to know in advance); “Around menopause, see a gynecology specialist to assess hormone therapy for hot flashes and night sweats” → `女性+35岁`.
- Follow the starting age stated in the entry’s Benefits field or title: for starting ages of 40, 45, or 50, use `35岁`; for 60 or 65, use `60岁`. Do not add an age tag when the threshold is below 35.
- For advice related to older adults that may be carried out either by their adult children or by the older adults themselves, use `老人,60岁`.
- Add `怀孕` to newborn and infant entries that expectant parents need to know about in advance.
- For entries that cover children on both sides of age 3 (for example, car seats for children under 4), use `婴幼儿,孩子`.
- Add `女性` only for advice about female-specific health (gynecology, breasts, cervix, or pregnancy itself). For advice specifically about pregnancy, `怀孕` is enough; do not also add `女性` (partners need to see it too).

## When not to add a tag

- Decisions to make beforehand: whether to marry (Section 10) and whether having children is worthwhile (Section 18) are cost-benefit questions for people who have not yet entered that life stage, so do not add a tag. Folic acid is different: start taking it when trying to conceive, so use `怀孕`.
- Things to arrange in advance for your own future (appointed guardianship, a will, or a personal pension) are also relevant to younger people, so do not add a tag.
- Do not tag first aid that applies regardless of group (CPR or the Heimlich maneuver). For first-aid techniques only for infants (back blows for choking in children under 1), use `婴幼儿,怀孕`.
- Situations such as men-only issues, students, disability, chronic illness, unemployment, or starting a company **do not have corresponding values**. Do not add a tag or force-fit one.
- As a rule, do not tag entries about legal red lines (such as Sections 9 and 11), unless the entry itself applies only to a particular group (for example, the adoption issue only parents may face: use `婴幼儿,孩子,怀孕`).

## First batch of tags (2026-10-12)

Six sub-agents tagged entries in parallel by section, deciding after reading each title, plain-language summary, Benefits field, and notes. A total of 81 entries were tagged. During review, the main task added `怀孕` to Section 1, entry 10 (car seats), because a child needs one on the trip home after leaving the hospital:

- Section 1, 13 entries: blood glucose screening starting at age 35, child car seats, window restrictors, balance exercises for older adults, HPV, breast cancer, cervical cancer, colorectal cancer, shingles, pneumococcal disease, low-dose CT, bone-density testing, and osteoporosis medication.
- Section 2, entry 43 (menopausal hormone therapy); Section 3, entry 25 (menstrual pain); Section 5, entries 9 and 10 (refunds for children's purchases and teaching children to avoid scams); Section 9, entry 20 (legal adoption).
- Section 13, entry 10 (chronic subdural hematoma in older adults), and entries 43 and 44 (infant choking and infant CPR).
- Section 17, entries 3–6, 9, and 10; all 14 entries in Section 20; all 17 entries in Section 27; all 18 entries in Section 30.
- Section 33, entries 8 and 14 (rehabilitation assistance for children with disabilities and school admission); Section 34, entries 2, 4, and 5 (fever medicine for children, combination cold medicines for children under 2, and ibuprofen after 20 weeks of pregnancy).

Boundary cases considered but left untagged (when unsure, do not tag):

- Section 1, entry 20, influenza vaccine: the A-grade evidence applies to people with cardiovascular disease, regardless of age; chronic illness has no corresponding value.
- Section 17, entries 1 and 2, appointed guardianship and wills: arrangements for your own future. Entry 7, long-term care insurance, has no age threshold. Entry 8, pressure sores, applies to people who are bedridden, who are not necessarily older adults.
- All of Section 18: it is about weighing the decision before deciding whether to have children.
- Section 23, entries 1–6 (whether people under 16 can work, and whether to study or work): the reader may be the child in question, and tagging it `孩子` would hide it from them.
- Section 29, entry 7 (telling children after a parent dies): this is often done by grandparents or relatives who take over the caregiving, and they may not select `孩子`.
- Section 34, entry 3 (people at high risk of stomach bleeding from ibuprofen): being 60 or older is only one of several alternative risk factors.
- Section 13, entry 42 (after sexual assault), and Section 8, entry 43 (domestic violence): victims are not necessarily women.
- Section 30, entries 6, 9, and 12 (consequences of myopia, products claiming to cure myopia, and pupil-dilating eye exams) are tagged `孩子`, though adults with myopia may also want to see them. These are the three most borderline cases; remove the tag if readers object.
