# Hồ sơ xác minh: Tích hợp HowToLiveLonger + Mục 14–19 + Bổ sung cho các Mục 1, 2, 3, 5, 7, 8 và 13

Ngày: 2026-09-07. Trong đợt này, từng nguồn đều được mở và đối chiếu với bản gốc, gồm tiêu đề, tác giả, tập và trang tạp chí, số hiệu văn bản và số liệu.

## 1. Đối chiếu với geekan/HowToLiveLonger

Bản gốc được lấy từ <https://raw.githubusercontent.com/geekan/HowToLiveLonger/main/README.md> (33511 byte).
Chuỗi bằng chứng của dự án đó thường là “bài dẫn lại trên Zhihu/Sohu/NetEase + liên kết nguồn”. Dự án này chỉ trích dẫn tài liệu gốc, nên từng thông tin đều được kiểm tra lại với bản gốc.

Đã tích hợp (14 mục, xem phần xác minh từng mục bên dưới): các loại hạt, cà phê, trà, thay thịt đỏ bằng thịt trắng, cau trầu, ớt, sữa, trứng, đánh răng và sức khỏe răng miệng,
môn thể thao dùng vợt, vận động mạnh ngắt quãng, phơi nắng, đồ uống có đường (kể cả loại không đường) và tắm; đồng thời bổ sung tâm trạng bi quan (vào Mục 3).

Không tích hợp và lý do:
- Vitamin tổng hợp và glucosamine: Mục 6 của sách này đã xếp chúng vào nhóm “không nên mua”, dựa trên thử nghiệm đối chứng ngẫu nhiên và phân tích gộp.
  Kết luận đó trái với các nghiên cứu quan sát riêng lẻ mà dự án kia trích dẫn, nên giữ nguyên nhận định ban đầu của sách.
- Metformin, spermidine và NMN: Không tìm thấy thử nghiệm trên người chứng minh kéo dài tuổi thọ ở người khỏe mạnh, nên đợt này không viết về chúng.
- Natri: Dự án kia dẫn Messerli 2021 để cho rằng lượng natri ăn vào càng cao thì tỷ lệ tử vong càng thấp. Đã kiểm tra bản gốc và xác nhận đây là nghiên cứu sinh thái học tại 181 quốc gia.
  Mức độ bằng chứng thấp hơn thử nghiệm đối chứng ngẫu nhiên SSaSS được trích dẫn ở Mục 2 của sách này, nên không đổi kết luận; chỉ bổ sung nghiên cứu này vào phần tranh luận trong mục “Ghi chú” của mục đó.
- Hạn chế calo, nước ép trái cây, COVID-19 và giàu nghèo: Chưa xử lý.

## 2. Xác minh từng mục (bài báo khoa học)

| Chủ đề | Tài liệu tham khảo | Kết quả xác minh |
| --- | --- | --- |
| Các loại hạt | Bao Y, et al. NEJM 2013;369(21):2001-2011, DOI 10.1056/NEJMoa1307352, PMID 24256379 | HR và CI ở cả năm mức tần suất đều khớp nguyên văn (0.93/0.89/0.87/0.85/0.80) |
| Cà phê | Poole R, et al. BMJ 2017;359:j5024, PMID 29167102 | “relative risk 0.83 (95% CI 0.79 to 0.88)” khớp; bài viết đã dẫn những hạn chế của bằng chứng quan sát như tác giả nêu |
| Trà | Wang X, et al. Eur J Prev Cardiol 2020;27(18):1956-1963, PMID 31914807 | HR 0.85 (0.79–0.90), 1.26 năm và 1.41 năm khớp |
| Thịt đỏ/thịt trắng | Zhong VW, et al. JAMA Intern Med 2020;180(4):503-512, PMID 32011623 | HR và CI của cả bốn nhóm đều khớp |
| Cau trầu | Yamada T, et al. PLoS One 2013;8(8):e70679, PMID 23940623 | “1.21 (P = 0.02) for all-cause mortality (N = 179,582)” khớp |
| Ớt | Bonaccio M, et al. JACC 2019;74(25):3139-3149, PMID 31856971 | HR 0.77 (0.66–0.90) và 0.66 (0.50–0.86) khớp |
| Sữa | Dehghan M, et al. Lancet 2018;392(10161):2288-2297, PMID 30217460 | 0.83 (0.72–0.96) và trend P=0.0052 khớp |
| Trứng | Zhuang P, et al. PLoS Med 2021;18(2):e1003508, PMID 33561122 | HR 1.07 (1.06–1.08) cho mỗi nửa quả trứng và phân tích thay thế đều khớp |
| Răng miệng | Wang K, et al. J Dent 2026, DOI 10.1016/j.jdent.2026.106789；Ko MJ, et al. Eur Geriatr Med 2026, DOI 10.1007/s41999-025-01319-4 | HR 0.89/0.77; OR 1.87 (1.35–2.59) và 2.04 (1.67–2.49) khớp |
| Môn thể thao dùng vợt | Oja P, et al. Br J Sports Med 2017;51(10):812-817, PMID 27895075 | HR và CI của từng môn đều khớp; đúng là chạy bộ và bóng đá không có mối liên hệ đáng kể |
| Vận động mạnh ngắt quãng | Stamatakis E, et al. Nat Med 2022;28:2521-2529, PMID 36482104 | Các tỷ lệ phần trăm trong tóm tắt khớp nguyên văn (38–40%, 48–49%, 26–30%, 32–34%, 4.4 phút) |
| Phơi nắng | Lindqvist PG, et al. J Intern Med 2016;280(4):375-387, PMID 26992108 | “life expectancy of avoiders of sun exposure was reduced by 0.6-2.1 years” khớp |
| Đồ uống có đường | Mullee A, et al. JAMA Intern Med 2019;179(11):1479-1490, PMID 31479109 | 1.17/1.08/1.26 và các CI khớp |
| Tắm | Ukai T, et al. Heart 2020;106(10):732-737, PMID 32209614 | Cả năm HR và CI đều khớp |
| Bi quan | Whitfield JB, et al. Sci Rep 2020;10:12609, PMID 32724068 | HR 1.134 (1.065–1.207) và 1.196 (1.045–1.368) khớp; xác nhận không có mối liên hệ đáng kể với sự lạc quan |
| Natri (bằng chứng phản biện) | Messerli FH, et al. Eur Heart J 2021;42(21):2103-2112, PMID 33351135 | Xác nhận đây là phân tích sinh thái học tại 181 quốc gia, β=−131, R²=0.60, P<0.001 |
| Nhiệt độ đồ uống nóng | Islami F, et al. BMJ 2009;338:b929, PMID 19325180 | OR 2.07 (1.28–3.35), 8.16 (3.93–16.9) và 5.41 (2.63–11.1) khớp |
| Tuân thủ dùng thuốc | Simpson SH, et al. BMJ 2006;333(7557):15, PMID 16790458 | OR 0.56 (0.50–0.63) và OR 0.56 (0.43–0.74) ở nhóm giả dược khớp; hiệu ứng người tuân thủ là cách diễn đạt nguyên văn của tác giả |
| Khoảng thời gian tiêu sợi huyết khi đột quỵ | Emberson J, et al. Lancet 2014;384(9958):1929-1935, PMID 25106063 | OR và CI của cả ba khoảng thời gian đều khớp |
| Xả nước mát khi bị bỏng | Griffin BR, et al. Ann Emerg Med 2020;75(1):75-85, PMID 31474480；Griffin B, et al. Australas Emerg Care 2022;25(4):367-376, PMID 35688782 | OR 0.6 (0.4–0.8) và “20 phút, trong vòng 3 giờ” khớp |
| Vắc-xin zona | Lal H, et al. NEJM 2015;372(22):2087-2096, PMID 25916341 | 97.2% (93.7–99.0) và 96.6–97.9% ở từng nhóm tuổi khớp |
| Vắc-xin phế cầu | Bonten MJ, et al. NEJM 2015;372(12):1114-1125, PMID 25785969 | 45.6% (21.8–62.5) và 75.0% (41.4–90.8) khớp; “không có hiệu quả đối với viêm phổi do mọi nguyên nhân” là kết luận trong bài gốc |
| Xác thực hai yếu tố | Doerfler P, et al. WWW '19, DOI 10.1145/3308558.3313481 | Số liệu trong tóm tắt khớp nguyên văn: phương thức dựa trên thiết bị chặn >94% hành vi lừa đảo và 100% tấn công tự động; phương thức dựa trên kiến thức chỉ chặn 10% và 73%; 52% người dùng hợp pháp thất bại lần đầu |
| Chậm trễ trong viện khi nhồi máu cơ tim | Karkabi B, et al. Eur Heart J Qual Care Clin Outcomes 2021, PMID 32374838 | 2.8% so với 9.7% khớp; mục này nêu rõ đây là chậm trễ trong bệnh viện, không phải thời gian từ lúc phát bệnh đến khi đến viện |
| Kiểm soát huyết áp tích cực | SPRINT, NEJM 2015;373:2103-2116, PMID 26551272 | Không lấy được toàn văn tóm tắt, nên đợt này không sử dụng bài báo này; mục huyết áp có sẵn ở Mục 1 không thay đổi |

## 3. Xác minh từng mục (văn bản chính thức)

| Chủ đề | Văn bản | Kết quả xác minh |
| --- | --- | --- |
| Sàng lọc ung thư vú | USPSTF (2024) Breast Cancer: Screening | “Hai năm một lần từ 40 đến 74 tuổi” khớp; khuyến nghị mức B, và mức I cho người trên 75 tuổi và người có mô vú dày, cũng khớp |
| Sàng lọc tiểu đường | USPSTF (2021) Prediabetes and Type 2 Diabetes | “Từ 35 đến 70 tuổi, thừa cân hoặc béo phì”, mỗi 3 năm và mức B đều khớp |
| Carbon monoxide | CDC About Carbon Monoxide Poisoning | Hơn 400 người tử vong mỗi năm do ngộ độc CO không liên quan đến hỏa hoạn; khoảng cách 20 feet giữa máy dò và máy phát điện khớp (đợt này chưa thêm mục, để dành sau) |
| Xe đạp điện | Lệnh số 5 của Bộ Quản lý Tình trạng Khẩn cấp, Quy định về quản lý an toàn phòng cháy tại nhà dân cao tầng | Các điều cấm ở Điều 37 và hình phạt ở Điều 47 khớp từng chữ |
| Quyết toán thuế thu nhập cá nhân | 国家税务总局《个人所得税综合所得汇算清缴管理办法》及解读；财政部、税务总局 2023 年公告 | Ngưỡng miễn khai báo 12 万元/400 元 và việc gia hạn đến 2027 年 12 月 31 日 khớp |
| Chuyển mạng giữ số điện thoại | 工信部信管〔2019〕242 号 | Ba hành vi bị cấm đều khớp nguyên văn |
| Thông tin tín dụng | 国令第 631 号 征信业管理条例 | Điều 17: miễn phí hai lần mỗi năm; Điều 16: 5 năm; Điều 25: trả lời trong vòng 20 ngày—đều khớp |
| Trợ giúp pháp lý | 国令第 385 号 法律援助条例第十条至第十二条；司法部答记者问 | Sáu nhóm việc dân sự đều khớp nguyên văn; việc tự khai tình trạng kinh tế và ngày có hiệu lực 2022-01-01 cũng khớp |
| Trợ cấp việc làm | 财政部、人社部 就业补助资金管理办法 | Trợ cấp đào tạo tối đa 3 lần; trợ cấp bảo hiểm xã hội 3/2/1 năm; đối tượng thực tập đủ điều kiện đều khớp |
| Hai khoản trợ cấp cho người khuyết tật | 国发〔2015〕52 号 | Mô tả hai nhóm đối tượng đều khớp nguyên văn; mức trợ cấp do chính quyền cấp tỉnh quy định |
| Thuê nhà | 国令第 812 号 住房租赁条例 | Điều 10 (tiền đặt cọc), Điều 12 (cấm đuổi người bằng bạo lực), Điều 19 (tài khoản giám sát tiền), Điều 25 (môi giới không được thu hoặc chi tiền thay các bên) đều khớp nguyên văn |
| Hợp đồng thuê vẫn có hiệu lực sau khi bán nhà | 民法典第七百二十五条 | Khớp |
| Chỉ định người giám hộ trước | 民法典第三十三条 | “以书面形式确定自己的监护人” khớp |
| Di chúc | 民法典第一千一百三十四条至第一千一百四十二条 | Sáu hình thức đều khớp, cũng như “后订立的遗嘱推翻前面的遗嘱” và “公证遗嘱不再优先” |
| Bệnh mạn tính và bệnh đặc biệt được bảo hiểm ngoại trú | 医保办发〔2024〕19 号 | “高血压、糖尿病、恶性肿瘤门诊放化疗、尿毒症透析、器官移植术后抗排异治疗等 5 种” khớp nguyên văn. Tên năm bệnh mới được bổ sung không hiển thị trong nội dung trang web, nên mục này chỉ ghi “再新增 5 种” |
| Trợ cấp nuôi con | 中办、国办 育儿补贴制度实施方案 | 3600 元 mỗi trẻ mỗi năm, trẻ dưới 3 周岁, miễn thuế thu nhập cá nhân và không tính vào thu nhập hộ gia đình hoặc cá nhân đều khớp nguyên văn |
| Nghỉ thai sản và trợ cấp thai sản | 国令第 619 号 女职工劳动保护特别规定 | Điều 5, 7, 8, 9 và 13 khớp nguyên văn |
| Bồi thường khi cắt giảm nhân sự | 中华人民共和国劳动合同法 | Điều 40, 46, 47 và 87 khớp |

## 4. Chưa lấy được và không sử dụng

- Bảo hiểm chăm sóc dài hạn (医保发〔2026〕19 号): Nội dung trang web được hiển thị bằng tập lệnh và không có trong HTML tĩnh. Không lấy được nội dung, nên đợt này không viết mục này.
- Số vụ cháy xe đạp điện và số người tử vong trên toàn quốc: Không tìm thấy số liệu năm chính thức có thể trích dẫn; mục này được đánh dấu TODO.
- Tệp PDF thông cáo báo chí của IARC về đồ uống nóng ở 65 °C: Máy này không có công cụ trích xuất văn bản PDF, nên thay bằng biên bản nhóm công tác trên Lancet Oncology và nghiên cứu gốc của Islami 2009. Phân loại Nhóm 2A dựa trên tài liệu thứ nhất.
- Dùng lại mật khẩu, mã PIN SIM, cách xử lý khi mất điện thoại, tài khoản và cách trao đổi với người cao tuổi, chi phí thời gian và tiền bạc khi nuôi con: Không tìm thấy nghiên cứu gốc có thể trích dẫn. Theo quy tắc phân loại của dự án, các mục này được xếp mức C (kinh nghiệm của tác giả), và phần “Nguồn” ghi “không có tài liệu tham khảo trực tiếp”.

## 5. Xác minh cho Mục 20, “Cách chăm sóc trẻ sơ sinh” (2026-09-07)

| Chủ đề | Nguồn | Kết quả xác minh |
| --- | --- | --- |
| Giấc ngủ an toàn | Moon RY, et al. Pediatrics 2022;150(1):e2022057990, PMID 35726558 | Tóm tắt khớp nguyên văn: khoảng 3500 ca tử vong ở trẻ sơ sinh liên quan đến giấc ngủ mỗi năm tại Hoa Kỳ; “supine positioning; use of a firm, noninclined sleep surface; room sharing without bed sharing; and avoidance of soft bedding and overheating” |
| Mũi vắc-xin viêm gan B đầu tiên | WHO Hepatitis B fact sheet | “All babies should receive the hepatitis B vaccine as soon as possible after birth (within 24 hours).” và “Infection in infancy and early childhood leads to chronic hepatitis in about 95% of cases.” đều khớp |
| Sữa mẹ và thức ăn bổ sung | WHO Breastfeeding 专题页；国卫办妇幼函〔2024〕452 号 婴幼儿营养喂养评估服务指南（试行） | Bắt đầu cho bú trong vòng một giờ, bú mẹ hoàn toàn trong 6 tháng (kể cả không cho uống nước), bắt đầu ăn bổ sung từ 6 tháng và tiếp tục bú mẹ đến 2 tuổi đều khớp. Khuyến nghị trong hướng dẫn của Trung Quốc cũng khớp: 1–2 bữa ở 6–8 tháng, 2–3 bữa ở 9–12 tháng, thực phẩm động vật giàu sắt và ít nhất bốn trong bảy nhóm thực phẩm |
| Nhiệt độ nước pha sữa công thức | Beary MA, et al. J Food Prot 2025;88(9):100571, PMID 40582619；Sima WG, et al. BMC Microbiol 2025;26:307, PMID 41469539；WHO/FAO (2007) 粉状婴儿配方食品安全配制指南 | “at least 70 °C (158 °F)” và “>5 log CFU/mL C. sakazakii reduction” khớp nguyên văn; tỷ lệ tử vong ở trẻ sơ sinh “40–80%” cũng khớp nguyên văn. Chỉ xác minh được tên và thông tin xuất bản của hướng dẫn WHO/FAO, không lấy được toàn văn; vì vậy thông tin 70 °C dựa theo phần Beary dẫn lại hướng dẫn đó |
| Mật ong | US CDC Preventing Botulism | “Do not feed honey to a child who is younger than 1 year old.” và “Honey can contain the bacteria that cause botulism.” đều khớp |
| Vitamin K | Fiesack S, et al. Nutrients 2021;13(11):4109, PMID 34836364；Tursunov D, et al. Nagoya J Med Sci 2018;80(1):11, PMID 29581610 | “1 or 2 mg IM vitamin K once at birth” khớp. Trong 42225 trẻ sơ sinh ở Tashkent, tỷ lệ 478/10 万 và việc phòng ngừa làm giảm “higher than 78.5%” đều khớp. Xếp mức B vì bằng chứng chỉ đến từ một khu vực và là số ước tính |
| Khi sốt cần đi khám | Pantell RH, et al. Pediatrics 2021;148(2):e2021052228, PMID 34281996 | “well-appearing, term infants, 8 to 60 days of age, with fever ≥38.0°C” và cách chia ba nhóm tuổi khớp; đúng là hướng dẫn không áp dụng cho trẻ dưới 8 ngày tuổi |
| Không rung lắc trẻ sơ sinh | Không có | Đợt này không lấy được nguồn gốc có thể trích dẫn trực tiếp. Theo quy tắc, xếp mức C và ghi “kinh nghiệm của tác giả và đồng thuận chung” trong phần Nguồn |
| Tã | 中国政府网 2026-06-22《市场监管总局牵头成立联合调查组核查「婴幼儿纸尿裤甲酰胺问题」》 | Cả HTML tĩnh lẫn trang hiển thị trong trình duyệt chỉ có tiêu đề, ngày và biên tập viên; phần nội dung để trống. Vì vậy, mục này chỉ dẫn sự việc thành lập tổ điều tra, không nêu kết luận nào và được đánh dấu TODO |

Không chọn: Đề xuất thương hiệu tã, sữa công thức hoặc đồ dùng trẻ em. Không có cơ quan chính thức nào công bố bảng xếp hạng thương hiệu, và quy tắc trích dẫn của dự án không cho phép dùng bảng xếp hạng thương mại điện tử, tài khoản đánh giá sản phẩm hoặc nội dung cộng đồng nuôi dạy trẻ làm nguồn. Thay vào đó, mục này đưa ra tiêu chí có thể kiểm tra (vừa vặn, thay thường xuyên, tra thông báo kiểm tra sản phẩm toàn quốc) và chỉ cách tra thông báo đó ở Mục 5.

Chưa lấy được: Bảng lịch tiêm chủng trẻ em đầy đủ thuộc Chương trình Tiêm chủng Quốc gia. Nhiều lần tìm trong cơ sở dữ liệu chính sách của Chính phủ Trung Quốc nhưng không tìm thấy bản gốc năm 2021; chỉ tìm được thông báo điều chỉnh lịch DTaP năm 2024 thành các mốc 2, 4, 6, 18 tháng và 6 tuổi. Vì vậy, Mục 20 chỉ liệt kê mũi viêm gan B đầu tiên; các vắc-xin khác thực hiện theo lịch ghi trên sổ tiêm chủng và không được liệt kê từng loại trong sách.
