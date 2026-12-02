# Addition: Section 2, Item 47 (provisional draft number): Avoid raw freshwater fish and shrimp; if you have eaten them regularly, get checked for liver flukes once

Drafted on 2026-10-14. The item number is provisional; change it to match the number of items in Section 2 when formally appending it.

Four questions:
1. Is this something ordinary readers may encounter? Yes. An estimated 9.46 million people were infected nationwide in 2020, and nearly 100 million were at risk of infection, mainly in Guangdong, Guangxi, and the Northeast. Shunde-style raw fish, raw-fish congee, and drunken shrimp are also sold in restaurants elsewhere.
2. Do readers generally think it is harmless? Yes. A common claim is that dipping food in vinegar, pairing it with baijiu, or adding mustard kills the parasites. In 2026, the National Center for Food Safety Risk Assessment issued a specific risk warning and named these condiments as ineffective.
3. Is the recommended action new? Yes. The book previously had no item about eating freshwater fish raw or about parasites (searching “吸虫”, “鱼生”, and “生鱼” in book/ and docs/ returned no matches).
4. Are there original official sources? Yes: an IARC monograph, a 15-department plan led by the National Disease Control and Prevention Administration, a warning from the National Center for Food Safety Risk Assessment, educational material from the Chinese CDC’s parasitic disease institute, and a peer-reviewed meta-analysis.

Regional considerations: This is concentrated in a few provinces, but those provinces have large populations and high infection rates (nearly 9% in Guangxi), and the food is available elsewhere too. So it is worth including. No value in the cost-tag vocabulary represents a region, so no population tag is added, as required by CLAUDE.md.

## 1. IARC Group 1 carcinogen; causes bile duct cancer
- Citation: IARC Monographs Vol. 100B (2012), chapter “Opisthorchis viverrini and Clonorchis sinensis,” pp. 341–370 (checked against the page numbers in the PDF header).
- Retrieval: Volume page <https://publications.iarc.who.int/119> (download link retrieved with headless Chrome through a proxy), chapter PDF `https://publications.iarc.who.int/download/mono100B-13_new.pdf` (curl through a proxy; redirected to a temporary signed S3 link), extracted verbatim with pdftotext. NCBI Bookshelf version NBK304354 encountered reCAPTCHA locally and was not used.
- Original text (5. Evaluation): “There is sufficient evidence in humans for the carcinogenicity of chronic infection with Clonorchis sinensis. Chronic infection with Clonorchis sinensis causes cholangiocarcinoma.” “Chronic infection with Clonorchis sinensis is carcinogenic to humans (Group 1).”
- Meeting dates: “which met in Lyon, 24 February-3 March 2009”
- Classified as Group 2A in 1994: “The Working Group of the previous IARC Monograph on liver flukes (IARC, 1994) evaluated infection with C. sinensis as probably carcinogenic to humans (Group 2A)”
- Pickled and smoked fish can also transmit infection: “Humans or other fish-eating animals are infected through the ingestion of raw or undercooked (salted, pickled, or smoked) freshwater fish that contains metacercariae.”
- Guangdong eating customs: “In southern China and among the Cantonese population in the Hong Kong Special Administrative Region, raw fish is traditionally eaten after being dipped in rice porridge. Alternatively, large fish are sliced and eaten with ginger and garlic known as "yushen."”

## 2. Bile duct cancer risk is 4.8 times higher (Shin 2010)
- Citation: Shin HR et al. (2010). Cancer Science 101(3):579-585. <https://doi.org/10.1111/j.1349-7006.2009.01458.x> (PMID 20085587); abstract retrieved through Europe PMC REST.
- Original text: “The meta-analysis of published literature revealed the summary relative risks of infection with liver fluke (both Opistorchis viverrini and Clonorchis sinensis), hepatitis B virus, and hepatitis C virus to be 4.8 (95% confidence interval [95% CI]: 2.8-8.4), 2.6 (95% CI: 1.5-4.6), and 1.8 (95% CI: 1.4-2.4), respectively - liver fluke infection being the strongest risk factor for cholangiocarcinoma.”
- “Bile duct cancer is uncommon”: “Cholangiocarcinoma is relatively rare, but high incidence rates have been reported in Eastern Asia”
- Note: 4.8 is the combined figure for two liver flukes. The item explicitly says “including the other liver fluke found in Southeast Asia.”

## 3. Pooled results from 36 studies (Xia 2015)
- Citation: Xia J, Jiang SC, Peng HJ (2015). PLoS ONE 10(7):e0132673. <https://doi.org/10.1371/journal.pone.0132673> (PMC4506038); abstract and full-text XML retrieved through Europe PMC.
- Original abstract: “A total of 36 studies were included in the meta-analysis. Significant associations were found between liver fluke infection and cholangitis or cholecystitis (RR: 7.80, P<0.001; OR: 15.98, P<0.001), cholelithiasis (RR: 2.42, P = 0.03; OR: 4.96, P = 0.03), hepatocellular carcinoma (OR: 4.69, P<0.001) and cholangiocarcinoma (RR: 10.43, P<0.001; OR: 4.37, P<0.001). In addition, heavier infection was significantly associated with higher incidence of hepatobiliary pathological changes (P<0.05). However, cirrhosis was not significantly associated with liver fluke infection (RR: 3.50, P = 0.06; OR: 5.79, P = 0.08).”
- Confidence intervals reported in the full text: “The overall RR for the association between liver fluke infection and cholangiocarcinoma was 10.43 (95% CI: 2.90–37.47, P<0.001), and the association was significant. The overall OR for the association of cholangiocarcinoma with liver fluke infection was 4.37 (95% CI: 2.84–6.72, P<0.001)”
- This also combines studies of Opisthorchis viverrini from Thailand (both species appear in the included-study table).

## 4. Number of infections and affected regions
- National survey in 2014–2015: Qian MB et al. (2019). Infectious Diseases of Poverty 8:86. <https://doi.org/10.1186/s40249-019-0599-4> (PMC6775666); full-text XML retrieved through Europe PMC. Original text: “which might explain the reduction in the prevalence to 0.47% corresponding to 6.0 million people according to the latest national survey in 2014–2015 [ 51 ]. The most afflicted areas, with prevalence rates over 1%, are two provinces in the south-eastern part of the People's Republic of China (Guangdong and Guangxi) and two in the north-eastern part (Heilongjiang and Jilin)”. Reference 51 is Zhou XN, *Report on the national survey of important human parasitic diseases in China (2015)*, People's Medical Publishing House, 2018. The original report was not obtained; provincial figures are taken from the two sources below.
- Model estimates for 2020: Qian MB et al. (2025). Journal of Infection 91(1):106528. <https://doi.org/10.1016/j.jinf.2025.106528> (PMID 40472937); original abstract: “In 2020, population-weighted prevalence of 0.67% (95% Bayesian credible interval (BCI): 0.58%-0.77%) was estimated for C. sinensis infection in China, corresponding to 9.46 million (95% BCI: 8.22 million-10.88 million) persons under infection. High prevalence was demonstrated in southern areas, including Guangxi (8.92%, 95% BCI: 7.10%-10.81%) and Guangdong (2.99%, 95% BCI: 2.43%-3.74%). A conservative estimation of 99.13 million (95% BCI: 88.61 million-114.40 million) people were at risk of infection”
- National plan: National Disease Control and Prevention Administration and 14 other departments, *全国包虫病等重点寄生虫病综合防治实施方案（2024—2030 年）*, dated 2024-04-29, gov.cn page <https://www.gov.cn/zhengce/zhengceku/202405/content_6950309.htm>, annex PDF <https://www.gov.cn/zhengce/zhengceku/202405/P020240510677043534615.pdf> (Chinese text can be checked verbatim using pdftotext). Table 7, “土源性线虫病和肝吸虫病防治目标推进表,” extracted in its original order: “土源性 线虫病 肝吸虫病 / 四川 云南 海南 重庆 贵州 全国 广西 吉林 黑龙江 广东 全国 / 6.07% 6.01% 4.64% 2.57% 1.75% 1.01% 8.75% 4.38% 3.16% 2.95% 1.02%”. The first six entries are for soil-transmitted helminths; the last five are for liver flukes (in layout mode, the “肝吸虫病” label falls between Guangxi and Guangdong and matches them). The monitoring sites are in endemic areas, so these figures are not provincial population infection rates. The item calls them “average infection rates at monitoring sites.”
- The plan’s description of screening and treatment: “通过监测、干预点主动检测、医院普通门诊、专科门诊、健康体检等不同途径开展感染者查治。”

## 5. Alcohol, vinegar, and mustard do not kill them; freezing and heating conditions
- National Center for Food Safety Risk Assessment, “关于慎食淡水生鲜食品预防肝吸虫病的风险提示,” republished by Chongqing Center for Disease Control and Prevention, published 2026-02-03, <https://www.cqcdc.org/index.php?a=shows&catid=179&id=3861> (retrieved directly with curl). The original site cfsa.net.cn returned a blank page in local headless Chrome; the original page could not be retrieved.
- Original text: “近期，我国部分地区报告了多例因食用淡水鱼生鱼片、生腌虾等生鲜水产品导致的肝吸虫感染病例。” “2.充分加热处理：烹饪食物时中心温度达到70℃以上并持续10分钟以上；” “1.酒、醋、芥末等调味料无法有效杀灭肝吸虫；2.冷冻处理需在-20℃以下持续冷冻至少7天才能灭活寄生虫；” “3.儿童感染可能影响生长发育。”

## 6. Treatment
- Qian MB et al. (2022). The Lancet Microbe 3(8):e616-e624. <https://doi.org/10.1016/S2666-5247(22)00026-X> (PMID 35697047); abstract retrieved through Europe PMC. Original text: “Overall, 26 trials from 25 studies were included ... These trials included a total of 3340 participants.” “The WHO-recommended praziquantel regimen (25 mg/kg three times a day for 2 days) also showed a high predicted cure rate (98.5% [85.4-99.9]) in C sinensis infection” “A low quality of evidence was demonstrated in most studies, especially those published before 2000.”
- Chinese CDC Institute of Parasitic Diseases, “华支睾吸虫病（肝吸虫病）防治知识,” republished by Guangdong CDC, 2020-09-27, <https://cdcp.gd.gov.cn/jkjy/jkzt/jscbfz/content/post_3439516.html>. Original text: “轻度感染者可采用总量75 mg/kg体重，3次分服，疗程1天。中、重度感染者的总剂量可达120~150 mg/kg体重，6次分服，疗程2 天。” (The cost entry “generally take it for 1 to 2 days” is based on this.) “使用大剂量吡喹酮时，应先了解当地有无囊虫病流行，询问病史，因为吡喹酮同时杀死颅内囊尾蚴，导致严重不良反应。” “在粪便或胆汁内查到虫卵方可确诊” “华支睾吸虫轻度感染可无症状” “有条件的家庭，刀和砧板要生熟分开”
- Guangdong CDC, “吃鱼生没余生？警惕潜伏在鱼生中的‘凶手’肝吸虫！,” 2023-10-30, <https://cdcp.gd.gov.cn/jkjy/jkts/content/post_4274108.html>. Original text: “可在人体内存活长达20～30年” “如果怀疑自己感染肝吸虫，可通过验大便查虫卵，配合B超和CT检查、血清学等辅助检查确诊。”

## 7. Raw marine fish
- Hong Kong Centre for Food Safety, “淡水鱼刺身的食物安全,” <https://www.cfs.gov.hk/sc_chi/multimedia/multimedia_pub/multimedia_pub_fsf_148_01.html>, retrieved directly with curl. Original text: “海鱼中常见的线虫有异尖线虫，至于属吸虫的中华肝吸虫(图1)则常见于淡水鲩鱼及相关品种。” “买鱼时应光顾可靠的持牌店铺。” “高危人士，包括长者、幼童、孕妇及免疫力较低人士不宜生吃鱼类。”

## Evidence grade and benefit magnitude
- Evidence grade B: The carcinogenicity finding is IARC Group 1, and risk estimates come from meta-analyses, but the studies are case-control or observational follow-ups and combine two liver flukes. No study has directly quantified how screening and then treating affects bile duct cancer or mortality. The treatment meta-analysis rated most studies as low quality.
- Benefit magnitude: large. Under the mortality-outcome threshold, a relative risk 4.8 times higher is well above 20%, so the mechanical classification is large. The note says that bile duct cancer is uncommon and the absolute increase in risk is not large.

## Material not included in the item
- Whether praziquantel is prescription-only and the cost of a stool test: no official wording that could be checked verbatim was found. The cost entry only says “fees vary by location” and “use the dose prescribed by a doctor.”
- How much treatment reduces bile duct cancer risk: no population data were found, so no figure is given. IARC only includes hamster experiments.
- The original text of WS 309, “华支睾吸虫病诊断,” was not obtained; diagnostic methods are based on educational material from the Institute of Parasitic Diseases.
- Media reports about a family in Heyuan and five people infected after dining together (CNR, etc.) were not included: the National Center for Food Safety Risk Assessment warning already establishes that such cases have occurred, so media reports are unnecessary.

## Changes made when the main task added this to the book (2026-10-14)
- Benefit magnitude changed from “large” to “medium”: about 4.8 times compares people who were infected with those who were not; it does not show how much this action reduces disease. As with Section 2, Item 46 (aflatoxin), the classification is based on judgment, and the note was revised accordingly.
