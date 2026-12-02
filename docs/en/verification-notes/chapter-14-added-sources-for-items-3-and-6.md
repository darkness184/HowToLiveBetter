# Section 14: Added sources for Items 3 and 6 (2026-10-10)

Task: Add primary sources for the two items whose source fields said only “author's experience, no direct literature.” Official sources were found for both; the evidence grade for each remains C.

## Item 3 (set a screen-lock password on your phone and a PIN for your SIM card)

| Source | How obtained | Key points in original | Decision |
|---|---|---|---|
| 工业和信息化部《工信部提醒！强化个人信息保护意识》，中国政府网转载工信微报，2020-10-22。<https://app.www.gov.cn/govdata/gov/202010/22/464049/article.html> | Retrieved directly with curl, 200 | “After a user's mobile phone is stolen, if they do not promptly report their SIM card lost, this leaves an opening for criminals. Criminals use the weak ‘mobile number + verification code’ method to obtain important personal information, such as a user's ID number, from a government services app. They use the user's personal information to change the mobile service password, deceive and induce the telecom company's customer-service staff into reactivating a SIM card that had been reported lost, and exploit a ‘recover user password’ vulnerability on some online lending platforms to reset the user's payment password and obtain loan funds, ultimately causing the user property losses.” “The Ministry of Industry and Information Technology also reminds users to promptly set a SIM-card password, report a lost phone as soon as possible, and strengthen their awareness of security risks.” | Adopted; the incident and reminder were added to the benefit field |
| US FCC. Protect Your Smart Device. <https://www.fcc.gov/consumers/guides/protect-your-mobile-device> | curl returned 403; obtained with headless Chrome through a proxy | “Establish a strong password to restrict access. If your device is stolen or lost, this will help protect you from both unwanted usage charges and from theft and misuse of your personal data.” | Adopted; supports the screen-lock-password part (the original benefit field discussed only the SIM card) |
| 央视网 2020-10-21《工信部提醒：手机要及时设置SIM卡密码》 | Retrieved directly with curl | Repeats the Ministry of Industry and Information Technology item and gives setup instructions; only this source says “you will be prompted to enter your PIN each time you turn on the phone” | Not adopted. The official original is available, so no media retelling is cited; the item's existing statement about entering the PIN at startup did not rely on this source |
| FCC DOC-398483A1（换卡诈骗规则） | See the issue #28 verification record | Addresses SIM-swap fraud where the other party does not have the physical SIM card | Still not adopted, for the same reason as in the issue #28 verification record |

No research was found: no study compared losses after setting versus not setting a SIM-card PIN or screen-lock password, so the grade was not raised to B. In keeping with the book's practice, operational advice from official agencies is graded C (Items 2 and 4 in this section do the same).

## Item 6 (periodically check logged-in devices and authorized apps)

| Source | How obtained | Key points in original | Decision |
|---|---|---|---|
| UK NCSC. Recovering a hacked account. <https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account> | Obtained with headless Chrome through a proxy | Signs to check include “logins or attempted logins from strange locations or at unusual times”; “A common tactic used by cyber criminals is to set up a forwarding rule, which means that they will automatically be sent a copy of all emails sent to your account (which would allow them to reset your passwords).” Step 3, changing the password, begins “Once you have confirmed there are no unwanted email forwarding rules in place”; Step 4 says, “Once you have changed your passwords, you need to make sure that any devices and apps (that may still be logged in) are logged out of the relevant account… Once you've done this, anyone else attempting to use your account will be prompted to supply the new password.” | Adopted |
| US FTC. How To Recover Your Hacked Email or Social Media Account. <https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account> | Obtained with headless Chrome through a proxy | A sign: “You get a notification that someone logged into your account from a device you don't recognize”; after recovering the account: “Sign out of all devices. That way anyone who's logged in to your account on another device will get kicked out.” “Check your email settings to see if there are rules set up to forward emails. Delete any rules you didn't set up” | Adopted |
| Onaolapo, Mariconti, Stringhini (2016). What Happens After You Are Pwnd. IMC '16. doi:10.1145/2987443.2987475 | Crossref had the citation; Semantic Scholar said the publisher had hidden the abstract; the full-text page on ACM could not be retrieved with headless Chrome; Unpaywall had no open-access version | Full text not obtained | Not adopted. It was considered as support for “people who steal accounts often lie low for a while,” but the claim could not be verified and was not included |

### What changed

- **The order was changed:** The original said “sign out of all sessions, then change the password,” in both the plain-language summary and the note. NCSC's sequence is to check for forwarding rules first, then change the password, and finally sign out of all devices. After sign-out, anyone else has to enter the new password to log in again. Both places now say “change the password first, then sign out of all sessions.” Signing out first would let the other person immediately log back in with the old password.
- **An unsupported sentence was removed:** The opening of the benefit field said “Account thieves often do not act right away; they lie low for a while,” along with a corresponding sentence in the plain-language summary. No verifiable source was found, so both were removed. They were replaced with NCSC's supported point that “criminals commonly set up forwarding rules to secretly receive your emails”; the plain-language summary now also says to check automatic forwarding.
- Both guides explain what to do **after an account is compromised**; neither says to proactively check it on a schedule. The source field therefore says that periodically checking proactively remains the author's experience, and the title was left unchanged.

The grade remains C: both are official how-to guides, and no study has quantified how much regularly checking logged-in devices reduces losses. The benefit magnitude “medium” and the cost tag are unchanged.

## Self-check

- `node tools/check-plain.mjs`: 676 plain-language summaries in total; 0 noncompliant.
- `node tools/check-refs.mjs --check`: passed; all 1,389 references point to the correct items and include an anchor. The note for Item 3 added one reference: “see Item 4 (follow this order if your phone is lost).”
