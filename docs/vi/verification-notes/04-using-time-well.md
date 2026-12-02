# Ghi chú xác minh nguồn cho Mục 4

Ngày xác minh: 2026-09-07. Các trang của nhà xuất bản (Elsevier/Wiley/APA/Springer/T&F) thường trả về lỗi 403 hoặc yêu cầu xác minh đối với công cụ thu thập dữ liệu. Vì vậy, thông tin thư mục được xác minh qua Crossref API, OpenAlex API, Semantic Scholar API và PubMed E-utilities. Phần tóm tắt dưới đây dựa trên nguyên văn do các API này trả về. Mỗi mục liệt kê URL đã thực sự mở, kết quả xác nhận tiêu đề có khớp hay không, và câu chữ trong nguồn gốc dùng để đối chiếu các số liệu được trích dẫn.

## Mục 1, 2: Gollwitzer & Sheeran (2006)
- Đã mở: <https://doi.org/10.1016/S0065-2601(06)38002-1> (302 → linkinghub.elsevier.com; trang bài báo chỉ trả về “Redirecting”); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1016/S0065-2601(06)38002-1>; <https://api.crossref.org/works/10.1016/S0065-2601(06)38002-1>
- Khớp tiêu đề: Có. Crossref: Implementation Intentions and Goal Achievement: A Meta-analysis of Effects and Processes, Advances in Experimental Social Psychology vol. 38, pp. 69–119, 2006
- Nguồn số liệu (nguyên văn phần tóm tắt của Semantic Scholar): “Findings from 94 independent tests showed that implementation intentions had a positive effect of medium-to-large magnitude (d = .65) on goal attainment. Implementation intentions were effective in promoting the initiation of goal striving, the shielding of ongoing goal pursuit from unwanted influences, disengagement from failing courses of action, and conservation of capability for future goal striving.”

## Mục 3: Arkes & Blumer (1985)
- Đã mở: <https://doi.org/10.1016/0749-5978(85)90049-4> (→ linkinghub chỉ trả về “Redirecting”); <https://api.openalex.org/works/doi:10.1016/0749-5978(85)90049-4> (xác nhận tiêu đề, tác giả, tạp chí và năm; không có tóm tắt); <https://www.sciencedirect.com> (403/yêu cầu xác minh); <https://r.jina.ai/https://www.semanticscholar.org/paper/e4564b88ca2349962a707b76be4c75076ad6bd43> (tóm tắt); <https://pmc.ncbi.nlm.nih.gov/articles/PMC2796842/> (trang trích dẫn 35, 124–140)
- Khớp tiêu đề: Có. The psychology of sunk cost, Organizational Behavior and Human Decision Processes, 1985
- Nguồn số liệu: Nguyên văn phần tóm tắt: “In a field study, customers who had initially paid more for a season subscription to a theater series attended more plays during the next 6 months, presumably because of their higher sunk cost in the season tickets”. **Chưa xác nhận** số buổi diễn cụ thể của từng nhóm (chẳng hạn 4.11 buổi); mục này đánh dấu số liệu đó là chưa xác minh và không nêu con số.

## Mục 3: Roth, Robbert & Straus (2015)
- Đã mở: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1007/s40685-014-0014-8>; <https://api.crossref.org/works/10.1007/s40685-014-0014-8>
- Khớp tiêu đề: Có. Business Research 8(1), 99–138
- Nguồn số liệu (phần tóm tắt): “a meta-analytic review of 98 effect sizes of the sunk-cost effect … the sunk-cost effect is attenuated by time in utilization decisions … older adults are less likely to fall prey to the sunk-cost effect than younger adults.”

## Mục 4, 8: Buehler, Griffin & Ross (1994)
- Đã mở: <https://doi.org/10.1037/0022-3514.67.3.366> (→ psycnet, 403); <https://api.openalex.org/works/doi:10.1037/0022-3514.67.3.366> (xác nhận tiêu đề và tạp chí, có phần tóm tắt); toàn văn PDF <https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf> (trích xuất tại máy bằng pdftotext)
- Khớp tiêu đề: Có. Trang đầu PDF ghi: Journal of Personality and Social Psychology 1994, Vol. 67, No. 3, 366-381
- Nguồn số liệu (Study 1 trong bài chính): “respondents predicted, on average, that they would finish in 33.9 days, but they actually took 55.5 days … Fewer than one third of the respondents (29.7%) finished in the time they reported as their most accurate prediction.”
- Nguồn số liệu (Study 4 trong bài chính): “…in the recall-relevant condition (60.0%) than in the recall and control conditions (38.1% and 29.3%, respectively)”；“Note, n = 41, 42, and 40 in the control, recall, and recall-relevant conditions”; phần tóm tắt: “In Study 4, the bias was eliminated for participants instructed to connect past experiences with their predictions.”
- Nguồn số liệu (Study 2 trong bài chính, Mục 8): “A subset of the subjects (n = 62) reported having external deadlines … a majority of these subjects (80.6%) finished the projects in time to meet their deadlines … only 38.7% of these subjects finished in the predicted time … their reported completion times were strongly associated with the deadlines (r = .82, p < .001)”; mối tương quan giữa dự đoán và thời hạn chỉ là r = .23.

## Mục 4: Flyvbjerg (2006)
- Đã mở: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1177/875697280603700302>; <https://api.crossref.org/works/10.1177/875697280603700302>
- Khớp tiêu đề: Có. Project Management Journal 37(3), 5–15
- Nội dung được trích dẫn (nguyên văn phần tóm tắt): “reference class forecasting, which achieves accuracy by basing forecasts on actual performance in a reference class of comparable projects”. Mục này không trích dẫn số liệu của nghiên cứu.

## Mục 4: Halkjelsvik & Jørgensen (2012)
- Đã mở: <https://api.openalex.org/works/doi:10.1037/a0025996> (tóm tắt); <https://api.crossref.org/works/10.1037/a0025996> (Psychological Bulletin 138(2), 238–271, 2012)
- Khớp tiêu đề: Có
- Nội dung được trích dẫn: Tóm tắt của OpenAlex: “underestimation occurred more frequently than overestimation, though this pattern varied by study type” (công cụ diễn đạt lại, không phải trích nguyên văn). Mục này chỉ dùng kết luận định tính.

## Mục 5: Leach, Rogelberg, Warr & Burnfield (2009)
- Đã mở: <https://doi.org/10.1007/s10869-009-9092-6> (→ chuyển hướng sang nhà cung cấp định danh của Springer; không đọc được); <https://api.crossref.org/works/10.1007/s10869-009-9092-6> (J Bus Psychol 24(1), 65–76); <https://r.jina.ai/https://link.springer.com/article/10.1007/s10869-009-9092-6> (tóm tắt)
- Khớp tiêu đề: Có
- Nguồn số liệu (phần tóm tắt): “The aim of this investigation was to test hypotheses about meeting design characteristics (punctuality, chairperson, etc.) in relation to attendees' perceptions of meeting effectiveness”; cỡ mẫu của hai nghiên cứu lần lượt là 958 và 292; “agenda use and quality of facilities” là các yếu tố dự báo có ý nghĩa thống kê.

## Mục 5: Bluedorn, Turban & Love (1999)
- Đã mở: <https://api.openalex.org/works/doi:10.1037/0021-9010.84.2.277>
- Khớp tiêu đề: Có. Journal of Applied Psychology, 1999
- Nguồn số liệu (nguyên văn phần tóm tắt): “56 five-member groups that conducted meetings in a standing format with 55 five-member groups that conducted meetings in a seated format. Sit-down meetings were 34% longer than stand-up meetings, but they produced no better decisions”

## Mục 6: Rogelberg, Leach, Warr & Burnfield (2006)
- Đã mở: <https://pubmed.ncbi.nlm.nih.gov/16435940/> (trang cookie, không có nội dung); <https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=16435940,28739889,17201571&rettype=abstract&retmode=text>
- Khớp tiêu đề: Có. “Not another meeting!” Are meeting time demands related to employee well-being? J Appl Psychol 2006; DOI 10.1037/0021-9010.91.1.83
- Nguồn số liệu (phần tóm tắt): Study 1 n = 676 (các cuộc họp trong một tuần điển hình), Study 2 n = 304 (các cuộc họp trong ngày hôm đó); nhân viên làm việc hơn 35 giờ mỗi tuần; “the relationship between meeting time demands and JAWB was moderated by task interdependence, meeting experience quality, and accomplishment striving”

## Mục 6: Luong & Rogelberg (2005)
- Đã mở: <https://api.openalex.org/works/doi:10.1037/1089-2699.9.1.58>
- Khớp tiêu đề: Có. Group Dynamics: Theory, Research, and Practice, 2005
- Nội dung được trích dẫn (phần tóm tắt): Nghiên cứu nhật ký theo tuần, phân tích bằng HLM, cho thấy “statistically significant positive correlation between the quantity of meetings attended and daily fatigue, along with perceptions of subjective workload” (công cụ diễn đạt lại). Mục này không trích dẫn hệ số cụ thể.

## Mục 7: Kruger & Evans (2004)
- Đã mở: <https://api.crossref.org/works/10.1016/j.jesp.2003.11.001> (J Exp Soc Psychol 40(5), 586–598, 2004; không có tóm tắt); <https://api.openalex.org/works/doi:10.1016/j.jesp.2003.11.001> (không có tóm tắt); <https://r.jina.ai/https://www.sciencedirect.com/>... (yêu cầu xác minh); <https://r.jina.ai/https://www.semanticscholar.org/paper/67aa82059dafc832f93ad73057fc061ba1487823> (trích đoạn tóm tắt)
- Khớp tiêu đề: Có
- Nội dung được trích dẫn (nguyên văn phần tóm tắt): “People tend to underestimate how long it will take to complete tasks. We suggest that one reason people commit this planning fallacy is that they do not naturally 'unpack' multifaceted tasks (e.g., writing a manuscript) into subcomponents … when making predictions.” **Chưa xác minh** tỷ lệ phần trăm trong các thí nghiệm cụ thể; mục này không nêu số liệu.

## Mục 7: Steel (2007)
- Đã mở: URL efetch nêu trên; <https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=17201571&rettype=abstract&retmode=text>
- Khớp tiêu đề: Có. The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. Psychological Bulletin 2007; DOI 10.1037/0033-2909.133.1.65
- Nguồn số liệu (phần tóm tắt): “691 correlations”; “Strong and consistent predictors of procrastination were task aversiveness, task delay, self-efficacy, and impulsiveness, as well as conscientiousness and its facets”. Câu thường được trích dẫn “80%–95% of college students procrastinate” không có trong phần tóm tắt và không được dùng trong mục này.

## Mục 9, 10, 13: Whillans et al. (2017)
- Đã mở: <https://doi.org/10.1073/pnas.1706541114> (→ pnas.org, 403); URL efetch nêu trên (PMID 28739889)
- Khớp tiêu đề: Có. Buying time promotes happiness. PNAS 2017
- Nguồn số liệu (phần tóm tắt): “diverse samples (n=6,271) from four countries … individuals who spend money on time-saving services report greater life satisfaction … working adults report greater happiness after spending money on a time-saving purchase than on a material purchase”

## Mục 9, 10, 13: Cục Thống kê Quốc gia, Công báo Khảo sát sử dụng thời gian toàn quốc lần thứ ba (2024-10-31)
- Đã mở: <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957216.html> (số 2); <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957215.html> (số 3); <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957217.html> (số 1)
- Khớp tiêu đề: Có
- Nguồn số liệu (nguyên văn, số 2): “Người dân sử dụng internet trung bình 5 giờ 37 phút mỗi ngày; những người tham gia hoạt động này trung bình 6 giờ 3 phút mỗi ngày, tỷ lệ tham gia là 92,9%.” “Trong nhóm hoạt động đi lại, người dân trung bình dành 50 phút mỗi ngày, chiếm 3,5% thời gian trong ngày; những người tham gia trung bình dành 1 giờ 2 phút mỗi ngày, tỷ lệ tham gia là 80,5%.” “Người dân trung bình làm việc nhà 1 giờ 17 phút mỗi ngày; những người tham gia trung bình làm 1 giờ 59 phút mỗi ngày, tỷ lệ tham gia là 64,9%.”
- Cỡ mẫu (nguyên văn, số 1): “Khảo sát tổng cộng 38.500 hộ gia đình và 107.000 người trên toàn quốc”
- Trang số 2 không có chữ “2018”; phần so sánh với năm 2018 được tự đối chiếu với công báo năm 2018.

## Mục 10, 11: Cục Thống kê Quốc gia, Công báo Khảo sát sử dụng thời gian toàn quốc năm 2018 (2019-01-25)
- Đã mở: <https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1900224.html>
- Khớp tiêu đề: Có
- Nguồn số liệu (nguyên văn): “Người dân xem truyền hình trung bình 1 giờ 40 phút”; “người dân sử dụng internet trung bình 2 giờ 42 phút”; cỡ mẫu: “khảo sát chọn mẫu tổng cộng 20.226 hộ gia đình và 48.580 người”; “Chia theo nhóm tuổi 10 năm, người dân từ 75 đến 84 tuổi xem truyền hình trung bình lâu nhất, 3 giờ 16 phút; người dân từ 15 đến 24 tuổi xem ít nhất, 42 phút.” (Đã xác nhận nguyên văn qua lần truy xuất thứ hai.)

## Mục 11: BLS American Time Use Survey — 2025 Results
- Đã mở: <https://www.bls.gov/news.release/atus.nr0.htm> (hai lần)
- Khớp tiêu đề: Có. “American Time Use Survey Summary,” “For release 10:00 a.m. (ET) Thursday, June 25, 2026”
- Nguồn số liệu (nguyên văn): “Watching TV was the leisure and sports activity that occupied the most time (2.6 hours per day), accounting for half of all leisure time, on average (5.2 hours).”

## Mục 12: Lane, Napier, Peres & Sándor (2005)
- Đã mở: <https://doi.org/10.1207/s15327590ijhc1802_1> (→ tandfonline, 403); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1207/s15327590ijhc1802_1>; <https://api.openalex.org/works/doi:10.1207/s15327590ijhc1802_1>; <https://r.jina.ai/https://www.tandfonline.com/doi/abs/10.1207/s15327590ijhc1802_1> (toàn văn tóm tắt)
- Khớp tiêu đề: Có. International Journal of Human–Computer Interaction, 2005
- Nguồn số liệu (nguyên văn phần tóm tắt): “251 experienced users of Microsoft Word were given a questionnaire … most experienced users rarely used the efficient keyboard shortcuts, favoring the use of icon toolbars instead … Six participants performed common commands using menu selection, icon toolbars, and keyboard shortcuts. The keyboard shortcuts were, as expected, the most efficient.”

## Mục 13: Stutzer & Frey (2008)
- Đã mở: <https://doi.org/10.1111/j.1467-9442.2008.00542.x> (→ Wiley, 403/yêu cầu xác minh); <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1111/j.1467-9442.2008.00542.x> (tóm tắt); <https://api.openalex.org/works/doi:10.1111/j.1467-9442.2008.00542.x> (Scandinavian Journal of Economics 110(2): 339–366)
- Khớp tiêu đề: Có. Stress that Doesn't Pay: The Commuting Paradox
- Nội dung được trích dẫn (phần tóm tắt): “we find that people with longer commuting time report systematically lower subjective well-being. Additional empirical analyses do not find institutional explanations of the empirical results that commuters systematically incur losses.” Câu thường được truyền lại “đi làm một chiều một giờ cần được tăng lương 40% để bù đắp” không có trong phần tóm tắt và không được dùng trong mục này.

## Mục 13: Chatterjee et al. (2020)
- Đã mở: <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1080/01441647.2019.1649317> (toàn văn tóm tắt); <https://api.crossref.org/works/10.1080/01441647.2019.1649317> (Transport Reviews 40(1), 5–34, đăng trực tuyến năm 2019, bản in năm 2020)
- Khớp tiêu đề: Có
- Nội dung được trích dẫn (phần tóm tắt): “Satisfaction decreases with duration of commute, regardless of mode used … However, a consistent link between commuting and life satisfaction overall has not been established. The evidence suggests that commuters are generally successful in trading off the drawbacks of longer and more arduous commute journeys against the benefits they bring”

## Chưa xác nhận: Báo cáo thống kê về phát triển Internet Trung Quốc lần thứ 55 / 56 của CNNIC
- Đã mở: <https://www.cnnic.net.cn/NMediaFile/2025/0220/MAIN1740036167004CKE0DITFO1.pdf> và <https://www.cnnic.net.cn/NMediaFile/2025/0730/MAIN1753846666507QEK67ZS9DH.pdf> (đã tải PDF thành công, nhưng phông chữ không có ánh xạ ToUnicode nên pdftotext không trích xuất được chữ Trung Quốc; máy này không có công cụ OCR); <https://www.cnnic.net.cn/n4/2025/0117/c88-11229.html> và <https://www.cnnic.net.cn/n4/2025/0721/c88-11328.html> (trang công bố chỉ nêu số người dùng internet: 1,108 tỷ/1,123 tỷ; tỷ lệ phổ cập: 78,6%/79,7%; và người dùng video ngắn: 662 triệu; không nêu thời gian lên mạng hằng tuần hoặc số người dùng video ngắn); <https://www.cnnic.net.cn/6/132/> (chỉ là danh mục)
- Kết luận: **Chưa xác nhận**. Kết quả tìm kiếm có các số “mỗi người lên mạng 28,7 giờ mỗi tuần (2024-12)” và “1,068 tỷ người dùng video ngắn, chiếm 95,1% số người dùng internet (2025-06)” đều đến từ các trang đăng lại thứ cấp. Trường nguồn của Mục 10 được đánh dấu TODO và không đưa các số liệu này vào.

## Các trang khác đã mở nhưng không sử dụng
- <https://api.unpaywall.org/v2/>... (422; không lấy được bản truy cập mở)
- Kahneman & Tversky (1979) Intuitive prediction: Biases and corrective procedures, TIMS Studies in Management Science 12, 313–327: tìm kiếm không thấy DOI hoặc toàn văn chính thức. Mục 4 thay vào đó dùng Buehler 1994 và Flyvbjerg 2006 làm nguồn gốc cho phương pháp dự báo theo nhóm tham chiếu; bài này không được trích dẫn trực tiếp.
