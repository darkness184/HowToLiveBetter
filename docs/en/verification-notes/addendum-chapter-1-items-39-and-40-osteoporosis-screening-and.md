# Addendum: Section 1, Items 39 and 40, osteoporosis screening and treatment after diagnosis

2026-10-01. A reader suggested adding “fall prevention for older adults, osteoporosis, and preparation for loss of independence, not just how to help someone after a fall.” Fall prevention is already covered in Section 1, Item 13. This addition covers only osteoporosis: who should be screened, what test to use, and what to do if it is found. The two items were added at the end of the section, not inserted in the middle, so that later item numbers would not all shift.

## How these items differ from existing ones

- Section 1, Item 13 (balance and leg strength, non-slip surfaces and grab bars at home) covers “fall less often”; Items 39 and 40 cover “whether bones can withstand a fall.” The note for Item 39 points to Item 13.
- Section 6, Item 18 (do not rely on general health-check packages to prevent disease) rejects annual packages, not individual screening tests. Bone-density testing is an individual screening test based on age and sex, so it does not conflict with that item. Section 6 was not changed (the task scope allowed changes only to book/01).
- Section 13, Item 2 (do not rush to lift an older person after a fall) and Section 13’s guidance on stabilizing fractures at the scene concern what to do after a fall; these items do not repeat them.
- The Section 6 item on vitamin D says that people who are not deficient should not take supplements. It explicitly says that people with osteoporosis should take supplements as directed by a doctor, so it does not conflict with Item 40.
- `grep -n '骨质疏松\|骨密度\|跌倒' book/*.md` found no prior item anywhere in the book on bone-density screening or osteoporosis medication.

## 1. USPSTF 2025 recommendation statement
- DOI: <https://doi.org/10.1001/jama.2024.27154> (PMID 39808425; abstract retrieved through Europe PMC)
- Original text: “The USPSTF recommends screening for osteoporosis to prevent osteoporotic fractures in women 65 years or older. (B recommendation)”; “…in postmenopausal women younger than 65 years who are at increased risk for an osteoporotic fracture as estimated by clinical risk assessment. (B recommendation)”; “…the current evidence is insufficient to assess the balance of benefits and harms of screening for osteoporosis to prevent osteoporotic fractures in men. (I statement)”
- The publication date is given only as “2025”: Europe PMC’s bibliographic record lists firstPublicationDate as 2025-02-01 (print edition). The online first-publication date could not be verified, so no month is given.

## 2. USPSTF evidence review (Kahwati 2025)
- DOI: <https://doi.org/10.1001/jama.2024.21653> (PMID 39808441); full AHRQ report PMID 39869729
- Original text: “Screening was associated with reduced hip (pooled relative risk [RR], 0.83 [95% CI, 0.73-0.93]; 3 RCTs; 42 009 participants)”; “Corresponding absolute risk differences were 5 to 6 fewer fractures per 1000 participants screened.” (The AHRQ version specifies “5 (hip) to 6 (MOF)”.)
- Original text: “Two RCTs used 2-stage screening: Fracture Risk Assessment Tool estimate with bone mineral density (BMD) testing if risk threshold exceeded.”; “No evidence evaluated screening with BMD alone or screening in men or younger women.”
- Original text (AHRQ version): “One SR estimated the risk for overdiagnosis as between 11.8 and 24.1 percent.”
- Original text (AHRQ version): “sample sizes and treatment durations may not have been adequate for the detection of rare harms such as osteonecrosis of the jaw and atypical femur fractures.”
- Trial participants: “European women (median ages, 71 to 76 years)”. The item describes them as “older European women”.
- Not included: RR 0.94 for major osteoporotic fractures, because the abstract did not specify which fracture sites were included. Including it would require an explanation, and the definition could not be verified.

## 3. SCOOP
- DOI: <https://doi.org/10.1016/S0140-6736(17)32640-5> (PMID 29254858)
- Original text: “a two-arm randomised controlled trial in women aged 70-85 years”; “12 483 eligible women were identified and participated in the trial”; “Screening did not reduce the primary outcome of incidence of all osteoporosis-related fractures (hazard ratio [HR] 0·94, 95% CI 0·85-1·03, p=0·178)”; “screening reduced the incidence of hip fractures (0·72, 0·59-0·89, p=0·002). There was no evidence of differences in mortality”

## 4. Chinese Medical Association, *原发性骨质疏松症诊疗指南(2017)* (*Guidelines for the Diagnosis and Treatment of Primary Osteoporosis*)
- URL: <https://html.rhhz.net/GUSS/html/cc825127-29a3-47c1-9a95-7a212fdcce55.htm> (full journal text; the page itself lists “DOI: 10.3969/j.issn.1674-2591.2017.05.002” and “Chinese Journal of Osteoporosis and Bone Mineral Research, 2017, 10(5): 413-443”)
- Original text, Table 5: “符合以下任何一条，建议行骨密度测定 ·女性65岁以上和男性70岁以上者 ·女性65岁以下和男性70岁以下，有一个或多个骨质疏松危险因素者 ·有脆性骨折史的成年人”
- Original text on calcaneal ultrasound: “目前主要用于骨质疏松风险人群的筛查和骨质疏松性骨折的风险评估，但还不能用于骨质疏松症的诊断和药物疗效判断”“如结果怀疑骨质疏松，应进一步行DXA测量”
- Definition of fragility fracture: “脆性骨折是指受到轻微创伤或日常活动中即发生的骨折”
- Original text, Table 10: “·发生椎体脆性骨折(临床或无症状)或髋部脆性骨折者 ·DXA骨密度(腰椎、股骨颈、全髋部或桡骨远端1/3)T-值≤-2.5，无论是否有过骨折 ·骨量低下者(骨密度：-2.5＜T-值＜-1.0)，具备以下情况之一： -发生过某些部位的脆性骨折(肱骨上段、前臂远端或骨盆) -FRAX®工具计算出未来10年髋部骨折概率≥3%或任何主要骨质疏松性骨折发生概率≥20%”
- Original text on calcium supplements: “目前尚无充分证据表明单纯补钙可以替代其他抗骨质疏松药物治疗”
- Original text on follow-up testing: “本指南仍推荐在药物首次治疗或改变治疗后每年、效果稳定后每1~2年重复骨密度测量”
- Original text on the consequences of hip fractures: “发生髋部骨折后1年之内，20%患者会死于各种并发症，约50%患者致残”
- Not obtained: the original text of the 2022 edition (Chinese Society of Osteoporosis and Bone Mineral Research, *Chinese Journal of Osteoporosis and Bone Mineral Research*, Volume 15, Issue 6, 2022). The guidelines section of the society’s website (csobmr.cma.org.cn/nlist.aspx?cids=20) does not list it. The table-of-contents pages on rhhz.net / xml-data.cn returned 403, and searches found only summaries on medical-information sites. The item therefore explicitly cites the “2017 edition” and does not rely on secondhand accounts of the 2022 edition.
TODO (to verify: whether the 2022 edition’s indications for bone-density testing and treatment are consistent with the 2017 edition; replace this source once the original text is obtained).

## 5. China osteoporosis epidemiology survey (Wang 2021)
- DOI: <https://doi.org/10.1001/jamanetworkopen.2021.21106> (PMID 34398202)
- Original text: “conducted from December 2017 to August 2018”; “The prevalence of osteoporosis among those aged 40 years or older was 5.0% (95% CI, 4.2%-5.8%) among men and 20.6% (95% CI, 19.3%-22.0%) among women.”; “Among men and women, 0.3% (95% CI, 0.0%-0.7%) and 1.4% (95% CI, 0.8%-2.0%), respectively, with osteoporosis diagnosed on the basis of bone mineral density or with fracture were receiving antiosteoporosis treatment”

## 6. Cochrane review of alendronate (Wells 2025 update)
- DOI: <https://doi.org/10.1002/14651858.CD001155.pub3> (PMID 39868546; authors according to the Europe PMC authorString: Wells GA, Hsieh SC, Peterson J, Zheng C, Kelly SE, Shea B, Tugwell P)
- Original definition of secondary prevention: “a diagnosis of osteoporosis, a history of vertebral fractures, a low bone mineral density T-score (-2.5 or lower), and 75 years old or older”. The item summarizes this group as “postmenopausal women with osteoporosis or a history of fracture”. It also includes people aged 75 and older; the item does not list each criterion separately.
- Secondary prevention, original text: “clinical vertebral fractures (24/1114 in the alendronate group versus 51/1055 in the placebo group; RR 0.45, 95% CI 0.28 to 0.73 … moderate-certainty evidence)”; “hip fractures (RR 0.49, 95% CI 0.25 to 0.96; ARR 1.0% fewer … low-certainty evidence)”
- Primary prevention, original text: “hip fractures (RR 0.76, 95% CI 0.43 to 1.32 …)”
- Original text: “Zero incidents of osteonecrosis of the jaw and atypical femoral fracture were observed.”

## 7. HORIZON trial after hip fracture (Lyles 2007)
- DOI: <https://doi.org/10.1056/NEJMoa074941> (PMID 17878149)
- Original text: “1065 patients were assigned to receive yearly intravenous zoledronic acid … and 1062 patients were assigned to receive placebo” (2127 in total); “first administered within 90 days after surgical repair of a hip fracture. All patients (mean age, 74.5 years)”; “The median follow-up was 1.9 years.”; “The rates of any new clinical fracture were 8.6% in the zoledronic acid group and 13.9% in the placebo group, a 35% risk reduction”; “101 of 1054 patients in the zoledronic acid group (9.6%) and 141 of 1057 patients in the placebo group (13.3%) died, a reduction of 28% in deaths from any cause”
- “About a 30% reduction in deaths” was removed from the plain-language summary: the result was not significant when multiple trials were combined (see the next item). It remains in the benefits section, and the note identifies the controversy.

## 8. Counterevidence: Cummings 2019 meta-analysis of overall mortality
- DOI: <https://doi.org/10.1001/jamainternmed.2019.2779> (PMID 31424486)
- Original text: “Of 38 clinical trials that included 101 642 unique participants”; “No significant association was found between all drug treatments for osteoporosis and overall mortality rate (risk ratio [RR], 0.98; 95% CI, 0.91-1.05; I2 = 0%)”; “zoledronate treatment (RR, 0.88; 95% CI, 0.68-1.13)”; “should only be recommended to reduce fracture risk”

## Not included
- National Basic Public Health Services: the list of free health-check items for adults aged 65 and older (listed individually in Section 6, Item 18) does not include bone-density testing. Therefore, the item does not say that the test is “free”. The 2017 guidelines say, “我国已经将骨密度检测项目纳入40岁以上人群常规体检内容” (“China has included bone-density testing in routine health examinations for people aged 40 and older”). This refers to recommended health-check items, not free services, and could easily be misunderstood, so it was not included.
- Test fee of “one or two hundred yuan”: no nationwide fee schedule was found. This is an estimate based on experience and would be Grade C evidence. Local price variation is already noted in the cost field.
- How to take specific medicines (on an empty stomach, remain standing for half an hour), medication prices, and insurance reimbursement: the original sources could not be verified, so these details were not included.
- Whether men should be screened: the US statement is “I”; the 2017 Chinese guidelines set the age at 70 and older. Both positions are presented in the note for Item 39, without drawing a conclusion.

## Benefit magnitude and evidence grades
- Item 39: Grade A (combined results from 3 randomized trials). Outcome: mortality (including health outcomes). Hip fracture is a hard endpoint, not a surrogate endpoint like bone density. The relative reduction is 17%, within the 10–20% range, so the magnitude is “medium”. No difference in overall mortality was found. The negative primary result and overdiagnosis are noted under “controversy”.
- Item 40: Grade A (randomized trials and a Cochrane review). Outcome: mortality (including health outcomes). Among people already diagnosed or with a history of fracture, hip fractures were reduced by about 51%, ≥20%, so the magnitude is “large”. Overall mortality: the single HORIZON trial found a 28% reduction, but the combined results of 38 trials in Cummings 2019 were not significant. The magnitude is based only on fracture reduction, not mortality.
- Cost tags: Item 39: money “low” (one test costs an estimated one or two hundred yuan), time “low”, persistence “no”. Item 40: money “low” (estimated from long-term medication costs; drug prices were not verified, so this tag is based on judgment), time “low”, persistence “some” (medication must be continued for several years).
