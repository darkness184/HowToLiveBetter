# Addition: Section 15, Item 16 (Use a housing provident fund loan first when buying your first home; use a combined loan if it is not enough)

2026-10-14. A full-book search for “公积金” (housing provident fund) found that Section 5, Item 3 covers withdrawals and Section 25, Item 9 covers withdrawing the balance after someone dies, but there was no item about provident fund loans. Section 15, Item 15 covers lowering the interest rate on existing mortgages, and Section 5, Item 28 covers early mortgage repayment; these are different actions. This is not a duplicate.

Four checks: ① Anyone who needs a loan to buy a home may encounter this; ② many people assume they must use a commercial bank mortgage and do not know that the first-home provident fund rate is about 0.5 percentage points lower; ③ this is a new action (first check the provident fund loan limit, then decide the commercial loan amount); ④ official original sources are available for the rates, regulations, and limits.

## 1. Housing provident fund loan rates (People’s Bank of China, 2025-05-07)

- URL: <https://www.gov.cn/zhengce/zhengceku/202505/content_7022708.htm> (reproduced in the gov.cn policy database; document date 2025-05-07; retrieved directly with curl); original on the People’s Bank of China website <https://www.pbc.gov.cn/zhengwugongkai/4081330/4406346/4693549/2025120618351696797/index.html> (curl returned a 302 due to anti-bot protection; retrieved with headless Chrome; dated at the end “2025年5月7日”).
- Original text: “中国人民银行决定，自2025年5月8日起，下调个人住房公积金贷款利率0.25个百分点，5年以下（含5年）和5年以上首套个人住房公积金贷款利率分别调整为2.1%和2.6%，5年以下（含5年）和5年以上第二套个人住房公积金贷款利率分别调整为不低于2.525%和3.075%。”
- Whether this is still the latest: A time-sorted search of the gov.cn policy database for “公积金贷款利率” (housing provident fund loan rates) found this to be the latest rate notice. The People’s Bank of China press releases on 2026-01-15 and 2026-07-15 (<https://www.gov.cn/zhengce/202601/content_7054849.htm>, <https://www.gov.cn/zhengce/202607/content_7075657.htm>) did not mention any adjustment to provident fund rates. WebSearch results included 2026 news reports saying that existing provident fund loans issued before 2025-05-08 would use the new rates starting 2026-01-01; the rates themselves had not changed. On this basis, the item says, “As of October 2026, this was still the latest adjustment.”

## 2. LPR (National Interbank Funding Center)

- Page for the column <https://www.chinamoney.com.cn/chinese/bklpr/> (after rendering in headless Chrome it displayed “2026-09-20 9:00”); data API <https://www.chinamoney.com.cn/r/cms/www/chinamoney/data/currency/bk-lpr.json> returned `"showDateCN":"2026-09-20 9:00"` and `{"termCode":"5Y","shibor":"3.50"}`.
- Could not find a URL for the September announcement page. The August announcement (cited in Section 5, Item 28) states: “2026年8月20日贷款市场报价利率（LPR）为：1年期LPR为3.0%，5年期以上LPR为3.5%。” <https://www.chinamoney.com.cn/chinese/rdgz/20260820/3399885.html>. The October LPR was not due to be announced until October 20.

## 3. Actual commercial mortgage rates (People’s Bank of China, Monetary Policy Implementation Report for Q2 2026)

- URL: <https://www.pbc.gov.cn/zhengcehuobisi/125207/125227/125957/2026nhbzczxbg/2026081218435062865/index.html> (retrieved with headless Chrome; the same page also includes PDF 2026081218435024793.pdf).
- Original text: “社会综合融资成本低位运行，6月新发放企业贷款利率约为3.0%，较上年同期低约20个基点；新发放个人住房贷款利率约为3.1%，与上年同期基本持平。”
- The item uses the actual 3.1% rate for newly issued mortgages, rather than the 3.5% LPR, because most new mortgages currently have a discount from the LPR. Using 3.5% would overstate the difference. The media also reported “a weighted average rate of 3.06% in Q2 2026” and “about 3.1% in August,” but no original People’s Bank page could be found, so these figures were not used.

## 4. Regulations on the Administration of Housing Provident Funds (reissued after the third revision under State Council Order No. 844)

- URL: <https://www.gov.cn/gongbao/2026/issue_12946/202608/content_7079363.html> (State Council Gazette; states “effective from 2026年9月20日”; full revised text follows).
- Article 9: “住房公积金管理委员会在住房公积金管理方面履行下列职责：……（三）确定住房公积金的最高贷款额度” → Each locality sets the maximum loan amount.
- Article 26: “缴存住房公积金的职工，在购买、建造、翻建、大修自住住房时，可以向住房公积金管理中心申请住房公积金贷款。” “住房公积金管理中心应当自受理申请之日起10日内作出准予贷款或者不准贷款的决定，并通知申请人；准予贷款的，由受委托银行办理贷款手续。” (The previous period was 15 days. The gov.cn interpretation <https://www.gov.cn/zhengce/202608/content_7078563.htm> says: “将住房公积金管理中心批准贷款的时限由自受理申请之日起15日内缩短为10日内”.)
- Article 27: “申请人申请住房公积金贷款的，应当提供担保。”

## 5. Jianjin [2014] No. 148 (six consecutive months of contributions)

- URL: <https://gjj.beijing.gov.cn/web/zwgk61/_300587/_300688/375516/index.html> (reproduced by the Beijing Housing Provident Fund Management Center; retrieved directly with curl).
- Original text: “职工连续足额缴存住房公积金6个月（含）以上，可申请住房公积金个人住房贷款。对曾经在异地缴存住房公积金、在现缴存地缴存不满6个月的，缴存时间可根据原缴存地住房公积金管理中心出具的缴存证明合并计算。”
- The same document says: “房屋产权登记机构应在受理抵押登记申请之日起10个工作日内完成抵押权登记手续；住房公积金管理中心应在抵押登记后5个工作日内完成贷款发放。” (Not included in the item; used only as support for “you will also need to complete mortgage registration afterward.”)

## 6. Examples of local loan limits

Beijing (Jing Jian Fa [2026] No. 400, dated August 7, 2026; “this notice takes effect on the day after its issuance”) <https://gjj.beijing.gov.cn/web/zwgk61/2024zcwj/436433464/436433467/744089355/index.html>:
- “购房家庭中1人为公积金缴存人的，购买首套住房公积金贷款最高贷款额度为120万元，二套住房公积金贷款最高额度为100万元；夫妻双方均为缴存人的，购买首套住房公积金贷款最高贷款额度为240万元”
- “购房家庭中1人为公积金缴存人的，每缴存一年住房公积金可贷款20万元”

Guangzhou (Guangzhou Housing Provident Fund Management Center, “Guide to Individual Housing Provident Fund Loan Services (Ordinary Provident Fund Loans),” page PubDate 2026-06-08) <https://gjj.gz.gov.cn/bsfw/qtfw/content/post_5748060.html>:
- “申请贷款时，缴存职工连续足额缴存住房公积金六个月（含）以上”
- “一人申请个人住房公积金贷款，最高额度为100万元。”
- “所购住房为存量房（二手房）的，购房总价款以房屋买卖网签合同价款与房屋核查（评估）价中的较低者为准。”
- “贷款期限不超过30年，且不超过抵押物规定的土地剩余使用年限。”“二手楼的贷款期限与楼龄之和不超过50年。”
- “借款人申请公积金贷款不足以支付购买住房所需房款时，可同时向受托银行申请商业住房贷款：1.就同一房产申请组合贷款的，首付款比例需要同时符合商业贷款及个人住房公积金贷款的要求。” → Defines combined loans and their down-payment requirements.
- “自受理贷款申请之日起公积金中心应于7个工作日内完成审批工作” (Not included in the item, which cites only the regulation’s 10-day period.)

The “use the lower of the online transaction price and the assessed price” rule for second-hand homes was found only in the Guangzhou source. The item’s note states this as a general rule but does not give a percentage; the Beijing guide says “无需自行办理房屋评估手续……由贷款经办部门内部核查” (no need to arrange a property appraisal yourself; the loan-handling department conducts an internal review), so local practices vary.

An older Beijing center notice, “Notice on Issues Concerning the Launch of Individual Housing Combined Loan Services” (436438900; loans handled by ICBC), says “二手房及其它性质房屋暂不办理组合贷款” (combined loans are temporarily unavailable for second-hand homes and other types of property). Later policies superseded it, so it was not used.

## 7. Worked examples

Monthly payment formula for an equal-payment mortgage: M = P × i × (1+i)^n ÷ ((1+i)^n − 1), where i = annual interest rate ÷ 12 and n = 360. Total interest = M × n − P. Calculated with node:

| Principal | Annual rate | Monthly payment (yuan) | Total interest over 30 years (yuan) |
|---|---|---|---|
| 1 million | 2.6% | 4003.40 | 441222.96 |
| 1 million | 3.1% | 4270.16 | 537259.04 |
| 1 million | 3.5% | 4490.45 | 616560.88 |
| 600,000 | 2.6% | 2402.04 | 264733.78 |
| 400,000 | 3.1% | 1708.07 | 214903.61 |

- All-provident-fund loan versus all-commercial loan (3.1%): monthly payment difference 266.76 yuan; interest difference 96036.08 yuan → the item says “about 267 yuan less per month and about 96,000 yuan less interest” (five digits; CLAUDE.md does not require the exact amount in parentheses).
- Combined loan (600,000 at 2.6% + 400,000 at 3.1%) has a monthly payment of 4110.10 yuan, 160.06 yuan less than the all-commercial loan; the 30-year difference is 57621.64 yuan → “about 160 yuan less per month and about 58,000 yuan less interest.”
- The 3.5% row (LPR with no discount or increase) is shown only for comparison and is not included in the item; see Section 3 for the reason.

## 8. Classification

- Evidence grade A: Rates, regulations, and local loan limits are from official original sources; savings are mechanically calculated using the formula.
- Benefit level: Money category; the difference is 58,000 to 96,000 yuan, an amount in the tens of thousands → High.
- Cost tag: Money=0; Time=Medium (make a few trips and prepare documents once); Persistence=No (a one-time task).
- The title specifies “first home”: the minimum rate for a second-home provident fund loan is 3.075%, almost the same as the 3.1% average rate on newly issued commercial mortgages, which the benefit section states at the end.
