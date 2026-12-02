# Mục 46, Phần 5 “Cách tính chi phí và quyền lợi khi tự đóng bảo hiểm hưu trí cho người lao động” · Hồ sơ xác minh (2026-10-07)

Nguồn yêu cầu: issue #89. Độc giả cho rằng người làm việc linh hoạt tự đóng bảo hiểm hưu trí cho người lao động có “quyền lợi như người lao động, đóng ít hơn 20%, được trợ cấp, có thể nhận trợ cấp ở mọi tỉnh” và “cứ bắt đầu đóng là có lãi”. Trước đó, sách đã đề cập đến việc ngắt quãng đóng bảo hiểm (Phần 7, Mục 18), chuyển nơi tham gia (Phần 19, Mục 19), việc người làm việc linh hoạt phải tự tham gia bảo hiểm (Phần 31, Mục 11) và tài khoản hưu trí cá nhân (Phần 5, Mục 20), nhưng chưa giải thích cách tính lương hưu hay đóng bao nhiêu thì nhận được bao nhiêu. Sau khi đánh giá theo bốn câu hỏi, sách đã bổ sung một mục.

Ghi chú về công cụ: Dùng giao diện JSON của cơ sở dữ liệu chính sách gov.cn để tìm tài liệu, rồi dùng curl lấy trực tiếp nội dung. Bảng số tháng dùng để chia lương hưu tài khoản cá nhân trên trang gốc là hình ảnh; đã tải xuống và dùng Read đối chiếu số liệu trong ảnh.

## Nguồn gốc

| URL | Kết quả | Trích dẫn nguyên văn |
|---|---|---|
| <https://www.gov.cn/zhengce/zhengceku/2008-03/28/content_7376.htm> | Mở được; 国发〔2005〕38 号 | Điều 3: “城镇个体工商户和灵活就业人员参加基本养老保险的缴费基数为当地上年度在岗职工平均工资，缴费比例为20%，其中8%记入个人账户”; Điều 6: “退休时的基础养老金月标准以当地上年度在岗职工月平均工资和本人指数化月平均缴费工资的平均值为基数，缴费每满1年发给1%。个人账户养老金月标准为个人账户储存额除以计发月数” |
| <https://www.gov.cn/zhengce/zhengceku/2008-03/28/W020230524580341594488.jpg> | Đã tải xuống; ảnh đính kèm “个人账户养老金计发月数表” | Tuổi 50: 195; 55: 170; 60: 139; 61: 132; 62: 125; 63: 117 |
| <https://www.gov.cn/zhengce/zhengceku/2019-04/04/content_5379629.htm> | Mở được; 国办发〔2019〕13 号 | Phần I: “养老保险单位缴费比例高于16%的，可降至16%”; Phần III: “灵活就业人员参加企业职工基本养老保险，可以在本省全口径城镇单位就业人员平均工资的60%至300%之间选择适当的缴费基数” |
| <https://www.gov.cn/yaowen/liebiao/202409/content_6974294.htm> | Mở được; quyết định của Ủy ban Thường vụ Đại hội Đại biểu Nhân dân Toàn quốc về thực hiện tăng dần tuổi nghỉ hưu theo luật định và văn bản hướng dẫn đính kèm | Điều 2 của văn bản hướng dẫn: “从2030年1月1日起，将职工按月领取基本养老金最低缴费年限由十五年逐步提高至二十年，每年提高六个月” |
| <https://www.gov.cn/guoqing/2021-10/29/content_5647616.htm> | Mở được; Luật Bảo hiểm Xã hội | Điều 14: “个人死亡的，个人账户余额可以继承”; Điều 16: người đã đóng đủ tổng cộng 15 năm được nhận lương hưu hằng tháng; người chưa đủ có thể tiếp tục đóng cho đến khi đủ 15 năm; Điều 17: thân nhân có thể nhận trợ cấp mai táng và trợ cấp tuất; Điều 18: “根据职工平均工资增长、物价上涨情况，适时提高基本养老保险待遇水平” |

## Ví dụ tính toán (tự tính theo công thức, không phải số liệu chính thức)

Giả sử mức lương bình quân tháng tại địa phương là S = 8000 nhân dân tệ. Xem “mức lương bình quân tháng của người lao động đang làm việc” và “mức lương bình quân của người làm công tại đô thị tính trên mọi loại đơn vị” là cùng một con số. Quy đổi mọi khoản tiền theo mức lương của năm nghỉ hưu, tương đương với chiết khấu theo tốc độ tăng lương. Giả sử lãi ghi sổ của tài khoản cá nhân vừa đủ theo kịp tốc độ tăng lương, không tính việc điều chỉnh chế độ sau khi nghỉ hưu. Giả sử nghỉ hưu ở tuổi 60, số tháng tính lương hưu là 139, đóng trong 15 năm và chỉ số đóng bảo hiểm không đổi qua từng năm.

- Mức thấp nhất (60%): căn cứ đóng 4800, đóng 960 mỗi tháng, tổng cộng 172800 trong 15 năm. Lương hưu cơ bản: (8000+4800)/2×15×1% = 960; tài khoản cá nhân: 4800×8%×12×15 = 69120, ÷139 ≈ 497.3. Lương hưu khoảng 1457.3 mỗi tháng; khoảng 17487 mỗi năm. Thời gian hòa vốn: 172800 ÷ 17487 ≈ 9.9 năm.
- Mức 100%: căn cứ đóng 8000, đóng 1600 mỗi tháng, tổng cộng 288000 trong 15 năm. Lương hưu cơ bản: 1200; tài khoản cá nhân: 115200 ÷ 139 ≈ 828.8. Lương hưu khoảng 2028.8 mỗi tháng.
- Chênh lệch giữa hai mức: đóng thêm 115200, nhận thêm khoảng 571.5 mỗi tháng (mục trong sách ghi khoảng 572), khoảng 6858 mỗi năm; thời gian hòa vốn khoảng 16.8 năm.
- Đóng thêm một năm ở mức thấp nhất: đóng thêm 11520, nhận thêm 64 + 33.2 = 97.2 mỗi tháng, khoảng 1166 mỗi năm; thời gian hòa vốn vẫn khoảng 9.9 năm, không phụ thuộc tổng số năm đóng (công thức tuyến tính theo số năm).

Mức lợi ích được xếp là “lớn”: theo tiêu chí tiền bạc, các khoản liên quan ở mức hàng trăm nghìn nhân dân tệ. Mức chứng cứ A: công thức, tỷ lệ đóng, phạm vi căn cứ đóng, số tháng tính lương hưu và thời gian đóng tối thiểu đều lấy từ nguồn chính thức đã được xác minh; ví dụ chỉ áp dụng công thức và mục trong sách đã ghi rõ đây là “ví dụ tự tính theo công thức”.

## Những phần trong bản thảo của độc giả không được giữ lại

- “Cứ bắt đầu đóng là có lãi”: theo ví dụ trên, cần khoảng 10 năm mới hòa vốn nên không đưa nhận định này vào.
- “Đóng ít hơn 20%”: người làm việc linh hoạt tự đóng toàn bộ mức 20%; người lao động đóng 8% cá nhân, còn đơn vị sử dụng lao động đóng 16%. Vì vậy, chỉ có thể nói tổng tỷ lệ đóng thấp hơn 24%, còn khoản thực tế cá nhân phải chịu cao hơn người lao động. Đã bổ sung điểm này vào ghi chú.
- “Có trợ cấp, có thể nhận ở mọi tỉnh”: trợ cấp bảo hiểm xã hội trên toàn quốc chỉ dành cho một số nhóm nhất định, chẳng hạn người gặp khó khăn về việc làm; phải đóng trước rồi mới được hoàn trợ cấp, thời gian tối đa là 3 năm. Nội dung này đã có ở Phần 7, Mục 12. “Nhận ở mọi tỉnh” không có căn cứ chính thức nên không viết.

## Chỉnh sửa sau ý kiến bổ sung của độc giả (2026-10-07)

Độc giả góp ý thêm: “Phần lớn lương hưu gắn với mức lương bình quân địa phương, không thể đơn giản tính thành một khoản tiền cố định cho mỗi mức đóng.” Mức lương bình quân khác nhau đáng kể giữa các địa phương (ở Thượng Hải khoảng gấp đôi Hà Bắc). Độc giả cũng băn khoăn về quyền lợi trợ cấp tuất và khả năng vẫn chi trả lương hưu khi dân số giảm. Các nội dung được xử lý như sau:

- Ví dụ ban đầu viết “không tính lãi và mức tăng lương sau này”, khiến người đọc hiểu như đang tính cố định theo số tiền danh nghĩa. Trên thực tế, cách tính luôn dựa trên bội số của mức lương bình quân địa phương, tương đương quy đổi theo mức lương của năm nghỉ hưu. Giả định trong ví dụ đã được viết lại để giải thích rằng số tiền đóng từ những năm trước có mệnh giá nhỏ hơn, còn lương hưu được trả theo mức lương bình quân lúc nghỉ hưu; nếu chỉ dùng mệnh giá để tính thời gian hòa vốn thì thời gian sẽ ngắn hơn 9.9 năm. Không thêm một con số thời gian hòa vốn danh nghĩa dựa trên tốc độ tăng lương riêng, vì con số đó phụ thuộc vào tốc độ tăng giả định và có thể khiến người đọc tưởng đó là giá trị chắc chắn.
- Thời gian hòa vốn không phụ thuộc mức lương địa phương: trong công thức, cả khoản đóng và lương hưu cơ bản đều tỷ lệ thuận với S ((S+0.6S)/2 và 0.2×0.6S), nên S triệt tiêu. Đã thêm một câu vào nội dung chính.
- Ở mức đóng thấp nhất, lương hưu cơ bản là 960 nhân dân tệ, còn lương hưu từ tài khoản cá nhân khoảng 497 nhân dân tệ. Phần lương hưu cơ bản lớn hơn; nội dung chính đã nêu rõ điều này.
- Trợ cấp tuất: ghi chú ban đầu đã nêu thân nhân có thể nhận trợ cấp mai táng và trợ cấp tuất (Điều 17 Luật Bảo hiểm Xã hội); không sửa.
- Khả năng chi trả khi dân số giảm: chỉ bổ sung Điều 13 Luật Bảo hiểm Xã hội: “基本养老保险基金出现支付不足时，政府给予补贴” (“Khi quỹ bảo hiểm hưu trí cơ bản không đủ để chi trả, chính phủ sẽ trợ cấp”). Không dự đoán liệu trong tương lai có thể chi trả đầy đủ hay không.
