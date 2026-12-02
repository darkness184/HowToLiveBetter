# Sources added: Section 29, Item 12 (put off all irreversible major decisions for the first three months after a major setback)

2026-10-10. The original Sources field said “author’s experience, no direct literature,” and the evidence grade was C. This round added three sources whose original wording could be checked, and the grade was changed to B. The item title, cost label, and plain-language summary were unchanged.

## Sources added

### 1. Grief guide from the U.S. National Institute on Aging (NIA)

- URL: https://www.nia.nih.gov/health/grief-and-mourning/coping-grief-and-loss
- The old address provided as a lead, `/mourning-death-spouse`, still returns content, but its canonical URL points to the one above, so the canonical URL is used in Sources. The page’s JSON-LD gives datePublished 2017-06-03 and dateModified 2026-01-26.
- Retrieval method: Git Bash curl with proxy `-x http://127.0.0.1:7890` and a browser UA; HTTP 200.
- Original text (verbatim):
  - “People who are grieving often cry easily and can have: Trouble sleeping Little interest in food Problems with concentration A hard time making decisions”
  - (subheading) “Postpone major decisions if possible”; text: “If you have a choice, delay major life decisions until you are feeling better. It's better to avoid making a big change, such as selling your home or leaving your job, when you are grieving and perhaps not thinking clearly.”
- Note: NIA gives no specific duration. The commonly circulated claim “do not make major decisions for a year after being widowed” was not found in the NIA original text in this round and was not included.

### 2. Lerner, Li, Weber (2013), The financial costs of sadness

- DOI 10.1177/0956797612450302, PMID 23150274, Psychological Science 24(1):72-79. Abstract retrieved from Europe PMC.
- Original abstract: “In three experiments, we randomly assigned participants to sad- and neutral-state conditions, and then offered intertemporal choices.” “Relative to median neutral-state participants, median sad-state participants accepted 13% to 34% less money immediately to avoid waiting 3 months for payment.” “Experiment 3 revealed that sadness made people more present biased (i.e., wanting something immediately), but not globally more impatient.”
- Limitation: sadness was induced in a laboratory; it was not actual bereavement. The outcome was choice preference, not an actual financial outcome. The item explicitly says this was “not actual bereavement.”

### 3. U.S. Federal Trade Commission (FTC) consumer alert

- URL: https://consumer.ftc.gov/consumer-alerts/2023/06/imposters-prey-families-preparing-funeral-loved-one
- By Alvaro Puig, 2023-06-15. Curl retrieved only a 1.3 KB shell page; headless Chrome with proxy retrieved the article.
- Original text: “The imposters pretend to be from the funeral home and say that, unless the family pays more money immediately, the funeral will be canceled.” “Resist the pressure to act immediately. Honest businesses will give you time to make a decision.”

### Retained

- National Health Commission document Guo Wei Yi Zheng Fa〔2026〕No. 8 (a plan by 25 departments) was retained unchanged.

## Why the evidence grade changed from C to B

- The direction of the advice (judgment can worsen during grief; do not rush to decide) is supported by an official grief guide and one randomized experiment, which meets the definition of “supported by research but difficult to quantify / single study.”
- It was not upgraded to A: no study directly compares financial outcomes for bereaved people who defer decisions with those who do not, and there is no meta-analysis.
- “Three months” and “an amount exceeding one month’s income” remain the author’s own thresholds, as stated in the remarks.

## Checked but not included

- Reviews on “stress and decision-making” (such as Starcke & Brand 2012) concern the effects of acute stress on experimental tasks and are far removed from financial decisions made months after bereavement, so they were not added.
- A Europe PMC search for “bereavement/widowhood + financial decision / fraud” found no studies directly assessing the quality of financial decisions or scam rates after bereavement. Most results concerned general risk factors for scams targeting older people.
- CFPB, UK NHS, and Cruse: this round did not retrieve an original page containing advice to “delay major decisions”; Cruse is a charity, not an official agency, and is not preferred under the rules.
- The FBI’s Funeral and Cemetery Fraud page: curl retrieved only a shell page of about 6 KB. The FTC article was sufficient, so no further search was made.

## Self-check

- `node tools/check-plain.mjs`: 676 plain-language summaries, 0 failing.
- `node tools/check-refs.mjs --check`: all 1385 references passed.
