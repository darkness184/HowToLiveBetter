# Section 8 Addendum Verification Record: AB Loans and Fingerprints (issue #64, 2026-10-03)

Background: Reader issue #64 asked about “AB loans arranged by acquaintances” and “what can be done by signing and adding a fingerprint.” In this round, item 45 (AB loans) was added to the end of Section 8, and the reference in Civil Code Article 490 to “pressing a fingerprint” was added to item 17 (read the document before signing). Notes in items 3, 9, 17, 18, and 28 were updated with cross-references to item 45. Whether to add reverse cross-references pointing to this item from Sections 5 and 8 is left to the main task.

## Sources for Item 45

### 1. Fujian Regulatory Bureau of the National Financial Regulatory Administration (formerly the Fujian Banking and Insurance Regulatory Bureau), risk alert dated 2022-09-14
- Page: <https://www.nfra.gov.cn/branch/fujian/view/pages/common/ItemDetail.html?docId=1072844&itemId=1104&generaltype=0>
- How the source was retrieved: the article page on nfra.gov.cn is rendered on the client side; the body was retrieved from `https://www.nfra.gov.cn/cn/static/data/DocInfo/SelectByDocId/data_docId=1072844.json`. The JSON shows the title “关于防范不良贷款中介新型套路的风险提示”, publishDate 2022-09-14, docSource “福建”, and category “福建银保监局 > 监管动态 / 公告通知”.
- Original text (scenario 2): “客户A自身资质不符合条件，无法通过银行贷款审批，中介伪造银行贷款审批流程的截图告知客户A因其风险系数高，需增加担保人，极力说服客户A寻找资质较好的客户B为其担保，在实际贷款办理中，不良中介并未为客户A申请贷款，而是使用客户B的身份信息申请贷款，借款人实质为B，但贷款资金却由客户A使用，客户B直至被银行催收才知本人是借款人而非担保人”.
- Final paragraph: “若金融消费者自身合法权益受到不良贷款中介的不法侵害或发现涉嫌违法犯罪线索，建议第一时间向公安机关报案。”
- The Wuhu Municipal Finance Bureau repost (czgz.wuhu.gov.cn/ztzl/jraq/8613707.html) is identical word for word, but credits the Wuhu Municipal Financial Bureau instead; it was not cited.

### 2. Shandong Regulatory Bureau of the National Financial Regulatory Administration, risk alert dated 2024-03-14
- Page: <https://www.nfra.gov.cn/branch/shandong/view/pages/common/ItemDetail.html?docId=1154326&itemId=1269&generaltype=0>; the body was retrieved from the same JSON endpoint (docId=1154326). Title: “国家金融监督管理总局山东监管局风险提示：警惕非法贷款中介AB贷风险”.
- Original text: “非法中介告知因征信异常需要提供征信正常的担保人，并承诺不用承担任何责任，A便找亲朋好友B提供担保”; “非法中介带领A及B前往银行办理贷款，事前教授B应对银行贷前调查的话术，实际由B作为借款人向银行申请贷款”; “切勿听从非法中介的教唆，隐瞒事实或者提供虚假材料，否则将承担法律责任”.
- Search method: opened the NFRA website search page `jiansuo.html?keyWords=AB贷` in headless Chrome; only this article matched.

### 3. Shanghai Putuo District Court, “Explaining the Law Through Cases”
- Page: <https://www.shpt.gov.cn/fyzx-fy/20240920/953017.html> (Shanghai Putuo District People’s Government website, source credited to “上海普陀法院”, dated 2024-09-20).
- Original text: “业务员以帮助操作见证手续为由，使用李小某的手机下载银行APP并直接以李小某的名义申请贷款”; “李小某开设的账户便收到了钱款，随后李小某将钱款转至李大某银行账户”; “按中介公司要求支付了所谓的手续费8万余元”; “判决被告人王某等八人有期徒刑十个月至有期徒刑四年不等，并处罚金”. The offense was contract fraud.
- The case also mentions “贷款16万元” and “捆绑一笔27万元的贷款”, but the source does not explicitly say that both loans were recorded entirely in the younger brother’s name, so the item does not say “was saddled with 430,000 yuan in debt”.

### 4. Procuratorial Daily theory section (Supreme People’s Procuratorate website)
- <https://www.spp.gov.cn/spp/llyj/202506/t20250607_697711.shtml>, Tang Yifei (Prosecutor General of the Zhangjiang District Procuratorate, Pudong New Area, Shanghai), 2025-06-07.
- Original text: “担保人B往往碍于情面同意继续操作”; “担保人B则被迫承担债务，成为银行的催收对象”; “担保人虽然会选择通过司法诉讼来剥离自身『贷款债务』，但艰难的诉讼和举证过程会对其造成严重负面影响”. This is a theoretical article. It is used only in the note to describe the cost of the process, not as a rule established by a court judgment.

### 5. Civil Code (full text reposted by the Supreme People’s Procuratorate at <https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml>; downloaded locally and checked by article number)
- Article 149: “第三人实施欺诈行为，使一方在违背真实意思的情况下实施的民事法律行为，对方知道或者应当知道该欺诈行为的，受欺诈方有权请求人民法院或者仲裁机构予以撤销。”
- Article 152(1)(1): the right to rescind is extinguished if “当事人自知道或者应当知道撤销事由之日起一年内……没有行使撤销权”.
- Article 465(2): “依法成立的合同，仅对当事人具有法律约束力，但是法律另有规定的除外。”
- Article 551(1): “债务人将债务的全部或者部分转移给第三人的，应当经债权人同意。”
- Article 675: “借款人应当按照约定的期限返还借款。”
- Article 490 (used in item 17): “当事人采用合同书形式订立合同的，自当事人均签名、盖章或者按指印时合同成立。”

### 6. Costs of the process
- Civil Procedure Law (2023 amendment), Article 152: “人民法院适用普通程序审理的案件，应当在立案之日起六个月内审结。有特殊情况需要延长的，经本院院长批准，可以延长六个月”. Retrieved from a repost on the Shanghai Municipal Development and Reform Commission website (the same page cited in item 22).
- The litigation fees listed in Article 6 of the Measures for the Payment of Litigation Costs are limited to case acceptance fees, application fees, and expenses for witnesses and others appearing in court; they do not include attorney fees. The gov.cn page was checked word for word.

## Assessment and editorial decisions
- Evidence grade: B. Official primary sources describe the scheme and its legal consequences, but there are no statistics on how many people are affected by AB loans or the amount of their losses.
- Benefit magnitude: “high”. The fee in the Putuo case alone exceeded 80,000 yuan, and the loan principal was in the tens of thousands; this meets the threshold for the monetary scale.
- “If the bank was unaware, the contract cannot be rescinded” is written as a general rule based on Article 149 of the Civil Code, not as the holding of a particular case. The Jiemian News reported a private lending case in which B sued A, and the court found that B had on-lent funds borrowed from a financial institution, declared the arrangement invalid, and ordered A to repay. This was reported secondhand; the original judgment was not obtained, so it was not cited. In that case, B first repaid the bank loan and then sued A.
- Nothing beyond the effect of “pressing a fingerprint” was added: the Electronic Signature Law, Article 14 (a reliable electronic signature has the same legal effect as a handwritten signature), was considered for item 17, but the download from flk.npc.gov.cn returned a zero-byte docx file, so the original text could not be obtained and it was not added. The existing sentence in item 17, “an electronic signature and face recognition confirmation also count as signing”, remains an experience-based statement.
- No original page specifically addressing AB loans was found from the Ministry of Public Security or the People’s Bank of China. The official sources for this item are two local branches of the National Financial Regulatory Administration.

## Added to Item 45: Letting Someone Else Use Your Face or Read Out a Verification Code

This section was originally drafted as item 10 in Section 14 and merged into item 45 of Section 8 on the same day: the action and the benefit measure are the same as for AB loans, so it was consolidated under the rule against duplicate items. The record below is kept for reference; the item number is now Section 8, item 45.


2026-10-03. From issue #64 (reader asked “What can face verification and SMS verification be used for?” and “What are the risks?”).

### Duplicate check
- Section 14, item 9 (you do not have to agree to face recognition) says you can ask for another method when an institution requires face recognition. Its action is “refuse the institution”; the new item concerns acquaintances using your face and verification code to handle their own business, with the action “do not verify for someone else” and the consequence of being left with debt. The actions differ, so both items remain, with cross-references in each direction.
- Section 14, item 1 (two-factor authentication) and item 5 (unauthorized card transactions) concern your own accounts; Section 8, item 3 (anti-fraud rules) and Section 5, item 10 (teach children not to share verification codes) concern scammers. Section 8, item 8 (do not lend your bank card) includes penalties under Articles 31 and 44 of the Anti-Telecommunications and Online Fraud Law, but does not mention “providing real-name verification assistance”. A note in Section 8, item 17 (read the document before signing) says “electronic signatures and face-recognition confirmation also count as signing”, without further detail. The new item points back to the penalty levels in Section 8, item 8 rather than repeating the figures.
- No other sections were changed. The main task can decide whether to add reverse links to this item from Sections 5 and 8.

### 1. Neijiang Shizhong District Court case (Sichuan Chang’an Net, 2025-09-23, source: Sichuan Legal Daily)
- URL: <https://www.sichuanpeace.gov.cn/azsf/20250923/2992615.html> (hosted by the Political and Legal Affairs Commission of the Sichuan Provincial Party Committee; retrieved directly with curl on 2026-10-03)
- Original text: “蒋某在朋友陈某帮助下，使用陈某母亲张某的身份信息作为共同借款人与小贷公司签订《借款合同》”; “注册成功后才能查看《借款合同》，阅读后点击"签约"才能进入"实人认证"界面，随即依次经过本人"刷脸"认证和电子签名才能成功办理借贷”; “张某作为完全民事行为能力人，对自己的面部具有不轻易允许他人拍照、"刷脸"的注意义务，应当预见人脸识别的重要性及法律后果”; “即便该借款合同中"张某"的签名不是其本人所签，张某亦是"刷脸"认证后同意他人签署自己的姓名，依法也应当承担相应的法律后果”; “应共同偿还剩余借款本金6万余元，并支付自2025年2月7日起至借款本金实际清偿之日止所产生的利息和违约金”; the judge’s explanation: “在面对需要"刷脸"的场景时，要务必提高警惕，详细了解"刷脸"的目的、用途等关键信息”.
- The plain-language summary says “someone helped her complete one face scan, and she had not read the contract”. Zhang claimed she did not know about the loan; the court found that she had scanned her face and “未对《借款合同》内容进行查看”. The source does not detail her relationship with Chen or Jiang, so the text does not say “she was deceived by her son”.

### 2. Guangzhou Internet Court case (reposted by the Xinzhou Intermediate People’s Court website from People’s Court Daily, 2021-08-19)
- URL: <https://sxxzzy.shanxify.gov.cn/article/detail/2021/08/id/6215123.shtml>
- Original text: “广州互联网法院以该银行未能举证证明系王女士本人"刷脸"申办借记卡并申请贷款为由，判决驳回银行的全部诉讼请求”; “其身份证在2019年10月18日……就已经被盗遗失，当时已向公安机关报警并办理了挂失手续”; “经笔迹鉴定，司法鉴定意见认为案涉客户签名并非王女士本人签署，经向通讯公司调查，手机号码亦未曾登记在王女士名下”; “案涉借款使用的身份证、手机号码未实际由王女士掌控，存在个人信息数据被他人冒用的可能”.
- This case shows that courts do not always order the named person to repay. The note says “report and cancel a lost ID card immediately, and keep the receipt”; this is based on the facts of this case (she reported it, and the judgment accepted that).

### 3. Electronic Signature Law (2019 amendment, effective version on flk sxx=3)
- URL: <https://flk.npc.gov.cn/detail?id=ff8080816f135f46016f2163e4261aa1> (docx obtained through the flk download interface and checked word for word)
- Article 2: “本法所称电子签名，是指数据电文中以电子形式所含、所附用于识别签名人身份并表明签名人认可其中内容的数据。”
- Article 3(2): “当事人约定使用电子签名、数据电文的文书，不得仅因为其采用电子签名、数据电文的形式而否定其法律效力。”
- Article 13 lists four conditions for a “reliable electronic signature”, including “（二）签署时电子签名制作数据仅由电子签名人控制”; Article 14: “可靠的电子签名与手写签名或者盖章具有同等的法律效力。” Article 15: “电子签名人应当妥善保管电子签名制作数据。”
- What was not included: the law does not explicitly say that an SMS verification code or face scan by itself is a “reliable electronic signature”; Article 13(1)(2), which requires the data to be “仅由电子签名人控制”, instead suggests that reliability may be disputed once a code is given to someone else. Therefore, the item quotes Articles 3, 14, and 15 and does not present “these two things are equivalent to your signature” as a direct statutory rule; that point is based on the Neijiang judgment.

### 4. Anti-Telecommunications and Online Fraud Law (2022)
- URL: <https://www.spp.gov.cn/spp/fl/202209/t20220902_575631.shtml>
- Article 31(1): “任何单位和个人不得非法买卖、出租、出借电话卡、物联网卡、电信线路、短信端口、银行账户、支付账户、互联网账号等，不得提供实名核验帮助”.
- Article 44: “违反本法第三十一条第一款规定的，没收违法所得，由公安机关处违法所得一倍以上十倍以下罚款，没有违法所得或者违法所得不足二万元的，处二十万元以下罚款；情节严重的，并处十五日以下拘留。” The figures already appear in Section 8, item 8, so this item states only the general point and refers readers there.

### Not included
- Risk alerts from the National Financial Regulatory Administration and the People’s Bank of China: most of the results were reposts by local financial bureaus saying “do not disclose verification codes to strangers” or “do not easily entrust unfamiliar people or intermediaries with financial business”. They concern strangers and scammers and duplicate Section 8, item 3, so they were not included. No original central-level source about “letting an acquaintance use your face for verification” was found.
- Ministry of Public Security case examples: mps.gov.cn was not checked; cases involving aiding criminal activity and bank cards are already covered in Section 8, item 8, so this item does not repeat them.
- Practices such as “read the stated purpose in the SMS carefully” had no source and were not included.

### Evidence grade and benefit magnitude
- Evidence grade B: the legal provisions are original texts, but only two individual cases, with opposite outcomes, address whether someone must repay after letting another person use their face; there are no statistics.
- Benefit magnitude “high”: monetary measure; the Neijiang case ordered repayment of over 60,000 yuan in principal, which is at the tens-of-thousands level.
