# Handling the Pending Verification List: Sections 5, 6, and 7 (2026-10-14)

Covers Sections 5, 6, and 7 of `docs/核实记录/全书审校待核清单-2026-10-14.md`, as well as the entries for Sections 5 and 7 under “Newly reported during re-review.”

## Section 5

### Item 9: Plain-language summary says “clearly disproportionate”
- Check: 民法典第十九条、第一百四十五条 (already in the Sources field; reproduced by the Supreme People’s Procuratorate <https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml>).
- Original text: “与其年龄、智力相适应的民事法律行为” (“civil juristic acts compatible with their age and intelligence”); it does not say “clearly.”
- Action: Correct it to match the original text and remove “clearly” from the plain-language summary.

### Item 22: Plain-language summary says “will be fined”
- Check: 消费者权益保护法实施条例 <https://www.gov.cn/zhengce/zhengceku/202403/content_6940159.htm>
- Original text, Article 50, second paragraph: “经营者违反本条例第二十二条规定的，由有关行政部门责令改正，可以根据情节单处或者并处警告、没收违法所得、处以违法所得1倍以上10倍以下的罚款，没有违法所得的，处以50万元以下的罚款”.
- Action: Correct it to match the original text. Change the plain-language summary to “may be fined”; add the original text of Article 50, second paragraph, to the Sources field, which previously cited only “Article 50 penalty.”

### Item 10: Title says “Anyone asking for a verification code is a scammer”; note says “the child’s concealment is a contributing cause”
- Check: 泉州市反诈骗中心原文（福建省公安厅转载）<http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/202510/t20251028_7026836.htm>
- Original text: The first scam type describes its core tactic as “索要家长银行卡、密码、短信验证码（这些是 “钱袋子钥匙”，绝对不能给！）”; prevention advice for the third type says “被骗后别隐瞒，立刻告诉家长、报警，能减少损失。”; the fifth type says “真警察、律师绝不会在网上联系未成年人调查，更不会要家长手机操作！” The original does not make a blanket statement such as “anyone … is a scammer,” nor does it say that “concealing it is a contributing cause.”
- Action: Verify the sentence about verification codes and add it to the Benefits field. Add “online” to the title to narrow it to the scenarios in the six types of scams covered by the source (“Teach children this rule: anyone online who asks them to …”). Remove the sentence about “a contributing cause” from the note and replace it with the source’s advice: “If you are scammed, don’t hide it; tell your parents and report it to the police immediately.” Also clarify that “anyone online” is the author’s summary to make the advice easy to remember.

### Item 14: Plain-language summary says “boiling won’t remove the bad smell or cloudiness,” but this appears only in the note
- Check: 杭州通报（新华网）<http://www.news.cn/20250723/1be62dac3b0b4461a643791ff552e93d/c.html>; 重庆市市场监管局提示 <https://scjgj.cq.gov.cn/bkzs/spbk/202210/t20221025_11222964.html>
- Original text: The Hangzhou notice discusses the source of thioethers and accountability, but does not say “boiling cannot remove it” or “stop drinking it.” The Chongqing advisory’s “stop drinking immediately” refers to bottled water.
- Action: Remove this sentence from the plain-language summary. Before the note’s sentences “Boiling only kills microorganisms … don’t expect a few extra minutes of boiling to mask it,” add: “The following is the author’s advice; the official notices do not say this.”

### Item 15: Note says “retail investors account for 90% of Shanghai Stock Exchange trading volume”
- Check: An, Lou, and Shi working paper <https://personal.lse.ac.uk/loud/AnLouShi.pdf> (transcribed word for word using `pdftotext`).
- Original text: “during our sample period, nearly 90% of the trading volume is contributed by retail accounts”; in the paragraph on Table 1: “retail investors, in contrast, contribute 87% of daily volume”.
- Action: The statement is verified. Add to the note: “Table 1 of the paper reports that retail investors contribute 87% of daily trading volume.”

### Item 33: Plain-language summary says “you can’t get the consumption tax back when you resell it,” which is an inference
- Check: 消费税暂行条例 <https://www.gov.cn/zhengce/zhengceku/2008-11/14/content_1795.htm>
- Original text: Article 11: “对纳税人出口应税消费品，免征消费税” (“Taxable consumer goods exported by taxpayers are exempt from consumption tax”). The regulations provide no other refund or exemption.
- Action: Add to the Benefits field: “Article 11 of the regulations provides an exemption only for exports; it contains no provision for refunding consumption tax when an individual resells an item.” Clarify in the note that “you can’t get this tax back when you resell it” is an inference from this point.

### Item 37: Note says “setting rules in advance leads to fewer trades”
- Check: Odean 1998 (already in the Sources field) studies the disposition effect only; it did not test whether “setting rules in advance” leads to fewer trades.
- Action: Mark it as the author’s experience: “In the author’s experience, this actually leads to fewer trades; the study did not measure this.”

## Section 6

### Item 12
- The list says this was “already changed to ‘no clear harm was found’”; no further changes were made in this round.

### Item 14: Plain-language summary says “check urine color” and “drink proactively in hot weather,” but these appear only in the note
- Check: Valtin 2002 abstract (Europe PMC, PMID 12376390). The full text is on journals.physiology.org; `curl` returned 403 and headless Chrome was blocked, so the full text could not be retrieved.
- Original text: “the conclusion is limited to healthy adults in a temperate climate leading a largely sedentary existence”; “large intakes of fluid, equal to and greater than 8 x 8, are advisable for the treatment or prevention of some diseases and certainly are called for under special circumstances, such as vigorous work and exercise, especially in hot climates”. The abstract does not mention urine color, kidney stones, or reduced thirst in older people.
- Action: Add the meaning of the two quoted statements above to the Benefits field. Change the plain-language summary to: “This conclusion applies only to … healthy adults. People working in hot weather, exercising vigorously, or needing extra fluids to treat or prevent an illness should drink more proactively.” Remove references to urine color and older people. In the note, change the kidney-stone reference to a pointer to Section 16, Item 8; state that the urine-color and older-adult statements are common-sense advice not mentioned in the source.

### Item 16: Eye strain can ease; identify the things that really damage the eyes
- Check: American Academy of Ophthalmology, “Computers, Digital Devices, and Eye Strain” (2024-06-27) <https://www.aao.org/eye-health/tips-prevention/computer-usage>; 《职业病分类和目录》（国卫职健发〔2024〕39 号，国务院公报）<https://www.gov.cn/gongbao/2025/issue_11886/202502/content_7007111.html>
- Original text: AAO: “You may have heard that looking at a computer, smartphone, or other digital screen for long periods of time will permanently damage your eyes. Thankfully, this is not true.”; Catalogue: “三、职业性眼病 … 2.电光性眼炎”“六、物理因素所致职业病 … 6.激光所致眼（角膜、晶状体、视网膜）损伤”.
- Action: Add these sources to the verification record. Add the meaning of the two statements to the Benefits field and add both sources to the Sources field. Change the note’s “This statement is an ophthalmological consensus” to “This statement comes from an American Academy of Ophthalmology information page.” Remove “ultraviolet rays” from the plain-language summary, since the Benefits field supports only welding arc light and lasers; add “will not permanently damage your eyes.” The plain-language summary also mentions “acute glaucoma,” which is not supported in the Benefits field; leave it unchanged and flag it in the report.

### Item 26: Note says “the main causes of stomach ulcers are H. pylori and painkillers”
- Check: NIDDK, “Symptoms & Causes of Peptic Ulcers” (Last Reviewed September 2022) <https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes>
- Original text: “The most common causes of peptic ulcers are Helicobacter pylori (H. pylori) infection and nonsteroidal anti-inflammatory drugs (NSAIDs). Other causes of peptic ulcers are uncommon or rare.” The listed less common causes do not include an empty stomach. The source discusses peptic ulcers, not gastritis.
- Action: Add the source to the verification record. Rewrite the note to attribute the statement to NIDDK and remove “gastritis.”

### Item 32: “Most people need to save for old age” is an inference
- Action: Change the plain-language summary to: “Based on the figures above, most people need to save for old age.” Clarify in the note that this is the author’s inference from survival probabilities.

## Section 7

### Whether the Interim Measures for Social Assistance were repealed after the Social Assistance Law took effect
- Check:
  - Search interface of the National Laws and Regulations Database: 社会救助暂行办法 bbbs=ff8080816f3cbb3c016f4124babf19bb, sxx=3 (valid); 社会救助法 bbbs=016c39ca7739492cab1fe3aef22941c7, promulgated 2026-04-30 and effective 2026-07-01, sxx=3.
  - The full text of 社会救助法 (flk docx) has only Article 78 in its supplementary provisions: “本法自2026年7月1日起施行”; it has no provision repealing 社会救助暂行办法.
  - Two State Council decisions in 2026 titled 关于修改和废止部分行政法规的决定: 国令第 829 号 <https://www.gov.cn/zhengce/zhengceku/202602/content_7057148.htm> (repeals two regulations, including 乡镇煤矿管理条例); 国令第 843 号 <https://www.gov.cn/zhengce/zhengceku/202608/content_7077981.htm> (repeals three regulations, including 淮河流域水污染防治暂行条例). Neither repeals 社会救助暂行办法. A title search for “社会救助暂行办法” and “废止” in the gov.cn policy database also found no separate repeal decision.
- Conclusion: As of 2026-10-14, the Interim Measures had not been expressly repealed. Do not replace the existing quotation. Add the corresponding Social Assistance Law provisions to Items 6 and 7, and follow the Law wherever its wording differs from the Interim Measures. Items 9 and 10 do not cite the Interim Measures in either the text or Sources field, so they were not changed.
- Item-by-item comparison:
-  - Temporary assistance: 社会救助暂行办法第四十七条 (eligible people) → 社会救助法第二十九条: “对遭遇突发性、紧迫性、灾难性等困难导致基本生活暂时出现严重困难的人员……给予临时救助”; 社会救助暂行办法第四十八条 (“向乡镇人民政府、街道办事处提出”) → 社会救助法第三十七条第二款 (“向急难发生地乡镇人民政府、街道办事处提出”); 社会救助暂行办法第四十八条 (“情况紧急的，可以按照规定简化审批手续”) → 社会救助法第五十条 (“情况紧急、救助金额较小、需立即采取救助措施的，应当先行救助”).
  - Minimum living allowance: 社会救助暂行办法第九条 → 社会救助法第十八条第一款; 第十条 (standard) → 第十九条; 第十一条 (apply where household is registered; application may be made through a village or residents’ committee) → 第三十七条第一、三款; 第十二条 (“按……差额，按月发给”) → 第十八条第二款 (“可以按照……实际差额发放，也可以分档定额发放”).
- Action: Rewrite the Benefits field, cost, and plain-language summary of Item 6 based on Articles 29, 37, and 50; add the original legal provisions to the Sources field. Add the second paragraph of Article 18 to Item 7’s Benefits field; add “or a fixed amount by category” to its plain-language summary; add Articles 18 and 19 to the Social Assistance Law citations in the Sources field.

### Item 6: “Usually paid as a one-time lump sum”
- Check: 民政部、财政部《关于进一步健全完善临时救助制度的意见》（民发〔2025〕68 号, 2025-12-31）<https://www.gov.cn/zhengce/zhengceku/202601/content_7056503.htm>
- Original text: “实施“小额快救”，直接登记救助对象、事由、金额等信息，不再进行家庭经济状况核对和公示……“小额快救”办理时限一般不超过3天。”“原则上采取“一次审批、分阶段发放”的方式，定期定量发放临时救助金。”“最高档救助标准不超过当地1个月最低生活保障标准。”“除“小额快救”外……最高档救助标准不超过当地月最低生活保障标准的6倍。”
- Action: The original statement does not match the source; assistance for rigid expenditure difficulties is paid in stages. Correct it to match the source. Remove “usually paid as a one-time lump sum” from the plain-language summary and note. Replace it with: small-amount, fast-track assistance is processed within 3 days and capped at one month of the local minimum living allowance; other circumstances are capped at six months of that allowance.

### Item 8: “Ranges from tens to hundreds of yuan per month”
- Check: 国发〔2015〕52 号 <https://www.gov.cn/zhengce/zhengceku/2015-09/25/content_10181.htm>
- Original text: “残疾人两项补贴标准由省级人民政府……统筹确定，并适时调整”; no monetary range is specified.
- Action: Remove this half of the sentence because the range has no source.

### Item 19: Benefits field says “the debt is settled along with the company”; Criminal Law Article 100 is missing from Sources
- Check: 企业破产法（国务院公报）<http://www.gov.cn/gongbao/content/2006/content_413952.htm>; 刑法 1997 年文本（最高检）<https://www.spp.gov.cn/spp/fl/201802/t20180206_364975.shtml>; 刑法修正案（八）（flk docx）<https://flk.npc.gov.cn/detail?id=2c909fdd678bf17901678bf68be604a1>
- Original text: Enterprise Bankruptcy Law, Article 124: “破产人的保证人和其他连带债务人，在破产程序终结后，对债权人依照破产清算程序未受清偿的债权，依法继续承担清偿责任。” Criminal Law, Article 100: “依法受过刑事处罚的人，在入伍、就业的时候，应当如实向有关单位报告自己曾受过刑事处罚，不得隐瞒。” Article 19 of Amendment (VIII) adds a second paragraph to Article 100, concerning the exemption from the reporting obligation for minors.
- Action: “The debt is settled along with the company” is too broad. Change it to: “After bankruptcy proceedings end, the company proceeds with deregistration. However, the company’s guarantors and other jointly and severally liable debtors … remain legally responsible for repaying the debt. If the owner personally guaranteed the company’s debt, they must repay it themselves.” Add Criminal Law Article 100 and Amendment (VIII) to the Sources field. Add a sentence on the duty to report a criminal record to the Benefits field so the plain-language summary is supported.
