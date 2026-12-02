# Section 5, Item 46 “How to calculate the costs and benefits of paying into employee pension insurance yourself” · Verification record (2026-10-07)

Task source: issue #89. The reader argued that flexible-employment workers who pay into employee pension insurance have “the same benefits as employees, pay 20% less, get subsidies, and can claim a subsidy in every province” and that “starting to pay is automatically profitable.” The book had already covered gaps in contributions (Section 7, Item 18), transferring coverage (Section 19, Item 19), the requirement for flexible-employment workers to enroll themselves (Section 31, Item 11), and personal pension accounts (Section 5, Item 20), but had not explained how pensions are calculated or how much a person receives for a given contribution. After assessing the topic against the four questions, we added an item.

Tool notes: Located the documents through the gov.cn policy database JSON interface and retrieved the text directly with curl. The contribution-month divisor table was an image on the original page; downloaded it and checked the figures in the image using Read.

## Original sources

| URL | Result | Quotation from the source |
|---|---|---|
| <https://www.gov.cn/zhengce/zhengceku/2008-03/28/content_7376.htm> | Opened; 国发〔2005〕38 号 | Article 3: “城镇个体工商户和灵活就业人员参加基本养老保险的缴费基数为当地上年度在岗职工平均工资，缴费比例为20%，其中8%记入个人账户”; Article 6: “退休时的基础养老金月标准以当地上年度在岗职工月平均工资和本人指数化月平均缴费工资的平均值为基数，缴费每满1年发给1%。个人账户养老金月标准为个人账户储存额除以计发月数” |
| <https://www.gov.cn/zhengce/zhengceku/2008-03/28/W020230524580341594488.jpg> | Downloaded; image attachment “个人账户养老金计发月数表” | Age 50: 195; 55: 170; 60: 139; 61: 132; 62: 125; 63: 117 |
| <https://www.gov.cn/zhengce/zhengceku/2019-04/04/content_5379629.htm> | Opened; 国办发〔2019〕13 号 | Part I: “养老保险单位缴费比例高于16%的，可降至16%”; Part III: “灵活就业人员参加企业职工基本养老保险，可以在本省全口径城镇单位就业人员平均工资的60%至300%之间选择适当的缴费基数” |
| <https://www.gov.cn/yaowen/liebiao/202409/content_6974294.htm> | Opened; the NPC Standing Committee decision on implementing gradual increases to the statutory retirement age and its attached measures | Article 2 of the measures: “从2030年1月1日起，将职工按月领取基本养老金最低缴费年限由十五年逐步提高至二十年，每年提高六个月” |
| <https://www.gov.cn/guoqing/2021-10/29/content_5647616.htm> | Opened; Social Insurance Law | Article 14: “个人死亡的，个人账户余额可以继承”; Article 16: those with a cumulative contribution period of 15 years may receive a monthly pension; those with less may continue paying until they reach 15 years; Article 17: survivors may receive funeral benefits and a survivor’s pension; Article 18: “根据职工平均工资增长、物价上涨情况，适时提高基本养老保险待遇水平” |

## Worked examples (calculated from the formula, not official figures)

Assume the local average monthly wage S = 8000 yuan, and treat “average monthly wage of employees on the job” and “average wage of urban employees across all employment units” as the same figure. Express all amounts in terms of the wage level in the year of retirement, equivalent to discounting by wage growth. Assume the credited interest in the personal account just keeps pace with wage growth, and do not include post-retirement benefit adjustments. Assume retirement at age 60, a contribution-month divisor of 139, 15 years of contributions, and an unchanged contribution index in each year.

- Minimum tier (60%): contribution base 4800, monthly contribution 960, total contributions over 15 years 172800. Basic pension: (8000+4800)/2×15×1% = 960; personal account: 4800×8%×12×15 = 69120, ÷139 ≈ 497.3. Monthly pension ≈ 1457.3; annual pension ≈ 17487. Break-even point: 172800 ÷ 17487 ≈ 9.9 years.
- 100% tier: contribution base 8000, monthly contribution 1600, total contributions over 15 years 288000. Basic pension: 1200; personal account: 115200 ÷ 139 ≈ 828.8. Monthly pension ≈ 2028.8.
- Difference between the two tiers: 115200 in additional contributions, about 571.5 more per month (the book item says about 572), about 6858 more per year, and a break-even point of about 16.8 years.
- One additional year at the minimum tier: 11520 in additional contributions, 64 + 33.2 = 97.2 more per month, about 1166 more per year, and the same break-even point of about 9.9 years, regardless of the total contribution period (the formula is linear in the number of years).

The benefit magnitude is rated “large”: under the money measure, the amounts involved are in the hundreds of thousands of yuan. Evidence grade A: the formula, contribution rates, contribution-base range, contribution-month divisors, and minimum contribution period all come from verified official sources; the worked example simply applies the formula, and the book item states that it is “an example calculated from the formula.”

## Parts of the reader’s draft that were not accepted

- “Starting to pay is automatically profitable”: the worked example above takes about 10 years to break even, so this claim was not included.
- “Pay 20% less”: flexible-employment workers pay the full 20% themselves; employees pay 16% through their employer plus 8% personally. So the only accurate statement is that the total contribution rate is below 24%, while the individual’s actual burden is higher than an employee’s. This distinction was added to the note.
- “You can get a subsidy and claim one in every province”: nationwide social-insurance subsidies are limited to specific groups, such as people with employment difficulties, are paid after contributions have been made, and are available for at most three years. This is already covered in Section 7, Item 12. “Claim one in every province” has no official basis and was omitted.

## Revisions after the reader’s follow-up (2026-10-07)

The reader followed up: “The bulk of the pension is linked to the local average wage, so you can’t simply calculate it as a fixed amount per contribution.” Average wages vary considerably by region (Shanghai’s is about twice Hebei’s). The reader also raised survivor-pension benefits and whether pensions could still be paid as the population declines. The changes were handled as follows:

- The example originally said “does not include interest or future wage increases,” which made it sound like a simple calculation using nominal amounts. In fact, the calculation has always been based on multiples of the local average wage, equivalent to converting amounts to the wage level in the year of retirement. The assumptions were rewritten to explain that amounts paid in earlier years are smaller in face value, while the pension is paid at the average wage level at retirement; calculating break-even using face value alone gives a period shorter than 9.9 years. We did not add a nominal break-even period using a separate wage-growth rate, because that figure depends on the assumed growth rate and could misleadingly appear definitive.
- The break-even period does not depend on the local wage level: both contributions and the basic pension are proportional to S in the formula ((S+0.6S)/2 and 0.2×0.6S), so S cancels out. A sentence was added to the main text.
- At the minimum tier, the basic pension is 960 yuan and the personal-account pension is about 497 yuan. The basic pension is the larger part, and the main text now says so.
- Survivor’s pension: the original note already stated that survivors may receive funeral benefits and a survivor’s pension (Article 17 of the Social Insurance Law); no change was made.
- Whether pensions can still be paid as the population declines: only Article 13 of the Social Insurance Law was added: “基本养老保险基金出现支付不足时，政府给予补贴” (“If the basic pension insurance fund has insufficient funds to make payments, the government provides a subsidy”). No prediction was made about whether full payments will be made in the future.
