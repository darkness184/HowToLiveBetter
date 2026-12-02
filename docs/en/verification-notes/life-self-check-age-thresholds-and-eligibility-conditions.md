# Life Self-Check: Age Thresholds and Eligibility Conditions

Verification date: 2026-10-21.

This review checked whether the self-check questions match the existing main text. It did not create new screening or vaccination guidelines.

The page previously used age bands of 30–44, 45–59, and 60 or older to determine which questions to show. These bands could not distinguish the 35-, 40-, 50-, and 65-year thresholds in the main text. The page now asks for age in completed years; ages are not inferred from the old bands. The hepatitis B question's decision condition has changed, so the old answer is no longer counted; other answers are retained. When age is entered, only the relevant questions are redrawn. The basic-information controls are not rebuilt, avoiding loss of focus or swallowing the next click.

| Question | Main-text location | Self-check threshold |
| --- | --- | --- |
| Check fasting blood glucose if overweight | Section 1, Item 8 | Age 35; also show the overweight prerequisite |
| Breast cancer screening | Section 1, Item 17 | Women, age 40 |
| Colorectal cancer screening | Section 1, Item 19 | Age 45, retaining the original self-check starting age |
| Shingles vaccine | Section 1, Item 21 | Age 50 |
| Annual flu shot for older adults | Section 1, Item 20 | Age 60, retaining the original self-check starting age |
| Pneumococcal vaccine | Section 1, Item 22 | Age 65 |
| Bone-density test | Section 1, Item 39 | Women, age 65; for other high-risk circumstances, see the main text |

The result cards previously parsed notes but did not display them. As a result, the warning about kidney impairment and potassium-sparing medicines in Section 2, Item 9 did not appear alongside the low-sodium-salt recommendation. The cards now display the full note before the benefits summary, and the copied action list also includes the note. The low-sodium-salt question now separately tells people for whom it is unsuitable to skip it. The hepatitis B question has also removed the simplified prerequisite “get vaccinated if you have no antibodies.”

Added the zero-dependency check `node tools/check-selfcheck.mjs`, which uses the actual questions, main text, and page script. It covers question matching, age boundaries, invalid ages, retention of old answers, display of notes in results and copied content, and HTML escaping. CI now runs the self-check, and `selfcheck.html` has been added to the trigger paths.
