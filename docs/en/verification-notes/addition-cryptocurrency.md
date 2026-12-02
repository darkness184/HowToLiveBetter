# Addition: Cryptocurrency · Verification Record (2026-10-04)

Reason for the task: The user received an email from someone who wanted to issue a “funding token” under the book’s name and asked for the author’s wallet address. The user asked whether this kind of legal risk should be covered in the book. Assessment: someone using the author’s name to issue a token is too remote from readers, so it was not included. What readers may actually encounter is “losing money by buying cryptocurrency” and “receiving money for someone else, then using it to buy and transfer cryptocurrency.” The first had no coverage anywhere in the book; the second was added to item 5 of Section 9.

Existing coverage: Searches across the whole book for “virtual currency,” “token,” “cryptocurrency,” “USDT,” “Tether,” and “No. 237” returned no hits. Only item 8 of Section 8 (money-mule schemes) and item 5 of Section 9 (using your own bank card to receive money as a side job) were related.

## Section 5, item 45 (Don’t buy virtual currency)

- Notice Yinfa [2026] No. 42, China Securities Regulatory Commission publication page <https://www.csrc.gov.cn/csrc/c100028/c7614318/content.shtml>, dated 2026-02-06; checked verbatim:
  - Item (1): “比特币、以太币、泰达币等虚拟货币……不具有法偿性，不应且不能作为货币在市场上流通使用。”“在境内开展法定货币与虚拟货币兑换业务、虚拟货币之间的兑换业务……代币发行融资……一律严格禁止，坚决依法取缔。境外单位和个人不得以任何形式非法向境内主体提供虚拟货币相关服务。”
  - Item (19): “任何单位和个人投资虚拟货币、现实世界资产代币及相关金融产品，违背公序良俗的，相关民事法律行为无效，由此引发的损失由其自行承担”
  - At the end of the document: “中国人民银行等十部门《关于进一步防范和处置虚拟货币交易炒作风险的通知》（银发〔2021〕237号）同时废止。”
  - Note: The government policy database still lists Notice No. 237 (content_5641404) without marking it as repealed. It was initially cited on that basis; later, Notice No. 42 was found on a repost by the Shanghai Municipal Financial Regulatory Bureau. **Use Notice No. 42 as the authority for virtual-currency policy.**
- Yixing Court <https://yx.wxfy.gov.cn/article/detail/2025/09/id/8970543.shtml>, published 2025-03-03: Tang “2018年2 月至 2019 年 7 月期间……支付货款合计达 448000 元”; “以法定货币兑换虚拟货币，该投资行为无效，由此产生的投资损失应由汤某自行承担。最终，宜兴法院依法驳回汤某的诉讼请求。一审判决后汤某提起上诉，二审维持原判。” The judge’s commentary in this article cited Notice No. 237, which was then in force.
- Theft case: A reprint on the Yiwu Municipal Government website of “【新时代检察好故事】偷了虚拟币 被判盗窃罪”, published 2024-02-02: “价值400余万元的虚拟币尽数被盗……罗某被法院以盗窃罪判处有期徒刑七年，并处罚金2万元”; prosecution by the People’s Procuratorate of Guancheng Hui District, Zhengzhou. The original publisher was not identified; cite the reprint.
- Benefit magnitude: Money measure. The 448000-yuan Yixing case is in the tens-of-thousands-of-yuan range, so the magnitude is “large.” The loss avoided depends on the amount invested; this rating uses the case amount.
- Evidence grade A: original official document + effective judgment published by a court.

## Addition to Section 9, item 5

- Typical cases on concealing or disguising criminal proceeds, published by the Supreme People’s Court and Supreme People’s Procuratorate in 2025 <https://www.spp.gov.cn/xwfbh/wsfbt/202508/t20250825_704514.shtml>, Case 1 (An Moumou and others): “提供郭某的多张银行卡账户用于接收资金……将他人转入郭某银行卡账户的资金用于购买虚拟货币，随后转移至对方指定的虚拟货币账户，对方则按照比例向安某某等人支付提成”“被骗取的资金共计50余万元”; An Moumou and Chen Moumou were each sentenced to three years and three months and fined 40000 yuan; Guo Mou was sentenced to two years and eight months and fined 30000 yuan. Beijing Tongzhou Court.

## Assessed but not included

- **A wallet “QR-code payment” that is actually a token-authorization theft scam** (the user personally lost about 5000 yuan: the QR code displayed “正在支付 0.1 USDT” [“Paying 0.1 USDT”], but confirming it actually signed a token authorization, and all the USDT was transferred away). The first three of the four inclusion tests were met: people who hold cryptocurrency may encounter it; many do not know that “authorization is not payment”; and the action is distinct (do not scan and sign an authorization, and revoke authorizations regularly). It failed the fourth test:
  - In 2022, the Suzhou Xiangcheng District Procuratorate published an article about smart-contract authorization phishing (the search snippet mentioned “不要随意授权合约，定期检查清理已授权合约” [“Do not authorize contracts casually; regularly check and clear existing authorizations”]). Its original URL <http://szxc.jsjc.gov.cn/wenhua/202206/t20220628_1404617.shtml> now redirects to the homepage, and the article text cannot be retrieved.
  - Other sources found were wallet-provider help pages (imToken) and security-media articles, which do not meet the citation rules.
  - A police warning about U-merchants’ scams (Laiyang police, 2026) describes scammers asking victims to transfer coins first or share keys, not token authorization.
  - Add it to the note for item 45 or to Section 14 if an official primary source is found.
- Someone using the author’s or project’s name to issue tokens: only people maintaining open-source projects are likely to encounter this, so it is too remote from the book’s readers.

## Recheck on 2026-10-05 (QR-code cryptocurrency theft)

Conclusion: Two official primary sources that could be checked verbatim were found and added to the note for item 45 of Section 5, with two more entries in its source list. No separate item was created: the action is simply “if you already hold cryptocurrency, don’t casually scan a QR code and authorize it,” which is part of the same cryptocurrency risk covered by item 45. No media reports were used, so the five conditions for using original media reporting do not apply. Evidence grade A and the “large” benefit magnitude were unchanged.

- The 2022 Suzhou Xiangcheng District Procuratorate article (<http://szxc.jsjc.gov.cn/wenhua/202206/t20220628_1404617.shtml>): neither the web.archive.org availability API nor CDX has a snapshot (the `szxc.jsjc.gov.cn/wenhua/*` prefix has only other articles). The original URL now returns a 301 redirect to the homepage. The text remains unavailable.
- People’s Court Daily, “非法窃取虚拟货币行为的刑法定性”, reprinted by the Zoucheng People’s Court website <http://www.sdcourt.gov.cn/jningzcfy/386500/386502/31441533/index.html>. The page lists “来源：人民法院报　发布时间：2024年12月18日”. `curl` retrieved only a 205-byte redirect shell; headless Chrome without a proxy retrieved the article text. Verbatim:
  - “约定采取利用合约码盗刷USTD币（泰达币）的方式进行盗窃。2023年3月20日15时许，被告人陈某某、荆某某、黄某、罗某到位于涟水县某小区被害人胡某所在的公司，由黄某和荆某某与被害人胡某碰面进行扫码，陈某某负责后台操作，罗某负责开车，通过事先购买的合约码盗取被害人胡某的USTD币共计57307.11个，价值人民币393665.461434元。”
  - “笔者赞同第三种观点……属于想象竞合，根据想象竞合择一重罪处罚原则，本案应认定为盗窃罪。”
  - Note: This is an analysis article. The reprint does not name its author or give the judgment’s outcome, so the book says only “People’s Court Daily published an article arguing that it should be treated as theft,” and does not state the sentence. The article does not use the word “authorization”; it describes the technical role of the “contract code” only as “获取对于服务器的管理权限的手段”. Therefore, the book does not claim that this is the same technique described by the FBI, and says only that it is “similar.”
- FBI Internet Crime Complaint Center (IC3) Public Service Announcement I-072122-PSA (2022-07-21) <https://www.ic3.gov/PSA/2022/PSA220721>; retrievable using `curl` with a proxy. Verbatim:
  - “A pop-up designed to mirror the interface of the wallet application presents a list of permissions it is allegedly requesting. By clicking the link and accepting the permissions presented, victims unknowingly authorize scammers to pull an unlimited amount of funds out of their cryptocurrency wallets without permission or notification.”
  - Prevention: “If you are concerned about the legitimacy of the domain, do not connect your cryptocurrency wallet.” “Periodically use a third-party token allowance checker to determine whether you have inadvertently permitted any sites or applications access to your wallet.”
  - The same notice also says “over $70 million in combined victim losses” (since January 2019); this figure was not used in the book.
- Sources checked but not used: The People’s Procuratorate Daily article about the Wenzhou Lucheng case, reprinted by the Puning People’s Procuratorate (2025-08-12, <https://pnjcy.gov.cn/index.php/cms/item-view-id-2909.shtml>), concerns a fake wallet with a backdoor that steals seed phrases, not authorization; the method is different. A Sina repost of an interview with the provincial public security department’s criminal investigation team is an industry-media roundtable transcript, not an official primary source. The FBI’s 2023 I-031423-PSA mentions liquidity mining only once and does not discuss authorization.
