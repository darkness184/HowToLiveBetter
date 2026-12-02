# Addendum: Section 6, entry 31 — Don't rely on an AI chatbot to diagnose illnesses or answer legal questions

2026-10-09, issue #103, “When is AI untrustworthy?” The reader wanted the book to address three things: why large language models hallucinate, how to verify answers using external sources, and why people should not blindly trust AI's professional answers before major decisions. Four questions were considered: ordinary readers often ask AI about health and legal matters; AI answers sound confident, so many people may not think to verify them; existing AI entries in the book cover only proxy services (Section 11, entry 19, and Section 14, entry 10), AI-generated images (Section 9, entry 1), and service filing (Section 11, entry 17), not whether to trust AI answers; and the sources are peer-reviewed randomized trials and law journals. The user decided to place this in Section 6's “reverse” list.

The mechanism (issue point 1) is not explained in detail, following the book's rules; it appears in one sentence in the note only.

## 1. Randomized trial of ordinary people using AI to assess health conditions
- Citation: Bean AM et al. (2026). Nature Medicine 32(2):609-615. <https://doi.org/10.1038/s41591-025-04074-y> (PMID 41663592, PMC12920132); full-text XML retrieved through the Europe PMC REST API. Volume, issue, and page numbers checked against Crossref.
- Original abstract: “We tested whether LLMs can assist members of the public in identifying underlying conditions and choosing a course of action (disposition) in ten medical scenarios in a controlled study with 1,298 participants. Participants were randomly assigned to receive assistance from an LLM (GPT-4o, Llama 3, Command R+) or a source of their choice (control). Tested alone, LLMs complete the scenarios accurately, correctly identifying conditions in 94.9% of cases and disposition in 56.3% on average. However, participants using the same LLMs identified relevant conditions in fewer than 34.5% of cases and disposition in fewer than 44.2%, both no better than the control group.”
- Original main text: “Participants in the control group had 1.76 (95% CI = 1.45–2.13) times higher odds of identifying a relevant condition than the aggregate of the participants using LLMs. They were also 1.57 (95% CI = 1.28–1.92) times more likely to identify conditions from the more serious 'red flag' list.”
- Original main text: “Participants using LLMs did not have statistically significant differences in disposition accuracy from the control group”
- What the control group used: “Post-treatment surveys indicated that most participants used a search engine or went directly to trusted websites, most often the NHS website”
- Reasons for failure: “with both users providing LLMs with incomplete information and LLMs suggesting correct answers but not effectively conveying this information to the users”; “Despite these correct suggestions appearing in the conversations, users did not consistently include them in the final responses”
- Two cases per participant: “We assigned each participant two scenarios to complete consecutively.” The sample was stratified by UK population demographics: “stratified to reflect the demographics of the UK”.
- “AI's score when tested alone does not predict how ordinary people will do when using it”: “Standard benchmarks for medical knowledge and simulated patient interactions do not predict the failures we find with human participants.”

## 2. General-purpose large language models answering legal questions
- Citation: Dahl M, Magesh V, Suzgun M, Ho DE (2024). Journal of Legal Analysis 16(1):64-93. <https://doi.org/10.1093/jla/laae003>; abstract obtained through Crossref.
- Original abstract: “Using OpenAI's ChatGPT 4 and other public models, we show that LLMs hallucinate at least 58% of the time, struggle to predict their own hallucinations, and often uncritically accept users' incorrect legal assumptions.” Definition of hallucinations: “textual output that is not consistent with legal facts”.
- The abstract of the arXiv version of the same paper (<https://arxiv.org/abs/2401.01301>, retrieved through the arXiv API) specifies the questions and figures for each model: “legal hallucinations are alarmingly prevalent, occurring between 58% of the time with ChatGPT 4 and 88% with Llama 2, when these models are asked specific, verifiable questions about random federal court cases”. The entry's statements “ask about U.S. federal court cases” and “up to 88% with Llama 2” are based on this sentence. The authors' affiliations were not checked individually; the entry only says “a U.S. research team.”

## 3. Specialized AI tools for legal work
- Citation: Magesh V et al. (2025). Journal of Empirical Legal Studies 22(2):216-242. <https://doi.org/10.1111/jels.12413>; abstract obtained through Crossref.
- Original abstract: “the AI research tools made by LexisNexis (Lexis+ AI) and Thomson Reuters (Westlaw AI-Assisted Research and Ask Practical Law AI) each hallucinate between 17% and 33% of the time”; “certain legal research providers have touted methods such as retrieval-augmented generation (RAG) as "eliminating" or "avoid[ing]" hallucinations”

## 4. Causes of hallucinations (note only)
- Citation: Kalai AT, Nachum O, Vempala SS, Zhang E (2025). Why Language Models Hallucinate. arXiv:2509.04664, retrieved through the arXiv API. The OpenAI Chinese page attached to the issue refers to this paper. It has not been peer reviewed, so it is mentioned in one sentence in the note only and not included in the benefits field.
- Original abstract: “We argue that language models hallucinate because the training and evaluation procedures reward guessing over acknowledging uncertainty”; “language models are optimized to be good test-takers, and guessing when uncertain improves test performance”

## 5. Counterevidence
- Citation: Ayers JW et al. (2023). JAMA Internal Medicine 183(6):589. <https://doi.org/10.1001/jamainternmed.2023.1838>; abstract obtained through Europe PMC.
- Original abstract: “a public and nonidentifiable database of questions from a public social media forum (Reddit's r/AskDocs) was used to randomly draw 195 exchanges”; “evaluators preferred chatbot responses to physician responses in 78.6% (95% CI, 75.0%-81.8%) of the 585 evaluations”
- The study evaluated answer quality and empathy, not whether the people asking the questions ultimately made the correct assessment, so it does not contradict Bean 2026. The note makes this distinction clear.

## Not included

- Mata v. Avianca (a U.S. lawyer was penalized for using ChatGPT to invent case law): the CourtListener search API did not find the opinion, and the original court document could not be obtained, so it was not included.
- Official statistics and court judgments on errors by ordinary people in China who use AI to ask about health or law were not investigated in this round.
- Benefit classified as small: Bean 2026 measured whether participants recognized relevant conditions, an intermediate outcome, and reported no mortality or hospitalization figures.
