# Ghi chép xác minh nguồn cho Mục 6

Cách xác minh: Tất cả yêu cầu tới doi.org đều trả về chuyển hướng 302. Các trang nhà xuất bản của JAMA/NEJM/Elsevier/Wiley/ACP/RSNA/Nature trả về 403 cho WebFetch, còn các trang PubMed chỉ trả về thông báo cookie. Vì vậy, nội dung tóm tắt được xác minh qua API REST chính thức của Europe PMC (`<https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:<doi>&resultType=core&format=json>`; API trả về thông tin thư mục và `abstractText` cùng nguồn với PubMed). Một số trường hợp dùng NCBI E-utilities efetch. “URL thực sự đã mở” dưới đây là địa chỉ mà WebFetch đã tải nội dung thành công trong lúc xác minh. Từng DOI đều được đối chiếu với tiêu đề, tác giả và năm trong hồ sơ Europe PMC.

## Mục 1 Vitamin tổng hợp

- Nguồn A: Sesso HD et al. 2012 JAMA, DOI 10.1001/jama.2012.14805
  - Đã mở: Europe PMC REST (truy vấn DOI). Tiêu đề khớp với “Multivitamins in the prevention of cardiovascular disease in men: the Physicians' Health Study II randomized controlled trial”, năm 2012, JAMA. Đã xác nhận.
  - Nguồn các số liệu được trích (tóm tắt): “14,641 male US physicians”; “median follow-up 11.2 years”; “major cardiovascular events … HR, 1.01; 95% CI, 0.91-1.10; P = .91”; “total mortality … HR, 0.94; 95% CI, 0.88-1.02; P = .13”
- Nguồn B: USPSTF 2022 JAMA, DOI 10.1001/jama.2022.8970
  - Đã mở: <https://jamanetwork.com/journals/jama/fullarticle/2793446> (đích chuyển hướng từ doi.org; mở trực tiếp thành công). Tiêu đề khớp với “Vitamin, Mineral, and Multivitamin Supplementation to Prevent Cardiovascular Disease and Cancer: US Preventive Services Task Force Recommendation Statement”, năm 2022, JAMA 327(23). Đã xác nhận.
  - Nguồn các số liệu được trích: “Multivitamin trials reviewed: 9 RCTs involving 51,550 participants showed no association between multivitamin supplementation and all-cause mortality”; mức đánh giá cho vitamin tổng hợp là I; mức đánh giá cho beta-carotene/vitamin E là D (“recommends against the use of beta carotene or vitamin E supplements for the prevention of cardiovascular disease or cancer”); beta-carotene: “Increased lung cancer risk (RR 1.18) in smokers/asbestos-exposed workers” (mục này không trích trực tiếp số liệu 1.18).
- Bằng chứng ngược chiều trong phần ghi chú: Gaziano JM et al. 2012 JAMA, DOI 10.1001/jama.2012.14641
  - Đã mở: <https://pubmed.ncbi.nlm.nih.gov/?term=10.1001%2Fjama.2012.14641> (lần truy cập PubMed này đã trả về tóm tắt thành công). Tiêu đề khớp với “Multivitamins in the prevention of cancer in men: the Physicians' Health Study II randomized controlled trial”. Đã xác nhận.
  - Nguồn các số liệu được trích: “hazard ratio [HR], 0.92; 95% CI, 0.86-0.998; P=.04”; “HR, 0.88; 95% CI, 0.77-1.01; P=.07”

## Mục 2 Dầu cá

- Manson JE et al. 2019 NEJM, DOI 10.1056/NEJMoa1811403
  - Đã mở: Europe PMC REST (truy vấn DOI). Tiêu đề khớp với “Marine n-3 Fatty Acids and Prevention of Cardiovascular Disease and Cancer”, năm 2019, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “25,871 participants”; “1 g/day”; “median follow-up of 5.3 years”; “major cardiovascular events … hazard ratio, 0.92; 95% CI, 0.80 to 1.06; P=0.24”; “Death from any cause … hazard ratio was 1.02 (95% CI, 0.90 to 1.15)”
- ASCEND Study Collaborative Group 2018 NEJM, DOI 10.1056/NEJMoa1804989
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Effects of n-3 Fatty Acid Supplements in Diabetes Mellitus”, năm 2018, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “15,480 patients with diabetes without atherosclerotic cardiovascular disease”; “1-gram capsules daily”; “Mean 7.4 years”; “rate ratio, 0.97; 95% CI, 0.87 to 1.08; P=0.55”; “All-cause mortality: rate ratio, 0.95; 95% CI, 0.86 to 1.05”
- Bằng chứng ngược chiều: Bhatt DL et al. 2019 NEJM, DOI 10.1056/NEJMoa1812792
  - Đã mở: <https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=30415628&rettype=abstract&retmode=text> (Europe PMC không có `abstractText` cho hồ sơ này nên chuyển sang dùng NCBI efetch). Tiêu đề khớp với “Cardiovascular Risk Reduction with Icosapent Ethyl for Hypertriglyceridemia,” REDUCE-IT Investigators, NEJM 2019 (PMID 30415628). Đã xác nhận.
  - Nguồn các số liệu được trích: “hazard ratio was 0.75 (95% CI, 0.68–0.83; P<0.001)”; “17.2% of the icosapent ethyl group versus 22.0% of the placebo group”; “2 g of icosapent ethyl twice daily (total daily dose, 4 g)”; “established cardiovascular disease or diabetes … statin therapy, fasting triglycerides of 135–499 mg/dL”; “8,179 patients”

## Mục 3 Vitamin D

- Manson JE et al. 2019 NEJM, DOI 10.1056/NEJMoa1809944
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Vitamin D Supplements and Prevention of Cancer and Cardiovascular Disease”, năm 2019, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “2000 IU daily”; “25,871”; “Median 5.3 years”; “Invasive cancer: hazard ratio, 0.96; 95% CI, 0.88 to 1.06; P=0.47”; “Major cardiovascular events: hazard ratio, 0.97; 95% CI, 0.85 to 1.12; P=0.69”; “Death from any cause: hazard ratio was 0.99 (95% CI, 0.87 to 1.12)”
- Neale RE et al. 2022 Lancet Diabetes Endocrinol, DOI 10.1016/S2213-8587(21)00345-4
  - Đã mở: Europe PMC REST (truy vấn DOI không có kết quả nên tìm TITLE:"D-Health Trial" AND AUTH:Neale; hồ sơ thư mục trả về có cùng DOI 10.1016/S2213-8587(21)00345-4). Tiêu đề khớp với “The D-Health Trial: a randomised controlled trial of the effect of vitamin D on mortality”, năm 2022. Đã xác nhận.
  - Nguồn các số liệu được trích: “21 315 participants, including 10 662 to the vitamin D group and 10 653 to the placebo group”; “60 000 IU per month for 5 years”; “1100 deaths were recorded (placebo 538 [5·1%]; vitamin D 562 [5·3%])”; “HR … 1.04 [95% CI, 0·93 to 1·18]; p=0·47”; “median follow-up 5·7 years”; “Australians 60 years or older who were recruited across the country via the Commonwealth electoral roll” (lần truy cập thứ hai đã xác minh nguyên văn; nội dung chính vì vậy ghi “trên 60 tuổi”, không ghi tuổi tối đa cụ thể).

## Mục 4 Thực phẩm bổ sung chống oxy hóa

- Bjelakovic G et al. 2012 Cochrane, DOI 10.1002/14651858.CD007176.pub2
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Antioxidant supplements for prevention of mortality in healthy participants and patients with various diseases”, năm 2012, Cochrane Database Syst Rev. Đã xác nhận.
  - Nguồn các số liệu được trích: “78 trials, 296,707 participants”; “RR 1.02, 95% CI 0.98 to 1.05 (random-effects)”; “Low risk of bias trials (56 trials, 244,056 participants): RR 1.04, 95% CI 1.01 to 1.07”; “Beta-carotene: RR 1.05, 95% CI 1.01 to 1.09”; “Vitamin E: RR 1.03, 95% CI 1.00 to 1.05”
- ATBC Study Group 1994 NEJM, DOI 10.1056/NEJM199404143301501
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “The effect of vitamin E and beta carotene on the incidence of lung cancer and other cancers in male smokers”, năm 1994, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “29,133 male smokers”; “20 mg per day”; “change in incidence, 18 percent; 95 percent confidence interval, 3 to 36 percent”; “8 percent higher (95 percent confidence interval, 1 to 16 percent)”
- Omenn GS et al. 1996 NEJM, DOI 10.1056/NEJM199605023341802
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Effects of a combination of beta carotene and vitamin A on lung cancer and cardiovascular disease”, năm 1996, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “18,314 smokers, former smokers, and asbestos-exposed workers”; “relative risk of lung cancer of 1.28 (95 percent confidence interval, 1.04 to 1.57; P=0.02)”; “relative risk of death from any cause was 1.17 (95 percent confidence interval, 1.03 to 1.33)”
- Mức đánh giá D của USPSTF trong phần ghi chú: như Mục 1, Nguồn B; đã xác nhận.

## Mục 5 Glucosamine/chondroitin

- Clegg DO et al. 2006 NEJM, DOI 10.1056/NEJMoa052771
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Glucosamine, chondroitin sulfate, and the two in combination for painful knee osteoarthritis”, năm 2006, NEJM. Đã xác nhận.
  - Nguồn các số liệu được trích: “1,583 patients”; “placebo (60.1%)”; “Glucosamine: 3.9 percentage points higher (P=0.30)”; “Chondroitin sulfate: 5.3 percentage points higher (P=0.17)”; “Combined treatment: 6.5 percentage points higher (P=0.09)”; “Celecoxib: 10.0 percentage points higher (P=0.008)”; “moderate-to-severe pain at baseline … 79.2 percent vs. 54.3 percent, P=0.002”; lần tải thứ hai cũng xác nhận nguyên văn: “… or placebo for 24 weeks” và “Exploratory analyses suggest that the combination of glucosamine and chondroitin sulfate may be effective in the subgroup of patients with moderate-to-severe knee pain”.

## Mục 6 Vitamin C

- Hemilä H, Chalker E 2013 Cochrane, DOI 10.1002/14651858.CD000980.pub4
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Vitamin C for preventing and treating the common cold”, năm 2013. Đã xác nhận.
  - Nguồn các số liệu được trích: “pooled RR was 0.97 (95% confidence interval (CI) 0.94 to 1.00)”; “29 trial comparisons with 11,306 participants”; “In adults, colds shortened by 8% (3% to 12%); in children by 14% (7% to 21%)”; “No consistent effect of vitamin C was seen on the duration or severity of colds in the therapeutic trials”. Số liệu về nhóm chịu căng thẳng thể lực cực độ trong phần ghi chú lấy từ câu sau, đã xác minh nguyên văn trong lần tải thứ hai: “Five trials involving a total of 598 marathon runners, skiers and soldiers on subarctic exercises yielded a pooled RR of 0.48 (95% CI 0.35 to 0.64)”.

## Mục 7 PET-CT toàn thân / dấu ấn ung thư

- USPSTF 2018 JAMA, DOI 10.1001/jama.2017.21926
  - Đã mở: <https://pubmed.ncbi.nlm.nih.gov/29450531/> (trả về thành công trong lần tải đó). Tiêu đề khớp với “Screening for Ovarian Cancer: US Preventive Services Task Force Recommendation Statement”, năm 2018, JAMA, DOI 10.1001/jama.2017.21926. Đã xác nhận. (DOI tôi ghi ban đầu là 10.1001/jama.2018.0938, nhưng đó là sai. WebSearch tìm ra DOI đúng, sau đó đã xác minh.)
  - Đã mở: <https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/ovarian-cancer-screening>. Đã xác nhận.
  - Nguồn các số liệu được trích (nguyên văn từ trang chính thức): “No difference was found in ovarian cancer mortality … with 0.34% in the screening group and 0.29% in the usual care group (relative risk, 1.18 [95% CI, 0.82 to 1.71])”; “Surgery to investigate positive screening test results among women who ultimately did not have ovarian cancer occurred in 0.2% of participants in the UK Pilot CA-125 group, 0.97% … 3.25% of participants in the UKCTOCS ultrasound group, and 3.17% of participants in the PLCO CA-125 plus ultrasound group”; “Up to 15% of these women had major surgical complications”
- Furtado CD et al. 2005 Radiology, DOI 10.1148/radiol.2372041741
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Whole-body CT screening: spectrum of findings and recommendations in 1192 patients”, năm 2005, Radiology. Đã xác nhận.
  - Nguồn các số liệu được trích: “1030 (86%) of 1192 subjects had at least one abnormal finding”; “Four hundred forty-five (37%) patients received at least one recommendation for additional evaluation”; “most findings were benign by description and required no further evaluation”

## Mục 8 Vòng đeo tay thông minh

- Jakicic JM et al. 2016 JAMA, DOI 10.1001/jama.2016.12858
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Effect of Wearable Technology Combined With a Lifestyle Intervention on Long-term Weight Loss: The IDEA Randomized Clinical Trial”, năm 2016, JAMA. Đã xác nhận.
  - Nguồn các số liệu được trích: “estimated mean weight loss, 3.5 kg [95% CI, 2.6-4.5] in the enhanced intervention group and 5.9 kg [95% CI, 5.0-6.8] in the standard intervention group; difference, 2.4 kg [95% CI, 1.0-3.7]; P = .002”; “471 randomized participants”

## Mục 9 Thực phẩm hữu cơ

- Smith-Spangler C et al. 2012 Ann Intern Med, DOI 10.7326/0003-4819-157-5-201209040-00007
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Are organic foods safer or healthier than conventional alternatives?: a systematic review”, năm 2012, Annals of Internal Medicine. Đã xác nhận.
  - Nguồn các số liệu được trích: “17 studies in humans and 223 studies of nutrient and contaminant levels in foods met inclusion criteria”; “The published literature lacks strong evidence that organic foods are significantly more nutritious than conventional foods”; “risk difference, 30%” (dư lượng thuốc trừ sâu); “Only 3 human studies examined clinical outcomes, finding no significant differences … for allergic outcomes or symptomatic infection”. Tóm tắt cũng có câu “antibiotic-resistant … risk difference, 33%”, nhưng mục này không trích câu đó. “Phát hiện có dư lượng không đồng nghĩa vượt giới hạn” là cách diễn đạt của tôi; nguyên văn tóm tắt nói về chênh lệch khả năng phát hiện dư lượng, không đề cập tỷ lệ vượt giới hạn.

## Mục 10 Thực phẩm bổ sung

- Trang họp báo của Tổng cục Quản lý Thị trường Nhà nước
  - Đã mở: <https://www.samr.gov.cn/tssps/sjdt/tpxw/art/2023/art_4b658b824b1b4b0ba57c09a56cc93aad.html>. Tiêu đề trang: “市场监管总局就《保健食品标注警示用语指南》和《保健食品原料目录与保健功能目录管理办法》有关情况举办专题新闻发布会”; họp báo được tổ chức ngày 20 tháng 8 năm 2019 trên trang chính thức samr.gov.cn. Đã xác nhận.
  - Nguồn các câu được trích: “保健食品不是药物，不能代替药物治疗疾病”; “警示区面积不少于其所在版面的20%”; “补充膳食营养物质、维持改善机体健康状态或者降低疾病发生风险因素”
  - Chưa xác minh: Trang thông báo gốc <https://gkml.samr.gov.cn/nsjg/tssps/201908/t20190820_306116.html> liên tục trả về “Socket is closed” trong 4 lần thử WebFetch, còn trang đăng lại trên gov.cn trả về 404. Vì vậy, phần nguồn chỉ ghi trang họp báo samr.gov.cn đã mở thành công.

## Mục 11 Men vi sinh

- Khalesi S et al. 2019 Eur J Clin Nutr, DOI 10.1038/s41430-018-0135-9
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “A review of probiotic supplementation in healthy adults: helpful or hype?”, năm 2019, European Journal of Clinical Nutrition. Đã xác nhận.
  - Nguồn câu được trích: “45” nghiên cứu; “this review failed to support the ability of probiotics to cause persistent changes in gut microbiota, or improve lipid profile in healthy adults”; thay đổi hệ vi sinh đường ruột là “transient”; các chỉ số cải thiện nhẹ gồm “stool consistency, bowel movement, and vaginal lactobacilli concentration”

## Mục 12 Tắm nước lạnh

- Buijze GA et al. 2016 PLOS ONE, DOI 10.1371/journal.pone.0161749
  - Đã mở: <https://journals.plos.org/plosone/doi?id=10.1371/journal.pone.0161749>. Tiêu đề khớp với “The Effect of Cold Showering on Health and Work: A Randomized Controlled Trial”, năm 2016. Đã xác nhận.
  - Nguồn các số liệu được trích: “3,018 individuals”; “30, 60, or 90 seconds”; “29% reduction … (IRR: 0.71, P = 0.003)”; “For illness days there was no significant group effect”; “no clinically relevant differences in quality of life, work productivity, anxiety”
- Cain T et al. 2025 PLOS ONE, DOI 10.1371/journal.pone.0317615
  - Đã mở: <https://journals.plos.org/plosone/doi?id=10.1371/journal.pone.0317615>. Tiêu đề khớp với “Effects of cold-water immersion on health and wellbeing: A systematic review and meta-analysis”, năm 2025. Đã xác nhận.
  - Nguồn câu được trích: “Eleven randomized controlled trials encompassing 3,177 total participants”; “significant increases in inflammation immediately…and 1 hour post CWI”; “no meaningful immediate or delayed immune changes”; “a significant reduction in stress…12 hours post-CWI”; “current evidence base is constrained by few RCTs, small sample sizes”

## Mục 13 Thải độc / kiềm hóa

- Klein AV, Kiat H 2015 J Hum Nutr Diet, DOI 10.1111/jhn.12286
  - Đã mở: Europe PMC REST. Tiêu đề khớp với “Detox diets for toxin elimination and weight management: a critical review of the evidence”, năm 2015. Đã xác nhận.
  - Nguồn câu được trích: “Although the detox industry is booming, there is very little clinical evidence to support the use of these diets”; “no randomised controlled trials have been conducted to assess the effectiveness of commercial detox diets in humans”
- Fenton TR, Huang T 2016 BMJ Open, DOI 10.1136/bmjopen-2015-010438
  - Đã mở: Europe PMC REST (truy vấn DOI). Tiêu đề khớp với “Systematic review of the association between dietary acid load, alkaline water and cancer”, năm 2016, BMJ Open. Đã xác nhận. (DOI ban đầu tôi ghi là 10.1136/bmjopen-2016-010438, nhưng sai và doi.org trả về 404. WebSearch cùng Europe PMC đều cho kết quả 2015-010438; DOI này đã được xác minh và sửa lại.)
  - Nguồn câu được trích: “8278 citations were identified, and 252 abstracts were reviewed; 1 study met the inclusion criteria”; “no association between the diet acid load with bladder cancer (OR=1.15: 95% CI 0.86 to 1.55, p=0.36)”; “Promotion of alkaline diet and alkaline water to the public for cancer prevention or treatment is not justified”

## Mục 14 Uống 8 cốc nước mỗi ngày

- Valtin H 2002 Am J Physiol Regul Integr Comp Physiol, DOI 10.1152/ajpregu.00365.2002
  - Đã mở: Europe PMC REST (journals.physiology.org trả về 403). Tiêu đề khớp với “"Drink at least eight glasses of water a day." Really? Is there scientific evidence for "8 x 8"?”, Heinz Valtin, năm 2002. Đã xác nhận.
  - Nguồn câu được trích: “No scientific studies were found in support of 8 x 8. Rather, surveys of food and fluid intake on thousands of adults…strongly suggest that such large amounts are not needed”

## Chủ đề từng cân nhắc nhưng không đưa vào

- Uống collagen: Các phân tích tổng hợp hiện có chủ yếu có cỡ mẫu nhỏ và được doanh nghiệp tài trợ, kết quả nghiêng về hướng tích cực. Không phù hợp với tiêu chí “bằng chứng cho thấy không hiệu quả” của mục này nên không đưa vào.
- Máy lọc không khí / máy lọc nước: Chưa xác minh và chưa tìm thấy bằng chứng về kết cục cứng nên không đưa vào.
- Bản thân việc dậy sớm: Khó tách khỏi tính đều đặn của giấc ngủ; không tìm thấy bằng chứng so sánh trực tiếp nên không đưa vào.
- Đa nhiệm / Pomodoro: Không có bằng chứng trực tiếp nên không đưa vào theo yêu cầu.
