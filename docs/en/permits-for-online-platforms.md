# What licenses does a website or platform need? Comparison and server-selection tables

This long-form guide corresponds to Section 26 of the README. It contains three tables and a few explanations of points that are easy to get wrong. The main entries and their sources are in the README. For company registration and tax filing, see Section 12 (Starting a business and trading). For legal pitfalls for employed technical workers, see Section 11 (Legal red lines for programmers and technical workers).

## 1. First identify what kind of business you operate

A website often covers several business categories at once. If it covers several, you may need several licenses; you cannot just pick one.

| What you do | Business category | What you need | Main basis |
|---|---|---|---|
| A free information site, personal blog, or company website | Non-commercial internet information services | ICP filing. It is not a license; it is a filing with the competent authority before opening the site | Article 4 of the Internet Information Services Administrative Measures |
| Paid memberships, value-added services, or paid content | Commercial internet information services | Value-added telecommunications business operating license (information service). This regulates charging users | Articles 3, 4, and 7 of the same measures |
| Selling goods or services on your own website or app, without third-party merchants; or operating only a mini-program, public account, or online store | The Guangdong Communications Administration says this is not a value-added telecommunications business under MIIT requirements | No value-added telecommunications license is required. If you let other merchants open stores, follow the requirements in the two rows below | Guangdong Communications Administration, 2025 FAQ, first item |
| Connecting buyers and sellers and handling transactions and orders | Online data processing and transaction processing services | Value-added telecommunications business operating license (B21). This regulates handling transactions for buyers and sellers | Telecommunications Business Classification Catalogue (2015 edition), B21 |
| Livestreaming with on-camera hosts, including game streaming | Online performance | Internet Culture Business License with online performance in its business scope. Without it, hosts cannot appear on the site | Article 4 of the Administrative Measures for Online Performance Business Activities |
| Producing video programs, aggregating programs from elsewhere, or letting users upload videos | Internet audiovisual program services | License for Dissemination of Audiovisual Programs Through Information Networks. This regulates streaming video programs on the site | Articles 7 and 8 of the Administrative Provisions on Internet Audiovisual Program Services |
| Selling goods during livestreams | Livestream marketing | Obtain the licenses required in the rows above. You must also verify merchants and retain records | Article 8 of the Administrative Measures for Online Livestream Marketing (Trial) |
| Providing news and information | Internet news information services | Internet News Information Service License. Without it, the site cannot publish news | Article 5 of the Administrative Provisions on Internet Livestreaming Services |
| Building your own data center and selling server hosting or bandwidth | Internet data center services and internet access services | Value-added telecommunications business operating license (B11, B14). This regulates selling data-center facilities and bandwidth to others | Telecommunications Business Classification Catalogue (2015 edition), B11, B14 |

A 2021 guidance opinion from seven departments states most clearly which license applies to each kind of livestream: “A livestream platform conducting commercial online performance activities must hold an Internet Culture Business License and complete ICP filing; a livestream platform providing online audiovisual program services must hold a License for Dissemination of Audiovisual Programs Through Information Networks (or complete registration in the National Online Audiovisual Platform Information Registration Management System) and complete ICP filing; a livestream platform providing internet news information services must hold an Internet News Information Service License.”

There are three kinds of livestreaming. For performances by hosts, obtain an Internet Culture Business License. For online audiovisual programs, obtain a License for Dissemination of Audiovisual Programs Through Information Networks or complete registration in the National Online Audiovisual Platform Information Registration Management System. For news, obtain an Internet News Information Service License. The first two also require ICP filing.

### Three points that are easy to get wrong

**An individual cannot obtain a value-added telecommunications license.** The first application requirement says, “The operator must be a company established in accordance with the law.” You must first establish a company; an individual cannot apply with an ID card. A company operating only within one province must have registered capital of at least 1 million yuan; one operating across provinces must have at least 10 million yuan. The review period is 60 days after submission, and the license is valid for five years. If you plan to charge for services, you must set up a company first. See Section 12 (Starting a business and trading) for how to do so.

**Private companies are generally unable to obtain the audiovisual-program license.** The application requirements say the applicant must “have legal-person status and be a wholly state-owned or state-controlled entity.” In other words, the license is issued only to entities funded or controlled by the state. Individual entrepreneurs therefore cannot obtain this license to make long-form videos or produce their own programs. For livestreaming, the license you need is the Internet Culture Business License.

**No official document explicitly says, “An e-commerce platform must obtain an EDI license.”** EDI refers to the B21 license in the table above, formally called Online Data Processing and Transaction Processing Services. MIIT’s application guide only says, “Apply for the corresponding telecommunications business operating license according to the definition of the business.” MIIT has also separately replied twice that ride-hailing platforms need only file their websites, and that equity and bulk-commodity trading platforms also need only website filing. So this guide quotes only the original definition of B21. You and your local communications administration must determine whether your business needs it. Call the local communications administration to confirm before applying.

## 2. A platform’s day-to-day obligations

Getting a license only allows you to open. You must also do the following every day after opening. The fines for failing to do so are listed in the items in Section 26.

| Obligation | Specific requirement | Source |
|---|---|---|
| Verify and register merchants who open stores on your platform | Recheck and update the information at least once every six months | Article 24 of the Measures for the Supervision and Administration of Online Transactions |
| Report merchants’ identity information | Report it to the market-regulation department every January and July | Article 25 of the same measures |
| Report tax-related information | Report it to the tax authority within the month after each quarter ends | Article 4 of the Provisions on Reporting Tax-Related Information by Internet Platform Enterprises |
| Keep transaction information | At least three years after the transaction is completed | Article 31 of the E-Commerce Law |
| Keep livestream content and logs | 60 days | Article 16 of the Administrative Provisions on Internet Livestreaming Services |
| Keep online performance videos | At least 60 days | Article 13 of the Administrative Measures for Online Performance Business Activities |
| Keep network logs | At least six months | Article 23(3) of the Cybersecurity Law |
| Handle infringement notices | Forward the merchant’s statement to the complainant. If there is no further action within 15 days, restore the content | Article 43 of the E-Commerce Law |
| Provide a complaint and report channel | Put it somewhere prominent and make it easy to use | Article 16 of the Provisions on the Governance of the Online Information Content Ecosystem |

There are four different retention periods, and each applies separately: three years for transaction information, 60 days for livestream content, and six months for network logs. Keep a merchant’s identity information for three years from the day the merchant leaves the platform. Design your storage system around the longest period, not the shortest.

## 3. Choosing a server: how to choose among three options

Answer these questions before comparing prices.

| Question | If the answer is | Then |
|---|---|---|
| Can your site tolerate being down for one day? | Yes | The cheapest VPS (virtual private server) should be enough |
| Do users register, make transactions, or upload content? | Yes | Use a cloud server from a major cloud provider. Choose one that lets you back up the whole server at any time and temporarily increase its capacity |
| Do you have someone dedicated to managing servers? | No | Do not colocate a whole server in a data center |
| Are bandwidth or hardware your biggest expenses? | Yes, and you have someone to manage them | Only then consider colocating a whole server in a data center |

**Small providers are not automatically unsuitable, but check them before using one.** Colocating a server in a data center and providing internet access to others each require a license. They are value-added telecommunications services. Check by opening MIIT’s Telecommunications Business Market Integrated Management Information System at tsm.miit.gov.cn and searching the company’s full legal name. If no license appears, rule it out. Providers charging about half the usual price often carry one of three risks: overselling server capacity, the owner disappearing, or an upstream provider being blocked. If something goes wrong with a licensed provider, you can complain to the communications administration. If it is unlicensed, you may not even know where to appeal.

**Hosting inside or outside mainland China.** A server hosted in mainland China needs an ICP filing. An access provider cannot provide connectivity to an unfiled site. Hosting abroad can indeed avoid filing. But your users are in mainland China, and the money you collect is there too. Every platform obligation in Section 26, Items 5–10 still applies. Hosting abroad also adds the cost of cross-border data transfers. Sending mainland users’ personal information to a server abroad counts as an outbound transfer. It must meet one of the four conditions listed in Article 38 of the Personal Information Protection Law. You must also obtain separate consent; do not bundle it into a general agreement for users to accept together with other terms. Count the number of people cumulatively from January 1 of the current year. If there are fewer than 100,000 people, none of the following three routes is required. For 100,000 to 1 million people, either sign a standard contract or obtain certification. For more than 1 million people, apply for a security assessment.

**Backups.** Keep backups in at least two places, and do not keep both copies with the same provider in the same region. This is based on experience, not a legal requirement.

## 4. Limits of this guide

- For all provisions mentioned above, use the source entries in Section 26 of the book’s README. They contain document numbers, article numbers, and links.
- These rules change quickly. This section was checked in September 2026. Before relying on it, open the original pages again. Pay particular attention to two changes: article numbers in the Cybersecurity Law were adjusted from January 1, 2026; and the rules on minors’ livestream tipping were changed in April 2026 to vary by age.
- Some original texts could not be obtained; each is recorded in [the verification record](verification-notes/chapter-26-building-a-website-or-platform.md). One is whether e-commerce platforms are explicitly required to obtain an EDI license. The other is a judicial interpretation that directly treats unlicensed online culture or audiovisual services as the crime of illegal business operations.
