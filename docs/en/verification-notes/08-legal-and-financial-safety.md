# Section 8 Source Verification Record (2026-09-07)

Verification method: Each URL was first opened with WebFetch. For long pages, WebFetch returned only summaries and occasionally mixed up details, so the full legal-text pages were also downloaded as HTML with curl to scratchpad; after stripping tags, the original text was located verbatim by searching for “Article X” (all quoted passages below were located locally). The iachina PDF was downloaded with WebFetch, and its text was extracted with pypdf for locating passages.

## Confirmed sources

### 1. Road Traffic Safety Law (2021 revision)
- URL：<https://jtgl.beijing.gov.cn/jgj/jgxx/flfg/fl/205308/index.html>（北京市公安局公安交通管理局转载页，地方官网）
- Page title: “中华人民共和国道路交通安全法【2021年修订】”. The version statement on the page reads: “2021年4月29日第十三届全国人民代表大会常务委员会第二十八次会议修订”. Confirmed.
- 第七十条第一款：「在道路上发生交通事故，车辆驾驶人应当立即停车，保护现场；造成人身伤亡的，车辆驾驶人应当立即抢救受伤人员，并迅速报告执勤的交通警察或者公安机关交通管理部门。因抢救受伤人员变动现场的，应当标明位置。」第二款：「未造成人身伤亡，当事人对事实及成因无争议的，可以即行撤离现场，恢复交通，自行协商处理损害赔偿事宜」；第三款：「仅造成轻微财产损失，并且基本事实清楚的，当事人应当先撤离现场再进行协商处理。」
- 第九十一条五款全文已定位：「饮酒后驾驶机动车的，处暂扣六个月机动车驾驶证，并处一千元以上二千元以下罚款。因饮酒后驾驶机动车被处罚，再次饮酒后驾驶机动车的，处十日以下拘留，并处一千元以上二千元以下罚款，吊销机动车驾驶证。」「醉酒驾驶机动车的……吊销机动车驾驶证，依法追究刑事责任；五年内不得重新取得机动车驾驶证。」「饮酒后驾驶营运机动车的，处十五日拘留，并处五千元罚款，吊销机动车驾驶证，五年内不得重新取得」「醉酒驾驶营运机动车的……十年内不得重新取得机动车驾驶证，重新取得机动车驾驶证后，不得驾驶营运机动车。」「饮酒后或者醉酒驾驶机动车发生重大交通事故，构成犯罪的……终生不得重新取得机动车驾驶证。」
- 第一百零一条第二款：「造成交通事故后逃逸的，由公安机关交通管理部门吊销机动车驾驶证，且终生不得重新取得机动车驾驶证。」
- Searches did not find a directly accessible full-text page for the 2021 edition on the NPC or Chinese government website (the page for Chairman’s Order No. 81 on gov.cn contains only the amendment decision). Therefore, the Beijing traffic police bureau’s reprint is cited, with this noted in the source field.

### 2. Regulations for the Implementation of the Road Traffic Safety Law (2017 revision)
- URL：<http://xzfg.moj.gov.cn/front/law/detail?LawID=75>（司法部国家行政法规库）
- The version statement on the page reads: “2004年4月30日中华人民共和国国务院令第405号公布 根据2017年10月7日《国务院关于修改部分行政法规的决定》修订”. Confirmed.
- 第九十二条：「发生交通事故后当事人逃逸的，逃逸的当事人承担全部责任。但是，有证据证明对方当事人也有过错的，可以减轻责任。当事人故意破坏、伪造现场、毁灭证据的，承担全部责任。」
- 第八十六条：「机动车与机动车、机动车与非机动车在道路上发生未造成人身伤亡的交通事故，当事人对事实及成因无争议的，在记录交通事故的时间、地点、对方当事人的姓名和联系方式、机动车牌号、驾驶证号、保险凭证号、碰撞部位，并共同签名后，撤离现场，自行协商损害赔偿事宜。」

### 3. Criminal Law (1997 revised text)
- URL：<https://www.spp.gov.cn/spp/fl/201802/t20180206_364975.shtml>（最高检法律法规库）
- Page title: “中华人民共和国刑法（1997年修订）”. Confirmed. The cited Articles 20, 133, 234, 243, 258, and 266 have not been changed by subsequent amendments since 1997 (the amendment pages were checked below); the Ninth Amendment added the third paragraph to Article 246.
- 第二十条：「……属于正当防卫，不负刑事责任。正当防卫明显超过必要限度造成重大损害的，应当负刑事责任，但是应当减轻或者免除处罚。」
- 第一百三十三条：「……处三年以下有期徒刑或者拘役；交通运输肇事后逃逸或者有其他特别恶劣情节的，处三年以上七年以下有期徒刑；因逃逸致人死亡的，处七年以上有期徒刑。」
- 第二百三十四条：「故意伤害他人身体的，处三年以下有期徒刑、拘役或者管制。犯前款罪，致人重伤的，处三年以上十年以下有期徒刑」
- 第二百四十三条：「捏造事实诬告陷害他人，意图使他人受刑事追究，情节严重的，处三年以下有期徒刑、拘役或者管制；造成严重后果的，处三年以上十年以下有期徒刑。……不是有意诬陷，而是错告，或者检举失实的，不适用前两款的规定。」
- 第二百四十六条：「以暴力或者其他方法公然侮辱他人或者捏造事实诽谤他人，情节严重的，处三年以下有期徒刑、拘役、管制或者剥夺政治权利。前款罪，告诉的才处理，但是严重危害社会秩序和国家利益的除外。」
- 第二百五十八条：「有配偶而重婚的，或者明知他人有配偶而与之结婚的，处二年以下有期徒刑或者拘役。」
- 第二百六十六条：「诈骗公私财物，数额较大的，处三年以下有期徒刑、拘役或者管制，并处或者单处罚金；数额巨大或者有其他严重情节的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大或者有其他特别严重情节的，处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产。」

### 4. Ninth Amendment to the Criminal Law
- URL：<https://www.spp.gov.cn/spp/fl/201802/t20180205_364562.shtml>
- Page title: “中华人民共和国刑法修正案（九）”; adopted on August 29, 2015. Confirmed.
- 第八条：「将刑法第一百三十三条之一修改为：“在道路上驾驶机动车，有下列情形之一的，处拘役，并处罚金：（一）追逐竞驶，情节恶劣的；（二）醉酒驾驶机动车的；……」
- 第十六条：「在刑法第二百四十六条中增加一款作为第三款：“通过信息网络实施第一款规定的行为，被害人向人民法院告诉，但提供证据确有困难的，人民法院可以要求公安机关提供协助。”」
- 第二十九条：「……第二百八十七条之二 明知他人利用信息网络实施犯罪，为其犯罪提供互联网接入、服务器托管、网络存储、通讯传输等技术支持，或者提供广告推广、支付结算等帮助，情节严重的，处三年以下有期徒刑或者拘役，并处或者单处罚金。」
- The page for the Eleventh Amendment to the Criminal Law was also checked: <https://www.spp.gov.cn/spp/fl/202012/t20201227_503700.shtml>. Its Article 2 adds Article 133-2 after Article 133-1 of the Criminal Law (the offense of obstructing safe driving); it did not amend any articles cited in this section.

### 5. China Association of Insurance Industry Model Clauses for Motor Commercial Insurance (2020 edition)
- 通知页 URL：<https://www.iachina.cn/art/2020/9/4/art_24_104621.html>，标题「关于发布《中国保险行业协会机动车商业保险示范条款（2020版）》等五个商业车险示范条款的通知」，2020-09-04。已确认。
- 附件 PDF：<http://www.iachina.cn/module/download/downfile.jsp?classid=0&filename=b5177d860ab04959b2f5c8fd60271da8.pdf>（WebFetch 下载，pypdf 抽文本）。首页标题「中国保险行业协会机动车商业保险示范条款（2020版）」。
- 机动车损失保险·责任免除·第九条：「……（一）事故发生后，被保险人或驾驶人故意破坏、伪造现场，毁灭证据；（二）驾驶人有下列情形之一者：1、交通肇事逃逸；2、饮酒、吸食或注射毒品、服用国家管制的精神药品或者麻醉药品；3、无驾驶证，驾驶证被依法扣留、暂扣、吊销、注销期间；4、驾驶与驾驶证载明的准驾车型不相符合的机动车。」
- 机动车第三者责任保险·责任免除·第二十二条：同上四项，另加「5、非被保险人允许的驾驶人」。

### 6. Anti-Telecom and Online Fraud Law
- URL：<https://www.spp.gov.cn/spp/fl/202209/t20220902_575631.shtml>
- The page states: “（2022年9月2日第十三届全国人民代表大会常务委员会第三十六次会议通过）”; effective date: 2022-12-01. Confirmed.
- 第二十条：「国务院公安部门会同有关部门建立完善电信网络诈骗涉案资金即时查询、紧急止付、快速冻结、及时解冻和资金返还制度，明确有关条件、程序和救济措施。公安机关依法决定采取上述措施的，银行业金融机构、非银行支付机构应当予以配合。」
- 第三十一条第一款：「任何单位和个人不得非法买卖、出租、出借电话卡、物联网卡、电信线路、短信端口、银行账户、支付账户、互联网账号等，不得提供实名核验帮助」；第二款：「……可以按照国家有关规定记入信用记录，采取限制其有关卡、账户、账号等功能和停止非柜面业务、暂停新业务、限制入网等措施。」
- 第三十四条：「……对电信网络诈骗案件应当加强追赃挽损，完善涉案资金处置制度，及时返还被害人的合法财产。」
- 第四十四条：「违反本法第三十一条第一款规定的，没收违法所得，由公安机关处违法所得一倍以上十倍以下罚款，没有违法所得或者违法所得不足二万元的，处二十万元以下罚款；情节严重的，并处十五日以下拘留。」

### 7. Fujian Provincial Public Security Department: “96110 called—please be sure to answer”
- URL：<http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/202303/t20230306_6126156.htm>（省级公安机关，地方官网）
- WebFetch confirmed the title, publishing authority (Fujian Provincial Public Security Department), and date (2023-03-06). The original text says: “96110是全国反诈防诈统一预警热线。它的作用是专门用于电信网络诈骗预警劝阻” and “如果您被骗，请拨打96110反诈专线”。
- WebFetch returned HTTP 521 for three related pages on the Ministry of Public Security website (c9081538, c10113457, c9257177); curl also returned no content. They could not be verified, as noted in the main text.

### 8. Criminal Procedure Law (2018 revision)
- URL：<https://www.spp.gov.cn/zdgz/201810/t20181027_396818.shtml>
- Page title: “中华人民共和国刑事诉讼法”; the version is the third revision, dated October 26, 2018. Confirmed.
- 第三十四条：「犯罪嫌疑人自被侦查机关第一次讯问或者采取强制措施之日起，有权委托辩护人；在侦查期间，只能委托律师作为辩护人。」
- 第三十五条：「犯罪嫌疑人、被告人因经济困难或者其他原因没有委托辩护人的，本人及其近亲属可以向法律援助机构提出申请。」
- 第三十九条：「……看守所应当及时安排会见，至迟不得超过四十八小时。」「辩护律师会见犯罪嫌疑人、被告人时不被监听。」
- 第五十二条：「……严禁刑讯逼供和以威胁、引诱、欺骗以及其他非法方法收集证据，不得强迫任何人证实自己有罪。」
- 第一百一十九条：「传唤、拘传持续的时间不得超过十二小时；案情特别重大、复杂，需要采取拘留、逮捕措施的，传唤、拘传持续的时间不得超过二十四小时。不得以连续传唤、拘传的形式变相拘禁犯罪嫌疑人。」
- 第一百二十条：「犯罪嫌疑人对侦查人员的提问，应当如实回答。但是对与本案无关的问题，有拒绝回答的权利。」

### 9. State Compensation Law (2012 revision)
- URL：<https://www.stats.gov.cn/gk/tjfg/xgfxfg/202503/t20250306_1958899.html>（国家统计局转载，来源标注国家法律法规数据库）
- The version statement on the page reads: “根据2012年10月26日第十一届全国人民代表大会常务委员会第二十九次会议《关于修改<中华人民共和国国家赔偿法>的决定》第二次修正”. Confirmed.
- 第十七条：「（一）违反刑事诉讼法的规定对公民采取拘留措施的……其后决定撤销案件、不起诉或者判决宣告无罪终止追究刑事责任的；（二）对公民采取逮捕措施后，决定撤销案件、不起诉或者判决宣告无罪终止追究刑事责任的」
- 第三十三条：「侵犯公民人身自由的，每日赔偿金按照国家上年度职工日平均工资计算。」

### 10. Public Security Administration Punishments Law (2025 revision)
- URL：<https://www.spp.gov.cn/spp/fl/202506/t20250627_699863.shtml>；主席令第四十九号页 <https://www.gov.cn/yaowen/liebiao/202506/content_7029685.htm>（确认 2025-06-27 修订通过、2026-01-01 施行）
- The version statement on the page reads: “2025年6月27日第十四届全国人民代表大会常务委员会第十六次会议修订”. Confirmed; article numbers follow the new law.
- 第二十九条：「有下列行为之一的，处五日以上十日以下拘留，可以并处一千元以下罚款；情节较轻的，处五日以下拘留或者一千元以下罚款：（一）故意散布谣言，谎报险情、疫情、灾情、警情或者以其他方法故意扰乱公共秩序的」
- 第三十条：「有下列行为之一的，处五日以上十日以下拘留或者一千元以下罚款；情节较重的，处十日以上十五日以下拘留，可以并处二千元以下罚款：（一）结伙斗殴或者随意殴打他人的」
- 第五十条：「有下列行为之一的，处五日以下拘留或者一千元以下罚款；情节较重的，处五日以上十日以下拘留，可以并处一千元以下罚款：……（二）公然侮辱他人或者捏造事实诽谤他人的；……（五）多次发送淫秽、侮辱、恐吓等信息或者采取滋扰、纠缠、跟踪等方法，干扰他人正常生活的；（六）偷窥、偷拍、窃听、散布他人隐私的。」
- 第五十一条：「殴打他人的，或者故意伤害他人身体的，处五日以上十日以下拘留，并处五百元以上一千元以下罚款；情节较轻的，处五日以下拘留或者一千元以下罚款。有下列情形之一的，处十日以上十五日以下拘留，并处一千元以上二千元以下罚款：（一）结伙殴打、伤害他人的；（二）殴打、伤害残疾人、孕妇、不满十四周岁的人或者七十周岁以上的人的；（三）多次殴打、伤害他人或者一次殴打、伤害多人的。」

### 11. Guiding Opinion on the Lawful Application of the System of Justifiable Defense
- URL: <https://www.court.gov.cn/zixun/xiangqing/251611.html> (Supreme People’s Court website; WebFetch confirmed the title, document number 法发〔2020〕31号, and date 2020-08-28); the full-text passages were located in the Supreme People’s Procuratorate reprint: <https://www.spp.gov.cn/spp/xwfbh/wsfbt/202009/t20200903_478676.shtml>
- 第 6 条：「对于不法侵害人确已失去侵害能力或者确已放弃侵害的，应当认定为不法侵害已经结束。」
- 第 9 条：「因琐事发生争执，双方均不能保持克制而引发打斗，对于有过错的一方先动手且手段明显过激，或者一方先动手，在对方努力避免冲突的情况下仍继续侵害的，还击一方的行为一般应当认定为防卫行为。」
- 第 11 条：「认定防卫过当应当同时具备“明显超过必要限度”和“造成重大损害”两个条件，缺一不可。」
- 第 14 条：「防卫过当应当负刑事责任，但是应当减轻或者免除处罚。」
- The old link <https://www.court.gov.cn/zixun-xiangqing-251611.html> now returns 404; the main text cites the new path.

### 12. Civil Code
- URL: <https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml> (Supreme People’s Procuratorate laws and regulations database; both old and new gov.cn paths for content_5516649 return 404, and the npc.gov.cn page fails during the SSL handshake)
- Page title: “中华人民共和国民法典”; adopted on May 28, 2020. Confirmed.
- 第四百六十五条：「依法成立的合同，受法律保护。依法成立的合同，仅对当事人具有法律约束力，但是法律另有规定的除外。」
- 第五百零九条：「当事人应当按照约定全面履行自己的义务。」
- 第六百五十八条：「赠与人在赠与财产的权利转移之前可以撤销赠与。经过公证的赠与合同或者依法不得撤销的具有救灾、扶贫、助残等公益、道德义务性质的赠与合同，不适用前款规定。」
- 第六百六十三条：「受赠人有下列情形之一的，赠与人可以撤销赠与：（一）严重侵害赠与人或者赠与人近亲属的合法权益；（二）对赠与人有扶养义务而不履行；（三）不履行赠与合同约定的义务。」
- 第六百六十八条：「借款合同应当采用书面形式，但是自然人之间借款另有约定的除外。借款合同的内容一般包括借款种类、币种、用途、数额、利率、期限和还款方式等条款。」
- Article 681: definition of a suretyship contract. Article 686: “当事人在保证合同中对保证方式没有约定或者约定不明确的，按照一般保证承担保证责任。” Article 687: “一般保证的保证人在主合同纠纷未经审判或者仲裁，并就债务人财产依法强制执行仍不能履行债务前，有权拒绝向债权人承担保证责任”
- 第一千零四十二条：「禁止包办、买卖婚姻和其他干涉婚姻自由的行为。禁止借婚姻索取财物。禁止重婚。」
- 第一千零五十一条：「有下列情形之一的，婚姻无效：（一）重婚；（二）有禁止结婚的亲属关系；（三）未到法定婚龄。」
- 第一千零六十三条：「下列财产为夫妻一方的个人财产：（一）一方的婚前财产；……」
- 第一千零六十五条：「男女双方可以约定婚姻关系存续期间所得的财产以及婚前财产归各自所有、共同所有或者部分各自所有、部分共同所有。约定应当采用书面形式。……夫妻对婚姻关系存续期间所得的财产以及婚前财产的约定，对双方具有法律约束力。夫妻对婚姻关系存续期间所得的财产约定归各自所有，夫或者妻一方对外所负的债务，相对人知道该约定的，以夫或者妻一方的个人财产清偿。」
- 第一千零九十二条：「夫妻一方隐藏、转移、变卖、毁损、挥霍夫妻共同财产，或者伪造夫妻共同债务企图侵占另一方财产的，在离婚分割夫妻共同财产时，对该方可以少分或者不分。」

### 13. Supreme People’s Court Provisions on Disputes Involving Betrothal Gifts (Judicial Interpretation〔2024〕No. 1)
- URL：<https://www.court.gov.cn/fabu/xiangqing/423442.html>
- The title, document number 法释〔2024〕1号, adoption date 2023-11-13, and effective date 2024-02-01 were all confirmed.
- 第二条：「禁止借婚姻索取财物。一方以彩礼为名借婚姻索取财物，另一方要求返还的，人民法院应予支持。」
- 第三条：「下列情形给付的财物，不属于彩礼：（一）一方在节日、生日等有特殊纪念意义时点给付的价值不大的礼物、礼金；（二）一方为表达或者增进感情的日常消费性支出；（三）其他价值不大的财物。」
- 第五条：「双方已办理结婚登记且共同生活，离婚时一方请求返还按照习俗给付的彩礼的，人民法院一般不予支持。但是，如果共同生活时间较短且彩礼数额过高的，人民法院可以根据彩礼实际使用及嫁妆情况，综合考虑彩礼数额、共同生活及孕育情况、双方过错等事实，结合当地习俗，确定是否返还以及返还的具体比例。人民法院认定彩礼数额是否过高，应当综合考虑彩礼给付方所在地居民人均可支配收入、给付方家庭经济情况以及当地习俗等因素。」
- 第六条：「双方未办理结婚登记但已共同生活，一方请求返还按照习俗给付的彩礼的，人民法院应当根据彩礼实际使用及嫁妆情况……确定是否返还以及返还的具体比例。」

### 14. Interpretation I of the Civil Code’s Marriage and Family Book (Judicial Interpretation〔2020〕No. 22)
- URL：<https://www.court.gov.cn/fabu/xiangqing/282071.html>
- The title, document number, and effective date 2021-01-01 were confirmed.
- 第五条：「当事人请求返还按照习俗给付的彩礼的，如果查明属于以下情形，人民法院应当予以支持：（一）双方未办理结婚登记手续；（二）双方办理结婚登记手续但确未共同生活；（三）婚前给付并导致给付人生活困难。适用前款第二项、第三项的规定，应当以双方离婚为条件。」
- 第二十九条：「当事人结婚前，父母为双方购置房屋出资的，该出资应当认定为对自己子女个人的赠与，但父母明确表示赠与双方的除外。当事人结婚后，父母为双方购置房屋出资的，依照约定处理；没有约定或者约定不明确的，按照民法典第一千零六十二条第一款第四项规定的原则处理。」
- 第三十一条：「民法典第一千零六十三条规定为夫妻一方的个人财产，不因婚姻关系的延续而转化为夫妻共同财产。但当事人另有约定的除外。」
- 第三十二条：「婚前或者婚姻关系存续期间，当事人约定将一方所有的房产赠与另一方或者共有，赠与方在赠与房产变更登记之前撤销赠与，另一方请求判令继续履行的，人民法院可以按照民法典第六百五十八条的规定处理。」

### 15. Company Law (2023 revision)
- URL：<https://www.gov.cn/yaowen/liebiao/202312/content_6923395.htm>
- Page title: “中华人民共和国公司法”; revised on 2023-12-29 and effective on 2024-07-01. Confirmed.
- 第十条：「公司的法定代表人按照公司章程的规定，由代表公司执行公司事务的董事或者经理担任。……法定代表人辞任的，公司应当在法定代表人辞任之日起三十日内确定新的法定代表人。」
- 第十一条：「法定代表人因执行职务造成他人损害的，由公司承担民事责任。公司承担民事责任后，依照法律或者公司章程的规定，可以向有过错的法定代表人追偿。」
- 第一百八十条：「董事、监事、高级管理人员对公司负有忠实义务……对公司负有勤勉义务，执行职务应当为公司的最大利益尽到管理者通常应有的合理注意。」
- 第一百九十一条：「董事、高级管理人员执行职务，给他人造成损害的，公司应当承担赔偿责任；董事、高级管理人员存在故意或者重大过失的，也应当承担赔偿责任。」

### 16. Consular Department of the Ministry of Foreign Affairs: “Advice for Chinese citizens preparing to travel abroad”
- URL：<https://cs.mfa.gov.cn/gyls/lscs/201106/t20110615_876383.shtml>（中国领事服务网，外交部）
- WebFetch confirmed the title, publishing authority, and update date 2023-10-10. The original says: “请务必避免为他人携带行李物品，特别是违禁物品或不了解的物品。”
- The same site’s 2011 page “中国公民海外安全常识” (t841042.shtml) redirects (HTTP 302) to an error page; it was not verified and is not cited.

## Unconfirmed and unused sources
- The full-text Civil Code pages on gov.cn (the /xinwen/ and /zhengce/ paths) return 404.
- The Civil Code and Company Law pages on npc.gov.cn fail during the SSL handshake.
- The Criminal Law, private lending provisions, and justifiable-defense notice pages on gongbao.court.gov.cn return 502.
- Three related pages on the Ministry of Public Security website / National Anti-Fraud Center return 521 and could not be verified (the main text already notes this).
- The Hangzhou and Guangzhou Customs pages advising against carrying items for others have certificate errors; curl returns 412. They could not be verified and are not cited.
- For the full text of the 2020 revised Supreme People’s Court private-lending provisions, only the 2015 edition page could be opened (<https://www.court.gov.cn/zixun/xiangqing/15146.html>, 法释〔2015〕18号). It was not cited because it is not the current edition; the promissory-note item instead cites Article 668 of the Civil Code.
- The original Supreme People’s Court / People’s Court Daily source for “special amounts such as 520 and 1314 are recognized as gifts” was not found. The main text cites only the statutory provisions and explains this in the note.
- The current text of Criminal Law Articles 133-1, 287-2, and 246(3) is quoted from the original Ninth Amendment. An accessible official consolidated text of the Criminal Law (including the Twelfth Amendment) was not found.
