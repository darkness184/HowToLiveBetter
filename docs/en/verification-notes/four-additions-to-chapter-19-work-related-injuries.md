# Verification record: Four additions to Section 19 (work-related injuries)

Verification date: 2026-09-07. Section 19 grew from 6 to 10 items; the section title changed from “Layoffs and voluntary resignation” to “Layoffs, resignation, and work-related injuries”; the book grew from 318 to 322 items.

Work-related injury was the largest single gap in the book. Section 7, Item 3 mentioned that work-injury cases are eligible for legal aid, but there was no item on how to obtain recognition, the deadlines, or the amount payable. This benefit can be an order of magnitude greater than severance for layoffs, and its deadlines are stricter.

Method: retrieved the original bytes of the State Council Gazette page on gov.cn using `Invoke-WebRequest`, decoded them as GB18030, removed markup, and checked each provision against its original wording.

---

## I. Original provisions checked one by one

All sources are the full text of the Regulation on Work-Related Injury Insurance (State Council Order No. 586, revised in 2010), published in the State Council Gazette on the Chinese Government website: <https://www.gov.cn/gongbao/content/2011/content_1778064.htm>.

| Provision | Original text verified | Used in |
|---|---|---|
| Article 14 | Seven circumstances in which an injury “shall be recognized as a work-related injury.” Item (6), as revised in 2010: “在上下班途中，受到非本人主要责任的交通事故或者城市轨道交通、客运轮渡、火车事故伤害的” | Item 7 (being hit on the way to or from work can also qualify) |
| Article 15 | Three circumstances “deemed to be work-related injuries,” including “（一）在工作时间和工作岗位，突发疾病死亡或者在48小时之内经抢救无效死亡的” | Note to Item 7 |
| Article 16 | “（一）故意犯罪的；（二）醉酒或者吸毒的；（三）自残或者自杀的” are not eligible for recognition | Note to Item 7 |
| Article 17 | “所在单位应当自事故伤害发生之日或者被诊断、鉴定为职业病之日起30日内……提出工伤认定申请”; “用人单位未按前款规定提出工伤认定申请的，工伤职工或者其近亲属、工会组织在事故伤害发生之日或者被诊断、鉴定为职业病之日起1年内，可以直接向用人单位所在地统筹地区社会保险行政部门提出工伤认定申请”; “用人单位未在本条第一款规定的时限内提交工伤认定申请，在此期间发生符合本条例规定的工伤待遇等有关费用由该用人单位负担” | The two deadlines in Item 7 |
| Article 18 | Three application materials: work-injury recognition application form, evidence of the employment relationship, and medical diagnosis or occupational-disease diagnosis certificate | Cost field of Item 7 |
| Article 19 | “职工或者其近亲属认为是工伤，用人单位不认为是工伤的，由用人单位承担举证责任。” | Item 7 |
| Article 20 | “社会保险行政部门应当自受理工伤认定申请之日起60日内作出工伤认定的决定” | Source field of Item 7 |
| Articles 21 and 22 | “经治疗伤情相对稳定后存在残疾、影响劳动能力的，应当进行劳动能力鉴定”; “劳动功能障碍分为十个伤残等级，最重的为一级，最轻的为十级” | Item 9 |
| Article 36 | Grades 5 and 6: one-time disability benefits equal 18 and 16 months of the employee's own wage; if it is difficult to arrange work, monthly disability allowances equal 70% and 60% of the employee's own wage | Item 9 |
| Article 37 | Grades 7 to 10: one-time disability benefits equal 13, 11, 9, and 7 months of the employee's own wage; when the contract expires or the employee proposes termination, the insurance fund pays a one-time medical subsidy for the work injury, and the employer pays a one-time employment subsidy for disability, at rates set by provincial governments | Item 9 |
| Article 39 | “（一）丧葬补助金为6个月的统筹地区上年度职工月平均工资；（二）供养亲属抚恤金……配偶每月40%，其他亲属每人每月30%，孤寡老人或者孤儿每人每月在上述标准的基础上增加10%……（三）一次性工亡补助金标准为上一年度全国城镇居民人均可支配收入的20倍。” | Item 10 |
| Article 62 | Paragraph 2: “依照本条例规定应当参加工伤保险而未参加工伤保险的用人单位职工发生工伤的，由该用人单位按照本条例规定的工伤保险待遇项目和标准支付费用。” Paragraph 1: order the employer to enroll and pay arrears; “按日加收万分之五的滞纳金；逾期仍不缴纳的，处欠缴数额1倍以上3倍以下的罚款” | Item 8 |

## II. Not obtained / not used

| What we sought | Result | Treatment |
|---|---|---|
| The exact amount of the one-time work-death benefit for the current year | Requires the national per-capita disposable income of urban residents for 2025. The original statistical bulletin was not found in the State Council policy-document database. A gov.cn interpretation of the bulletin gives only “居民人均可支配收入比上年实际增长5.0%,” not an absolute figure; the latest-publications list on stats.gov.cn did not contain the relevant entry either. | Item 10 gives only the multiplier formula; the amount is marked TODO. |
| Materials on disputes in practice over the 48-hour provision | Many secondary commentaries were found, but no citable judgment or official interpretation was obtained. | The main text states only the wording of the provision and does not elaborate. |

## III. Accounting basis and benefit magnitude

All four items use the money scale. Benefit magnitude follows the money thresholds used since Section 8: one-time disability benefits are calculated in months of wages, and even the Grade 10 benefit is 7 months of wages; the work-death benefit is “20 times the national per-capita disposable income of urban residents in the previous year.” Both are worth tens of thousands of yuan or more, so all are rated “large.” For costs, the recognition and assessment processes themselves are free, but require filing paperwork and waiting for a decision, so time is rated “medium.” Item 8 (employer failed to enroll the worker) also has “persistence=some,” because the employer is likely to dispute the claim and the worker may need to continue through arbitration.
