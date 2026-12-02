# Verification follow-up: Section 8 (2026-10-14)

Corresponds to the Section 8 items in `docs/核实记录/全书审校待核清单-2026-10-14.md`, as well as items 12, 13, and 37 in “Newly reported during re-review.”

## Items 12 and 13: Names
- Original checklist note: The main text says “徐某金,” while the source field says “徐加金”; item 13 gives the full name “樊维秋.” Under the first-hand media rule, an individual who has not been convicted must not be named in full. Check whether these two people have been convicted.
- Checked: The Supreme People’s Procuratorate, via Xinhua, published “无锡校园持刀伤人案罪犯徐加金被执行死刑” <https://www.spp.gov.cn/spp/zdgz/202501/t20250120_680197.shtml>; and “珠海驾车撞人案罪犯樊维秋被执行死刑” <https://www.spp.gov.cn/spp/zdgz/202501/t20250120_680196.shtml>.
- Original text: “2024年12月17日，无锡市中级人民法院以故意杀人罪判处徐加金死刑，剥夺政治权利终身……依法核准徐加金死刑”; “2024年12月27日，珠海市中级人民法院以以危险方法危害公共安全罪判处樊维秋死刑，剥夺政治权利终身……最高人民法院经复核依法核准樊维秋死刑”.
- Handling: Both people were convicted and executed, so they are not individuals “who have not been convicted”; their full names may be used. No change to item 13. In item 12, replace both instances of “徐某金” in the main text with “徐加金” to match the official source and the source field.

## Item 37: “That interpretation”
- Original checklist note: The entire item calls 法发〔2023〕14号 “that interpretation,” but it is actually a guiding opinion. This label is used by check-refs to identify legal citations, so confirm the change will not affect the check first.
- Checked: The CITE regular expression in tools/check-refs.mjs is `该(?:解释|意见|办法|规定|条例|通知|法)`. “该意见” is also treated as a citation marker.
- Handling: Change the three instances of “该解释第 N 条” to “该意见第 N 条.” After the change, `check-refs --check` passes, and the number of item references in this file remains 127 before and after.

## Item 7 heading: “Including e-bikes and ‘just moving the car’”
- Checked: The two Supreme People’s Procuratorates and two ministries’ Opinion on Handling Criminal Cases of Dangerous Driving While Intoxicated <https://www.spp.gov.cn/spp/xwfbh/wsfbt/202312/t20231218_637161.shtml>; the Regulations for the Implementation of the Road Traffic Safety Law <https://www.gov.cn/zhengce/zhengceku/2008-03/28/content_3745.htm>; and the Road Traffic Safety Law (reprinted by the Beijing Traffic Management Bureau, already cited in the item).
- Original text: Article 12, paragraph 1, item (3) of the Opinion says that “在居民小区、停车场等场所因挪车、停车入位等短距离驾驶机动车的” may be treated as circumstances that are clearly minor; Article 20 says: “公安机关应当在决定不予立案、撤销案件或者移送审查起诉前，给予行为人吊销机动车驾驶证行政处罚。根据本意见第十二条第一款处理的案件，公安机关还应当按照道路交通安全法规定的饮酒后驾驶机动车相应情形，给予行为人罚款、行政拘留的行政处罚”. Article 72 of the Implementing Regulations states: “在道路上驾驶自行车、三轮车、电动自行车、残疾人机动轮椅车应当遵守下列规定：……（三）不得醉酒驾驶”. Article 89 of the Road Traffic Safety Law states that a non-motor vehicle driver who violates road traffic rules “处警告或者五元以上五十元以下罚款”.
- Handling: The claim is verified, so the heading stays unchanged. Add to the benefits field that a short-distance drunk-driving case while moving a car may be handled as non-criminal, but still results in license revocation, a fine, and administrative detention; also add that e-bikes must not be ridden while drunk, with a warning or a fine of 5 to 50 yuan. Add Articles 12 and 20 of the Opinion, Article 72 of the Implementing Regulations, and Article 89 of the Road Traffic Safety Law to the source field.

## Item 10 heading: “The person who starts it almost always loses”
- Checked: The item’s existing source, 法发〔2020〕31号, Article 9 (the benefits field already says “if the other party strikes first and uses obviously excessive force, or you have already tried to avoid them but they keep attacking, your counterattack will generally be considered self-defense”).
- Handling: No change. The basis only says that in these two circumstances the other party’s counterattack is generally considered self-defense; it does not support “almost always loses.” Adding a qualifier cannot remove “almost always”; words would have to be deleted, so flag this for the author to decide.

## Item 16 note: “Repeating something you know is false counts as fabrication”
- Checked: The Supreme People’s Court and Supreme People’s Procuratorate Interpretation on Several Issues Concerning the Application of Law in the Handling of Criminal Cases Involving Defamation and Other Offenses Using Information Networks (法释〔2013〕21号) <https://www.spp.gov.cn/spp/zdgz/201309/t20130910_62417.shtml>; the document number was also confirmed as “法释〔2013〕21号” from <http://www.whwx.gov.cn/zcfg/sfjs/202106/t20210629_1729027.shtml>.
- Original text: Article 1, paragraph 2: “明知是捏造的损害他人名誉的事实，在信息网络上散布，情节恶劣的，以『捏造事实诽谤他人』论。”
- Handling: The original text contains three qualifiers missing from the item: “损害他人名誉” (damaging another person’s reputation), “在信息网络上” (on an information network), and “情节恶劣” (serious circumstances). Revise the note to reflect the original wording, and add Article 1 of this Interpretation to the source field.

## Item 21 note: “Being subject to consumption restrictions is not the same as having a credit-record blemish”
- Checked: Neither of the item’s sources (the rules on the dishonest-person list and the consumption-restriction rules) mentions credit records. The same statement in the note to Section 7, item 19 also has no source. No original statement from the People’s Bank of China Credit Reference Center was found clarifying whether information about dishonest persons or consumption restrictions is included in personal credit reports.
- Handling: The specific factual claim could not be verified. Delete the two sentences “这两样也都不等于征信有污点。从名单里删掉不会改征信”, keep the cross-reference, and change it to: “How to start over after being removed from the list: see Section 7, item 19 (How to start over after being placed on the dishonest-person list).”

## Item 28 plain-language summary: “Set a new legal representative within 30 days”
- Checked: Company Law (revised in 2023) <https://www.gov.cn/yaowen/liebiao/202312/content_6923395.htm>.
- Original text: Article 10: “担任法定代表人的董事或者经理辞任的，视为同时辞去法定代表人。法定代表人辞任的，公司应当在法定代表人辞任之日起三十日内确定新的法定代表人。”
- Handling: The claim is verified. Add the original wording to the benefits field (Article 10 was already listed in the source field); leave the plain-language summary unchanged.

## Item 29: “Receiving parcels on someone else’s behalf in China”
- Checked: Hubei Provincial Postal Administration, “关于防范利用寄递渠道实施诈骗的风险提示” (2025-03-25) <https://hb.spb.gov.cn/hubsyzglj/c100057/c100058/202503/17998076d1f74959b1d4378ddb9d3564.shtml>.
- Original text: “主要形式为伪造快递单、冒充客服、高额到付、虚假刷单及高价物品代收等”; “凡是以快递『刷单』、『做任务』为名要求垫付资金的，都是诈骗”.
- Handling: The claim is verified. Add these two original statements to the benefits field and add the source to the source field. Delete the repeated sentence from the note, and change “本条只引了外交部领事司的页面” to “The entry and exit section only cites the page from the Consular Department of the Ministry of Foreign Affairs.”

## Item 30 note: “It is common for a dog bite to cost tens of thousands”
- Checked: The item’s sources (Civil Code, Public Security Administration Punishments Law, and Animal Epidemic Prevention Law) do not provide compensation amounts; no official statistics were found.
- Handling: Delete “一次上万很常见。伤得重，或者伤到小孩的，数目还要更高。” Keep the part listing compensation categories. The plain-language summary gives no amount, so it needs no change.

## Item 32 benefits field: “an additional offense”; note on intimate-video blackmail
- “An additional offense”: The only basis is Articles 1032 and 1033 of the Civil Code, which concern civil infringement. Change it to “The other person has also violated your right to privacy; this is not your fault,” consistent with the plain-language summary, “has also violated your right to privacy.”
- Intimate-video blackmail: The Fujian Provincial Public Security Department article from 2024 <http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/202403/t20240307_6410612.htm> discusses “色情引流＋刷单” (sexual-content luring plus fake-task scams); it does not mention overseas gangs, recording videos, malware, or mass distribution. Check these instead:
  - Shenzhen Municipal Public Security Bureau, “《「裸聊」诈骗是如何一步步得逞的？》” <https://ga.sz.gov.cn/JMHD/YWZSK/XJGL_ZS/content/post_9577428.html>: “这个所谓的裸聊APP实则是个能获取通讯录的木马程序”; “当受害人和这个视频互动的时候，早已经被犯罪嫌疑人录下了整个过程”; “威胁群发进行敲诈”.
  - Fujian Provincial Public Security Department, reprinting the Beijing Anti-Fraud Center, “防范裸聊敲诈” <https://gat.fujian.gov.cn/ztzl/fjjffpzxrx/dxal/202302/t20230210_6107918.htm>: “一旦受害人表示出害怕 愿意给钱『私了』 骗子的索取便会无休无止”.
- Handling: Revise the claims about recording and malware accessing contacts to match the Shenzhen police source, and add the source. “多是境外团伙干的” and “『群发给家人』是话术，报警后照样能立案” could not be verified; delete them and replace them with the Beijing Anti-Fraud Center’s statement that paying to settle privately will only lead to endless demands. The Fujian 2024 article’s original wording “保存好证据，及时拨打110，切勿继续转账” was verified and remains.
