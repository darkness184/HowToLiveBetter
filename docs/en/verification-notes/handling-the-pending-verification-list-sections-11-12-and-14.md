# Handling the Pending Verification List: Sections 11, 12, and 14 (2026-10-14)

This corresponds to the three passages for Sections 11, 12, and 14 in `docs/核实记录/全书审校待核清单-2026-10-14.md`, as well as Item 21 of Section 12 under “Newly reported during re-review.” The list says “see the subagent’s report from that day” for several items in Section 11, but that report was not archived. For this round, I reread each item sentence by sentence and addressed statements without sources.

## Section 11

### Item 6 note: “Logging in with the original account counts as illegal control” conflicts with the “intrusion” standard in Procuratorate Case No. 36; add Article 4 of the 2011 SPC/SPP interpretation to support “tens of thousands of yuan is enough for filing”
- 查了：最高检 2024 典型案例六 <https://www.spp.gov.cn/xwfbh/wsfbh/202402/t20240223_644505.shtml>；2011 年两高解释（深圳市公安局转载）<https://ga.sz.gov.cn/ZWGK/ZCFG/ZCJD/content/post_1304363.html>
- 原文：「吕某某在离职后仍使用原有管理员账号密码非法登录原公司服务器，且修改管理员密码、删除数据，对该计算机信息系统实施非法控制，应当认定为非法控制计算机信息系统罪」；「查明吕某某删除数据的行为并未造成北京某科技公司计算机信息系统功能损坏或不能正常运行」；「该案造成的经济损失达12万余元，属于『情节特别严重』」。解释第一条：「违法所得五千元以上或者造成经济损失一万元以上的」为情节严重，五倍以上为特别严重；第十一条：「经济损失，包括……用户为恢复数据、功能而支出的必要费用」。
- Action: Corrected this according to the original. Changed the note to “超出授权范围登录按检例第 36 号算侵入；吕某某是登录后又改密码、删数据，系统没停摆，所以按非法控制起诉”; changed “几万元就够立案” to “损失 1 万元以上就够情节严重，5 万元算特别严重”, based on Article 1 of the interpretation (not Article 4, which concerns the crime of damaging computer information systems). Added Articles 1 and 11 of the 2011 interpretation to the sources.

### Title: Item 9, “Good intentions and reporting afterward are not defenses to a crime,” is an inference
- Checked: Criminal Law Article 285 and Article 1 of the 2011 interpretation (same sources above). Neither identifies motive or a report made afterward as a reason conduct does not constitute a crime.
- Action: Expanded the title to “……在法条里都不是出罪理由”. In the note, added “作者据此推断” before the sentence “都不能把罪名抵消掉” to clarify that this is inferred from the statutory text. Changed “不看你本意” in the plain-language summary to “法条……没提你本意是什么”.

### Title: Item 18, “You can still be convicted even if it is not connected to the internet,” has no supporting evidence
- Neither of the two cases (720 Browser and Ad Blocker) mentions offline tools. No official case could be found where someone was convicted over a tool that was “not connected to the internet.”
- Action: The title cannot be fixed without deleting words. It was left unchanged and included in the report.

### Item 1
- “Server logs, payment records, and group-chat messages will normally all be retrieved during an investigation”: Criminal Procedure Law Article 54 says, “People’s Courts, People’s Procuratorates, and public security organs have the authority to collect and obtain evidence from relevant entities and individuals. Relevant entities and individuals shall provide evidence truthfully.” (<https://www.spp.gov.cn/zdgz/201810/t20181027_396818.shtml>). Changed to “investigating authorities have the right to obtain them,” and added this quotation to the benefits section.
- Note: “A lawyer can meet with the person, submit an opinion against approving arrest, and apply for bail pending trial”: Article 88 says, “If a defense lawyer requests it, the opinion of the defense lawyer shall be heard”; under Article 97, a defender “has the right to apply for a change to compulsory measures,” and a decision “shall be made within three days.” Added these points to the benefits and the relevant article numbers to the sources.
- “It is too late to find a lawyer after the case is prosecuted”: No source was found; marked as the author’s view.
- Changed “These 37 days are the most useful time to find a criminal defense lawyer” in the plain-language summary to “A lawyer may submit an opinion to the procuratorate that arrest should not be approved and may also apply for bail pending trial,” which is supported by the benefits section.

### Item 10
- “Among reporting channels, the MIIT platform and CNCERT are the most commonly used”: No source was found; deleted.
- “The practical approach is to keep a record of negotiations and reporting, and report to the official platform as well”: No source was found; changed to “The author recommends …”.

### Item 12
- “After paying, you may still be required to observe the remaining non-compete period”: Article 40 of the Interpretation on Labor Disputes (I), already cited in the sources, was verified (<https://www.court.gov.cn/zixun/xiangqing/282121.html>).
- “A non-compete agreement made during employment is valid even if the company pays nothing extra”: Article 14 of the Interpretation on Labor Disputes (II) applies only to “senior management personnel, senior technical personnel, and other personnel with confidentiality obligations” (<https://www.court.gov.cn/zixun/xiangqing/472691.html>). Added this scope in accordance with the original text.
- “Written demand” in the title does not appear in the statute. Article 38 only requires that “the employer has failed to pay economic compensation for three months due to reasons attributable to the employer.” Added a note clarifying that “a written demand is the author’s suggested way to preserve evidence.”
- Typical Case 4 (7.1 million yuan, lack of substitutability, and dismissal of all claims) was verified (<https://www.court.gov.cn/zixun/xiangqing/472681.html>).

### Item 15
- “In practice, ‘directly responsible persons’ often means the people who write code and build products”: No case could be found. Changed the note to identify this as the author’s inference; deleted “people who write code and build products may also count as the person in charge” from the plain-language summary because the benefits section did not support it.

### Item 16
- “The process with a cloud provider takes about a few weeks”: No source was found. Marked as the author’s experience in the cost section and deleted from the plain-language summary.
- “Small websites generally do not need to be assessed”: No source was found; deleted.
- “Without filing for an onshore server, the domain name cannot resolve at all”: Technically inaccurate. Based on the “Measures for the Administration of Filing of Non-commercial Internet Information Services,” already cited in Item 4 of Section 26, “access providers are prohibited from providing internet access services” to an organization or individual that provides non-commercial internet information services without filing.
- “Keep logs for six months … to prove it was not you if something happens”: Identified as the author’s view.

### Item 17
- “A personal tool will not trigger these rules as long as it is not open to the public”: Article 2 of the Measures says, “These Measures do not apply to generative artificial intelligence services that are not provided to the public within the territory of China” (<https://www.gov.cn/zhengce/zhengceku/202307/content_6891752.htm>). Revised the cost section according to the original text: “If you do not provide services to the public within China, these Measures do not apply”; added the corresponding text to the benefits section.
- Plain-language summary: “Violations are punished under the Cybersecurity Law and other laws.” Article 21 of the Measures says, “Punishment shall be imposed in accordance with the Cybersecurity Law of the People’s Republic of China, the Data Security Law of the People’s Republic of China, the Personal Information Protection Law of the People’s Republic of China, the Law of the People’s Republic of China on Progress of Science and Technology, and other laws and administrative regulations.” Added this to the benefits section and Articles 2 and 21 to the sources.

### Item 21
- “If a game company or cloud service provider is attacked, it will report the incident; investigators will ask an organization such as CNCERT to trace it, and can find the control servers and payment records”: Procuratorate Case No. 69 states, “The company immediately reported the case”; “it recommended that the public security authorities promptly send the electronic data provided by the victim entity to the Guangdong branch of the National Computer Network Emergency Response Technical Team/Coordination Center for analysis”; “these hosts were controlled by 14 control servers”; and “online chat messages and bank transaction records, among other evidence, confirmed that the ‘Dark Night Group’ had purchased control of the above 14 control servers from Ding Huzi and two others” (<https://www.spp.gov.cn/spp/jczdal/202004/t20200408_458415.shtml>). Rewritten as facts from Procuratorate Case No. 69, rather than a general claim.
- “’Stress testing’ is just a label”: Changed to “These platforms use the label ‘stress testing’,” stating only the fact.

## Section 12

### Item 2: “Almost all small-business loans require shareholders to provide guarantees”
- No official statistics were found. Changed to “The author’s experience is that … guarantees are often required …; this book found no official statistics.”

### Item 6: Add a source for the State Council General Office rule “seal-making units must not be designated”
- Checked: 国办发〔2018〕32 号 <https://www.gov.cn/zhengce/zhengceku/2018-05/17/content_5291643.htm>
- 原文（第二部分第三项）：「各地应在办理企业登记事项的行政服务场所或者共享平台上公布公章制作单位目录，申请人自主选择公章制作单位……严禁指定公章制作单位制作公章」。
- Action: Verified. Added this document to the sources and added the original wording “申请人自主选择公章制作单位” to the note.

### Item 12: “A taxpayer with abnormal status cannot use simplified deregistration”; verify Announcement No. 52 of 2025
- Checked: 企业注销指引（2025 年修订）<https://www.gov.cn/zhengce/zhengceku/202512/content_7053238.htm>
- 原文：「处于税务非正常状态的纳税人在办理税务注销前，需先解除非正常状态，补办纳税申报手续」。指引列的「不适用简易注销程序」情形里没有「税务非正常户」这一项（列的是经营异常名录、严重违法失信名单、股权冻结等）。
- Action: Corrected this according to the original. Changed “想注销也走不了简易程序” to “非正常户办税务注销前『需先解除非正常状态，补办纳税申报手续』” and added this announcement to the sources.

### Title: Item 14, “Anyone claiming to be the tax bureau who tells you to pay is a scammer,” is too broad
- Evidence: A State Taxation Administration notice says, “Tax authorities will not request … through WeChat mini programs, phone calls, text messages, or other means”; Yangzhou Taxation says, “Taxes can only be paid through the Electronic Tax Service or at a tax service hall, and tax authorities do not provide designated accounts.” Both pages were retrieved again in this round, and the quoted wording appears in them.
- Action: Expanded the title to “自称税务局、打电话或发消息催你往指定账号交钱报税的都是骗子……”.

### Title: Item 20, “The boss is the one who gets convicted,” applies only to crimes committed by an entity
- Evidence: Criminal Law Article 220: “Where an entity commits any crime specified in Articles 213 through 219-1 of this Section, the entity shall be fined, and its directly responsible person in charge and other directly responsible persons shall be punished in accordance with the provisions of the respective articles of this Section.”
- Action: Expanded the title to “员工替公司进的假货，算公司犯罪时老板也是被判的那个”; changed “所以货是员工进的，挨罚挨判的还是拍板的那个人” in the benefits section to “所以公司犯这一条时，货就算是员工进的，拍板的那个人也要挨判”.

### Item 17: Exceptions under Article 668 of the Civil Code
- Checked: 民法典（最高检转载）<https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml>
- 原文：「借款合同应当采用书面形式，但是自然人之间借款另有约定的除外。借款合同的内容一般包括借款种类、币种、用途、数额、利率、期限和还款方式等条款。」
- Action: Corrected this according to the original. A loan from the boss as an individual to an employee is a loan between natural persons, and the law does not require it to be in writing. This was clarified in the benefits section, and writing an IOU was identified as the author’s recommendation. The plain-language summary was also changed to “法律不强制写成书面的，但最好写张借条”.

### Item 21 (newly reported during re-review): “Changing it slightly and using it still counts as infringement” is broader than the statute
- Evidence: Trademark Law Article 57(2): “……在类似商品上使用与其注册商标相同或者近似的商标，容易导致混淆的”。
- Action: Changed to “别人的商标改一改再用，只要容易导致混淆，仍然算侵权”.

### Item 26: Is the legal representative’s additional fine of 500,000 to 5 million yuan discretionary or mandatory?
- Checked: 防范和处置非法集资条例 <https://www.gov.cn/zhengce/zhengceku/2021-02/10/content_5586632.htm>
- 原文第三十条：「非法集资人为单位的，还可以根据情节轻重责令停产停业，由有关机关依法吊销许可证、营业执照或者登记证书；对其法定代表人或者主要负责人、直接负责的主管人员和其他直接责任人员给予警告，处50万元以上500万元以下的罚款。」「还可以」只管停产停业和吊证，罚款是「处」。
- Action: Verified; the original wording was correct. Added “给予警告，处50万元以上500万元以下的罚款” to the benefits section.

## Section 14

### Item 1 title: “SMS verification codes come second”; verify Doerfler 2019
- Checked: full paper <https://storage.googleapis.com/gweb-research2023-media/pubtools/5021.pdf> (author version hosted on the Google Research page, DOI 10.1145/3308558.3313481)
- 原文：「Zooming in, we find that phishers correctly solved 4% of SMS challenges compared to 1% of on-device prompts. We believe this statistically significant difference (p < 0.0001)…」；「We find that SMS challenges blocked only 76% of attacks and that device prompts blocked 90% of attacks. The security of device prompts over SMS is statistically significant (p < 0.002).」
- Action: Verified; the title is supported. Added these two pairs of figures to the benefits section and added “短信验证码比弹窗容易被骗走” to the plain-language summary.

### Item 2: “Credential stuffing is the easiest way” has no supporting source
- Action: Deleted the phrase “是最省事的攻击方式”.

### Item 3: “The card was not reported lost in time” and “a card that had already been reported lost was reactivated” seem contradictory
- Checked: MIIT notice (reproduced on the China Government website) <https://app.www.gov.cn/govdata/gov/202010/22/464049/article.html>
- 原文：「用户手机被盗后未及时挂失电话卡，给不法分子留下了钻空子的空间……利用话术欺骗诱导电信企业客服人员将已挂失的电话卡进行解挂」。
- Action: Both statements appear in the original: the SIM was reported lost late, and then someone was tricked into reactivating it after the report. Following the source, added “给了不法分子钻空子的时间” to the benefits section and clarified “用户后来挂失了这张卡，他们又用话术骗电信客服，把卡解挂”.

### Item 9: Verify the article number for “face data of 100,000 or more people must be filed within 30 working days”
- Checked: 人脸识别技术应用安全管理办法 <https://www.cac.gov.cn/2025-03/21/c_1744174262156096.htm>
- 原文第十五条：「个人信息处理者应当在应用人脸识别技术处理的人脸信息存储数量达到10万人之日起30个工作日内向所在地省级以上网信部门履行备案手续」。
- Action: Verified; added Article 15 to the sources.
