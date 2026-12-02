# Section 10 “Is marriage worth it?” — source-verification record (2026-09-07)

Tools: WebFetch. For pages WebFetch could not open or only rendered navigation, I used curl (through the local proxy) to retrieve the raw HTML/PDF/JSON, then parsed it locally. The WebSearch quota ran out midway through this section (200/200); after that I used only WebFetch and curl.

## Official statistics

### Ministry of Civil Affairs, “2024 年民政事业发展统计公报”
- Page: <https://www.mca.gov.cn/n1288/n1294/n1554/c1662004999980006190/content.html> : WebFetch opened it. Page title: “2024年民政事业发展统计公报”, published 2025-07-30 17:00; the page is an accessibility-mode shell, and the text is in the attached PDF.
- PDF: <https://www.mca.gov.cn/gdnps/n2445/n2451/n2458/n2681/c1662004999980006189/attr/400985.pdf> : downloaded with curl; 14 pages; text extracted with pypdf.
- Source quotation (page 13): “1.婚姻登记服务。2024 年，全国婚姻登记机构和场所共计 4190 个，其中婚姻登记机构 1134 个，全年依法办理结婚登记 610.6 万对，比上年下降 20.5％。结婚率为 4.3‰，比上年下降 1.1 个千分点。依法办理离婚手续 351.3 万对，其中：民政部门登记离婚 262.2 万对，法院判决、调解离婚 89.1 万对。离婚率为 2.5‰。”
- Source quotation (note 5, page 14): “离婚登记服务中法院判决、调解离婚数据来源于最高人民法院。结（离）婚率计算公式为：当年结（离）婚对数/当年平均总人口数 x1000‰。”
- “Divorce-to-marriage ratio ≈ 57.5%” is an arithmetic result calculated in this document by dividing the two figures above. The bulletin does not publish this metric; the main text says so.

### National Bureau of Statistics, Third National Time Use Survey bulletins
- Bulletin No. 1 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957217.html> : WebFetch opened it. It contains only methodology (survey conducted 2024-05-11 to 31, 38,500 households and 107,000 people), with no subgroup figures.
- Bulletin No. 2 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957216.html> : WebFetch opened it. Quotations: “居民每日平均时间为1小时17分钟，参与者每日平均时间为1小时59分钟，活动参与率为64.9%” (housework); “居民每日平均时间为30分钟，参与者每日平均时间为1小时46分钟，活动参与率为28.4%” (accompanying and caring for family members). No breakdown by sex or marital status.
- Bulletin No. 3 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957215.html> : opened with WebFetch and cross-checked with curl. Quotations: “无酬劳动领域的参与者每日平均时间为2小时45分钟。其中，男性1小时52分钟，女性3小时29分钟”“无酬劳动领域的活动参与率为75.6%。其中，男性67.5%，女性83.9%”. No breakdown by marital status.
- Q&A for reporters <https://www.stats.gov.cn/sj/sjjd/202410/t20241031_1957218.html> : WebFetch opened it. Quotation: “家务劳动活动的参与者每日平均时间为1小时59分钟，比2018年减少28分钟”

### National Bureau of Statistics, 2018 National Time Use Survey bulletin
- <https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1900224.html> : opened with WebFetch.
- Key quoted figures: average time spent on housework among residents was 1 hour 26 minutes, 45 minutes for men and 2 hours 6 minutes for women; participation rate was 58.5%, 40.4% for men and 75.6% for women. Average time spent accompanying and caring for children was 36 minutes, 17 minutes for men and 53 minutes for women; participation rate was 18.9%, 12.3% for men and 25.1% for women.

### Seventh National Population Census (age at first marriage / never-married proportion)
- <https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/indexch.htm> : opened; it is a framework page. The left-side index (left.htm) lists tables such as 2-5, “全国各民族分性别、初婚年龄的人口”, and 5-1, “各地区分性别、婚姻状况的15岁及以上人口”. However, all tables are JPG images and the figures could not be extracted. This section does not cite age at first marriage or the never-married proportion.

## Legal provisions

### Civil Code of the People’s Republic of China
- National Laws and Regulations Database page <https://flk.npc.gov.cn/detail?title=...&id=ff808081729d1efe01729d50b5c500bf> : WebFetch rendered only the navigation (single-page application). A curl call to its backend endpoint `<https://flk.npc.gov.cn/law-search/search/flfgDetails?bbbs=ff808081729d1efe01729d50b5c500bf` returned JSON: title “中华人民共和国民法典”, flxz “法律”, zdjgName “全国人民代表大会”, gbrq “2020-05-28”, sxrq “2021-01-01”. The provision tree includes nodes for Articles 1062–1066, 1076–1079, and 1088; the endpoint gives article numbers but not their text, and its PDF attachment is image-based and cannot be text-extracted.
- The text of the provisions was verified against the page reprinted by the Supreme People’s Court Gazette <http://gongbao.court.gov.cn/Details/7f184078694d811fb3314f6af9accf.html> (“中华人民共和国民法典（续）”, laws and regulations section): retrieved with curl and parsed locally.
- Quotations:
  - Article 1062: “夫妻在婚姻关系存续期间所得的下列财产，为夫妻的共同财产，归夫妻共同所有：（一）工资、奖金、劳务报酬；（二）生产、经营、投资的收益；（三）知识产权的收益；（四）继承或者受赠的财产，但是本法第一千零六十三条第三项规定的除外；（五）其他应当归共同所有的财产。夫妻对共同财产，有平等的处理权。”
  - Article 1063: “下列财产为夫妻一方的个人财产：（一）一方的婚前财产；（二）一方因受到人身损害获得的赔偿或者补偿；（三）遗嘱或者赠与合同中确定只归一方的财产；（四）一方专用的生活用品；（五）其他应当归一方的财产。”
  - Article 1065: “男女双方可以约定婚姻关系存续期间所得的财产以及婚前财产归各自所有、共同所有或者部分各自所有、部分共同所有。约定应当采用书面形式。没有约定或者约定不明确的，适用本法第一千零六十二条、第一千零六十三条的规定。夫妻对婚姻关系存续期间所得的财产以及婚前财产的约定，对双方具有法律约束力。”
  - Article 1076: “夫妻双方自愿离婚的，应当签订书面离婚协议，并亲自到婚姻登记机关申请离婚登记。离婚协议应当载明双方自愿离婚的意思表示和对子女抚养、财产以及债务处理等事项协商一致的意见。”
  - Article 1077: “自婚姻登记机关收到离婚登记申请之日起三十日内，任何一方不愿意离婚的，可以向婚姻登记机关撤回离婚登记申请。前款规定期限届满后三十日内，双方应当亲自到婚姻登记机关申请发给离婚证；未申请的，视为撤回离婚登记申请。”
  - Article 1079: “夫妻一方要求离婚的，可以由有关组织进行调解或者直接向人民法院提起离婚诉讼。人民法院审理离婚案件，应当进行调解；如果感情确已破裂，调解无效的，应当准予离婚。有下列情形之一，调解无效的，应当准予离婚：（一）重婚或者与他人同居；（二）实施家庭暴力或者虐待、遗弃家庭成员；（三）有赌博、吸毒等恶习屡教不改；（四）因感情不和分居满二年；（五）其他导致夫妻感情破裂的情形。……经人民法院判决不准离婚后，双方又分居满一年，一方再次提起离婚诉讼的，应当准予离婚。”
  - Article 1088: “夫妻一方因抚育子女、照料老年人、协助另一方工作等负担较多义务的，离婚时有权向另一方请求补偿，另一方应当给予补偿。具体办法由双方协议；协议不成的，由人民法院判决。”
- Official mirrors that could not be opened (recorded for reference): NPC.gov.cn provision pages (both HTTP and HTTPS redirect to the homepage or fail during TLS handshake); gov.cn 2020-06-01 content_5516649 and its variants all return 404.

### Ministry of Civil Affairs, Min Fa〔2020〕No. 116
- <https://www.gov.cn/zhengce/zhengceku/2020-12/04/content_5567010.htm> : opened with WebFetch. Document number “民发〔2020〕116号”, dated 2020-11-24. The document cites Articles 1076, 1077, and 1078 as the basis for divorce-registration procedures and provides for a 30-day cooling-off period. The text of those articles was not quoted verbatim; this section uses the document only as supplementary support for the cooling-off-period procedure.

## Journal articles (DOIs)

### Manzoli 2007, Soc Sci Med 64:77–94, doi 10.1016/j.socscimed.2006.08.031
- <https://doi.org/10.1016/j.socscimed.2006.08.031> : DOI resolved successfully and returned a 302 redirect to linkinghub.elsevier.com (that page only returned “Redirecting”; ScienceDirect returned 403).
- Metadata and abstract verified through the Europe PMC API (PMID 17011690): title, authors, journal, volume, pages, and DOI match.
- Quotation: “Pooling 53 independent comparisons, consisting of more than 250,000 elderly subjects, the overall relative risk (RR) for married versus non-married individuals (including widowed, divorced/separated and never married) was 0.88 (95% Confidence Interval: 0.85-0.91). This estimate did not vary by gender, study quality, or between Europe and North America. Compared to married individuals, the widowed had a RR of death of 1.11 (1.08-1.14), divorced/separated 1.16 (1.09-1.23), never married 1.11 (1.07-1.15). Although some evidence of publication bias was found … (RR=0.94; 0.92-0.95).”

### Roelfs 2011, Am J Epidemiol 174(4):379–389, doi 10.1093/aje/kwr111
- <https://doi.org/10.1093/aje/kwr111> → <https://academic.oup.com/aje/article-lookup/doi/10.1093/aje/kwr111> : WebFetch opened the publisher’s page.
- Quotation: “The authors used meta-analysis to examine 641 risk estimates from 95 publications that provided data on more than 500 million persons. The comparison group consisted of currently married individuals. The mean hazard ratio for mortality was 1.24 (95% confidence interval: 1.19, 1.30) among multivariate-adjusted hazard ratios with a high subjective quality rating. Meta-regressions showed that hazard ratios have been modestly increasing over time for both genders, but have done so somewhat more rapidly for women. The results also showed that the hazard ratio decreased with age and that study quality has an important relation to hazard ratio magnitude.”

### Wang 2020, Glob Health Res Policy 5:4, doi 10.1186/s41256-020-00133-8
- <https://doi.org/10.1186/s41256-020-00133-8> : DOI resolved successfully and redirected to ghrp.biomedcentral.com → link.springer.com (the latter required cookie authorization and did not render).
- Metadata and abstract verified through the Europe PMC API (searched by DOI). Title: “Sex differences in the association between marital status and the risk of cardiovascular, cancer, and all-cause mortality: a systematic review and meta-analysis of 7,881,040 individuals”; authors: Wang Y, Jiao Y, Nie J, O'Neil A, Huang W, Zhang L, Han J, Liu H, Zhu Y, Yu C, Woodward M.
- Quotation: “Twenty-one studies with 7,891,623 individuals and 1,888,752 deaths were included in the meta-analysis. Compared with married individuals, being unmarried was significantly associated with all-cause, cancer, CVD and coronary heart disease mortalities for both sexes. However, the association with CVD and all-cause mortality was stronger in men. … The pooled ratio for women versus men showed 31 and 9% greater risk of stroke mortality and all-cause mortality associated with never married in men than in women.”
- Note: the title says 7,881,040 individuals, while the abstract says 7,891,623; the source itself is inconsistent. The main text uses “over 7.89 million people”, following the abstract.
- The draft’s citation “Wang 2020 Heart” could not be found. PubMed 31204239 corresponds to Dhindsa 2020 (below), not an article in Heart.

### Robles 2014, Psychol Bull 140(1):140–187, doi 10.1037/a0031859
- <https://doi.org/10.1037/a0031859> : DOI resolved successfully and redirected to doi.apa.org → psycnet.apa.org (the page uses JavaScript rendering and only displays Loading).
- Metadata and abstract verified through the Europe PMC API (PMID 23527470): title, authors, journal, volume, pages, and DOI match.
- Quotation: “This meta-analysis reviewed 126 published empirical articles over the past 50 years describing associations between marital relationship quality and physical health in more than 72,000 individuals. … Greater marital quality was related to better health, with mean effect sizes from r = .07 to .21, including lower risk of mortality (r = .11) and lower cardiovascular reactivity during marital conflict (r = -.13), but not daily cortisol slopes or cortisol reactivity during conflict. The small effect sizes were similar in magnitude to previously found associations between health behaviors (e.g., diet) and health outcomes. Effect sizes for a small subset of clinical outcomes were susceptible to publication bias. … we found little evidence for gender differences in studies that explicitly tested gender moderation … designs that limit causal inferences.”

### Dhindsa 2020, Trends Cardiovasc Med 30:215–220, doi 10.1016/j.tcm.2019.05.012
- PubMed page <https://pubmed.ncbi.nlm.nih.gov/31204239/> returned only a cookie notice in WebFetch; metadata and abstract verified through the Europe PMC API (PMID 31204239), which provided the DOI.
- Quotation: “Across multiple U.S. and international cohorts, patients who are unmarried, including those who are divorced, separated, widowed, or never married, have an increased rate of adverse cardiovascular events when compared to their married counterparts. Some studies suggest that marriage may have a more protective role for men compared to women. Furthermore, dissatisfaction in a marriage and marriage quality have significant impact on cardiovascular risk.”
- Type: narrative review, with no pooled figures; the main text uses it only as supporting evidence at level B.

## Not included
- Childbearing / child-rearing costs: before the WebSearch quota ran out, no original text from the National Bureau of Statistics or an official research institute was found. Excluded as required by the task.
- Bride price and wedding expenses: no official statistics; no figures included.
