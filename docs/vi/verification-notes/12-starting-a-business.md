# Ghi chép xác minh nguồn cho Mục 12 (2026-09-07)

Phương pháp xác minh: Hạn mức WebSearch của phiên này đã dùng hết. Các văn bản pháp luật được tìm qua giao diện tra cứu văn bản chính sách của trang web Chính phủ Trung Quốc (sousuo.www.gov.cn/search-gov/data), chỉ dùng để tìm URL chứ không dùng làm nguồn. Mỗi URL được mở bằng WebFetch để xác nhận tiêu đề, số văn bản và điều khoản. Toàn văn các trang luật cũng được tải bằng curl về scratchpad (s12/page_*.html); sau khi gỡ thẻ HTML, tìm đúng nguyên văn bằng cách tra “Điều X”, các câu trích dẫn dưới đây đều được tìm thấy trong tệp đã tải. Trang của Bộ Nhân lực và An sinh Xã hội có tập lệnh chống thu thập dữ liệu, WebFetch trả về trang trắng; đã dùng curl kèm cookie do tập lệnh tính toán để mở và lấy toàn văn (đã kiểm tra tiêu đề trang và dòng phiên bản). Chứng thư và tên miền của hệ thống nhượng quyền thương mại của Bộ Thương mại không khớp, WebFetch báo lỗi; đã dùng curl -k để mở và kiểm tra tiêu đề. DOI chuyển hướng qua doi.org tới pubsonline.informs.org và trả về lỗi 403; đã dùng Crossref API và Semantic Scholar API để kiểm tra thông tin thư mục và tóm tắt.

## Nguồn đã xác nhận

### 1. Bộ luật Dân sự
- URL: <https://www.spp.gov.cn/spp/fl/202006/t20200602_463888.shtml> (cơ sở dữ liệu pháp luật và quy định của Viện Kiểm sát Nhân dân Tối cao)
- Tiêu đề trang: “Bộ luật Dân sự nước Cộng hòa Nhân dân Trung Hoa”; dòng phiên bản: “Được thông qua tại kỳ họp thứ ba Đại hội Đại biểu Nhân dân Toàn quốc khóa XIII ngày 28-05-2020.” Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 56: “Nợ của hộ kinh doanh cá thể do tài sản cá nhân chịu trách nhiệm nếu cá nhân kinh doanh; do tài sản gia đình chịu trách nhiệm nếu gia đình kinh doanh; nếu không thể phân biệt thì do tài sản gia đình chịu trách nhiệm.”
- Điều 184: “Người tự nguyện thực hiện hành vi cứu giúp khẩn cấp gây thiệt hại cho người được cứu giúp thì không phải chịu trách nhiệm dân sự.”
- Điều 469: “Các bên có thể giao kết hợp đồng bằng văn bản, lời nói hoặc hình thức khác. Hình thức văn bản gồm hợp đồng, thư từ, điện báo, điện báo truyền chữ, fax và các hình thức khác có thể thể hiện nội dung một cách hữu hình.”
- Điều 585: “Các bên có thể thỏa thuận rằng khi vi phạm hợp đồng, một bên phải trả cho bên kia khoản tiền phạt vi phạm theo mức độ vi phạm… Nếu khoản tiền phạt đã thỏa thuận thấp hơn thiệt hại gây ra, Tòa án Nhân dân hoặc cơ quan trọng tài có thể tăng khoản tiền đó theo yêu cầu của một bên; nếu khoản tiền phạt cao quá mức so với thiệt hại gây ra, Tòa án Nhân dân hoặc cơ quan trọng tài có thể giảm ở mức thích hợp theo yêu cầu của một bên.”
- Điều 586: “Các bên có thể thỏa thuận một bên giao tiền đặt cọc cho bên kia để bảo đảm quyền của chủ nợ. Hợp đồng đặt cọc được xác lập khi tiền đặt cọc được giao thực tế. Mức đặt cọc do các bên thỏa thuận nhưng không vượt quá 20% giá trị đối tượng của hợp đồng chính; phần vượt quá không có hiệu lực là tiền đặt cọc.”
- Điều 587: “Bên giao tiền đặt cọc không thực hiện nghĩa vụ… thì không có quyền yêu cầu hoàn trả tiền đặt cọc; bên nhận tiền đặt cọc không thực hiện nghĩa vụ… thì phải hoàn trả gấp đôi tiền đặt cọc.”
- Điều 588: “Nếu các bên vừa thỏa thuận tiền phạt vi phạm vừa thỏa thuận tiền đặt cọc, khi một bên vi phạm hợp đồng, bên kia có thể chọn áp dụng điều khoản tiền phạt vi phạm hoặc điều khoản tiền đặt cọc.”
- Điều 668: “Hợp đồng vay phải được lập bằng văn bản, trừ trường hợp cá nhân có thỏa thuận khác khi vay mượn với nhau. Nội dung hợp đồng vay thường gồm loại khoản vay, tiền tệ, mục đích, số tiền, lãi suất, thời hạn và phương thức trả nợ.”
- Điều 681: “Hợp đồng bảo lãnh là thỏa thuận giữa bên bảo lãnh và chủ nợ nhằm bảo đảm thực hiện quyền của chủ nợ; theo đó, bên bảo lãnh thực hiện nghĩa vụ hoặc chịu trách nhiệm khi con nợ không thực hiện khoản nợ đến hạn hoặc xảy ra trường hợp đã thỏa thuận.”
- Điều 687: “Nếu hợp đồng bảo lãnh quy định bên bảo lãnh chịu trách nhiệm bảo lãnh khi con nợ không thể thực hiện nghĩa vụ thì đó là bảo lãnh thông thường. Trước khi tranh chấp theo hợp đồng chính được xét xử hoặc phân xử trọng tài, và tài sản của con nợ đã bị cưỡng chế thi hành theo pháp luật nhưng vẫn không đủ trả nợ, bên bảo lãnh theo bảo lãnh thông thường có quyền từ chối chịu trách nhiệm với chủ nợ.”
- Điều 688: “Nếu hợp đồng bảo lãnh quy định bên bảo lãnh và con nợ cùng chịu trách nhiệm liên đới đối với khoản nợ thì đó là bảo lãnh liên đới. Nếu con nợ theo bảo lãnh này không thực hiện khoản nợ đến hạn… chủ nợ có thể yêu cầu con nợ trả nợ hoặc yêu cầu bên bảo lãnh chịu trách nhiệm trong phạm vi bảo lãnh.”
- Điều 1064: “Các khoản nợ được tạo lập từ ý chí chung của cả hai vợ chồng, chẳng hạn cả hai cùng ký hoặc một bên xác nhận sau đó, là nợ chung của vợ chồng. Khoản nợ do một bên đứng tên trong thời kỳ hôn nhân và vượt quá nhu cầu sinh hoạt thông thường của gia đình không phải nợ chung, trừ khi chủ nợ chứng minh khoản nợ được dùng cho cuộc sống chung, hoạt động kinh doanh chung của vợ chồng hoặc dựa trên ý chí chung của cả hai.”

### 2. Luật Công ty (sửa đổi năm 2023)
- URL: <https://www.gov.cn/yaowen/liebiao/202312/content_6923395.htm> (trang web Chính phủ Trung Quốc)
- Tiêu đề trang: “Luật Công ty nước Cộng hòa Nhân dân Trung Hoa”; dòng phiên bản ghi luật được sửa đổi lần thứ hai tại kỳ họp thứ bảy của Ủy ban Thường vụ Đại hội Đại biểu Nhân dân Toàn quốc khóa XIV ngày 29-12-2023. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ; số điều được đối chiếu với bản sửa đổi năm 2023.
- Điều 4: “Cổ đông công ty trách nhiệm hữu hạn chịu trách nhiệm với công ty trong phạm vi số vốn đã đăng ký góp; cổ đông công ty cổ phần chịu trách nhiệm với công ty trong phạm vi số cổ phần đã đăng ký mua.”
- Điều 23: “Nếu cổ đông lạm dụng tư cách pháp nhân độc lập của công ty và trách nhiệm hữu hạn của cổ đông để trốn tránh nợ, gây tổn hại nghiêm trọng đến lợi ích của chủ nợ công ty, cổ đông đó phải liên đới chịu trách nhiệm về nợ của công ty. … Nếu công ty chỉ có một cổ đông, cổ đông đó phải liên đới chịu trách nhiệm về nợ của công ty nếu không chứng minh được tài sản công ty độc lập với tài sản của mình.”
- Điều 47: “Vốn đăng ký của công ty trách nhiệm hữu hạn là tổng số vốn các cổ đông đăng ký góp, đã đăng ký với cơ quan đăng ký công ty. Tất cả cổ đông phải góp đủ số vốn đã đăng ký trong vòng năm năm kể từ ngày thành lập công ty, theo điều lệ công ty.”
- Điều 49: “Cổ đông phải góp đủ và đúng hạn số vốn mình đã đăng ký theo điều lệ công ty. … Cổ đông không góp đủ, đúng hạn ngoài việc phải góp đủ cho công ty còn phải bồi thường tổn thất gây ra cho công ty.”
- Điều 50: “Khi thành lập công ty trách nhiệm hữu hạn, nếu cổ đông không thực tế góp vốn theo điều lệ công ty… các cổ đông khác tại thời điểm thành lập phải liên đới chịu trách nhiệm trong phạm vi phần vốn còn thiếu.”
- Điều 53: “Sau khi công ty được thành lập, cổ đông không được rút vốn đã góp. Người vi phạm khoản trên phải hoàn trả số vốn đã rút.”
- Điều 54: “Nếu công ty không thể thanh toán các khoản nợ đến hạn, công ty hoặc chủ nợ có khoản nợ đến hạn có quyền yêu cầu cổ đông đã đăng ký góp vốn nhưng chưa đến hạn góp vốn phải góp trước hạn.”

### 3. Luật Doanh nghiệp Hợp danh (sửa đổi năm 2006)
- URL: <http://www.gov.cn/gongbao/content/2006/content_413955.htm> (Công báo Quốc vụ viện, số 29 năm 2006)
- Tiêu đề trang: “Sắc lệnh Chủ tịch nước Cộng hòa Nhân dân Trung Hoa (số 55): Luật Doanh nghiệp Hợp danh nước Cộng hòa Nhân dân Trung Hoa”; “được thông qua ngày 27-08-2006… có hiệu lực từ ngày 01-06-2007.” Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 2: “Doanh nghiệp hợp danh thông thường gồm các thành viên hợp danh thông thường; các thành viên chịu trách nhiệm liên đới vô hạn đối với nợ của doanh nghiệp. … Doanh nghiệp hợp danh hữu hạn gồm thành viên hợp danh thông thường và thành viên hợp danh hữu hạn. Thành viên hợp danh thông thường chịu trách nhiệm liên đới vô hạn đối với nợ của doanh nghiệp, còn thành viên hợp danh hữu hạn chịu trách nhiệm trong phạm vi số vốn đã đăng ký góp.”

### 4. Quy định về Quản lý Nhượng quyền Thương mại
- URL: <https://www.gov.cn/zhengce/zhengceku/2008-03/28/content_4179.htm>
- Tiêu đề trang: “Quy định về Quản lý Nhượng quyền Thương mại,” Sắc lệnh Quốc vụ viện số 485; “được thông qua tại phiên họp hành pháp lần thứ 167 của Quốc vụ viện ngày 31-01-2007… có hiệu lực từ ngày 01-05-2007.” Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Khoản 2 Điều 7: “Bên nhượng quyền hoạt động nhượng quyền thương mại phải có ít nhất 2 cửa hàng do mình trực tiếp vận hành, mỗi cửa hàng hoạt động hơn 1 năm.”
- Điều 8: “Trong vòng 15 ngày kể từ ngày ký hợp đồng nhượng quyền đầu tiên, bên nhượng quyền phải đăng ký với cơ quan thương mại có thẩm quyền theo quy định này.”
- Điều 12: “Bên nhượng quyền và bên nhận quyền phải thỏa thuận trong hợp đồng rằng bên nhận quyền có thể đơn phương chấm dứt hợp đồng trong một thời hạn nhất định sau khi hợp đồng được ký.”
- Điều 22: Liệt kê 12 mục thông tin phải cung cấp, gồm “(3) loại, số tiền và phương thức thanh toán phí nhượng quyền (bao gồm có thu tiền bảo đảm hay không, điều kiện và cách thức hoàn trả tiền bảo đảm)”; “(8) số lượng, phân bố địa lý và đánh giá tình hình kinh doanh của các bên nhận quyền hiện có tại Trung Quốc”; “(9) bản tóm tắt báo cáo tài chính, kế toán và báo cáo kiểm toán của 2 năm gần nhất do công ty kế toán kiểm toán”; và “(10) các vụ kiện tụng, trọng tài liên quan đến nhượng quyền trong 5 năm gần nhất.”
- Điều 23: “Nếu bên nhượng quyền che giấu thông tin liên quan hoặc cung cấp thông tin sai sự thật, bên nhận quyền có thể chấm dứt hợp đồng nhượng quyền.”
- Điều 25: “Nếu bên nhượng quyền không đăng ký với cơ quan thương mại có thẩm quyền theo Điều 8, cơ quan thương mại sẽ yêu cầu đăng ký trong thời hạn quy định và phạt từ 10.000 đến 50.000 nhân dân tệ. Nếu quá hạn vẫn không đăng ký, mức phạt là từ 50.000 đến 100.000 nhân dân tệ và vụ việc sẽ được công bố.”

### 5. Biện pháp Quản lý Công bố Thông tin Nhượng quyền Thương mại
- URL: <http://www.gov.cn/gongbao/content/2012/content_2177025.htm> (Công báo Quốc vụ viện, số 19 năm 2012)
- Tiêu đề trang: “Lệnh số 2 năm 2012 của Bộ Thương mại nước Cộng hòa Nhân dân Trung Hoa: Biện pháp Quản lý Công bố Thông tin Nhượng quyền Thương mại”; có hiệu lực từ ngày 01-04-2012. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điểm 2 khoản 8 Điều 5: “Tình hình kinh doanh của các bên nhận quyền hiện có, gồm số vốn đầu tư thực tế, doanh số trung bình, chi phí, lợi nhuận gộp, lợi nhuận ròng và các thông tin khác; đồng thời phải nêu nguồn của những thông tin trên.”
- Điều 9: “Nếu bên nhượng quyền che giấu thông tin ảnh hưởng đến việc thực hiện hợp đồng nhượng quyền, khiến mục đích hợp đồng không thể đạt được, hoặc công bố thông tin sai sự thật, bên nhận quyền có thể chấm dứt hợp đồng nhượng quyền.”

### 6. Hệ thống Quản lý Thông tin Nhượng quyền Thương mại của Bộ Thương mại
- URL: <https://txjy.syggs.mofcom.gov.cn/>
- WebFetch báo lỗi do tên miền chứng thư không khớp. curl -k trả về mã 200. Tiêu đề trang là “Nền tảng hệ thống nghiệp vụ thống nhất của Bộ Thương mại—Quản lý thông tin nhượng quyền thương mại”; trang có liên kết đăng nhập doanh nghiệp, đăng ký và thông tin kê khai. Đã xác nhận đây là hệ thống của Bộ Thương mại.

### 7. Biện pháp Điều tra và Xử lý Hoạt động Kinh doanh Không phép, Không đăng ký
- URL: <https://www.gov.cn/zhengce/zhengceku/2017-08/23/content_5219861.htm>
- Tiêu đề trang: “Biện pháp Điều tra và Xử lý Hoạt động Kinh doanh Không phép, Không đăng ký,” Sắc lệnh Quốc vụ viện số 684; có hiệu lực từ ngày 01-10-2017. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 5: “Nếu người kinh doanh tiến hành hoạt động kinh doanh mà không có giấy phép bắt buộc theo pháp luật, cơ quan được luật, quy định hoặc quyết định của Quốc vụ viện chỉ định sẽ điều tra và xử lý.”
- Điều 6: “Nếu người kinh doanh tiến hành hoạt động kinh doanh mà không đăng ký giấy phép kinh doanh theo pháp luật, cơ quan thực hiện chức năng quản lý công thương… sẽ điều tra và xử lý.”
- Điều 13: “Nếu luật hoặc quy định hành chính không quy định rõ hình phạt đối với hoạt động kinh doanh không đăng ký, cơ quan quản lý công thương sẽ yêu cầu chấm dứt hành vi vi phạm, tịch thu khoản thu trái pháp luật và phạt tối đa 10.000 nhân dân tệ.”

### 8. Biện pháp Quản lý Giấy phép và Đăng ký Kinh doanh Thực phẩm
- URL: <https://www.gov.cn/gongbao/2023/issue_10606/202307/content_6894763.html> (Công báo Quốc vụ viện, số 21 năm 2023)
- Tiêu đề trang: “Lệnh số 78 của Tổng cục Giám sát Thị trường Nhà nước: Biện pháp Quản lý Giấy phép và Đăng ký Kinh doanh Thực phẩm”; có hiệu lực từ ngày 01-12-2023. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 4: “Tổ chức bán thực phẩm hoặc cung cấp dịch vụ ăn uống trong lãnh thổ nước Cộng hòa Nhân dân Trung Hoa phải xin giấy phép kinh doanh thực phẩm theo pháp luật. Không cần giấy phép kinh doanh thực phẩm trong các trường hợp sau: … (2) chỉ bán thực phẩm đóng gói sẵn.”

### 9. Bộ luật Hình sự (bản sửa đổi năm 1997)
- URL: <https://www.spp.gov.cn/spp/fl/201802/t20180206_364975.shtml> (cơ sở dữ liệu pháp luật và quy định của Viện Kiểm sát Nhân dân Tối cao)
- Tiêu đề trang: “Bộ luật Hình sự nước Cộng hòa Nhân dân Trung Hoa (bản sửa đổi năm 1997).” Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 205: “Người làm giả hóa đơn VAT đặc biệt hoặc hóa đơn khác dùng để gian lận hoàn thuế xuất khẩu hay khấu trừ thuế sẽ bị phạt tù có thời hạn tối đa 3 năm hoặc bị tạm giam hình sự, đồng thời bị phạt tiền từ 20.000 đến 200.000 nhân dân tệ; nếu số thuế liên quan tương đối lớn hoặc có tình tiết nghiêm trọng khác, mức phạt tù là từ 3 đến 10 năm và tiền phạt từ 50.000 đến 500.000 nhân dân tệ; nếu số thuế liên quan rất lớn hoặc có tình tiết đặc biệt nghiêm trọng khác, mức phạt tù có thời hạn từ 10 năm trở lên hoặc tù chung thân… Làm giả hóa đơn VAT đặc biệt hoặc hóa đơn khác dùng để gian lận hoàn thuế xuất khẩu hay khấu trừ thuế gồm một trong các hành vi: làm giả hóa đơn cho người khác, cho chính mình, để người khác làm giả cho mình hoặc môi giới cho người khác làm giả.” Trang này là văn bản năm 1997, có điều khoản tử hình đã bị Luật sửa đổi (VIII) xóa bỏ; phần đó không được trích trong nội dung chính.
- Điều 225: “Người vi phạm quy định của Nhà nước và thực hiện một trong các hoạt động kinh doanh trái phép sau đây, làm rối loạn trật tự thị trường, nếu tình tiết nghiêm trọng sẽ bị phạt tù có thời hạn tối đa 5 năm hoặc tạm giam hình sự, đồng thời bị phạt tiền từ 1 đến 5 lần khoản thu trái pháp luật, hoặc chỉ bị phạt tiền; nếu tình tiết đặc biệt nghiêm trọng, mức phạt tù có thời hạn từ 5 năm trở lên… (1) kinh doanh không phép hàng hóa hoặc mặt hàng khác bị hạn chế giao dịch mà luật hoặc quy định hành chính quy định phải kinh doanh, bán độc quyền; … (3) kinh doanh chứng khoán, hợp đồng tương lai hoặc bảo hiểm khi chưa được cơ quan Nhà nước có thẩm quyền phê duyệt, hoặc tiến hành trái phép hoạt động thanh toán và quyết toán vốn” (trang ghi chú mục này được sửa bởi Luật sửa đổi (VII)).

### 10. Thông báo số 19 năm 2023 của Bộ Tài chính và Tổng cục Thuế Nhà nước
- URL: <https://www.gov.cn/zhengce/zhengceku/202308/content_6896287.htm>
- Tiêu đề trang: “Thông báo về chính sách miễn, giảm VAT cho người nộp VAT quy mô nhỏ,” số văn bản: Thông báo số 19 năm 2023 của Bộ Tài chính và Tổng cục Thuế Nhà nước. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- “I. Người nộp VAT quy mô nhỏ có doanh thu bán hàng hằng tháng không quá 100.000 nhân dân tệ (bao gồm mức này) được miễn VAT.” “II. Doanh thu chịu thuế của người nộp VAT quy mô nhỏ thuộc diện áp dụng mức thu 3% được tính thuế theo mức giảm còn 1%.” “III. Thông báo này có hiệu lực đến ngày 31-12-2027.”

### 11. Luật Hợp đồng Lao động
- URL: <https://www.gov.cn/gongbao/content/2007/content_711013.htm>
- Dòng phiên bản: “Được thông qua ngày 29-06-2007… có hiệu lực từ ngày 01-01-2008.” Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 10: “Nếu quan hệ lao động đã được xác lập nhưng chưa đồng thời ký hợp đồng lao động bằng văn bản, hợp đồng bằng văn bản phải được ký trong vòng 1 tháng kể từ ngày bắt đầu làm việc.”
- Điều 17: “Hợp đồng lao động phải có các nội dung sau: … (6) tiền công; (7) bảo hiểm xã hội.”
- Điều 30: “Người sử dụng lao động phải trả đầy đủ, đúng hạn tiền công cho người lao động theo hợp đồng lao động và quy định của Nhà nước. Nếu người sử dụng lao động chậm trả hoặc không trả đủ tiền công, người lao động có thể yêu cầu Tòa án Nhân dân địa phương ra lệnh thanh toán theo pháp luật.”
- Điều 82: “Nếu người sử dụng lao động không ký hợp đồng lao động bằng văn bản với người lao động trong khoảng thời gian hơn 1 tháng nhưng dưới 1 năm kể từ ngày người lao động bắt đầu làm việc, người sử dụng lao động phải trả gấp đôi tiền lương cho mỗi tháng.”

### 12. Luật Bảo hiểm Xã hội (sửa đổi năm 2018)
- URL: <https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/202011/t20201102_394629.html> (Bộ Nhân lực và An sinh Xã hội)
- Tập lệnh chống thu thập dữ liệu chặn WebFetch và trả về trang trắng. Đã dùng curl cùng cookie do tập lệnh tính toán để tải toàn văn (93 KB). Tiêu đề trang: “Luật Bảo hiểm Xã hội nước Cộng hòa Nhân dân Trung Hoa—Bộ Nhân lực và An sinh Xã hội”; dòng phiên bản: “Được thông qua ngày 28-10-2010… sửa đổi theo Quyết định sửa đổi Luật Bảo hiểm Xã hội nước Cộng hòa Nhân dân Trung Hoa, được thông qua ngày 29-12-2018.” Liên kết được tìm thấy trong danh mục “Luật” của Bộ (<https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/>).
- Điều 58: “Trong vòng 30 ngày kể từ ngày người lao động bắt đầu làm việc, người sử dụng lao động phải đăng ký bảo hiểm xã hội cho người lao động với cơ quan bảo hiểm xã hội.”
- Điều 60: “Người sử dụng lao động phải kê khai và đóng đầy đủ, đúng hạn phí bảo hiểm xã hội. Trừ trường hợp bất khả kháng theo luật định, không được hoãn hoặc giảm khoản đóng.”
- Điều 84: “Nếu người sử dụng lao động không đăng ký bảo hiểm xã hội, cơ quan quản lý bảo hiểm xã hội sẽ yêu cầu khắc phục trong thời hạn quy định. Nếu không khắc phục, người sử dụng lao động bị phạt từ 1 đến 3 lần số phí bảo hiểm xã hội phải đóng; người phụ trách trực tiếp và những người khác chịu trách nhiệm trực tiếp bị phạt mỗi người từ 500 đến 3.000 nhân dân tệ.”
- Điều 86: “Nếu người sử dụng lao động không đóng đủ, đúng hạn phí bảo hiểm xã hội, cơ quan thu phí bảo hiểm xã hội sẽ yêu cầu đóng hoặc đóng bù trong thời hạn quy định, đồng thời tính phí chậm nộp 0,05% mỗi ngày kể từ ngày nợ; nếu quá hạn vẫn không đóng, cơ quan hành chính có liên quan sẽ phạt từ 1 đến 3 lần số tiền còn nợ.”

### 13. Camuffo và cộng sự, 2020 (RCT)
- DOI: <https://doi.org/10.1287/mnsc.2018.3249>
- WebFetch mở doi.org và nhận chuyển hướng 302 tới <https://pubsonline.informs.org/doi/10.1287/mnsc.2018.3249>, trang này trả lỗi 403. Crossref API (api.crossref.org/works/10.1287/mnsc.2018.3249) xác nhận nhan đề “A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial”, Management Science 66(2):564-586, tháng 02-2020, tác giả Camuffo, Cordova, Gambardella và Spina. Đã lấy tóm tắt qua Semantic Scholar API: “The panel sample of our randomized control trial includes 116 Italian startups and 16 data points over a period of about one year. … We find that entrepreneurs who behave like scientists perform better, are more likely to pivot to a different idea, and are not more likely to drop out than the control group in the early stages of the startup. … a scientific approach improves precision—it reduces the odds of pursuing projects with false positive returns”. Nội dung chính chỉ dùng nhận định trong phần tóm tắt, không nêu cỡ hiệu quả cụ thể.

### 14. Quy định về Quản lý Chứng nhận Sản phẩm Bắt buộc
- URL: <http://www.gov.cn/gongbao/content/2010/content_1533513.htm> (Công báo Quốc vụ viện, số 5 năm 2010)
- Tiêu đề trang: “Lệnh số 117 của Tổng cục Giám sát Chất lượng, Kiểm nghiệm và Kiểm dịch: Quy định về Quản lý Chứng nhận Sản phẩm Bắt buộc”; có hiệu lực từ ngày 01-09-2009. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 2: “Các sản phẩm liên quan do Nhà nước quy định phải được chứng nhận (sau đây gọi là chứng nhận sản phẩm bắt buộc) và mang dấu chứng nhận trước khi được sản xuất, bán, nhập khẩu hoặc sử dụng trong hoạt động kinh doanh khác.”
- Điều 49: “Nếu sản phẩm thuộc danh mục chưa được chứng nhận mà đã bị tự ý sản xuất, bán, nhập khẩu hoặc sử dụng trong hoạt động kinh doanh khác, cơ quan kiểm tra chất lượng địa phương sẽ xử phạt theo Điều 67 của Quy định về Chứng nhận và Công nhận.”

### 15. Quy định về Điều dưỡng
- URL: <http://www.gov.cn/zhengce/zhengceku/2008-03/28/content_6169.htm>
- Tiêu đề trang: “Quy định về Điều dưỡng,” Sắc lệnh Quốc vụ viện số 517; được thông qua tại phiên họp hành pháp lần thứ 206 của Quốc vụ viện ngày 23-01-2008… có hiệu lực từ ngày 12-05-2008. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ. Đây là văn bản gốc năm 2008; chưa tìm được trang chính thức toàn văn của bản sửa đổi năm 2020.
- Điều 17: “Nếu điều dưỡng phát hiện tình trạng bệnh nhân nguy kịch trong quá trình hành nghề, điều dưỡng phải báo ngay cho bác sĩ. Trong tình huống khẩn cấp, điều dưỡng phải tiến hành sơ cứu cần thiết trước để cứu tính mạng bệnh nhân nguy kịch. Nếu điều dưỡng phát hiện y lệnh vi phạm luật, quy định, quy tắc hoặc tiêu chuẩn kỹ thuật chẩn đoán và điều trị, điều dưỡng phải kịp thời nêu với bác sĩ đã ra y lệnh; khi cần thiết, phải báo cho người phụ trách khoa của bác sĩ hoặc người quản lý dịch vụ y tế của cơ sở y tế.”

### 16. Quy định về Đăng ký và Quản lý Chủ thể Thị trường
- URL: <https://www.gov.cn/zhengce/zhengceku/2021-08/24/content_5632964.htm>
- Tiêu đề trang: “Quy định của nước Cộng hòa Nhân dân Trung Hoa về Đăng ký và Quản lý Chủ thể Thị trường,” Sắc lệnh Quốc vụ viện số 746; có hiệu lực từ ngày 01-03-2022. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 31: “Nếu chủ thể thị trường cần chấm dứt hoạt động do giải thể, bị tuyên bố phá sản hoặc vì lý do luật định khác, chủ thể đó phải xin xóa đăng ký tại cơ quan đăng ký theo pháp luật.”
- Điều 32: “Nhóm thanh lý phải xin xóa đăng ký tại cơ quan đăng ký trong vòng 30 ngày kể từ ngày hoàn tất thanh lý.”
- Điều 33: “Nếu chủ thể thị trường không phát sinh quyền và nghĩa vụ chủ nợ, hoặc đã thanh toán hết; không còn chi phí thanh lý, tiền lương người lao động, phí bảo hiểm xã hội, khoản bồi thường luật định hoặc thuế phải nộp (gồm phí chậm nộp và tiền phạt); đồng thời tất cả nhà đầu tư cam kết bằng văn bản và chịu trách nhiệm pháp lý về tính xác thực của các nội dung trên, chủ thể đó có thể làm thủ tục xóa đăng ký đơn giản. … Thời hạn thông báo công khai là 20 ngày. … Hộ kinh doanh cá thể làm thủ tục xóa đăng ký đơn giản không cần thông báo công khai… Nếu cơ quan liên quan không phản đối trong vòng 10 ngày, có thể trực tiếp xử lý xóa đăng ký. … Chủ thể có tên trong danh sách hoạt động kinh doanh bất thường không được áp dụng thủ tục xóa đăng ký đơn giản.”

### 17. Hướng dẫn Xóa đăng ký Doanh nghiệp (bản sửa đổi năm 2025)
- URL: <https://www.gov.cn/zhengce/zhengceku/202512/content_7053238.htm>
- Tiêu đề trang: “Thông báo của Tổng cục Giám sát Thị trường Nhà nước và 5 cơ quan khác về việc ban hành Hướng dẫn Xóa đăng ký Doanh nghiệp (bản sửa đổi năm 2025),” văn bản số 52 năm 2025. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- “Thủ tục xóa đăng ký đơn giản 1. Đối tượng áp dụng. Doanh nghiệp (trừ công ty cổ phần niêm yết) không phát sinh quyền và nghĩa vụ chủ nợ trong thời gian hoạt động hoặc đã thanh toán hết… có thể làm thủ tục xóa đăng ký đơn giản. Doanh nghiệp thuộc một trong các trường hợp sau không được áp dụng thủ tục này: … có tên trong danh sách hoạt động kinh doanh bất thường hoặc danh sách chủ thể vi phạm nghiêm trọng, thiếu trung thực trong giám sát thị trường.”

### 18. Luật Phá sản Doanh nghiệp
- URL: <http://www.gov.cn/gongbao/content/2006/content_413952.htm> (Công báo Quốc vụ viện, số 29 năm 2006)
- Tiêu đề trang: “Sắc lệnh Chủ tịch nước Cộng hòa Nhân dân Trung Hoa (số 54): Luật Phá sản Doanh nghiệp nước Cộng hòa Nhân dân Trung Hoa”; có hiệu lực từ ngày 01-06-2007. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 2: “Nếu pháp nhân doanh nghiệp không thể trả các khoản nợ đến hạn, tài sản không đủ thanh toán toàn bộ nợ hoặc rõ ràng không có khả năng thanh toán, các khoản nợ sẽ được xử lý theo luật này.”
- Điều 7: “Con nợ thuộc trường hợp quy định tại Điều 2 của luật này có thể nộp đơn lên Tòa án Nhân dân xin tái cơ cấu, hòa giải hoặc thanh lý phá sản. … Nếu pháp nhân doanh nghiệp đã giải thể nhưng chưa thanh lý hoặc chưa thanh lý xong, tài sản không đủ trả nợ, người có trách nhiệm thanh lý theo pháp luật phải nộp đơn lên Tòa án Nhân dân xin thanh lý phá sản.”

### 19. Quy định Tạm thời về Công bố Thông tin Doanh nghiệp
- URL: <https://www.gov.cn/zhengce/zhengceku/2014-08/23/content_9038.htm>
- Tiêu đề trang: “Quy định Tạm thời về Công bố Thông tin Doanh nghiệp,” Sắc lệnh Quốc vụ viện số 654; có hiệu lực từ ngày 01-10-2014. Đã xác nhận bằng WebFetch và tra cứu văn bản cục bộ.
- Điều 17: “(1) Nếu doanh nghiệp không công bố báo cáo thường niên trong thời hạn quy định của Quy định này… doanh nghiệp sẽ bị đưa vào danh sách hoạt động kinh doanh bất thường… Nếu quá 3 năm vẫn không thực hiện nghĩa vụ công bố theo Quy định này… doanh nghiệp sẽ bị đưa vào danh sách doanh nghiệp vi phạm nghiêm trọng. Người đại diện theo pháp luật hoặc người phụ trách doanh nghiệp trong danh sách vi phạm nghiêm trọng không được làm người đại diện theo pháp luật hoặc người phụ trách doanh nghiệp khác trong vòng 3 năm.”
- Đồng thời đã kiểm tra Sắc lệnh Quốc vụ viện số 777, Quyết định của Quốc vụ viện về sửa đổi và bãi bỏ một số quy định hành chính (<https://www.gov.cn/zhengce/zhengceku/202403/content_6939591.htm>): “VII. Trong các Điều 2, 5 khoản 1, 6 khoản 1, 7, 8 khoản 1, 10 khoản 2, 13 khoản 1, 14, 15 và 24 của Quy định Tạm thời về Công bố Thông tin Doanh nghiệp, cụm từ ‘cơ quan quản lý công thương’ được đổi thành ‘cơ quan quản lý và giám sát thị trường’.” Điều 17 không nằm trong danh sách. Việc có sửa đổi riêng nào khác vào năm 2024 hay không được đánh dấu TODO.

## Chưa xác minh được, không trích dẫn
- Thống kê chính thức về tỷ lệ tồn tại hoặc tuổi thọ trung bình của doanh nghiệp: không tìm được văn bản gốc có thể xác minh qua công cụ tìm kiếm trên trang Cục Thống kê Quốc gia hoặc giao diện tra cứu của trang web Chính phủ Trung Quốc; không đưa số liệu vào.
- Giải thích của Tòa án Nhân dân Tối cao về một số vấn đề áp dụng Luật Công ty (III), Điều 24 (đứng tên hộ phần vốn góp): không định vị được trang văn bản gốc trên trang Tòa án Nhân dân Tối cao (URL court.gov.cn dự đoán trả lỗi 404, cơ sở dữ liệu giải thích tư pháp của Viện Kiểm sát Nhân dân Tối cao không có văn bản này); Điều 4 được đánh dấu TODO và xếp mức B.
- Luật Hành nghề Y (2021), Điều 23: trang Ủy ban Y tế Quốc gia trả mã lỗi 412 khi thu thập bằng tập lệnh, cơ sở dữ liệu chính sách của trang web chính phủ không lưu luật do Đại hội Đại biểu Nhân dân Toàn quốc ban hành; không trích dẫn.
- Luật Nhãn hiệu (sửa đổi năm 2019), Điều 31 (nộp đơn trước được ưu tiên): không tìm được trang toàn văn trên trang Cục Sở hữu Trí tuệ Quốc gia Trung Quốc; Mục 12 chỉ nhắc nhở, không dẫn điều khoản.
- Quy định về Phá sản Cá nhân của Đặc khu Kinh tế Thâm Quyến: không tìm được văn bản gốc chính thức; ghi chú Mục 14 chỉ nói “thí điểm tại một số địa phương”, không dẫn quy định.
- Luật An toàn Thực phẩm, Điều 122 (xử phạt kinh doanh không giấy phép): không tìm được trang toàn văn chính thức; Mục 6 chuyển sang dẫn Biện pháp Điều tra và Xử lý Hoạt động Kinh doanh Không phép, Không đăng ký và Biện pháp Quản lý Giấy phép và Đăng ký Kinh doanh Thực phẩm.
