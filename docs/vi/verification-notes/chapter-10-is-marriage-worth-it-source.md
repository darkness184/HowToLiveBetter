# Mục 10 “Kết hôn có đáng không?” — hồ sơ kiểm chứng nguồn (2026-09-07)

Công cụ: WebFetch. Với các trang WebFetch không mở được hoặc chỉ hiển thị thanh điều hướng, tôi dùng curl (qua proxy cục bộ) để lấy HTML/PDF/JSON thô rồi phân tích tại máy. Hạn mức WebSearch đã hết giữa chừng khi tra cứu mục này (200/200); sau đó chỉ dùng WebFetch và curl.

## Thống kê chính thức

### Bộ Dân chính, “2024 年民政事业发展统计公报”
- Trang: <https://www.mca.gov.cn/n1288/n1294/n1554/c1662004999980006190/content.html> : WebFetch mở được. Tiêu đề trang: “2024年民政事业发展统计公报”, công bố lúc 17:00 ngày 2025-07-30; trang chỉ là giao diện hỗ trợ người cao tuổi, phần nội dung nằm trong tệp PDF đính kèm.
- PDF: <https://www.mca.gov.cn/gdnps/n2445/n2451/n2458/n2681/c1662004999980006189/attr/400985.pdf> : curl tải xuống, gồm 14 trang; trích xuất văn bản bằng pypdf.
- Trích dẫn nguyên văn (trang 13): “1.婚姻登记服务。2024 年，全国婚姻登记机构和场所共计 4190 个，其中婚姻登记机构 1134 个，全年依法办理结婚登记 610.6 万对，比上年下降 20.5％。结婚率为 4.3‰，比上年下降 1.1 个千分点。依法办理离婚手续 351.3 万对，其中：民政部门登记离婚 262.2 万对，法院判决、调解离婚 89.1 万对。离婚率为 2.5‰。”
- Trích dẫn nguyên văn (chú thích 5, trang 14): “离婚登记服务中法院判决、调解离婚数据来源于最高人民法院。结（离）婚率计算公式为：当年结（离）婚对数/当年平均总人口数 x1000‰。”
- “Tỷ lệ ly hôn trên số kết hôn ≈ 57.5%” là phép tính trong tài liệu này, lấy hai số liệu trên chia cho nhau. Bản tin không công bố chỉ số này; phần nội dung chính đã ghi rõ điều đó.

### Cục Thống kê Quốc gia, các bản tin của Điều tra Sử dụng Thời gian Toàn quốc lần thứ ba
- Bản tin số 1 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957217.html> : WebFetch mở được. Chỉ có phương pháp khảo sát (khảo sát từ ngày 11 đến 31 tháng 5 năm 2024, 38.500 hộ và 107.000 người), không có số liệu phân nhóm.
- Bản tin số 2 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957216.html> : WebFetch mở được. Trích dẫn: “居民每日平均时间为1小时17分钟，参与者每日平均时间为1小时59分钟，活动参与率为64.9%” (việc nhà); “居民每日平均时间为30分钟，参与者每日平均时间为1小时46分钟，活动参与率为28.4%” (đồng hành và chăm sóc người trong gia đình). Không có số liệu phân theo giới tính hoặc tình trạng hôn nhân.
- Bản tin số 3 <https://www.stats.gov.cn/sj/zxfb/202410/t20241031_1957215.html> : WebFetch mở được và đã đối chiếu bằng curl. Trích dẫn: “无酬劳动领域的参与者每日平均时间为2小时45分钟。其中，男性1小时52分钟，女性3小时29分钟”“无酬劳动领域的活动参与率为75.6%。其中，男性67.5%，女性83.9%”. Không có số liệu phân theo tình trạng hôn nhân.
- Hỏi đáp với phóng viên <https://www.stats.gov.cn/sj/sjjd/202410/t20241031_1957218.html> : WebFetch mở được. Trích dẫn: “家务劳动活动的参与者每日平均时间为1小时59分钟，比2018年减少28分钟”

### Cục Thống kê Quốc gia, bản tin Điều tra Sử dụng Thời gian Toàn quốc năm 2018
- <https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1900224.html> : WebFetch mở được.
- Các số liệu chính được trích: thời gian trung bình người dân làm việc nhà là 1 giờ 26 phút, nam giới 45 phút và nữ giới 2 giờ 6 phút; tỷ lệ tham gia là 58.5%, nam giới 40.4% và nữ giới 75.6%. Thời gian trung bình đồng hành và chăm sóc trẻ là 36 phút, nam giới 17 phút và nữ giới 53 phút; tỷ lệ tham gia là 18.9%, nam giới 12.3% và nữ giới 25.1%.

### Tổng điều tra dân số toàn quốc lần thứ bảy (tuổi kết hôn lần đầu / tỷ lệ chưa kết hôn)
- <https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/indexch.htm> : đã mở; đây là trang khung. Danh mục bên trái (left.htm) liệt kê các bảng như 2-5, “全国各民族分性别、初婚年龄的人口”, và 5-1, “各地区分性别、婚姻状况的15岁及以上人口”. Tuy nhiên, toàn bộ bảng là ảnh JPG nên không trích xuất được số liệu. Mục này không trích tuổi kết hôn lần đầu hoặc tỷ lệ chưa kết hôn.

## Điều khoản pháp luật

### Bộ luật Dân sự nước Cộng hòa Nhân dân Trung Hoa
- Trang Cơ sở dữ liệu Văn bản pháp luật và Quy định Quốc gia <https://flk.npc.gov.cn/detail?title=...&id=ff808081729d1efe01729d50b5c500bf> : WebFetch chỉ hiển thị thanh điều hướng (ứng dụng một trang). Gọi bằng curl đến điểm cuối API của trang `<https://flk.npc.gov.cn/law-search/search/flfgDetails?bbbs=ff808081729d1efe01729d50b5c500bf` trả về JSON: title “中华人民共和国民法典”, flxz “法律”, zdjgName “全国人民代表大会”, gbrq “2020-05-28”, sxrq “2021-01-01”. Cây điều khoản có các nút Điều 1062–1066, 1076–1079 và 1088; API chỉ cung cấp số điều, không có nội dung. Tệp PDF đính kèm là ảnh nên không trích xuất được văn bản.
- Nội dung các điều khoản được đối chiếu với trang đăng lại trên Công báo Tòa án Nhân dân Tối cao <http://gongbao.court.gov.cn/Details/7f184078694d811fb3314f6af9accf.html> (“中华人民共和国民法典（续）”, mục văn bản pháp luật và quy định): dùng curl tải về rồi phân tích tại máy.
- Trích dẫn:
  - Điều 1062: “夫妻在婚姻关系存续期间所得的下列财产，为夫妻的共同财产，归夫妻共同所有：（一）工资、奖金、劳务报酬；（二）生产、经营、投资的收益；（三）知识产权的收益；（四）继承或者受赠的财产，但是本法第一千零六十三条第三项规定的除外；（五）其他应当归共同所有的财产。夫妻对共同财产，有平等的处理权。”
  - Điều 1063: “下列财产为夫妻一方的个人财产：（一）一方的婚前财产；（二）一方因受到人身损害获得的赔偿或者补偿；（三）遗嘱或者赠与合同中确定只归一方的财产；（四）一方专用的生活用品；（五）其他应当归一方的财产。”
  - Điều 1065: “男女双方可以约定婚姻关系存续期间所得的财产以及婚前财产归各自所有、共同所有或者部分各自所有、部分共同所有。约定应当采用书面形式。没有约定或者约定不明确的，适用本法第一千零六十二条、第一千零六十三条的规定。夫妻对婚姻关系存续期间所得的财产以及婚前财产的约定，对双方具有法律约束力。”
  - Điều 1076: “夫妻双方自愿离婚的，应当签订书面离婚协议，并亲自到婚姻登记机关申请离婚登记。离婚协议应当载明双方自愿离婚的意思表示和对子女抚养、财产以及债务处理等事项协商一致的意见。”
  - Điều 1077: “自婚姻登记机关收到离婚登记申请之日起三十日内，任何一方不愿意离婚的，可以向婚姻登记机关撤回离婚登记申请。前款规定期限届满后三十日内，双方应当亲自到婚姻登记机关申请发给离婚证；未申请的，视为撤回离婚登记申请。”
  - Điều 1079: “夫妻一方要求离婚的，可以由有关组织进行调解或者直接向人民法院提起离婚诉讼。人民法院审理离婚案件，应当进行调解；如果感情确已破裂，调解无效的，应当准予离婚。有下列情形之一，调解无效的，应当准予离婚：（一）重婚或者与他人同居；（二）实施家庭暴力或者虐待、遗弃家庭成员；（三）有赌博、吸毒等恶习屡教不改；（四）因感情不和分居满二年；（五）其他导致夫妻感情破裂的情形。……经人民法院判决不准离婚后，双方又分居满一年，一方再次提起离婚诉讼的，应当准予离婚。”
  - Điều 1088: “夫妻一方因抚育子女、照料老年人、协助另一方工作等负担较多义务的，离婚时有权向另一方请求补偿，另一方应当给予补偿。具体办法由双方协议；协议不成的，由人民法院判决。”
- Các bản chính thức không mở được (ghi lại để tham khảo): các trang điều khoản trên NPC.gov.cn (cả HTTP lẫn HTTPS đều chuyển về trang chủ hoặc lỗi bắt tay TLS); gov.cn 2020-06-01 content_5516649 và các biến thể đều trả về 404.

### Bộ Dân chính, Min Fa〔2020〕số 116
- <https://www.gov.cn/zhengce/zhengceku/2020-12/04/content_5567010.htm> : WebFetch mở được. Số văn bản “民发〔2020〕116号”, ngày 2020-11-24. Văn bản viện dẫn các Điều 1076, 1077 và 1078 làm căn cứ cho thủ tục đăng ký ly hôn, đồng thời quy định thời gian chờ 30 ngày. Không trích nguyên văn các điều khoản; mục này chỉ dùng văn bản làm nguồn bổ trợ cho thủ tục chờ 30 ngày.

## Bài báo khoa học (DOI)

### Manzoli 2007, Soc Sci Med 64:77–94, doi 10.1016/j.socscimed.2006.08.031
- <https://doi.org/10.1016/j.socscimed.2006.08.031> : DOI phân giải thành công và chuyển hướng 302 đến linkinghub.elsevier.com (trang đó chỉ trả về “Redirecting”; ScienceDirect trả về 403).
- Thông tin thư mục và tóm tắt được xác minh qua API Europe PMC (PMID 17011690): tiêu đề, tác giả, tạp chí, tập, trang và DOI khớp.
- Trích dẫn: “Pooling 53 independent comparisons, consisting of more than 250,000 elderly subjects, the overall relative risk (RR) for married versus non-married individuals (including widowed, divorced/separated and never married) was 0.88 (95% Confidence Interval: 0.85-0.91). This estimate did not vary by gender, study quality, or between Europe and North America. Compared to married individuals, the widowed had a RR of death of 1.11 (1.08-1.14), divorced/separated 1.16 (1.09-1.23), never married 1.11 (1.07-1.15). Although some evidence of publication bias was found … (RR=0.94; 0.92-0.95).”

### Roelfs 2011, Am J Epidemiol 174(4):379–389, doi 10.1093/aje/kwr111
- <https://doi.org/10.1093/aje/kwr111> → <https://academic.oup.com/aje/article-lookup/doi/10.1093/aje/kwr111> : WebFetch mở được trang của nhà xuất bản.
- Trích dẫn: “The authors used meta-analysis to examine 641 risk estimates from 95 publications that provided data on more than 500 million persons. The comparison group consisted of currently married individuals. The mean hazard ratio for mortality was 1.24 (95% confidence interval: 1.19, 1.30) among multivariate-adjusted hazard ratios with a high subjective quality rating. Meta-regressions showed that hazard ratios have been modestly increasing over time for both genders, but have done so somewhat more rapidly for women. The results also showed that the hazard ratio decreased with age and that study quality has an important relation to hazard ratio magnitude.”

### Wang 2020, Glob Health Res Policy 5:4, doi 10.1186/s41256-020-00133-8
- <https://doi.org/10.1186/s41256-020-00133-8> : DOI phân giải thành công, chuyển hướng đến ghrp.biomedcentral.com → link.springer.com (trang sau yêu cầu cho phép cookie và không hiển thị nội dung).
- Thông tin thư mục và tóm tắt được xác minh qua API Europe PMC (tra cứu theo DOI). Tiêu đề: “Sex differences in the association between marital status and the risk of cardiovascular, cancer, and all-cause mortality: a systematic review and meta-analysis of 7,881,040 individuals”; tác giả: Wang Y, Jiao Y, Nie J, O'Neil A, Huang W, Zhang L, Han J, Liu H, Zhu Y, Yu C, Woodward M.
- Trích dẫn: “Twenty-one studies with 7,891,623 individuals and 1,888,752 deaths were included in the meta-analysis. Compared with married individuals, being unmarried was significantly associated with all-cause, cancer, CVD and coronary heart disease mortalities for both sexes. However, the association with CVD and all-cause mortality was stronger in men. … The pooled ratio for women versus men showed 31 and 9% greater risk of stroke mortality and all-cause mortality associated with never married in men than in women.”
- Lưu ý: tiêu đề ghi 7,881,040 người, trong khi phần tóm tắt ghi 7,891,623; bản thân nguồn không nhất quán. Nội dung chính dùng “hơn 7.89 triệu người”, theo số trong phần tóm tắt.
- Không tìm thấy trích dẫn “Wang 2020 Heart” trong bản thảo ban đầu. PubMed 31204239 là bài Dhindsa 2020 (bên dưới), không phải bài đăng trên tạp chí Heart.

### Robles 2014, Psychol Bull 140(1):140–187, doi 10.1037/a0031859
- <https://doi.org/10.1037/a0031859> : DOI phân giải thành công, chuyển hướng đến doi.apa.org → psycnet.apa.org (trang dùng JavaScript để hiển thị và chỉ hiện Loading).
- Thông tin thư mục và tóm tắt được xác minh qua API Europe PMC (PMID 23527470): tiêu đề, tác giả, tạp chí, tập, trang và DOI khớp.
- Trích dẫn: “This meta-analysis reviewed 126 published empirical articles over the past 50 years describing associations between marital relationship quality and physical health in more than 72,000 individuals. … Greater marital quality was related to better health, with mean effect sizes from r = .07 to .21, including lower risk of mortality (r = .11) and lower cardiovascular reactivity during marital conflict (r = -.13), but not daily cortisol slopes or cortisol reactivity during conflict. The small effect sizes were similar in magnitude to previously found associations between health behaviors (e.g., diet) and health outcomes. Effect sizes for a small subset of clinical outcomes were susceptible to publication bias. … we found little evidence for gender differences in studies that explicitly tested gender moderation … designs that limit causal inferences.”

### Dhindsa 2020, Trends Cardiovasc Med 30:215–220, doi 10.1016/j.tcm.2019.05.012
- Trang PubMed <https://pubmed.ncbi.nlm.nih.gov/31204239/> : WebFetch chỉ trả về thông báo cookie; thông tin thư mục và tóm tắt được xác minh qua API Europe PMC (PMID 31204239), API cung cấp DOI.
- Trích dẫn: “Across multiple U.S. and international cohorts, patients who are unmarried, including those who are divorced, separated, widowed, or never married, have an increased rate of adverse cardiovascular events when compared to their married counterparts. Some studies suggest that marriage may have a more protective role for men compared to women. Furthermore, dissatisfaction in a marriage and marriage quality have significant impact on cardiovascular risk.”
- Phân loại: bài tổng quan tường thuật, không có số liệu gộp; nội dung chính chỉ dùng làm bằng chứng bổ trợ mức B.

## Không đưa vào
- Chi phí sinh con / nuôi con: trước khi hết hạn mức WebSearch, không tìm thấy văn bản gốc từ Cục Thống kê Quốc gia hoặc viện nghiên cứu chính thức. Không đưa vào theo yêu cầu của nhiệm vụ.
- Của hồi môn và chi phí đám cưới: không có thống kê chính thức, không ghi số liệu.
