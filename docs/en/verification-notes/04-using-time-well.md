# Section 4 Source Verification Notes

Verification date: 2026-09-07. Publisher pages (Elsevier/Wiley/APA/Springer/T&F) generally returned 403 errors or verification challenges to the scraping tools, so metadata was verified through the Crossref API, OpenAlex API, Semantic Scholar API, and PubMed E-utilities. Abstracts below are quoted from the original text returned by these APIs. Each entry lists the URLs actually opened, whether the title match was confirmed, and the original text supporting the cited figures.

## Items 1 and 2: Gollwitzer & Sheeran (2006)
- Opened: <https://doi.org/10.1016/S0065-2601(06)38002-1> (302 → linkinghub.elsevier.com; the article page returned only “Redirecting”); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1016/S0065-2601(06)38002-1>; <https://api.crossref.org/works/10.1016/S0065-2601(06)38002-1>
- Title match: Yes. Crossref: Implementation Intentions and Goal Achievement: A Meta-analysis of Effects and Processes, Advances in Experimental Social Psychology vol. 38, pp. 69–119, 2006
- Source for figures (original Semantic Scholar abstract): “Findings from 94 independent tests showed that implementation intentions had a positive effect of medium-to-large magnitude (d = .65) on goal attainment. Implementation intentions were effective in promoting the initiation of goal striving, the shielding of ongoing goal pursuit from unwanted influences, disengagement from failing courses of action, and conservation of capability for future goal striving.”

## Item 3: Arkes & Blumer (1985)
- Opened: <https://doi.org/10.1016/0749-5978(85)90049-4> (→ linkinghub returned only “Redirecting”); <https://api.openalex.org/works/doi:10.1016/0749-5978(85)90049-4> (title, authors, journal, and year confirmed; abstract empty); <https://www.sciencedirect.com> (403/verification challenge); <https://r.jina.ai/https://www.semanticscholar.org/paper/e4564b88ca2349962a707b76be4c75076ad6bd43> (abstract); <https://pmc.ncbi.nlm.nih.gov/articles/PMC2796842/> (citation pages 35, 124–140)
- Title match: Yes. The psychology of sunk cost, Organizational Behavior and Human Decision Processes, 1985
- Source for figures: Abstract text: “In a field study, customers who had initially paid more for a season subscription to a theater series attended more plays during the next 6 months, presumably because of their higher sunk cost in the season tickets”. The specific number of performances in each group (such as 4.11) was **not confirmed**; the entry marks it as unverified and does not include the figure.

## Item 3: Roth, Robbert & Straus (2015)
- Opened: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1007/s40685-014-0014-8>; <https://api.crossref.org/works/10.1007/s40685-014-0014-8>
- Title match: Yes. Business Research 8(1), 99–138
- Source for figures (abstract): “a meta-analytic review of 98 effect sizes of the sunk-cost effect … the sunk-cost effect is attenuated by time in utilization decisions … older adults are less likely to fall prey to the sunk-cost effect than younger adults.”

## Items 4 and 8: Buehler, Griffin & Ross (1994)
- Opened: <https://doi.org/10.1037/0022-3514.67.3.366> (→ psycnet, 403); <https://api.openalex.org/works/doi:10.1037/0022-3514.67.3.366> (title and journal confirmed, with abstract); full-text PDF <https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf> (extracted locally with pdftotext)
- Title match: Yes. PDF first page: Journal of Personality and Social Psychology 1994, Vol. 67, No. 3, 366-381
- Source for figures (Study 1 in the main text): “respondents predicted, on average, that they would finish in 33.9 days, but they actually took 55.5 days … Fewer than one third of the respondents (29.7%) finished in the time they reported as their most accurate prediction.”
- Source for figures (Study 4 in the main text): “…in the recall-relevant condition (60.0%) than in the recall and control conditions (38.1% and 29.3%, respectively)”；“Note, n = 41, 42, and 40 in the control, recall, and recall-relevant conditions”; abstract: “In Study 4, the bias was eliminated for participants instructed to connect past experiences with their predictions.”
- Source for figures (Study 2 in the main text, Item 8): “A subset of the subjects (n = 62) reported having external deadlines … a majority of these subjects (80.6%) finished the projects in time to meet their deadlines … only 38.7% of these subjects finished in the predicted time … their reported completion times were strongly associated with the deadlines (r = .82, p < .001)”; predictions and deadlines were only r = .23.

## Item 4: Flyvbjerg (2006)
- Opened: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1177/875697280603700302>; <https://api.crossref.org/works/10.1177/875697280603700302>
- Title match: Yes. Project Management Journal 37(3), 5–15
- Quoted content (original abstract): “reference class forecasting, which achieves accuracy by basing forecasts on actual performance in a reference class of comparable projects”. The entry does not cite its figures.

## Item 4: Halkjelsvik & Jørgensen (2012)
- Opened: <https://api.openalex.org/works/doi:10.1037/a0025996> (abstract); <https://api.crossref.org/works/10.1037/a0025996> (Psychological Bulletin 138(2), 238–271, 2012)
- Title match: Yes
- Quoted content: OpenAlex abstract: “underestimation occurred more frequently than overestimation, though this pattern varied by study type” (paraphrased by the tool, not a verbatim quotation). The entry uses only the qualitative conclusion.

## Item 5: Leach, Rogelberg, Warr & Burnfield (2009)
- Opened: <https://doi.org/10.1007/s10869-009-9092-6> (→ Springer identity-provider redirect; could not read); <https://api.crossref.org/works/10.1007/s10869-009-9092-6> (J Bus Psychol 24(1), 65–76); <https://r.jina.ai/https://link.springer.com/article/10.1007/s10869-009-9092-6> (abstract)
- Title match: Yes
- Source for figures (abstract): “The aim of this investigation was to test hypotheses about meeting design characteristics (punctuality, chairperson, etc.) in relation to attendees' perceptions of meeting effectiveness”; sample sizes in the two studies were 958 and 292; “agenda use and quality of facilities” were significant predictors.

## Item 5: Bluedorn, Turban & Love (1999)
- Opened: <https://api.openalex.org/works/doi:10.1037/0021-9010.84.2.277>
- Title match: Yes. Journal of Applied Psychology, 1999
- Source for figures (original abstract): “56 five-member groups that conducted meetings in a standing format with 55 five-member groups that conducted meetings in a seated format. Sit-down meetings were 34% longer than stand-up meetings, but they produced no better decisions”

## Item 6: Rogelberg, Leach, Warr & Burnfield (2006)
- Opened: <https://pubmed.ncbi.nlm.nih.gov/16435940/> (cookie page, no content); <https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=16435940,28739889,17201571&rettype=abstract&retmode=text>
- Title match: Yes. “Not another meeting!” Are meeting time demands related to employee well-being? J Appl Psychol 2006; DOI 10.1037/0021-9010.91.1.83
- Source for figures (abstract): Study 1 n = 676 (meetings in a typical week), Study 2 n = 304 (meetings that day), employees worked more than 35 hours per week; “the relationship between meeting time demands and JAWB was moderated by task interdependence, meeting experience quality, and accomplishment striving”

## Item 6: Luong & Rogelberg (2005)
- Opened: <https://api.openalex.org/works/doi:10.1037/1089-2699.9.1.58>
- Title match: Yes. Group Dynamics: Theory, Research, and Practice, 2005
- Quoted content (abstract): A weekly diary study using HLM analysis found a “statistically significant positive correlation between the quantity of meetings attended and daily fatigue, along with perceptions of subjective workload” (paraphrased by the tool). The entry does not cite specific coefficients.

## Item 7: Kruger & Evans (2004)
- Opened: <https://api.crossref.org/works/10.1016/j.jesp.2003.11.001> (J Exp Soc Psychol 40(5), 586–598, 2004; no abstract); <https://api.openalex.org/works/doi:10.1016/j.jesp.2003.11.001> (no abstract); <https://r.jina.ai/https://www.sciencedirect.com/>... (verification challenge); <https://r.jina.ai/https://www.semanticscholar.org/paper/67aa82059dafc832f93ad73057fc061ba1487823> (abstract excerpt)
- Title match: Yes
- Quoted content (original abstract): “People tend to underestimate how long it will take to complete tasks. We suggest that one reason people commit this planning fallacy is that they do not naturally 'unpack' multifaceted tasks (e.g., writing a manuscript) into subcomponents … when making predictions.” Specific experimental percentages were **not confirmed**; the entry includes no figures.

## Item 7: Steel (2007)
- Opened: The efetch URL above; <https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=17201571&rettype=abstract&retmode=text>
- Title match: Yes. The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. Psychological Bulletin 2007; DOI 10.1037/0033-2909.133.1.65
- Source for figures (abstract): “691 correlations”; “Strong and consistent predictors of procrastination were task aversiveness, task delay, self-efficacy, and impulsiveness, as well as conscientiousness and its facets”. The often-cited “80%–95% of college students procrastinate” does not appear in the abstract and is not used in the entry.

## Items 9, 10, and 13: Whillans et al. (2017)
- Opened: <https://doi.org/10.1073/pnas.1706541114> (→ pnas.org, 403); the efetch URL above (PMID 28739889)
- Title match: Yes. Buying time promotes happiness. PNAS 2017
- Source for figures (abstract): “diverse samples (n=6,271) from four countries … individuals who spend money on time-saving services report greater life satisfaction … working adults report greater happiness after spending money on a time-saving purchase than on a material purchase”

## Items 9, 10, and 13: National Bureau of Statistics, Bulletin of the Third National Time Use Survey (2024-10-31)
- Opened: <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957216.html> (No. 2); <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957215.html> (No. 3); <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957217.html> (No. 1)
- Title match: Yes
- Source for figures (original text, No. 2): “Internet users spent an average of 5 hours and 37 minutes per day, participants spent an average of 6 hours and 3 minutes per day, and the activity participation rate was 92.9%.” “In the transportation activity category, residents spent an average of 50 minutes per day, accounting for 3.5% of the day; participants spent an average of 1 hour and 2 minutes per day, and the activity participation rate was 80.5%.” “Residents spent an average of 1 hour and 17 minutes per day on housework; participants spent an average of 1 hour and 59 minutes per day, and the activity participation rate was 64.9%.”
- Sample (original text, No. 1): “A total of 38,500 households and 107,000 people were surveyed nationwide”
- The No. 2 page does not contain the text “2018”; the comparison with 2018 was made by independently comparing it with the 2018 bulletin.

## Items 10 and 11: National Bureau of Statistics, Bulletin of the 2018 National Time Use Survey (2019-01-25)
- Opened: <https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1900224.html>
- Title match: Yes
- Source for figures (original text): “Residents watched television for an average of 1 hour and 40 minutes”; “residents used the internet for an average of 2 hours and 42 minutes”; sample: “a total sample survey of 20,226 households and 48,580 people”; “When grouped in 10-year age intervals, residents aged 75–84 watched television for the longest average time, 3 hours and 16 minutes; residents aged 15–24 watched for the shortest time, 42 minutes.” (Confirmed word-for-word in a second retrieval.)

## Item 11: BLS American Time Use Survey — 2025 Results
- Opened: <https://www.bls.gov/news.release/atus.nr0.htm> (twice)
- Title match: Yes. “American Time Use Survey Summary,” “For release 10:00 a.m. (ET) Thursday, June 25, 2026”
- Source for figures (original text): “Watching TV was the leisure and sports activity that occupied the most time (2.6 hours per day), accounting for half of all leisure time, on average (5.2 hours).”

## Item 12: Lane, Napier, Peres & Sándor (2005)
- Opened: <https://doi.org/10.1207/s15327590ijhc1802_1> (→ tandfonline, 403); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1207/s15327590ijhc1802_1>; <https://api.openalex.org/works/doi:10.1207/s15327590ijhc1802_1>; <https://r.jina.ai/https://www.tandfonline.com/doi/abs/10.1207/s15327590ijhc1802_1> (full abstract)
- Title match: Yes. International Journal of Human–Computer Interaction, 2005
- Source for figures (original abstract): “251 experienced users of Microsoft Word were given a questionnaire … most experienced users rarely used the efficient keyboard shortcuts, favoring the use of icon toolbars instead … Six participants performed common commands using menu selection, icon toolbars, and keyboard shortcuts. The keyboard shortcuts were, as expected, the most efficient.”

## Item 13: Stutzer & Frey (2008)
- Opened: <https://doi.org/10.1111/j.1467-9442.2008.00542.x> (→ Wiley, 403/verification challenge); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1111/j.1467-9442.2008.00542.x> (abstract); <https://api.openalex.org/works/doi:10.1111/j.1467-9442.2008.00542.x> (Scandinavian Journal of Economics 110(2): 339–366)
- Title match: Yes. Stress that Doesn't Pay: The Commuting Paradox
- Quoted content (abstract): “we find that people with longer commuting time report systematically lower subjective well-being. Additional empirical analyses do not find institutional explanations of the empirical results that commuters systematically incur losses.” The often-repeated claim that “a one-hour one-way commute requires a 40% pay increase as compensation” does not appear in the abstract and is not used in the entry.

## Item 13: Chatterjee et al. (2020)
- Opened: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1080/01441647.2019.1649317> (full abstract); <https://api.crossref.org/works/10.1080/01441647.2019.1649317> (Transport Reviews 40(1), 5–34, online in 2019, print in 2020)
- Title match: Yes
- Quoted content (abstract): “Satisfaction decreases with duration of commute, regardless of mode used … However, a consistent link between commuting and life satisfaction overall has not been established. The evidence suggests that commuters are generally successful in trading off the drawbacks of longer and more arduous commute journeys against the benefits they bring”

## Unconfirmed: CNNIC 55th / 56th Statistical Reports on China’s Internet Development
- Opened: <https://www.cnnic.net.cn/NMediaFile/2025/0220/MAIN1740036167004CKE0DITFO1.pdf> and <https://www.cnnic.net.cn/NMediaFile/2025/0730/MAIN1753846666507QEK67ZS9DH.pdf> (PDFs downloaded successfully, but their fonts had no ToUnicode mappings, so pdftotext could extract no Chinese text; no OCR tool was available on this machine); <https://www.cnnic.net.cn/n4/2025/0117/c88-11229.html> and <https://www.cnnic.net.cn/n4/2025/0721/c88-11328.html> (release pages list only the number of internet users, 1.108 billion/1.123 billion, penetration rate, 78.6%/79.7%, and short-video users, 662 million; they do not give weekly internet use time or the number of short-video users); <https://www.cnnic.net.cn/6/132/> (directory only)
- Conclusion: **Unconfirmed**. Search results for “28.7 hours of internet use per person per week (2024-12)” and “1.068 billion short-video users, 95.1% of internet users (2025-06)” were from secondary reposts. The source field of Item 10 is marked TODO, and these figures were not included.

## Other pages opened but not used
- <https://api.unpaywall.org/v2/>... (422; no open-access copy retrieved)
- Kahneman & Tversky (1979) Intuitive prediction: Biases and corrective procedures, TIMS Studies in Management Science 12, 313–327: no DOI or official full text found in searches. Item 4 instead uses Buehler 1994 and Flyvbjerg 2006 as original sources for reference-class forecasting; this work is not directly cited.
