# Addition: Section 5, item 7—Convert borrowing costs to an annual rate before comparing

2026-10-03. From issue #64 (a reader wanted to know the value for money and caveats of different kinds of loans).

## Why this was added to item 7 instead of creating a new item
The original plain-language explanation in item 7 already said, “When looking at interest rates, only use the figure calculated per year.” The action and measure are the same (money), so under the “avoid duplicate entries” criterion, this was added to item 7. Only words were added to the title: “; if you must borrow, first convert the interest to an annual rate and compare.” No words were removed from the original title, so the anchor “不用信用卡最低还款” used by references elsewhere is unaffected. The evidence grade remains the original C; it was not changed.

The four-times-LPR threshold is already covered in Section 7, item 15 (Do not borrow at usurious rates). Item 7 keeps just one figure on this threshold, plus two points not covered in item 15: the threshold does not apply to licensed institutions or the seven categories of local financial organizations; interest deducted upfront is calculated against the amount actually received. The note points readers to Section 7, item 15.

## 1. People’s Bank of China Announcement〔2021〕No. 3
- URL: <https://www.gov.cn/zhengce/zhengceku/2021-03/31/content_5597156.htm> (retrieved directly with curl on 2026-10-03; both the main text and the examples in the attachment are on the page)
- Original text of Article 1:「所有从事贷款业务的机构，在网站、移动端应用程序、宣传海报等渠道进行营销时，应当以明显的方式向借款人展示年化利率，并在签订贷款合同时载明,也可根据需要同时展示日利率、月利率等信息，但不应比年化利率更明显。」
- Original text of Article 2:「从事贷款业务的机构包括但不限于存款类金融机构、汽车金融公司、消费金融公司、小额贷款公司以及为贷款业务提供广告或展示平台的互联网平台等。」
- Original text of Article 3:「贷款年化利率应以对借款人收取的所有贷款成本与其实际占用的贷款本金的比例计算，并折算为年化形式。其中，贷款成本应包括利息及与贷款直接相关的各类费用。……若采用分期偿还本金方式，则应以每期还款后剩余本金计算实际占用的贷款本金。」
- Original text of Article 4:「贷款年化利率可采用复利或单利方法计算。复利计算方法即内部收益率法，具体示例见附件。采用单利计算方法的，应说明是单利。」
- Original text of the third example in the attachment:「某消费金融公司贷款，期限为1年，按月还款，共12期，本金为10万元。按照还款计划，借款人在借款当期一次性支付1000元服务费，并从借款后第一个月末起，每月等额偿还8833.3元，其中本金100000/12=8333.3元，分期费（按初始贷款本金的0.5%计算）100000*0.5%=500元。上述贷款以单利计算的综合年化利率约为12.80%。以IRR方法计算的综合年化利率约为13.58%」
- The calculation formula in the attachment is an image, so its text cannot be retrieved from the page.

## 2. Recalculating the official example and the figures calculated for this book
Method: Let the principal received be P (after deducting any fee paid upfront when borrowing), the monthly payment be A, and the number of payments be n. Solve for the monthly interest rate m such that A/(1+m) + A/(1+m)^2 + … + A/(1+m)^n = P. Annualized compound rate = (1+m)^12 − 1; annualized simple rate = m × 12. Solve for m by bisection (in Excel, use `=(1+RATE(n,-A,P))^12-1`).

- Recalculation of the official third example: P = 100000 − 1000 = 99000, A = 8833.33, n = 12. m ≈ 1.0670%, m × 12 = 12.80%, and (1+m)^12 − 1 = 13.58%, matching the two figures in the attachment. So the attachment’s “simple interest” is the monthly internal rate of return multiplied by 12.
- “0.5% × 12 + 1% = 7%” in the entry is a comparison calculated for this book: add the 0.5% monthly installment fee across 12 months, then add the service fee of 1000 yuan, which is 1% of the principal. That is the figure you get by looking only at the fees. 13.58 ÷ 7 ≈ 1.94.
- Credit-card installment example (calculated for this book, not an official example): P = 100000, the fee is 0.6% per payment, there are no other fees, A = 100000/12 + 600 = 8933.33, and n = 12. m ≈ 1.0862%, the annualized compound rate is 13.84%, written as “about 13.8%.” The nominal rate is 0.6% × 12 = 7.2%; 13.84 ÷ 7.2 ≈ 1.92, written as “about 1.9 times.”
- Different repayment periods (0.6% fee per payment, no other fees): 3 payments: 11.32% (1.57 times); 6 payments: 12.95% (1.80 times); 12 payments: 13.84% (1.92 times); 24 payments: 14.10% (1.96 times); 36 payments: 14.00% (1.94 times). The entry says “for 6 to 36 payments, the rate is between 1.8 and 2 times.” Three payments comes to only 1.57 times, so it does not say “all installment plans double the rate.”
- The ratio does not depend much on the fee rate: at 0.5% per payment, 12 payments comes to 11.46% (1.91 times); at 0.75%, it is 17.48% (1.94 times).

## 3. Judicial Interpretation on Private Lending (second amendment in 2020)
- URL: <http://gongbao.court.gov.cn/Details/94b6623974526df7d2430a3c73f050.html> (curl returns a 302 WAF shell; the full text was retrieved in headless Chrome without a proxy. The page note says it was amended for the second time at the 1823rd meeting on December 23, 2020.)
- Original text of Article 1:「本规定所称的民间借贷，是指自然人、法人和非法人组织之间进行资金融通的行为。经金融监管部门批准设立的从事贷款业务的金融机构及其分支机构，因发放贷款等相关金融业务引发的纠纷，不适用本规定。」
- Original text of Article 25:「出借人请求借款人按照合同约定利率支付利息的，人民法院应予支持，但是双方约定的利率超过合同成立时一年期贷款市场报价利率四倍的除外。」
- Original text of Article 26:「借据、收据、欠条等债权凭证载明的借款金额，一般认定为本金。预先在本金中扣除利息的，人民法院应当将实际出借的金额认定为本金。」
- Section 7, item 15 cites Article 26 of the August 2020 amendment decision (法释〔2020〕6 号); in the current text, this is Article 25. Section 7 is outside the scope of this change, so it was not edited.

## 4. 法释〔2020〕27 号
- URL: <https://www.court.gov.cn/fabu/xiangqing/285171.html> (retrieved directly with curl)
- Original text:「由地方金融监管部门监管的小额贷款公司、融资担保公司、区域性股权市场、典当行、融资租赁公司、商业保理公司、地方资产管理公司等七类地方金融组织，属于经金融监管部门批准设立的金融机构，其因从事相关金融业务引发的纠纷，不适用新民间借贷司法解释。」
- In the entry, “consumer finance companies” are classified as licensed financial institutions based on the wording in Article 1 above, “financial institutions established with approval from financial regulatory authorities to engage in lending business.” Consumer finance companies are non-bank financial institutions approved by the National Financial Regulatory Administration.

## 5. One-year LPR
- URL: <https://www.chinamoney.com.cn/chinese/rdgz/20260820/3399885.html> (retrieved in headless Chrome; already used in item 28)
- Original text:「2026年8月20日贷款市场报价利率（LPR）为：1年期LPR为3.0%，5年期以上LPR为3.5%。」4 × 3.0% = 12%. The same month’s figure as item 28 was used; the September figure was not sought.

## Not included
- Interest-rate caps for licensed institutions: 法释〔2020〕27 号 only says that the four-times-LPR rule does not apply to the seven categories of organizations; it does not set a different figure for them. The “24%” and “36%” figures circulating online come from legal-sector articles and local regulatory positions. They were not included because they could not be verified word-for-word against a nationwide official source.
- The 2022 credit-card rules (银保监规〔2022〕13 号) require installment annualized rates to be disclosed. The original text was not retrieved in this round, so this was not included. The 327号 and Announcement〔2021〕No. 3 already provide enough support for “look at the annualized rate.”
- Online lending, loan scams, and debt collection were outside the scope of this work and were not covered.
