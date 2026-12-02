# Section 13 Verification Notes

Note: Every URL marked “opened” was actually opened with WebFetch, and the corresponding sentence was found in the returned original text. The WebSearch quota for this session had already been exhausted before this section began (200/200), so only WebFetch was available. Searches for Chinese-language material through Bing/DuckDuckGo/Sogou/Baidu via WebFetch almost always returned irrelevant results or verification pages; Chinese official pages could only be reached through known URLs or by following site directories. Journal articles were all checked through the Europe PMC REST API (exact DOI lookup) for title, authors, journal, year, and abstract figures; publisher pages (LWW, Ovid, AHA, SAGE) returned 402/403 to this tool.

## Journal Articles

### Sasson 2010 (item 1)
- DOI: 10.1161/CIRCOUTCOMES.109.889576 (doi.org 302 → ahajournals.org 403)
- Opened: PubMed 20123673 and the Europe PMC interface; abstracts were consistent.
- Original text: “79 studies involving 142,740 patients”, “pooled survival to hospital discharge was 7.6%”, “witnessed by a bystander (6.4% to 13.5%) … who received bystander CPR (3.9% to 16.1%)”, “Although 53% (95% CI, 45.0% to 59.9%) of events were witnessed by a bystander, only 32% (95% CI, 26.7% to 37.8%) received bystander CPR”

### Zheng 2023 BASIC-OHCA (item 1)
- Europe PMC title search returned: Zheng J, Lv C, Zheng W et al. Incidence, process of care, and outcomes of out-of-hospital cardiac arrest in China: a prospective study of the BASIC-OHCA registry. The Lancet Public Health, 2023. DOI 10.1016/S2468-2667(23)00173-1
- Original text: “7121 (20.3%) received bystander cardiopulmonary resuscitation”, “441 (1.2%) of 38,227 survived” (survival to discharge or 30 days)
- The same search also returned Xie X et al. 2023 Circ Cardiovasc Qual Outcomes (DOI 10.1161/circoutcomes.121.008856): survival to discharge among EMS-treated cases was 1.15%; not cited in the main text.

### Teixeira 2018 (item 2)
- The DOI supplied in the task brief, 10.1016/j.jamcollsurg.2017.12.016, was checked through Europe PMC and led to a different gastric cancer article (Woo Y et al.); **not used**.
- A title search in Europe PMC returned the correct DOI: 10.1016/j.jamcollsurg.2018.01.047. Teixeira PGR, Brown CVR, Emigh B et al, Texas Tourniquet Study Group. Civilian Prehospital Tourniquet Use Is Associated with Improved Survival in Patients with Peripheral Vascular Injury. J Am Coll Surg 2018.
- Original text: “11 Level I trauma centers (January 2011 through December 2016)”, “During 6 years, 1,026 patients with peripheral vascular injuries were admitted”, “Prehospital tourniquets were used in 181 (17.6%) patients”, “Mortality was 5.2% in the non-tourniquet group compared with 3.9% in the tourniquet group”, “the use of tourniquets was found to be independently associated with survival (adjusted odds ratio 5.86; 95% CI 1.41 to 24.47; adjusted p = 0.015)”. The first draft had mistakenly stated 3.4% versus 8.9% from memory; this was corrected after checking the abstract again.

### Kragh 2009 (item 2)
- DOI: 10.1097/SLA.0b013e31818842ba (doi.org 302 → ovid.com 402)
- Opened: Europe PMC interface. Kragh JF Jr et al. Survival with emergency tourniquet use to stop bleeding in major limb trauma. Ann Surg 2009.
- Original text: 232 patients, 309 limbs; “Tourniquet use when shock was absent was strongly associated with survival (90% vs. 10%; P < 0.001)”; among 194 prehospital cases, mortality was 11%, compared with 24% among 38 cases where the tourniquet was applied only in the emergency department; among 5 patients who needed but did not receive a tourniquet, survival was 0% versus 87%; “no amputations resulted from tourniquet use alone”; 4 cases of transient nerve palsy.

### Dow 2019 WMS Hypothermia Guideline (item 11)
- DOI: 10.1016/j.wem.2019.10.002 (doi.org 302 → sagepub 403; wemjournal.org 301 → sagepub; sciencedirect 403)
- Europe PMC verified the title, authors (Dow J, Giesbrecht GG, Danzl DF et al.), journal Wilderness & Environmental Medicine, year 2019, PMID 31740369, and non-open-access status. **Only the abstract was verified**; the specific recommendations could not be opened, as noted in the main text.

### Lipman 2019 WMS Heat Illness Guideline (item 6)
- DOI: 10.1016/j.wem.2018.10.004 (same 403 responses as above)
- Europe PMC verified the title, authors (Lipman GS, Gaudio FG, Eifling KP et al.), journal, year 2019, PMID 31221601, and non-open-access status. **Only the abstract was verified**.

## Chinese Official Documents

### Rabies Exposure Prevention and Treatment Work Specification (2023 edition) (items 3, 14)
- URL: <https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_1706569159854649344.html>
- Opened. Issued by the General Office of the National Disease Control and Prevention Administration and the General Office of the National Health Commission, September 13, 2023.
- Original text: “接触或者喂饲动物，或者完好的皮肤被舔舐为 I 级暴露。裸露的皮肤被轻咬……为 Ⅱ 级暴露。单处或者多处贯穿性皮肤咬伤……为 Ⅲ 级暴露”“用肥皂水（或者其他弱碱性清洁剂）和一定压力的流动清水交替彻底冲洗所有咬伤和抓伤处约 15 分钟”“判定为 Ⅲ 级暴露者，应处置伤口并注射狂犬病被动免疫制剂和接种狂犬病疫苗”“狂犬病病死率几乎达 100%，暴露后狂犬病疫苗接种无禁忌症”
- A PDF of the same document from the Chinese Center for Disease Control and Prevention (chinacdc.cn/…/P020240906525421817465.pdf) could be downloaded, but the tool could not extract its text; not cited.

### Civil Code (items 1, 5)
- URL: <https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml> (Supreme People’s Procuratorate laws and regulations database; used in Section 8)
- Opened; page title: “中华人民共和国民法典”.
- Article 184: “因自愿实施紧急救助行为造成受助人损害的，救助人不承担民事责任。”
- Article 1032: “自然人享有隐私权。任何组织或者个人不得以刺探、侵扰、泄露、公开等方式侵害他人的隐私权。”
- Article 1033 (also verified on court.gov.cn/zixun/xiangqing/233181.html and tjca.miit.gov.cn): “除法律另有规定或者权利人明确同意外，任何组织或者个人不得实施下列行为：（一）以电话、短信、即时通讯工具、电子邮件、传单等方式侵扰他人的私人生活安宁……”
- Article 1195: The text returned by the spp, court.gov.cn, and miit pages was truncated before this article (tool output length limit); cac.gov.cn pagination _6/_7 returned 404, gov.cn content_5516649 returned 404, and the zqdzfy PDF returned 404. **Not verified**; marked TODO in the main text.

### Criminal Law (items 5, 15)
- URL: <https://jtgl.beijing.gov.cn/jgj/jgxx/flfg/fl/11033925/index.html> (consolidated text reposted by Beijing Traffic Management Bureau, “as amended by the Criminal Law Amendment (XI)”; used in Section 9)
- Opened.
- Article 20: “为了使国家、公共利益、本人或者他人的人身、财产和其他权利免受正在进行的不法侵害，而采取的制止不法侵害的行为，对不法侵害人造成损害的，属于正当防卫，不负刑事责任。”
- Article 263: “以暴力、胁迫或者其他方法抢劫公私财物的，处三年以上十年以下有期徒刑，并处罚金”; aggravated circumstances carry a sentence from ten years to life imprisonment or death (the page summary confirms the existence of the aggravated-offense provisions).
- Article 274: “敲诈勒索公私财物，数额较大或者多次敲诈勒索的，处三年以下有期徒刑、拘役或者管制，并处或者单处罚金”; a particularly large amount carries a sentence of three to ten years.

### Anti-Telecom and Online Fraud Law (item 4)
- URL: <https://www.spp.gov.cn/spp/fl/202209/t20220902_575631.shtml>
- Opened. Adopted on September 2, 2022; effective December 1.
- Article 8: “各级人民政府和有关部门应当加强反电信网络诈骗宣传，普及相关法律和知识，提高公众对各类电信网络诈骗方式的防骗意识和识骗能力。”
- Articles 20 and 34 were also verified in the Section 8 notes.

### Fujian Provincial Public Security Department “Fraud-Spotting Tips” Column (items 4, 5)
- The index page <http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/> was opened; individual articles were opened from the index:
- Task scams (2023-07-03) <http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/202307/t20230703_6196881.htm>: “以低投入、高回报骗取受害人信任”“以『任务单未完成』为由拒绝退还本金”“喊你一起赚钱的大概率是想赚你的钱。如遇到诈骗，请及时拨打 110 报警，手机可下载并注册国家反诈中心 APP”
- Investment scams (2023-12-20) …/202312/t20231220_6362145.htm: “犯罪分子组织『水军』在群里扮演投资者，晒出收益误导受害人”“给予小额返利让受害人尝到甜头，不断诱导加大投资额度”“不轻信『专家指导』『稳赚不赔』等噱头”
- Loan scams (2023-12-07) …/202312/t20231207_6326741.htm: “缴纳一定的保证金，否则不放款，一旦你把钱打过去，对方立即就会把你拉黑”“贷款并不需要交保证金、做银行流水账，一旦遇上了，一定是假的”
- Impersonating customer service (2023-10-20) …/202310/t20231020_6279505.htm: three steps—“自报家门，取得初步信任”“制造恐慌，提出解决办法”（claiming the victim’s credit record will be affected）“催促付款，实施诈骗”
- Impersonating police/procuratorate/courts (2023-09-13) …/202309/t20230913_6255863.htm: “公检法机关不存在所谓的『安全账户』，凡是通过电话、QQ、微信、网络等办案、做笔录的『公检法机关』，都是诈骗。” Refuse “屏幕共享”.
- “Pig-butchering” scams (2023-08-18) …/202308/t20230818_6232030.htm: “对于从未见过面，只见到照片或者视频的『恋人』，不可轻信”
- Sex-bait task scams (2024-03-07) …/202403/t20240307_6410612.htm: “任何时候，不管对方以什么理由借口，让你刷单返现、做任务、做数据的都是骗子”“一定要保存好证据，及时拨打 110，切勿继续转账”
- 96110 anti-fraud hotline (2023; URL dated 2023-03-06, which does not match the date shown in the page summary, so only the year is recorded) …/202303/t20230306_6126156.htm: “来电不轻信，信息不透露，链接不点击，转账多核实”
- “色字头上一把刀” (2026-01-16, …/202601/t20260116_7081388.htm): The page opens and its title and issuing unit are visible, but the body is encoded as base64 image data. Two attempts could not retrieve readable text; **not cited**.

### Yunnan Provincial Disease Control and Prevention Administration Heatstroke Advisory (item 6)
- URL: <https://ynsjkj.yn.gov.cn/html/2026/jikongkepu_0719/2606.html>
- Opened. Title: “出现这些症状，你可能是中暑了！严重可致命”, dated 2026-07-19.
- Original text: “立即将其转移到阴凉通风处”, cool with a cold wet towel, give a salt-containing drink to a conscious person, “如果症状严重或持续不缓解，应立即拨打急救电话”; heatstroke has an “极高” fatality rate.

## WHO

### Rabies Fact Sheet (item 3)
- <https://www.who.int/zh/news-room/fact-sheets/detail/rabies> (English version also opened)
- Original text: “全世界每年估计有 5.9 万人死于狂犬病”“在高达 99% 的人类狂犬病病例中，狗是病毒传播的罪魁祸首”“暴露后立即使用水和肥皂彻底清洗伤口至少 15 分钟”“清洗伤口，立即接种疫苗，并注射狂犬病免疫球蛋白/单克隆抗体”（III 级）

### Animal Bites Fact Sheet (item 12)
- <https://www.who.int/zh/news-room/fact-sheets/detail/animal-bites> (English version also opened)
- Original text: “立即完全固定被咬的身体部位，并迅速送到最近的医疗机构就医”“避免使用止血带，并避免切割伤口”“用针对当地蛇种的适当抗蛇毒血清进行治疗”; for dog bites, “用肥皂和自来水冲洗和清洁伤口 15 分钟”

### Snakebite Envenoming Fact Sheet (item 12)
- <https://www.who.int/zh/news-room/fact-sheets/detail/snakebite-envenoming> (English version dated 2023-09-12)
- Original text: “每年约有 81 410 至 137 880 人死于蛇咬伤”, amputations and permanent disabilities are about three times the number of deaths; “高质量抗蛇毒血清是防止或逆转蛇咬伤的大部分毒性作用的最有效治疗方法”

### Drowning Fact Sheet (item 8)
- <https://www.who.int/zh/news-room/fact-sheets/detail/drowning> (English version also opened)
- Original text: “世界各地每年溺水死亡总数估计为 30 万例”“92% 的溺水死亡发生在低收入和中等收入国家”; English version: “fourth leading cause of death for children aged 1–4 years and the third leading cause of death for children aged 5–14 years”, “safe rescue and resuscitation training”

## Official US Federal Agency Pages (substitutes when Chinese official pages could not be opened)

### FEMA Ready.gov Home Fires (item 7)
- <https://www.ready.gov/home-fires> opened.
- Original text: “Drop down to the floor and crawl low, under any smoke to your exit”; “Before opening a door, feel the doorknob and door. If either is hot, or if there is smoke coming around the door, leave the door closed and use your second way out”; “If you open a door, open it slowly. Be ready to shut it quickly if heavy smoke or fire is present”; “stop, drop and roll”; “If you can't get out, close the door and cover vents and cracks around doors with cloth or tape to keep smoke out. Call 9-1-1”
- The page does not say “do not take the elevator” or “do not look back after getting outside”; these two points are included as common-sense advice in the item’s main-text note.

### FEMA Ready.gov Earthquakes (item 13)
- <https://www.ready.gov/earthquakes> opened.
- Original text: “Drop where you are onto hands and knees”; “Cover your head and neck with one arm and hand”; “Hold until the shaking stops”; “Turn face down and cover your head and neck with a pillow”; “Stay there. Move to an open area away from buildings, trees, streetlights and power lines”; “Pull over and stop. Set your parking brake”; “If you are inside, stay and do not run outside; avoid doorways”; “Expect aftershocks”; “Send a text or bang on a pipe or wall. Cover your mouth with your shirt for protection and instead of shouting, use a whistle”; avoid elevators in damaged buildings and do not enter damaged buildings.

### NWS Heat Related Illnesses (item 6)
- <https://www.weather.gov/safety/heat-illness> opened.
- Original text: For heat stroke, “body temperature above 103°F”; “Call 911 or get the victim to a hospital immediately. Heat stroke is a severe medical emergency”; move to a cool place and cool with wet cloths; “Do not provide fluids”. For heat exhaustion: “Loosen clothing. Apply cool, wet cloths or have person sit in a cool bath”; sip water; “Seek immediate medical attention if the person vomits, symptoms worsen or last longer than 1 hour”

### NWS During Extreme Cold (item 11)
- <https://www.weather.gov/safety/cold-during> opened (/safety/cold-hypothermia returned 404).
- Original text: “If your temperature is 95°F or less, you feel cold and sluggish, or you are having trouble thinking clearly, see a doctor immediately”; “Get medical attention immediately. Move the victim inside to a heated location and begin warming the center of the body first”; “If the person is unconscious, administer CPR”; warm drinks; alcohol “reduces shivering”; for frostbite, “Do not use hot water or radiant heat such as a fireplace”

### MedlinePlus Choking (item 9)
- <https://medlineplus.gov/ency/article/000047.htm> opened.
- Original text: “Are you choking? Can you speak?”; do not intervene if the person is “coughing forcefully and is able to speak”; “repeated cycles of 5 back blows followed by 5 abdominal thrusts, until the object comes out or the person becomes unconscious”; “If the person loses consciousness, start CPR”; have someone call 911; use chest thrusts for pregnant people and people with obesity.

### NPS Staying Safe Around Bears (item 14)
- <https://www.nps.gov/subjects/bears/safety.htm> opened.
- Original text: “Do NOT run, but if the bear follows, stop and hold your ground. Bears can run as fast as a racehorse both uphill and down”; “Stay calm and remember that most bears do not want to attack you; they usually just want to be left alone”; “Continue to talk to the bear in low tones”; “If the bear is stationary, move away slowly and sideways”; “Make yourselves look as large as possible”; “Do NOT climb a tree. Both grizzlies and black bears can climb trees”; for brown bears, “PLAY DEAD. Lay flat on your stomach with your hands clasped behind your neck. Spread your legs”; for black bears, “DO NOT PLAY DEAD … try to fight back using any object available”

### NPS Mojave / Death Valley Safety (item 10)
- <https://www.nps.gov/moja/planyourvisit/safety.htm> opened: “a minimum of one gallon of water per person, per day; hikers and cyclists should carry two gallons per person, per day”; “Let someone know your trip route, destination, and return date, vehicle make and license plate. Cell phone coverage is sporadic”; “Avoid strenuous activity during times of extreme heat”
- <https://www.nps.gov/deva/planyourvisit/safety.htm> opened: “DRINK plenty of water, at least one gallon a day”; “DO NOT hike in the valley/lower elevations when it is hot!”; “limited to no cell phone service”; satellite phones are recommended.
- Neither page says “stay with your vehicle if it breaks down” (Joshua Tree page returned 404); this item is therefore rated C.

## Sources That Could Not Be Opened or Extracted and Were Not Cited
- Ministry of Public Security mps.gov.cn, m.mps.gov.cn: HTTP 521 throughout; the proportion of each scam type can only be marked TODO.
- National Fire and Rescue Administration 119.gov.cn: 405 / 412; qmxfkp subdirectory 412.
- National Health Commission “Key Points for Heatstroke Prevention” (nhc.gov.cn /wjw/jbyfykz/201007/1edb19b7dd4e4bdf8da5ea45f4a64e23.shtml): 412 (both HTTP and HTTPS).
- China Earthquake Administration <https://www.cea.gov.cn/cea/dzpd/dzcs/5758823/index.html> (“How to Save Yourself and Others During an Earthquake”, 2024-05-10, submitted by Hainan Earthquake Administration) and …/5758835/index.html (“Forest” of Earthquake Preparedness, Beijing Earthquake Administration): pages opened and titles/dates visible, but text rendered by scripts could not be extracted.
- Ministry of Emergency Management mem.gov.cn/kp, life safety and natural disaster sections: accessible, but every article links to mp.weixin.qq.com (WeChat public accounts), which is not cited under the rules; no gas or electrical-shock or getting-lost feature was found either.
- Red Cross Society of China redcross.org.cn: homepage opened; the emergency first-aid section has training news but no information pages on bleeding control, drowning, or the Heimlich maneuver.
- Chinese Center for Disease Control and Prevention chinacdc.cn health topics: accessible; chronic disease and injury subsections returned blank pages.
- BeiDou official website beidou.gov.cn/xt/xtjs/: socket closed.
- WHO heat-and-health and snakebite first-aid Q&A: 404.
- CDC extreme-cold, heat-health, and drowning pages: 404 or did not contain original text on rescue.
- gov.cn site search API (sousuo.www.gov.cn/search-gov/data): t=zhengce returned results unrelated to this section; t=xinwen and govall returned “no relevant results”.
- Candidate items on electric shock and gas leaks: no official original text could be opened; **not included**.
- Minimum first-aid kit contents: included in the cost fields of items 2 and 11; not listed separately.

## 2026-09-07 Supplementary Verification: Earthquake Item (Section 13, Item 13) Revised

Reason for revision: A reader questioned whether “drop, cover, and hold on; do not run outside” applies to sudden, severe earthquakes in buildings that may collapse, and said there were cases in which people who got out quickly had fewer casualties.

Original sources opened and checked:

1. Europe PMC record MED/1600585, <https://europepmc.org/article/MED/1600585>
   Armenian HK, Noji EK, Oganesian AP (1992). A case-control study of injuries arising from
   the earthquake in Armenia, 1988. Bulletin of the World Health Organization, 70(2), 251-257.
   Abstract (verbatim): “A total of 189 such individuals were identified through neighbourhood
   polyclinics in the city of Leninakan and 159 noninjured controls were selected from the same
   neighbourhoods.” / “98% of persons who were hospitalized with injuries were inside a building
   at the time of the earthquake, compared with 83% of the controls (odds ratio = 12.20, 95%
   confidence interval (CI) = 3.62-63.79).” / “The odds ratio of injuries for individuals who were
   in a building that had five or more floors, compared with those in lower buildings, was 3.65
   (95% CI = 2.12-6.33).” / “Leaving buildings after the first shock of the earthquake was a
   protective behaviour. The odds ratio for those staying indoors compared with those who ran out
   was 4.40 (95% CI = 2.24-8.71).”
   Checked: title, authors, journal, year, volume and pages, and all three odds ratios and confidence intervals matched.
   Limitations (also noted in the item): controls were uninjured people from the same neighbourhood; people who died were not included; the abstract does not say whether the number of floors was adjusted for.

2. Mahue-Giangreco M, Mack W, Seligson H, Bourque LB (2001). Annals of Epidemiology, 11(5),
   347-357. <https://doi.org/10.1016/s1047-2797(01)00220-4> (PMID 11399450)
   The abstract says the current recommendation of “duck, cover, and hold” may not be optimal at night when someone is in bed, and notes that “reaching for or catching objects, bracing, or holding onto perceived stable objects may increase risk for more serious injury”. Title, authors, journal volume/pages, and DOI were checked.

3. US FEMA Ready.gov. Earthquakes. <https://www.ready.gov/earthquakes>
   Rechecked on 2026-09-07. Original text in the During section: “Drop where you are onto hands and knees.” / “Cover your head
   and neck with one arm and hand.” / “Hold until the shaking stops.” / “If you are inside, stay
   and do not run outside; avoid doorways.”
   The page gives no exception for unreinforced, brick, or adobe buildings.

Sources not obtained: China Earthquake Administration public-information page (text rendered by scripts and could not be retrieved); still marked TODO.
Not used: analysis on short-video platforms (does not meet citation rules); the specific case mentioned by the reader, in which “there were almost no injuries because people ran out quickly”, could not be traced to an official or journal source and was therefore not included.

### 2026-09-07 Further Supplement: Obtained the China Earthquake Administration Original (Video Subtitle Transcription); TODO Resolved

The reason the previous two retrieval attempts failed was identified: the article in the China Earthquake Administration’s “Earthquake Science” section contains a video rather than text.
The raw HTML had only one `<video src="...mp4">` inside `id="news_content"`, so the page also appeared blank when rendered in a browser.

Subtitles were read from sampled frames instead:
- Page <https://www.cea.gov.cn/cea/dzpd/dzcs/5537260/index.html> (title “地震来了，是躲还是跑？”, opening credits “安徽省地震局”, in the China Earthquake Administration’s earthquake information section)
- Video <https://www.cea.gov.cn/cea/dzpd/dzcs/5537260/2020051215493612585.mp4>, 2 minutes 33 seconds, 1920×1080
- Used ffmpeg to extract frames every 1.5 to 3 seconds and assemble the subtitle strips into a contact sheet, then read them frame by frame.

Original subtitle transcript (verbatim, in order of appearance):
“今天我们就来聊一聊”“既要因地制宜”“也要因人而异”“综合考虑建筑物的抗震能力”
“人员所处位置、体能、室外环境”“具体情况具体分析”
“地震时 如果在户外”“应该第一时间疏散到空旷的地方避震”“避开容易倒塌的高大建筑物”
“注意远离高架桥、电线杆、玻璃幕墙”“广告牌以及其他高空悬挂物”“还要注意远离化工厂、危险品仓库等”
“这里指的是在符合抗震设防要求的建筑内”
Title card: “震时就近躲避”“震后迅速撤离”
“地震发生时”“建筑物整体垮塌的可能性较小”“即使在大地震中彻底垮塌的建筑物也是少数”
“绝大多数的建筑物只是遭受不同程度的破坏”“坠落的建筑构件及装饰物品”“才是对生命安全最大的威胁”
“震时无保护措施的盲目乱跑”“反而容易被坠落的天花板、吊灯（扇）等物品砸伤”
“躲也要讲究科学”“的避震口诀要时刻牢记”“用手或者其他软物保护好头颈部”“并牢牢地抓住桌腿”
“这样才能保证在晃动过程中”“从而达到遮蔽保护的效果”
“则应迅速贴紧承重墙蹲伏”“同时保护好头部”“注意避开外墙、窗户、阳台等等”

Key points: The official guidance “震时就近躲避、震后迅速撤离” has an explicit condition: “在符合抗震设防要求的建筑内”. It also opens by saying to adapt to local conditions and individual circumstances, and to consider the building’s earthquake resistance. This is consistent with the item’s advice to handle different buildings differently, so this video became the primary source for the item and the China Earthquake Administration original-source TODO was resolved.
The video does not separately say whether to run or take cover in a single-storey house or an unreinforced self-built house. The “leave an old house” part of the item remains based on the Armenia study and is marked as disputed.
