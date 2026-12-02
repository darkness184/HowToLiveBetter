# Appendix: Section 27, Item 18 — Get an inactivated influenza vaccine during pregnancy if it is flu season

Added on 2026-10-14. Four checks: Pregnant people are at high risk of severe influenza, so this is relevant to readers; some vaccine leaflets in China previously listed pregnancy as a contraindication, so many people think they cannot be vaccinated while pregnant; the book's existing influenza-vaccine item is only Section 1, Item 20 (for people with cardiovascular disease and older adults), and does not cover pregnant people or infants younger than 6 months; the sources are original texts of randomized trials, pooled analyses, the WHO position paper, and annual China CDC guidance.

Duplicate check across the book: `grep -n 流感 book/*.md`; no existing item covers vaccination during pregnancy. The newborn items in Section 20 cover only vaccines in the national immunization program. Influenza vaccine is not part of that program, so this is not a duplicate.

## 1. WHO position paper (May 2022)
- Citation: Vaccines against influenza: WHO position paper – May 2022. Weekly Epidemiological Record, No 19, 2022, 97, 185–208. The PDF was obtained through the DSpace API at iris.who.int (`/server/api/core/bitstreams/search/byItemHandle?handle=10665/354264&filename=WER9719-eng-fre.pdf` returns a content link), then extracted word for word with pdftotext. The old iris bitstream/handle links return only the site shell.
- Hospitalization risk in pregnant people: “A systematic review14 in 2017 and a meta-analysis15 in 2019 showed that influenza during pregnancy resulted in a 7 times higher risk of hospital admission (OR 6.8, 95% CI 6–7.7) but a lower risk of admission to ICU (OR 0.6, 95% CI 0.5–0.7); it was not significantly associated with an increased risk of death (OR 1, 95% CI 0.8–1.3) compared with non-pregnant individuals.”
  - Note: The same sentence says that pregnant people with influenza **do not have a significantly higher risk of death**. The item therefore mentions hospitalization only, not that “pregnant people are more likely to die from influenza.” The China CDC guidance gives “death (OR=3.62),” and WHO gives the same figure, 3.62, for stillbirth risk, but with a different source. Since the original source for the China CDC figure could not be checked, it was not used.
- Recommendation: “Influenza vaccines are safe and effective in preventing infection in pregnant individuals, complications during the pregnancy and influenza infection in the baby in its first few months of life. Any of the currently available inactivated or recombinant seasonal influenza vaccines authorized as age-appropriate may be used, since there are demonstrated benefits over no vaccination.”
- Any stage of pregnancy: “Vaccination may be administered at any stage of pregnancy, preferably prior to the start of the influenza season. The risk of influenza infection to the mother, and thus to the fetus, is higher than that associated with the inactivated influenza vaccine, which has a wellestablished safety record.”
- Live attenuated vaccine: “Because LAIV is a live-virus vaccine and data on its administration to pregnant women and the associated maternal and fetal risks are limited, LAIV is also not recommended during pregnancy.”
- Safety record: “IIVs have been administered to pregnant women for the past 50 years. Clinical trials and observational studies in pregnant women, including studies that have looked at fetal death, spontaneous abortion and congenital malformations, have found no evidence of any IIVassociated adverse effects in either the women or their newborn babies.”

## 2. Zaman 2008, randomized trial in Bangladesh
- Citation: Zaman K et al. (2008). NEJM 359(15):1555-1564. <https://doi.org/10.1056/NEJMoa0708630> (PMID 18799552); abstract retrieved via Europe PMC REST.
- Original abstract: “In this randomized study, we assigned 340 mothers to receive either inactivated influenza vaccine (influenza-vaccine group) or the 23-valent pneumococcal polysaccharide vaccine (control group). Mothers were interviewed weekly to assess illnesses until 24 weeks after birth.”
- “Among infants of mothers who received influenza vaccine, there were fewer cases of laboratory-confirmed influenza than among infants in the control group (6 cases and 16 cases, respectively), with a vaccine effectiveness of 63% (95% confidence interval [CI], 5 to 85).”
- “Among the mothers, there was a reduction in the rate of respiratory illness with fever of 36% (95% CI, 4 to 57).”
- Infants younger than 6 months cannot be vaccinated: “Inactivated influenza vaccine is recommended for pregnant women but is not licensed for infants younger than 6 months of age.”

## 3. Madhi 2014, randomized trial in South Africa
- Citation: Madhi SA et al. (2014). NEJM 371(10):918-931. <https://doi.org/10.1056/NEJMoa1401480> (PMID 25184864). There was also a 2014 letter to the editor on the same topic (10.1056/NEJMc1412050); it is not this paper.
- “We conducted two double-blind, randomized, placebo-controlled trials of trivalent inactivated influenza vaccine (IIV3) in South Africa”
- “The attack rate for RT-PCR-confirmed influenza among both HIV-uninfected placebo recipients and their infants was 3.6%. The attack rates among HIV-uninfected IIV3 recipients and their infants were 1.8% and 1.9%, respectively, and the respective vaccine-efficacy rates were 50.4% (95% confidence interval [CI], 14.5 to 71.2) and 48.8% (95% CI, 11.6 to 70.4).”

## 4. Pooled evidence for infants: Nunes 2018 and Jarvis 2020
- Nunes MC, Madhi SA (2018). Hum Vaccin Immunother 14(3):758-766. <https://doi.org/10.1080/21645515.2017.1345385> (PMID 28708952). Both China CDC guideline editions, 2025—2026 and 2026—2027, cite this study.
  - “Four randomized control trials and 3 observational studies reported on the prevention of laboratory-confirmed influenza infection in infants <6 months old. Maternal influenza vaccination was associated with a 48% [95% confidence interval (CI): 33 to 59] reduced risk of infants having laboratory-confirmed influenza infection. Four observational studies reported on the prevention of hospitalizations associated with laboratory-confirmed influenza infection and the pool estimate was 72% (95%CI: 39% to 87%).”
- Jarvis JR et al. (2020). Vaccine 38(7):1601-1613. <https://doi.org/10.1016/j.vaccine.2019.12.056> (PMID 31932138).
  - “In a random effects meta-analysis of 2 RCTs including 5742 participants, maternal influenza vaccination was associated with an overall reduction of LCI in infants of 34% (95% confidence interval 15-50%). However, there was no effect of maternal influenza vaccination on ILI in infants ≤6 months old.”
  - The item includes this study's finding of no difference in influenza-like illness in the benefits section, so it does not report only the favorable result.

## 5. Hospitalization among pregnant people: Thompson 2019
- Citation: Thompson MG et al. (2019). Clin Infect Dis 68(9):1444-1453. <https://doi.org/10.1093/cid/ciy737> (PMID 30307490).
- “The Pregnancy Influenza Vaccine Effectiveness Network (PREVENT) consisted of public health or healthcare systems … in Australia, Canada (Alberta and Ontario), Israel, and the United States”; “pregnancies overlapped with local influenza seasons from 2010 through 2016”
- “the adjusted overall IVE was 40% (95% confidence interval = 12%-59%) against influenza-associated hospitalization during pregnancy.”
- The China CDC 2026—2027 guidance likewise says “VE against hospitalization was 40% (95%CI: 12%—59%) [79],” citing this study.

## 6. Safety
- Giles ML et al. (2019). Hum Vaccin Immunother 15(3):687-699. <https://doi.org/10.1080/21645515.2018.1540807> (PMID 30380986).
  - “After removal of duplicates and full text eligibility assessment, 40 studies remained. The aOR for PTB was 0.87 (0.78-0.96), for LBW 0.82 (0.76-0.89), congenital abnormality 1.03 (0.99-1.07), SGA 0.99 (0.94-1.04) and stillbirth 0.84 (0.65-1.08).”
  - This study includes miscarriage among its outcomes (fetal death includes spontaneous abortion), but the abstract does not give a pooled figure for miscarriage, so Donahue 2019 is cited separately.
- Donahue JG et al. (2019). Vaccine 37(44):6673-6681. <https://doi.org/10.1016/j.vaccine.2019.09.035> (PMID 31540812).
  - “We conducted a case-control study over three influenza seasons (2012-13, 2013-14, 2014-15) in the Vaccine Safety Datalink (VSD).”
  - “Among 627 matched pairs vaccinated in the previous season, no association was found between vaccination in the 1-28 day risk window and SAB (adjusted odds ratio (aOR) 0.9; 95% confidence interval (CI) 0.6-1.5).”
  - “These findings lend support to current recommendations for influenza vaccination at any time during pregnancy, including the first trimester.”
- Counter-evidence: Donahue JG et al. (2017). Vaccine 35(40):5314-5322. <https://doi.org/10.1016/j.vaccine.2017.06.069> (PMID 28917295).
  - “The overall adjusted odds ratio (aOR) was 2.0 (95% CI, 1.1-3.6) for vaccine receipt in the 28-day exposure window”
  - “Among women who received pH1N1-containing vaccine in the previous influenza season, the aOR in the 1-28days was 7.7 (95% CI 2.2-27.3); the aOR was 1.3 (95% CI 0.7-2.7) among women not vaccinated in the previous season.”
  - “This study does not and cannot establish a causal relationship between repeated influenza vaccination and SAB, but further research is warranted.”
  - The 2019 paper opens by saying it responds to this finding: “A recent study reported an association between inactivated influenza vaccine (IIV) and spontaneous abortion (SAB), but only among women who had also been vaccinated in the previous influenza season.” The item is therefore marked “controversial”: its note first describes the 2017 signal, then says the follow-up did not reproduce it.

## 7. China CDC, *Technical guidelines for influenza vaccination in China (2026—2027)*
- Release page: <https://www.chinacdc.cn/jkyj/mygh02/jswj2026/202609/t20260902_1839739.html> (2026-09-02; retrieved with headless Chrome). Full PDF: <https://www.chinacdc.cn/jkyj/mygh02/jswj2026/202609/P020260902609797521311.pdf> (39 pages; pdftotext can extract the Chinese text word for word). The 2025—2026 edition (<https://www.chinacdc.cn/jkts/202511/t20251103_313229.html>) was also checked; its wording about pregnant people is largely the same. The item cites the current 2026—2027 edition.
- Priority groups: “（八）孕妇：世界卫生组织、部分国家和地区已将孕妇列为建议优先接种的人群。目前我国已有多款疫苗说明书不再将孕妇作为禁忌人群，且"建议与医生共同进行获益/风险评估后决定"。……本指南建议孕妇可接种疫苗说明书中未把孕妇列为接种禁忌的流感疫苗。”
  - “Several” vaccines no longer list pregnancy as a contraindication, which means some leaflets still do. That is why the cost and note say to “choose a vaccine whose leaflet does not list pregnancy as a contraindication.”
- Any stage of pregnancy: “孕妇在孕期的任何阶段接种流感疫苗均可以为 6 月龄以下婴儿提供保护，孕晚期接种效果更好。” The following figures appear in the guidance: “美国一项病例对照研究结果显示，母亲孕晚期接种针对婴儿流感相关住院的 VE 为 52%（95%CI:30%—68%），孕早期或孕中期接种 VE 为 17%（95%CI:-15%—40%）”. The original U.S. study could not be obtained, so the item says only that vaccination is more effective in late pregnancy and does not include these two figures.
- Live attenuated vaccine: “以下人群禁止接种 LAIV：……④孕妇”; “LAIV3 适用于 3—17 岁人群，每剂次 0.2 mL”; “LAIV 的接种采用鼻内喷雾法，严禁注射。”
- Timing: “通常在 11 月份左右进入冬春季流感流行季，建议在 9—10 月完成接种；即使此时间段内未完成接种，整个流行季也都可以接种。”
- Family members of infants: The priority group includes “（六）6 月龄以下婴儿的家庭成员和看护人员”. Vaccines are approved for “people aged 6 months and older”, so the note says children under 6 months cannot be vaccinated.
- The guidance also says vaccination during pregnancy is associated with lower risks of preeclampsia, miscarriage, and fetal death (HR 0.76, 0.61, 0.50, etc.). These figures come from observational studies whose original texts were not obtained, so they are not used in the item.

## Evidence grade and benefit magnitude
- Evidence grade A: Two randomized trials (Zaman and Madhi) plus pooled analyses provide specific figures. The item is marked “controversial” because of Donahue 2017's miscarriage signal; both the counter-evidence and later follow-up are included in the note.
- Benefit magnitude “large”: The metric is mortality (including health outcomes). This item has no mortality figures; its endpoints are laboratory-confirmed influenza and hospitalization due to influenza. These are health outcomes, not surrogate measures. Applying the thresholds mechanically: confirmed influenza in infants fell by 48% (pooled analysis) to 63% (trial); influenza-related hospitalization in infants fell by 72%; and influenza-related hospitalization in pregnant people fell by 40%. All are ≥20%, so the magnitude is “large.” This matches Section 1, Item 20 in metric and tier. The conservative estimate is Jarvis's 34% pooled result from two trials, which is still ≥20%.
- Beneficiaries: Tier ①, you; and Tier ②, your child.

## Sources not used
- The CDC page on influenza vaccination during pregnancy was not retrieved separately: the WHO and China CDC guidance already provided the same information in verifiable original texts.
- The China CDC guidance's figure for influenza-related “death (OR=3.62)” conflicts with the WHO original, which reports a non-significant death OR of 1. Its source could not be verified, so it was not used.
