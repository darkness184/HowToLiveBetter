# Addition: Section 32, Items 11 and 12 — U.S. OPT Unemployment-Day Limits and Canadian Provincial Attestation Letters

2026-10-14. Both items were appended to the end of Section 32; neither was inserted into the middle. This section has fewer than 20 items, so it does not need a section-opening guide. Duplicate check: a full-book grep for “OPT,” “PAL,” “provincial attestation letter,” and “STEM” returned no matches.

Four checks: ① Readers going to the United States or Canada to study may encounter this; ② the OPT unemployment-day limit is a hard cutoff that can cost someone their immigration status. Many people know that “you can look for a job on OPT,” but not that there is a maximum number of days without work. The exemption for Canadian master’s and doctoral students starting in 2026 is a new change, and few people know that they need a new attestation letter after a refusal; ③ these are new actions (track the days; file the application before graduation; ask about tuition refunds before getting the letter); ④ official original sources are available.

## Item 11: OPT unemployment days

### 1. 8 CFR 214.2(f)(10)(ii)(E)
- URL: <https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2>; this check used the eCFR version API to retrieve the full text of the 2026-10-09 version (`/api/versioner/v1/full/2026-10-09/title-8.xml?part=214&section=214.2`; a proxy and `--compressed` are required).
- Original text: “(E) Periods of unemployment during post-completion OPT. During post-completion OPT, F-1 status is dependent upon employment. Students may not accrue an aggregate of more than 90 days of unemployment during any post-completion OPT period described in 8 CFR 274a.12(c)(3)(i)(B). Students granted a 24-month OPT extension under paragraph (f)(10)(ii)(C)(2) of this section may not accrue an aggregate of more than 150 days of unemployment during a total OPT period, including any post-completion OPT period described in 8 CFR 274a.12(c)(3)(i)(B) and any subsequent 24-month extension period.”
- This passage is identical, word for word, in the 2026-09-01 and 2026-10-09 versions. The new fixed admission period rule did not change it.

### 2. Application deadline: 60 days or 30 days
- In the 2026-09-14 version, (f)(11)(i)(B)(2) says: “the student may properly file his or her Form I-765 or successor form up to 90 days prior to his or her program end date and no later than 60 days after his or her program end date. The student must also file his or her Form I-765 or successor form with USCIS within 30 days of the date the DSO enters the recommendation for OPT into his or her SEVIS record.”
- Starting with the 2026-09-15 version, the same sentence changed to “no later than 30 days after his or her program end date.” The eCFR version history shows a substantive amendment to 214.2 on 2026-09-15. It corresponds to the fixed admission period rule published on 2026-07-17 and originally scheduled to take effect on 2026-09-15 (Section 32, Item 2). The eCFR does not reflect the court’s suspension, so its current page now shows 30 days.
- During the court’s suspension, the old rule applies. The USCIS page still says 60 days: <https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students> (retrieved 2026-10-14): “Initial post-completion OPT … Must apply within 30 days after your DSO enters the recommendation for OPT into your SEVIS record, and May apply up to 90 days before you complete your degree, but no later than 60 days after you complete your degree.”
- Therefore, the item states 60 days, notes that the new rule would change this to 30 days, and recommends filing before graduation.

### 3. SEVP guidance: not registering an employer counts as unemployment and may lead to manual termination
- URL: <https://studyinthestates.dhs.gov/sevis-help-hub/student-records/fm-student-employment/f-1-optional-practical-training-opt> (retrieved with a proxy on 2026-10-14)
- Original text: “While students are not required to have an employer when OPT is requested in SEVIS, students authorized for post-completion OPT are expected to be employed. A student on post-completion OPT can be unemployed for a total of 90 days. A student whose record lacks employer information is considered unemployed. SEVP officials can manually terminate a student who accrues 90 total days of unemployment.”

### 4. Proposed OPT fee
- The Federal Register API returned this summary for document No. 2026-20660: “This rule proposes new fees for Optional Practical Training (OPT) … $70,000 for initial OPT; and $30,000 for any subsequent OPT.” It is a Proposed Rule, published 2026-10-08, with comments_close_on 2026-11-09.
- URL: <https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees>
- This is only a proposal; the item’s note says it has not taken effect.

### Evidence level and benefit scale
- Evidence level A: the original federal regulation and official guidance.
- Benefit: large; scope: personal freedom. Exceeding the limit can result in termination of F-1 status. This is the same level of consequence as Items 3 and 4 (violating visa conditions and losing status), so the same scale used in this section applies.

## Item 12: Canadian provincial attestation letters (PAL/TAL)

### 1. IRCC, Provincial attestation letter or territorial attestation letter
- URL: <https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/provincial-attestation-letter.html> (curl timed out; retrieved with headless Chrome and a proxy; the page’s dcterms.modified value is 2026-09-02)
- What it is: “The provincial attestation letter or territorial attestation letter (PAL/TAL) is a letter from the province or territory where you plan to study that confirms there's space for you provided by the designated learning institution (DLI) you plan to attend usually required to apply for a study permit”; “It confirms that you've been assigned one of the available spaces to study in that province or territory.”
- How and when to get it: “You should contact your school (DLI) to find out how to apply for a PAL/TAL.”; “You should submit a PAL/TAL with your study permit application, not after”
- Exemptions (excerpt): “preschool primary school (including kindergarten) secondary school (up to grade 12) degree-granting graduate program at the master's or doctoral level at a public DLI starting January 1, 2026”; “You're an exchange student studying under an exchange arrangement between your home institution and a DLI in Canada, and you don't pay tuition fees to the DLI.”; “You're applying for a study permit extension at the same DLI and level of study as your current study permit.”; “You need to provide proof that you meet one of the above exceptions if you don't provide a PAL/TAL with your study permit application.”
- Quebec: “If you want to study in Quebec, you need an attestation of issuance of your Quebec Acceptance Certificate (CAQ), which is issued by the Government of Quebec.”
- Validity: “until December 31, 2026, for the 2026 study permit cap year”; “Your PAL/TAL needs to be valid when you apply for your study permit. It does not need to be valid when you start your studies.”
- Getting a new letter: “You can't reapply with the same PAL/TAL if your study permit application was approved or refused.”; “As of January 22, 2025, you must get a new PAL/TAL before you submit your study permit application when changing schools.”

### 2. IRCC, Study permit: Get the right documents
- URL: <https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html> (retrieved with headless Chrome and a proxy; dcterms.modified: 2026-10-06)
- Original text: “Get a provincial or territorial attestation letter (PAL/TAL) from your school. In most cases, you need to accept your offer and pay your tuition fees, either in part or in full, to get your PAL/TAL.”

### Evidence level and benefit scale
- Evidence level A: original text on the immigration department’s official website.
- Benefit: medium; scope: money. This is a reasoned judgment: applying without the letter or reapplying with an old letter may cost the application fee, time, and tuition that may not be fully refunded. These are financial and time costs, not consequences to personal freedom. The official site does not set a uniform tuition-refund amount if an application is refused, so the item only tells readers to ask their school and gives no figure.
- The claim “an application without an attestation letter will be returned” was not included because it could not be found verbatim on either page.
