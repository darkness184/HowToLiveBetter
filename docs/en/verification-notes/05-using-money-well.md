# Section 5 Source Verification Record

Note: WebFetch returned 403 for all direct publisher pages (Wiley / AEA / Science / OUP / spglobal). Journal papers were therefore verified through three routes: ① Crossref API (api.crossref.org/works/<DOI>) to check title, authors, journal, year, volume, issue, and pages; ② original PDF files hosted on authors' or universities' websites, with figures checked in extracted text using pdftotext; ③ EconPapers abstract pages. “Confirmed” below means that the title/authors/year match the DOI and the cited figures were found in the original text.

## 1. Automatic renewal
- URL：<https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2025/art_4b47c79b8d994a42bba4835997688faa.html>
- Confirmed: “Measures for the Supervision and Administration of Online Transactions,” State Administration for Market Regulation Order No. 37 (promulgated 2021-03-15), amended by Order No. 101 (2025-03-18), effective 2021-05-01.
- Original text: Article 18: “Where online transaction operators provide services through automatic extensions, automatic renewals, or similar methods, they shall, before consumers accept the service and before the dates of automatic extension or renewal, draw consumers’ attention in a prominent manner, and allow consumers to choose independently. … During the service period, they shall provide consumers with a prominent and convenient option to cancel or change the service at any time, and shall not charge unreasonable fees.”

## 2. Lottery
- URL：<http://m.mof.gov.cn/czxw/201511/t20151113_1560814.htm>
- Confirmed: “Notice on Regulating and Strengthening Management of the Proportions of Lottery Funds,” Caizong [2015] No. 94, dated 2015-10-21, effective from 2016-01-01.
- Original text: The prize proportion “shall not be lower than 50%” for lotto and number-draw lotteries; “shall not be lower than 73%” for sports betting lotteries; and “shall not be lower than 65%” for instant-win, video, and Keno lotteries.
- URL：<http://zhs.mof.gov.cn/zhengcefabu/202508/t20250828_3970977.htm>
- Confirmed: “Ministry of Finance of the People’s Republic of China Announcement No. 8 of 2025.”
- Original text: “National lottery sales totaled 6234.86 hundred-million yuan” and “a total of 1610.31 hundred-million yuan in lottery public welfare funds was raised in 2024.”
- URL：<https://mzj.nc.gov.cn/ncsmzj/flcp/202111/5dccc1a5da89434e94a62f8ea0e5887e.shtml>（南昌市民政局转载，财政部批准的游戏规则）
- Confirmed: “China Welfare Lottery Double Colour Ball Game Rules.”
- Original text: Article 14: “For Double Colour Ball, 51%, 13% and 36% of sales for the current period shall be allocated respectively to prize money, lottery issuance fees, and lottery public welfare funds.”
- Note: The expected return of 0.51 yuan per yuan and expected loss of 49% are calculated directly from the 51% figure.

## 3. Credit card minimum payments
- URL：<https://xining.pbc.gov.cn/zhengwugongkai/4081330/4406346/4693549/4159909/index.html>（人民银行西宁中心支行政务公开页，转发总行文件）
- Confirmed: “Notice of the People’s Bank of China on Promoting Market-Oriented Reform of Credit Card Overdraft Interest Rates,” Yinfa [2020] No. 327, dated 2020-12-31.
- Original text: “Credit card overdraft interest rates shall be determined through independent negotiation between the card-issuing institution and the cardholder”; “management of the upper and lower limits on credit card overdraft interest rates is abolished (that is, the upper limit is a daily rate of 0.05%, and the lower limit is 0.7 times a daily rate of 0.05%)”; and “when disclosing credit card overdraft interest rates, the annualized interest rate shall be displayed prominently; the daily rate, daily repayment amount, etc. shall not be displayed alone.”
- Note: 18.25% = 0.05% × 365; this is simple interest and is calculated in this section. The original page for Yinfa [2016] No. 111, <https://www.pbc.gov.cn/tiaofasi/144941/3581332/3589049/index.html>, opened, but its text is in an attached PDF that was not extracted; no figures from it are cited in this section.

## 4. Extended warranties
- DOI：<https://doi.org/10.1086/605298>
- Crossref confirmed: Chen T, Kalra A, Sun B. Why Do Consumers Buy Extended Service Contracts? Journal of Consumer Research 2009;36(4):611-623.
- Original PDF (hosted by the authors’ institution, Cheung Kong Graduate School of Business, <https://english.ckgsb.edu.cn/sites/default/files/ck_faculty_bhsun_esc.pdf>; text extracted with pdftotext): “Their cost usually ranges between 10% and 50% of a product's original price (Business Week 2004).” “even though they account for only 3%–4% of the revenue, in 2003 they contributed more than 50% of Best Buy's profit and almost 100% of Circuit City's profits (Business Week 2004). Some analysts estimate that the average margin for the ESCs is 50%–60%, or approximately 18 times the margin for regular products (Business Week 2004).”
- Note: The DOI I initially wrote from memory, 10.1086/598983, was verified through Crossref to belong to a different infectious-disease paper. It has been corrected to 10.1086/605298, found in Crossref.
- Added on 2026-10-01 in response to issue #62 (a reader asked whether a 25-yuan, three-year extended warranty for a 3,000-yuan washing machine was worthwhile and whether a calculation formula could be provided): the break-even formula and statutory warranty period were added. The formula is arithmetic, not a figure from a study; “one 300-yuan repair” in the example is an assumption, and the text now says so.
- URL for the statutory warranty period：<https://www.samr.gov.cn/zw/zfxxgk/zc/xzgfxwj/art/2019/art_f943e66de125437d92df701e1654c47c.html>, PDF on the page <https://www.samr.gov.cn/cms_files/filemanager/1647978232/attach/20239/bd9d74a16c6645039afc4d05349632d4.pdf>, posted by the State Administration for Market Regulation as a current administrative normative document. The PDF text was extracted with pdftotext: “Article 8. The validity period of the three guarantees shall be calculated from the date the invoice is issued, excluding time taken up by repairs and time awaiting repair due to a lack of spare parts.” The table in the attachment is an image. Page 8 was rendered with pymupdf and checked visually: for washing machines, 1 year for the whole machine and 3 years for major components; major components are “motor, timer, program controller, capacitor.” For household refrigerators, 1 year for the whole machine and 3 years for major components: “compressor, fan motor, temperature controller, evaporator, solenoid valve, filter, condenser, capillary tube”; the notes include freezers.
- Not included: actual failure rates and average repair costs for washing machines or refrigerators. No domestic official statistics that could be checked word for word were found, so the two figures in the formula are left for readers to estimate.

## 5. Volume-based procurement and consistency evaluation
- URL：<https://www.nhsa.gov.cn/art/2020/1/17/art_38_2264.html>
- Confirmed: “Q&A on the Second Round of National Centralized Drug Procurement and Use,” 2020-01-17.
- Original text: “The average price reduction in this round of centralized procurement reached 53%, with a maximum reduction of 93%”; “generic drug consistency evaluation was used as the quality threshold for inclusion.”
- URL：<http://www.nhsa.gov.cn/art/2026/4/15/art_14_20221.html>
- Confirmed: “The State Council Information Office Holds a Regular Policy Briefing on Improving the Price-Formation Mechanism for Medicines Throughout the Full Cycle and Across All Channels,” 2026-04-15.
- Original text: “So far, 11 rounds have been conducted, covering 490 medicines”; “1,695 medicines have passed or been deemed to have passed consistency evaluation, accounting for about two-thirds of the commonly used clinical chemical medicines.”
- URL：<http://www.gd.gov.cn/zwgk/zcjd/gnzcsd/content/post_4278116.html>（广东省人民政府门户网站，来源人民日报客户端）
- Confirmed: “Average price reduction of 58%! Procurement of 41 medicines successful in the ninth round of national centralized drug procurement,” 2023-11-07.
- Original text: “This round successfully procured 41 medicines, with an average price reduction of 58% for the provisionally selected medicines; drug costs are expected to fall by 182 hundred-million yuan annually.” “A total of 374 medicines were included, with an average reduction of over 50%.”
- Note: An on-site search of nhsa.gov.cn did not find a direct page for the ninth-round figures, so the provincial government portal’s reprint was used instead. Four articles on nhsa.gov.cn dated 2025-10-28, 2026-05-25, 2026-02-10, and 2026-07-31 were opened; they list only the number of medicines (490 and 555), not the price reductions. Therefore, their reduction figures were not cited.

### Added 2026-09-20: response to issue #17, “Centralized-procurement medicines only passed pharmaceutical consistency evaluation, not clinical consistency evaluation”
- URL：<https://www.gov.cn/zhengce/zhengceku/2016-03/05/content_5049364.htm>
- Confirmed: “Opinions of the General Office of the State Council on Conducting Consistency Evaluation of the Quality and Efficacy of Generic Drugs,” Guobanfa [2016] No. 8, dated 2016-02-06, published 2016-03-05.
- Original text: “As a general rule, pharmaceutical manufacturers shall use in vivo bioequivalence studies to conduct consistency evaluation. For products meeting the criteria for exemption from bioequivalence studies, manufacturers may use in vitro dissolution tests to conduct consistency evaluation … Where no reference-listed drug is available, the pharmaceutical manufacturer shall conduct clinical efficacy studies.” “As a general rule, the original drug shall be selected first as the reference-listed drug.”
- URL：<https://amr.hainan.gov.cn/himpa/ztzl/fzy/201607/t20160720_1591587.html>（海南省药品监督管理局转载，nmpa.gov.cn 恒 412）
- Confirmed: “Notice of the General Administration on Issuing Three Technical Guiding Principles, Including the Selection and Determination of Reference-Listed Drugs for Ordinary Oral Solid Dosage Forms” (2016 No. 61). The full text of all three appendices is embedded in the reprint and can be checked word for word.
- Original text: Appendix 1: “A generic drug refers to a drug with the same active ingredient, dosage form, route of administration, and therapeutic effect as the drug it copies.” Appendix 3: “Acceptance criteria for bioequivalence: under general circumstances, the 90% confidence interval for the geometric mean ratio of the above parameters shall be no lower than 80.00% and no higher than 125.00%. For drugs with a narrow therapeutic window, the range of the 90% confidence interval shall be appropriately narrowed according to the characteristics of the drug.”
- Note: The page returns 200 to GET requests but 403 to HEAD requests. Do not mark it as a dead link on that basis when checking links in bulk.
- URL：<https://www.nhsa.gov.cn/art/2024/12/30/art_52_15287.html>
- Confirmed: “Strict quality supervision of centralized-procurement medicines: full coverage of enterprise inspections and product sampling,” 2024-12-30; reports on a meeting held 2024-12-26.
- Original text: “To date, 63 medicines have undergone real-world clinical studies, with nearly 100 tertiary Grade A hospitals nationwide participating and over 300,000 patient samples; all study results showed that generic medicines were equivalent to their original drugs.” “Drug regulators conduct full 100% coverage of inspections at manufacturers and sampling of selected products.”
- URL：<https://www.nhsa.gov.cn/art/2025/2/9/art_14_15647.html>
- Confirmed: “Relevant officials from the medical insurance and drug regulatory departments answer questions about centralized-procurement medicines from the People’s Daily Health Client,” 2025-02-09, source: People’s Daily Health Client.
- Original text: For metformin, “the target-attainment rate for glycated hemoglobin (<7%) was 78.9% in the original-drug group and 83.4% in the centralized-procurement generic group; the target-attainment rate for fasting blood glucose (<8mmol/L) was 87.6% in the original-drug group and 83.8% in the generic group … there was no difference between the generic-drug and original-drug groups in either target-attainment rate”; “mostly came from other people’s accounts and subjective impressions”; for the laxative products, “the selected products were just announced on December 30, 2024, and preparations for implementation are still under way”; “among the more than 1,600 selected products used in the first nine rounds over recent years, nine medicines were disqualified due to quality risks: six imported (including three original drugs) and three domestically produced”; “the contracted procurement volume for centralized-procurement medicines is 60%-80% of the demand reported by medical institutions … outside the contracted volume, medical institutions may independently choose a brand and may purchase non-selected original drugs.”
- Also checked (not included in the entry): <https://www.nhsa.gov.cn/art/2021/6/11/art_14_5260.html>, “National Healthcare Security Administration Holds a Press Conference on Real-World Research Results on the Efficacy and Safety of Centrally Selected Medicines,” 2021-06-11. Original text: “selected 14 medicines from the first round of centralized procurement”; “20 medical institutions”; “over 110,000 patients”; “the 14 selected generic drugs were equivalent to their original drugs in clinical efficacy and use.” The 2024 figures (63 medicines, 300,000 patients) already cover this, so the entry cites only the latter.
- Not obtained: independent third-party systematic reviews or meta-analyses of medicines selected for centralized procurement, independent of research organized by the National Healthcare Security Administration. The entry therefore reports only the conclusions of official studies and identifies their organizer; it does not claim that “independent evidence has confirmed” the findings.

## 6. Tap water
- URL：<https://fgw.beijing.gov.cn/bmcx/djcx/jzldj/202003/t20200331_1752796.htm>
- Confirmed: “Water price—residential—Beijing Municipal Commission of Development and Reform.”
- Original text: First tier: “0-180 (inclusive)” cubic meters, “5” yuan per cubic meter.
- URL：<https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=99E9C17E3547A3C0CE2FD1FFD9F2F7BE>
- Confirmed: “GB 5749-2022,” “Standards for Drinking Water Quality,” published 2022-03-15, effective 2023-04-01, overseen by the National Disease Control and Prevention Administration, current status.
- Note: 0.005 yuan per liter and 400 times are calculated figures; the bottled-water price of 1 yuan per 500 milliliters is an assumed price, as noted in the entry.
- On 2026-10-08, the user noted that most people drink water from dispenser bottles rather than small bottled water, so the cost comparison for large water bottles was added: assuming 20 yuan per 18.9-liter bottle (an assumed price, with no official price statistics), 20/18.9 ≈ 1.06 yuan per liter, about 210 times the tap-water price; one bottle per week gives 52 × 18.9 = 982.8 liters per year, costing 1,040 yuan for bottled water and 982.8 × 0.005 ≈ 4.9 yuan for tap water. All are calculated figures.
- URL：<https://scjgj.cq.gov.cn/bkzs/spbk/202210/t20221025_11222964.html>
- Confirmed: Chongqing Administration for Market Regulation, “Consumer Tips for Bottled Drinking Water,” 2022-10-25.
- Original text: “Drink bottled water as soon as possible after opening. The longer it is stored, the higher the risk of microbial contamination.” “The water dispenser must be cleaned regularly and, depending on consumption, at least once every 2–3 months.” The commonly circulated claim “finish it within 7 days after opening” was not found in an official original source and was not included.

## 7. Frequent trading
- DOI：<https://doi.org/10.1111/0022-1082.00226>
- Crossref confirmed: Barber BM, Odean T. Trading Is Hazardous to Your Wealth: The Common Stock Investment Performance of Individual Investors. The Journal of Finance 2000;55(2):773-806.
- Original PDF (author’s website <https://faculty.haas.berkeley.edu/odean/papers%20current%20versions/individual_investor_performance_final.pdf>; text extracted with pdftotext; header: “THE JOURNAL OF FINANCE • VOL. LV, NO. 2 • APRIL 2000”): “Of 66,465 households with accounts at a large discount broker during 1991 to 1996, those that trade most earn an annual return of 11.4 percent, while the market returns 17.9 percent. The average household earns an annual return of 16.4 percent, … and turns over 75 percent of its portfolio annually.” “there is very little difference in the gross performance of households that trade frequently … and those that trade infrequently.”

## 8. Active versus index investing
- DOI：<https://doi.org/10.1111/j.1540-6261.2010.01598.x>
- Crossref confirmed: Fama EF, French KR. Luck versus Skill in the Cross-Section of Mutual Fund Returns. The Journal of Finance 2010;65(5):1915-1947.
- Abstract (EconPapers <https://econpapers.repec.org/RePEc:bla:jfinan:v:65:y:2010:i:5:p:1915-1947>): “The aggregate portfolio of actively managed U.S. equity mutual funds is close to the market portfolio, but the high costs of active management show up intact as lower returns to investors. Bootstrap simulations suggest that few funds produce benchmark-adjusted expected returns sufficient to cover their costs.”
- Counterpoint DOI：<https://doi.org/10.1111/jofi.13123>
- Confirmed (published PDF hosted on the Duke website <https://people.duke.edu/~charvey/Research/Published_Papers/P151_Luck_versus_skill.pdf>, text extracted with pdftotext; header “THE JOURNAL OF FINANCE • VOL. LXXVII, NO. 3 • JUNE 2022”; DOI “10.1111/jofi.13123” at the end): Harvey CR, Liu Y. Luck versus Skill in the Cross Section of Mutual Fund Returns: Reexamining the Evidence.
- Original text: “We show that the Fama-French method suffers from an undersampling problem that leads to a failure to reject the null hypothesis of zero alpha, even when some funds generate economically large risk-adjusted returns.”
- Not confirmed: SPIVA U.S. Scorecard Year-End 2024 (<https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-year-end-2024.pdf>). WebFetch, curl (ordinary browser UA / Googlebot UA / with Referer), and the r.jina.ai proxy all returned 403; web.archive.org was blocked by the tool. The entry is marked TODO and does not cite any of its percentages. SPIVA Asia ex-Japan Year-End 2024 likewise returned 403.
- Not confirmed: Original research on active versus index investing in the Chinese market could not be found; marked TODO.

## 9. Fund fees
- URL：<http://www.csrc.gov.cn/xiamen/c105636/c7511608/content.shtml>（证监会厦门监管局「媒体之音」栏目）
- Confirmed: “Real benefits from fee reductions: public fund fee reform promotes growth through lower fees,” 2024-10-12.
- Original text: “Newly registered actively managed equity funds shall uniformly apply maximum rates of no more than 1.2% for management fees and 0.2% for custody fees”; “136 fund managers across the industry successively issued announcements to reduce the management and custody fees of their existing actively managed public funds to below 1.2% and 0.2%, respectively.”
- Note: The China Securities Regulatory Commission headquarters’ “Q&A” page, <http://www.csrc.gov.cn/csrc/c100028/c7418692/content.shtml>, was opened (2023-07-08), but the retrieved text did not contain the 1.2%/0.2% figures, so the Xiamen bureau reprint was cited. 0.99^20 = 0.818 and 0.99^30 = 0.740 are calculated figures.

## 10. Gym memberships
- DOI：<https://doi.org/10.1257/aer.96.3.694>
- Crossref confirmed: Della Vigna S, Malmendier U. Paying Not to Go to the Gym. American Economic Review 2006;96(3):694-719.
- Original PDF (author’s website <https://eml.berkeley.edu/~sdellavi/wp/gymempAER.pdf>; text extracted with pdftotext): “…7,752 members over three years. … members who choose a contract with a flat monthly fee of over $70 attend on average 4.3 times per month. They pay a price per expected visit of more than $17, even though they could pay $10 per visit using a 10-visit pass. On average, these users forgo savings of $600 during their membership. Second, consumers who choose a monthly contract are 17 percent more likely to stay enrolled beyond one year than users committing for a year.”

## 11. Cooling-off period / seven-day no-reason returns
- URL：<https://www.gov.cn/zhengce/zhengceku/2020-11/03/content_5557118.htm>
- Confirmed: “Interim Measures for the Return of Online Purchases Without Reason Within Seven Days,” SAMR Order No. 31 (revised 2020-10-23), effective 2017-03-15.
- Original text: Article 3: “Online sellers shall perform their legal obligation to accept returns without reason within seven days”; Article 6 lists goods not covered: goods made to the consumer’s specifications; fresh or perishable goods; downloaded or unsealed audiovisual products/software and other digital goods; and delivered newspapers or periodicals.
- Note: There is no literature for the “24-hour cooling-off period” itself; the entry is rated C.

## 12. Anchoring prices
- DOI：<https://doi.org/10.1126/science.185.4157.1124>
- Crossref confirmed: Tversky A, Kahneman D. Judgment under Uncertainty: Heuristics and Biases. Science 1974;185(4157):1124-1131.
- Original PDF (JSTOR scan hosted on a UC Irvine course page <https://sites.socsci.uci.edu/~bskyrms/bio/readings/tversky_k_heuristics_biases.pdf>; text extracted with pdftotext; first page: “Science, New Series, Vol. 185, No. 4157, (Sep. 27, 1974), pp. 1124-1131”): “different starting points yield different estimates, which are biased toward the initial values. We call this phenomenon anchoring.” “Since adjustment from the starting point is typically insufficient…”
- URL：<https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2023/art_cae53a080be2401e8f91c6d6291539f8.html>
- Confirmed: “Interim Provisions on Regulating Promotional Activities,” SAMR Order No. 32, effective 2020-12-01.
- Original text: Article 21: “Where an operator offers discounts or price reductions, it shall indicate the reference price or otherwise make it easy for consumers to understand. If the reference price is not indicated, the discount or reduction shall be based on the lowest transaction price charged by the same operator at the same business premises during the seven days before the current promotion.”

## 13. Insurance
- URL：<https://www.gov.cn/zhengce/zhengceku/2023-01/04/content_5735014.htm>
- Confirmed: “Notice of the China Banking and Insurance Regulatory Commission on Issuing the Rules for Information Disclosure of Life Insurance Products with a Term of More Than One Year,” Yinbaojian Gui [2022] No. 24, dated 2022-12-30.
- Original text: Article 8 requires participating-product policy documents to prominently state in bold: “Future policy dividends are not guaranteed benefits, and their distribution is uncertain”; the interest-rate assumptions used for benefit illustrations “shall not be higher than 0 or 4.5% minus the product’s assumed interest rate.”
- Note: There are no citable original data quantifying the claim “pure protection insurance + self-directed investing is better than return-of-premium insurance”; the entry is rated C and says so.

## 14. Early mortgage repayment
- URL：<https://www.chinamoney.com.cn/chinese/rdgz/20260820/3399885.html>（中国货币网，全国银行间同业拆借中心受人民银行授权发布）
- Confirmed: “Announcement on the Loan Prime Rate (LPR) Authorized by the National Interbank Funding Center and Released on 2026-08-20,” 2026-08-20.
- Original text: “3.0%” for the one-year rate and “3.5%” for the rate of five years or more.
- Note: The People’s Bank of China LPR listing page, <https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125440/3876551/index.html>, was opened and lists only announcement dates; the figures are on the linked announcement page, so the ChinaMoney.com announcement was cited instead.

## Candidates not included
- Car ownership costs versus taxis/public transport: no citable original official or industry data were found; omitted.
- Ministry of Finance “Measures for the Administration of Lottery Issuance and Sales” (Caizong [2012] No. 102): search results show it has been repealed in full; not cited.

## Revisions made during compilation (2026-09-07)
- Item 5: Removed the Guangdong provincial government reprint of a People’s Daily Client report (a secondary report). Accordingly, the figures for the ninth round—58%, 18.2 billion yuan, and 374 medicines—were removed. The retained figures (11 rounds / 490 medicines / 1,695 products / two-thirds) come from the original text of the National Healthcare Security Administration’s 2026 briefing page.
- Item 9: The “Media Voice” column of the CSRC Xiamen Bureau is a media reprint, so it was replaced with the CSRC headquarters Q&A page. The retrieved text on that page does not include 1.2%/0.2%/136 fund managers, so the main text was changed to “specific maximum figures to be verified.”
