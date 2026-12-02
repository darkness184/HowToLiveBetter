# Phần 32: Du học: Tình trạng di trú, đi làm, bảo hiểm và công nhận văn bằng khi về nước · Hồ sơ kiểm chứng (2026-09-18)

Nguồn đề nghị: Trong issue #8 của kho lưu trữ, một độc giả hỏi: “Có lời khuyên nào dành cho du học sinh ở những nước thường được chọn như Hoa Kỳ, Canada, Vương quốc Anh và Úc không? Ví dụ, du học sinh có những quyền lợi gì và có thể bảo vệ quyền lợi ấy ra sao?”

Nội dung đã có: Phần 21 viết về việc ra nước ngoài và an toàn ở nước ngoài (cảnh báo an toàn của Bộ Ngoại giao, 12308, giới hạn của bảo hộ lãnh sự, bảo hiểm y tế và sơ tán ở nước ngoài), nhưng không đề cập tình trạng di trú hay việc học của du học sinh. Phần 23 viết về lợi ích của bằng cấp, nhưng không đề cập công nhận văn bằng nước ngoài. Vì vậy, sách mở thêm một phần mới, không lặp lại hai phần trên và có chỉ dẫn qua lại trong nội dung khi cần.

Vị trí bổ sung: Thêm 10 mục vào `book/32-出国留学.md`. Các nước được giới hạn theo câu hỏi của độc giả: Hoa Kỳ, Canada, Vương quốc Anh và Úc; số liệu được nêu riêng cho từng nước. **Tất cả số liệu về chính sách nước ngoài trong phần này ghi rõ là cập nhật đến tháng 9 năm 2026. Phần và lời dẫn đầu phần đều nhắc độc giả tự kiểm tra theo liên kết nguồn; sách không duy trì các số liệu này lâu dài.**

Công cụ lấy nguồn: curl bị lỗi phân đoạn trên máy này; `Invoke-WebRequest` bị hết thời gian chờ hoặc mất kết nối với canada.ca và cscse.edu.cn. Sau đó dùng Chrome chạy ẩn danh với `--dump-dom` để lấy DOM đã kết xuất (jsj.moe.gov.cn và immi.homeaffairs.gov.au kết xuất bằng JavaScript nên phải dùng cách này). Ngày 2026-09-18 đã kiểm tra khả năng truy cập cả 17 liên kết ngoài trong phần. Tất cả đều trả về 200, trừ canada.ca. PowerShell trên máy không lấy được canada.ca, nhưng Chrome chạy ẩn danh lấy được toàn văn và nội dung đã được đối chiếu từng chữ.

## Mục 1 (Danh sách cơ sở đào tạo được công nhận)

| URL | Đã kiểm tra | Căn cứ |
|---|---|---|
| <http://yxcx.cscse.edu.cn/> (cổng “tra cứu cơ sở đào tạo được công nhận” của Trung tâm Dịch vụ Trao đổi Học thuật Trung Quốc; lấy từ liên kết trên trang chủ cscse.edu.cn) | Có | Trang cung cấp công cụ tra cứu theo quốc gia và tên cơ sở đào tạo |
| <https://jsj.moe.gov.cn/> (Mạng thông tin của Bộ Giáo dục về giáo dục có yếu tố nước ngoài) | Có | Các chuyên mục gồm văn bản chính sách, cảnh báo và hợp tác giáo dục |
| <http://rzzccx.crs.jsj.edu.cn/> (tra cứu thông tin đăng ký chứng nhận văn bằng của chương trình hợp tác giáo dục Trung Quốc-nước ngoài) | Có | “Sinh viên nhập học từ năm 2008 trở đi có thể dùng họ tên và số chứng minh nhân dân để tra cứu số đăng ký chứng nhận văn bằng học vị ở nước ngoài” |

Cấp độ bằng chứng A: Có thể đối chiếu từng chữ cả cổng tra cứu lẫn quy định trên các trang chính thức. Mức lợi ích “lớn”: theo phạm vi tiền bạc, mức này được xếp dựa trên số tiền hàng chục nghìn nhân dân tệ; học phí và thời gian từ một đến hai năm có giá trị cao hơn nhiều. Câu “danh sách có thể thay đổi, hãy kiểm tra hằng năm” trong ghi chú là lời khuyên thực tế, không phải nguyên văn tài liệu.

## Mục 2 (Thời hạn nhập cảnh cố định và khoảng 30 ngày để rời Hoa Kỳ)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2> (văn bản eCFR hiện hành, 8 CFR 214.2(f)) | Có | Sinh viên F-1 hoàn thành chương trình học và đã được chấp thuận thực tập có thể dùng “an additional 30-day period” để chuẩn bị rời Hoa Kỳ hoặc xin tình trạng hợp pháp khác. Thời hạn tính từ ngày kết thúc chương trình, ngày hết thời hạn nhập cảnh tối đa bốn năm, hoặc ngày hết phép OPT/STEM OPT. Người kết thúc sớm chương trình học hoặc đợt đào tạo phải rời Hoa Kỳ hoặc xin tình trạng hợp pháp khác trong vòng 30 ngày kể từ ngày kết thúc |
| <https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant> (quy định cuối cùng đăng trên Federal Register) | Có | publication_date 2026-07-17, effective_on 2026-09-15 (đối chiếu với các trường dữ liệu lấy qua API federalregister.gov) |

**Đính chính ngày 2026-09-25 (issue #32)**: Quy định này **không** có hiệu lực từ ngày 2026-09-15. Ngày 2026-09-14, Thẩm phán Saylor của Tòa án Địa hạt Liên bang Massachusetts, trong vụ *Presidents' Alliance on Higher Education and Immigration v. DHS* (No. 1:26-cv-13799-FDS), đã hoãn hiệu lực toàn bộ quy định theo 5 U.S.C. § 705. Lệnh áp dụng trên toàn quốc. Tòa bác yêu cầu hủy quy định và yêu cầu ra phán quyết tóm tắt nhưng không ngăn việc nộp lại. Vì vậy, mục này đã sửa thành: “Quy định mới bị đình chỉ; hiện tại vẫn áp dụng D/S và thời gian gia hạn 60 ngày.”

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://oiss.yale.edu/news/important-update-court-action-on-the-ds-rule> (Văn phòng Sinh viên và Học giả Quốc tế của Đại học Yale, 2026-09-14) | Có | “issued an order preliminarily enjoining DHS from implementing this rule”; “the current D/S framework remains in place for now”; “You do not currently need to apply for an Extension of Stay”; “The administration may appeal” |
| <https://www.aila.org/blog/think-immigration-one-day-before-taking-effect-federal-court-postpones-the-f-j-and-i-fixed-admission-period-rule> (Hiệp hội Luật sư Di trú Hoa Kỳ) | Có | “The relief is nationwide, and it reaches the whole rule”; “The rule is postponed, not vacated”; “the 60-day grace period stands, and there is no new I-539 requirement”; “denying the vacatur and summary judgment requests without prejudice to renewal”; “the government may seek review in the First Circuit” |
| <https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/> (hồ sơ vụ án) | Có | Số 50 (2026-09-14), MEMORANDUM AND ORDER: “GRANTED to the extent that it seeks to postpone the effective date of the Final Rule pursuant to … 5 U.S.C. § 705. To the extent that plaintiffs seek vacatur of the Final Rule, summary judgment, or other relief, the motion is DENIED without prejudice to its renewal”; số 51 (2026-09-14), “PRELIMINARY INJUNCTION ORDER POSTPONING EFFECTIVE DATE OF FINAL RULE”; thông báo cùng ngày: “Status Conference set for 10/2/2026 12:00 PM”. Truy cập trực tiếp trả về 403; có thể lấy tài liệu qua proxy tại máy |

Phần giải thích cấp độ bằng chứng ban đầu dưới đây được giữ lại làm hồ sơ lịch sử. Câu “được thay bằng quy định thời hạn cố định từ 2026-09-15” không còn đúng.

Cấp độ bằng chứng A: Có thể đối chiếu từng chữ quy định và ngày có hiệu lực. **Đây là cập nhật quan trọng nhất trong phần này**: văn bản eCFR hiện hành ghi 30 ngày. Cụm “thời gian gia hạn 60 ngày” và “duy trì tình trạng đến khi tốt nghiệp” thường được nhắc đến là quy định cũ. Quy định thời hạn cố định dự kiến thay thế quy định cũ từ 2026-09-15, chỉ ba ngày trước khi hồ sơ này được viết. Mức lợi ích “lớn”: phạm vi là quyền tự do cá nhân; hậu quả là cư trú trái phép và bị trục xuất, được xếp tương tự mức “tránh trách nhiệm hình sự”. Thủ tục gia hạn nằm ở khoản (f)(7); nội dung chính chỉ chỉ dẫn đến đó, không giải thích.

## Mục 3 (Giới hạn giờ làm ở bốn nước)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2> (8 CFR 214.2(f)(9)) | Có | Làm trong trường “must not exceed 20 hours a week while school is in session”; việc làm ngoài trường đã được chấp thuận bị “limited to no more than 20 hours a week when school is in session”; được làm toàn thời gian trong kỳ nghỉ |
| <https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-student> (Phụ lục Student của Immigration Rules, bảng ST26.1) | Có | 20 giờ mỗi tuần trong kỳ học nếu học từ bậc đại học trở lên và đơn vị bảo lãnh đáp ứng điều kiện; 10 giờ nếu học dưới bậc đại học; các khóa khác, gồm tất cả khóa bán thời gian, không được đi làm. ST26.5 cũng cấm tự kinh doanh, làm vận động viên chuyên nghiệp hoặc huấn luyện viên, và làm nghệ sĩ biểu diễn |
| <https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html> (IRCC) | Có | “You can work up to 24 hours per week”; người có giấy phép cũ ghi 20 giờ vẫn có thể làm tối đa 24 giờ nếu đủ điều kiện; căn cứ: điều 186(v) của IRPR |
| <https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500> (Bộ Nội vụ, thị thực Student 500) | Có | “work up to 48 hours a fortnight when your course of study or training is in session”; học viên thạc sĩ và tiến sĩ nghiên cứu cùng người thân của họ không bị giới hạn giờ làm |

Cấp độ bằng chứng A: Với cả bốn nước, có thể đối chiếu từng chữ số liệu trên trang hiện hành của cơ quan quản lý di trú hoặc trong quy định thành văn. Mức lợi ích “lớn”: phạm vi là quyền tự do cá nhân; làm quá giờ vi phạm điều kiện thị thực, có thể khiến thị thực bị hủy và người học bị trục xuất.

## Mục 4 (Đang học toàn thời gian là điều kiện để được đi làm)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html> | Có | Trong thời gian nghỉ học được chấp thuận hoặc chuyển trường nhưng chưa bắt đầu học, không được làm ngoài trường; chỉ được đi làm lại sau khi tiếp tục học |
| <https://studyinthestates.dhs.gov/students/work/working-in-the-united-states> (DHS Study in the States) | Có | Chỉ sinh viên F-1 có trạng thái Active trong SEVIS mới được làm trong trường; phải được chấp thuận trước khi làm ngoài trường và không được bắt đầu làm trong khi Form I-765 đang được xử lý |
| <https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-student> (ST26.1) | Có | Quyền làm việc phụ thuộc vào loại khóa học; khóa bán thời gian không cho phép đi làm |

Cấp độ bằng chứng A. Trang của Canada diễn đạt rõ nhất; quy định của Hoa Kỳ và Vương quốc Anh là nguồn đối chiếu. Mức lợi ích “lớn”, cùng lý do như Mục 3.

## Mục 5 (Báo đổi địa chỉ ở Hoa Kỳ trong vòng 10 ngày)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-265/section-265.1> | Có | Người thuộc diện phải đăng ký cần báo việc đổi địa chỉ và địa chỉ mới theo yêu cầu của USCIS “within 10 days of such change” |
| <https://www.uscis.gov/ar-11> | Có | Trang biểu mẫu AR-11 nói cần báo đổi địa chỉ sớm để tránh bỏ lỡ giấy tờ gửi đến |

Cấp độ bằng chứng A: Quy định nêu rõ thời hạn 10 ngày. Mức lợi ích “trung bình”: phạm vi là quyền tự do cá nhân, xếp vào mức “tránh bị phạt hành chính”. Hậu quả thực tế của việc bỏ lỡ thư thường là bất lợi về thủ tục, chưa đến mức trách nhiệm hình sự.

## Mục 6 (Cảnh báo du học của Bộ Giáo dục)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://jsj.moe.gov.cn/n2/2/2/2001.shtml> | Có | Cảnh báo số 1 năm 2025 (2025-04-09): luật giáo dục đại học ở một số bang của Hoa Kỳ có điều khoản bất lợi liên quan đến Trung Quốc |
| <https://jsj.moe.gov.cn/n2/2/2/2030.shtml> | Có | Cảnh báo số 2 (2025-07-18): tình hình an ninh ở Philippines bất ổn, thường xảy ra tội phạm nhắm vào công dân Trung Quốc |
| <https://jsj.moe.gov.cn/n2/2/2/2035.shtml> | Có | Cảnh báo số 3 (2025-08-30): tiếp tục cảnh báo về Philippines |
| <https://jsj.moe.gov.cn/n2/2/2/2060.shtml> | Có | Cảnh báo số 4 (2025-11-16): tình hình an ninh và môi trường du học ở Nhật Bản không tốt, khuyên cân nhắc kỹ trước khi lên kế hoạch du học tại đây |

Cấp độ bằng chứng A: Đã kiểm tra riêng số thứ tự, ngày tháng và nước được nhắc đến trong cả bốn cảnh báo. Phần nguồn ở nội dung chính chỉ liệt kê cảnh báo số 4, số 1 và trang chủ chuyên mục để dòng nguồn không quá dài. Mức lợi ích “trung bình”: cảnh báo là thông tin về rủi ro, không phải lệnh cấm và không tương ứng trực tiếp với hậu quả có thể định lượng. **Danh sách cảnh báo thay đổi theo tình hình. Theo cách làm giống Phần 21 trong CLAUDE.md, sách không cập nhật danh sách lâu dài.**

## Mục 7 (OSHC ở Úc)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500> | Có | Phải có và duy trì OSHC trong toàn bộ thời gian, trừ trường hợp được miễn; bảo hiểm giữa hai thị thực liên tiếp không được gián đoạn; có thể bị từ chối nhập cảnh nếu không chứng minh được đã mua bảo hiểm khi đến nơi; nếu đến Úc trước ngày bắt đầu khóa học, ngày bắt đầu bảo hiểm phải là ngày đến Úc |

Cấp độ bằng chứng A. Mức lợi ích “trung bình”: phạm vi tiền bạc; phí bảo hiểm ở mức vài nghìn đến hàng chục nghìn nhân dân tệ, nằm giữa ngưỡng “vài trăm đến vài nghìn” và “hàng chục nghìn”, nên xếp mức trung bình. Nhãn chi phí: tiền=cao (khoản trả một lần cho thời hạn thị thực).

## Mục 8 (Phí thị thực và phụ phí y tế ở Vương quốc Anh)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.gov.uk/student-visa> | Có | Nộp đơn từ ngoài Vương quốc Anh, gia hạn hoặc chuyển đổi thị thực trong nước đều mất £558; người từ đủ 18 tuổi học từ bậc đại học trở lên thường được ở tối đa 5 năm, còn người học dưới bậc đại học tối đa 2 năm |
| <https://www.gov.uk/healthcare-immigration-application> | Có | Sinh viên và người phụ thuộc đóng £776 mỗi năm (thị thực 2 năm là £1,552); đương đơn khác đóng £1,035 mỗi năm; thời hạn trên 6 tháng nhưng dưới 1 năm được tính phí tròn một năm |

Cấp độ bằng chứng A: Số tiền được lấy nguyên văn từ các trang gov.uk tại thời điểm đó. Mức lợi ích “trung bình”: phạm vi tiền bạc; tổng hai khoản phí ở mức vài nghìn nhân dân tệ. Nội dung chính không đổi sang một số tiền cụ thể bằng nhân dân tệ mà chỉ ghi “hơn mười nghìn nhân dân tệ theo tỷ giá hiện tại”, tránh để số liệu lỗi thời khi tỷ giá thay đổi.

## Mục 9 (Thời gian công nhận văn bằng)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <http://zwfw.cscse.edu.cn/> (Cổng dịch vụ trực tuyến của Trung tâm Dịch vụ Trao đổi Học thuật Trung Quốc) | Có | Quy trình công nhận văn bằng gồm đăng ký và xác minh danh tính, nộp đơn và giấy tờ, thanh toán trực tuyến, thẩm định và xét duyệt. “Thời hạn xử lý công nhận văn bằng: 10-20 ngày làm việc.” Hồ sơ cần có bằng hoặc chứng chỉ, hộ chiếu hoặc giấy thông hành, thẻ cư trú hoặc xác nhận thị thực, ảnh và văn bản ủy quyền. Hệ thống tự lấy lịch sử xuất nhập cảnh |

Cấp độ bằng chứng A: Trang nêu rõ thời hạn và danh sách giấy tờ. Mức lợi ích “trung bình”, phạm vi thời gian: thời gian tiết kiệm được là tránh nguy cơ lỡ hạn nộp hồ sơ, không phải tiết kiệm thời gian hằng ngày. Theo ngưỡng máy móc, tiết kiệm một lần chỉ ở mức “nhỏ”, nhưng lỡ đợt tuyển dụng mùa thu hoặc hạn đăng ký thi công chức có thể gây hậu quả lớn, nên xếp mức trung bình. Đây là đánh giá có cân nhắc chứ không áp dụng máy móc ngưỡng, theo yêu cầu của CLAUDE.md.

## Mục 10 (Danh sách tăng cường thẩm tra công nhận văn bằng)

| URL | Đã kiểm tra | Ý chính trong nguồn |
|---|---|---|
| <https://www.cscse.edu.cn/cscse/sy/tzgg/2025102809225023345/index.html> | Có | Thông báo “关于对部分国外院校学历学位认证加强认证审查的公告（九）” được đăng ngày 2025-10-28 |
| <https://www.cscse.edu.cn/> | Có | Mục thông báo còn liệt kê “关于谨防借国（境）外学历学位认证实施诈骗的重要提示”, “关于对部分国（境）外学历学位认证书失效处置的公告” và “关于暂停泰国彭世洛大学学历学位认证申请的公告” |

Cấp độ bằng chứng A: Có thể kiểm tra từng chữ tiêu đề, số thứ tự và ngày của thông báo. Mức lợi ích “trung bình”: phạm vi tiền bạc; hậu quả là việc công nhận bị cản trở hoặc chậm trễ, không nhất thiết mất toàn bộ học phí, nên không xếp mức lớn. Nội dung chính không nêu tên cơ sở đào tạo cụ thể nào (ngoại trừ một cơ sở đã có trong tiêu đề thông báo công khai), để tránh sai lệch nếu danh sách thay đổi.

## Những nội dung không đưa vào phần này

- Nghĩa vụ khai thuế ở từng nước (ví dụ, người có thị thực F-1 tại Hoa Kỳ vẫn phải nộp biểu mẫu dù không có thu nhập) chưa được đưa vào vì lần này chưa tìm được trang chính thức có thể đối chiếu từng chữ.
- Thời hạn báo đổi địa chỉ ở Canada, Vương quốc Anh và Úc khác nhau. Chưa kiểm tra nguyên văn riêng từng nước, nên Mục 5 chỉ đề cập Hoa Kỳ và nhắc độc giả tự tra quy định riêng của ba nước còn lại.
- Thủ tục khắc phục khi bị từ chối thị thực du học hoặc mất tình trạng di trú (chẳng hạn thủ tục reinstatement ở Hoa Kỳ) không được đưa vào. Đây là thủ tục chuyên biệt, ngoài phạm vi của phần này là những điều không biết sẽ khiến người đọc chịu thiệt.
- Nhật Bản, New Zealand, Singapore và các điểm đến du học khác không được đưa vào vì nằm ngoài phạm vi câu hỏi của độc giả.
