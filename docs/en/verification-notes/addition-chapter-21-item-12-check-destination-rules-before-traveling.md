# Addition: Section 21, item 12 — Check destination rules before traveling abroad with medication

Added on 2026-10-14. The book previously had no item on “carrying medication across borders” (searches for `伪麻黄碱`, `可待因`, `带药`, and `携带药品` returned no matches). Section 8, item 29 covers carrying things for someone else, and Section 34 covers taking medication at home; neither covers crossing a border with medication.

Four checks: People traveling or studying abroad commonly bring cold medicine and their own prescription medication; most do not know that Japan regulates pseudoephedrine as a stimulants' raw material and codeine as a narcotic. The actions (check the rules, bring the original packaging and supporting documents, carry only an amount for personal use, and carry the medication yourself) were not covered elsewhere in the book. Official destination-country websites and the original Chinese regulations were available.

The destinations covered are Japan and Singapore; the original texts for both could be retrieved word for word from official websites. The UAE health authority page was not retrieved, so the item does not mention the UAE. An older page on the China Foreign Ministry's Consular Service website, `cs.mfa.gov.cn/gyls/lscs/201106/t20110615_876383.shtml` (cited in Section 8, item 29 for “What advice is there for Chinese citizens preparing to go abroad?”), returned “the page you requested does not exist or has been deleted” this time, so it was not cited. Instead, the Consular Reminder from the Chinese Embassy in Japan is cited. The source link in Section 8, item 29 is now broken and needs to be handled in the main task.

All pages were retrieved on 2026-10-14 using curl (overseas sites accessed through proxy 127.0.0.1:7890). These are all government websites, not media reports, so the citation rules do not require web archives.

## 1. Japan Ministry of Health, Labour and Welfare Narcotics Control Department: Bringing medication containing controlled substances across the border

- URL: <https://www.ncd.mhlw.go.jp/en/application2.html>
- “When you enter/leave Japan carrying your medicine containing controlled substances in Japan for your own medical use, you needto get a permission in advance.” (The original runs “needto” together.)
- “Some medicines can't be imported/exported to/from Japan, even if these are prescription medicines in your country.”
- “If your medicine is in "Narcotics" and/or "Stimulants' Raw Materials", you need to get a permission before you enter/leave Japan.”
- Examples: “Narcotics:Morphine, Fentanyl, Oxycodone, Codeine, Tapentadol, GHB…”; “Srimulants Raw Materisls:Lisdexamfetamine(Vyvanse, Elvanse...), Pseudoephedrine…”; “Psycotropics (no permission required) : Methylphenidate(Dexmethylphenidate), Zolpidem, Alprazolam, Clonazepam,Diazepam, Buprenorphine …” (spelling errors are as in the original).
- Doctor's certificate requirement: “You need to get a medical certificate from the doctor who prescribed your medicine.” It must include your name and address, the specific reason for taking the medication, its name, dosage and strength, the doctor's signature, and an issue date within the previous 3 months.
- “You should apply at least 14 days prior to your travel.”
- “When you enter/leave Japan, you must carry your medicine with yourself. (You can't send your medicine to/from Japan and you can't also entrust carrying it to other people, such as your family.)”
- Psychotropic drugs: “If you intend to import / export the psychotropicsequal to or less than the amount indicated in the Table(*3) (excluding injection form), you don't need a certificate written by yourdoctor nor the permission by authorities”. A doctor's certificate is required for quantities exceeding the table limit.
- Prohibited substances: heroin, opium powder, methamphetamine and amphetamine, and methaqualone, “even if they are prescribed medicines in yourcountry”.

## 2. Japan's list of controlled substances (2024-12-12 edition)

- URL: <https://www.ncd.mhlw.go.jp/dl_data/keitai/cotrolled_substances_list20241212%20.pdf>; text can be extracted with pdftotext.
- “Ephedrine, Pseudoephedrine (*Any substances containing 10% or less of ephedrine or pseudoephedrine are excluded.)”, category SRM (Stimulants' Raw Materials).
- “Codeine, Ethylmorphine, other morphine ether (*Any substances containing 1% or less of codeine or its salt are excluded.)”. Codeine is classified as a narcotic according to the application guide page (“Narcotics: … Codeine”); the category column is misaligned in the PDF text extracted with `-layout`, so the guide page is used for the category.
- The item only states the “over 10%” and “over 1%” thresholds. It does not estimate whether a particular cold medicine sold in China exceeds them: the percentage is by weight of the entire preparation, while package inserts usually state only the number of milligrams per tablet, which readers cannot calculate themselves. The note therefore tells readers to check the ingredient list and ask a doctor.

## 3. Japan Ministry of Health, Labour and Welfare: Quantity limits for medication carried for personal use

- English page URL: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html>
  - “when you bring medicines for personal use into Japan, you have to apply for Import Confirmation, and receive it before you leave home, and show it to the officer at customs. When you bring medicines for personal use into Japan up to the amount described below, you do not have to apply for Import Confirmation.”
  - “Poison, Deadly poison, Prescription drug : Up to 1 month supply”; “Drug for external use (excluding Poison, Deadly poison, Prescription drug) : Up to 24 per one item”; “Other Drugs, Quasi drugs : Up to 2 month supply”
  - “It is strictly prohibited to import narcotics and Stimulants' Raw Materials into Japan except in the case of prescribed narcotics and Stimulants' Raw Materials for a specific patient bringing them with permission before you enter Japan.”
- Japanese page URL: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1.html>
  - “令和2年9月1日以降、薬監証明に代えて輸入確認証を取得していただくことになりました” (from 2020-09-01, an “Import Confirmation Certificate” replaced the “Import Certificate”; the item uses the newer term).
  - “毒薬、劇薬又は処方箋薬 :用法用量からみて 1ヶ月分以内”; “上記以外の医薬品・医薬部外品:用法用量からみて 2ヶ月分以内”
  - “医療用向精神薬(ジアゼパム、トリアゾラム等)の携帯輸入: 1ヶ月分を超える分量又は注射剤を携帯輸入する場合は、事前に輸入確認証を取得する必要があります” (The item translates “ジアゼパム、トリアゾラム” as “diazepam and triazolam”.)
  - “本人が携帯せずに、他の人に持ち込んでもらったり、国際郵便等によって海外から取り寄せることはできません”
- Since 2025-07-01, Import Confirmation applications are generally submitted online (“令和７年７月１日より上記の申請区分についてはオンライン申請が原則となっております”, on the “医薬品等輸入確認情報システム” page: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/index_00021.html>). This detail is not included in the item.

## 4. Consular Reminder from the Chinese Embassy in Japan

- URL: <https://jp.china-embassy.gov.cn/jbwzlmnew/lszcnew/LSBHYXZ/LSBHLBZN/201811/t20181113_9475556.htm> (2018-11-13, “Chinese Embassy in Japan Series of Consular Reminders No. 93”)
- “根据日本法律规定，违法违规携带免税品、药品及其他禁止和限制性商品入境日本，违者将被罚款、拘留甚至判刑，违禁品将被没收。”
- “中国驻日本大使馆提醒来日中国公民遵守日本法律法规，向海关主动、如实申报携带物品，切勿携带违禁品入境。”

## 5. Singapore Health Sciences Authority (HSA): Bringing personal medication into Singapore

- URL: <https://www.hsa.gov.sg/travelling-with-medication-and-medical-devices/personal-medications/> (footer: “last updated on 14 October 2026”). The old address `/personal-medication` returned 404; the current address was found in sitemap.xml.
- “You may bring up to 3 months' supply if no approval is needed and the medication is not prohibited. You are required to carry with you a copy of a valid prescription/doctor's letter from your country of residence. Each medication should be in their original container/packaging and also labelled with the patient name, medication name and quantity by the dispensing pharmacy.”
- “Please note that imports of quantities exceeding 3 months' supply are not allowed.”
- “You are not allowed to import or carry personal medications for another person, except for immediate family members for whom the products were prescribed.” The item follows this by saying: “You may carry medication for someone else only if it is prescribed for an immediate family member.”
- “Failure to comply will result in your medication being confiscated or enforcement action may be taken.”
- Prohibited items include “Medications in chewing gum form”, among others.
- “You must apply for approval if you intend to bring personal medications which contain controlled substances.” “Submit your application at least 2 weeks before your arrival in Singapore”
- The list of controlled ingredients is in Appendix A of the Document Guide linked on that page; it was not retrieved in this review, so the item does not say whether pseudoephedrine or codeine requires approval in Singapore.

## 6. China: Carrying medication across the border

- Customs Law (amended in 2021, flk sxx=3, in force), Article 46: “个人携带进出境的行李物品、邮寄进出境的物品，应当以自用、合理数量为限，并接受海关监管。” <https://flk.npc.gov.cn/detail?id=ff8081817ab22b8a017abd719e0f05c0>
- Regulations on the Administration of Narcotic Drugs and Psychotropic Substances (third amendment on 2024-12-06, effective 2025-01-20, flk sxx=3, in force), Article 44: “因治疗疾病需要，个人凭医疗机构出具的医疗诊断书、本人身份证明，可以携带单张处方最大用量以内的麻醉药品和第一类精神药品；携带麻醉药品和第一类精神药品出入境的，由海关根据自用、合理的原则放行。” <https://flk.npc.gov.cn/detail?id=ff8081819c230ff2019c2d0fcaed641d>
- Both texts were downloaded as docx files through the flk API and checked word for word.

## Evidence grade and benefit magnitude

- Evidence grade A: All sources are original texts from government websites. The figures (10%, 1%, 14 days, 1 month, 2 months, 3 months, and 2 weeks) were all verified word for word.
- Benefit magnitude “high”: The metric is personal freedom. For violating Japan's rules on carrying medication, the original text of the Chinese Embassy in Japan says the penalties include “fines, detention, and even imprisonment,” which corresponds to “avoiding criminal liability = high.” This rating uses the most serious possible consequence; most violations (such as exceeding the limit for ordinary medication) actually result in confiscation or completing additional procedures, not criminal penalties.
- Cost tag: Most people only need to check an official website once; money=0 and time=low. People carrying controlled medication must obtain a doctor's certificate and apply at least two weeks in advance; this is stated in the cost field. The tag reflects what applies to most readers.
