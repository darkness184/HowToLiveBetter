# Bổ sung nguồn: Mục 12, Phần 29 (ba tháng đầu sau biến cố, hoãn mọi quyết định lớn không thể đảo ngược)

2026-10-10. Ban đầu phần Nguồn ghi “kinh nghiệm của tác giả, không có tài liệu trực tiếp”; cấp độ bằng chứng C. Lần này bổ sung ba nguồn có thể đối chiếu nguyên văn, và đổi cấp độ thành B. Không thay tiêu đề mục, nhãn chi phí hay phần giải thích dễ hiểu.

## Nguồn bổ sung

### 1. Hướng dẫn về đau buồn của Viện Quốc gia về Lão hóa Hoa Kỳ (NIA)

- URL: https://www.nia.nih.gov/health/grief-and-mourning/coping-grief-and-loss
- Địa chỉ cũ được gợi ý là `/mourning-death-spouse` vẫn trả về nội dung, nhưng URL canonical của trang trỏ đến địa chỉ trên, nên phần Nguồn dùng URL canonical. JSON-LD của trang ghi datePublished 2017-06-03, dateModified 2026-01-26.
- Cách truy xuất: Git Bash curl qua proxy `-x http://127.0.0.1:7890`, kèm UA trình duyệt; HTTP 200.
- Nguyên văn:
  - “People who are grieving often cry easily and can have: Trouble sleeping Little interest in food Problems with concentration A hard time making decisions”
  - (tiêu đề phụ) “Postpone major decisions if possible”; phần nội dung: “If you have a choice, delay major life decisions until you are feeling better. It's better to avoid making a big change, such as selling your home or leaving your job, when you are grieving and perhaps not thinking clearly.”
- Lưu ý: NIA không nêu thời hạn cụ thể. Lần này không tìm thấy trong nguyên văn NIA khẳng định lan truyền trên mạng “đừng đưa ra quyết định lớn trong vòng một năm sau khi góa bụa”, nên không đưa vào.

### 2. Lerner, Li, Weber (2013), The financial costs of sadness

- DOI 10.1177/0956797612450302, PMID 23150274, Psychological Science 24(1):72-79. Tóm tắt lấy từ Europe PMC.
- Tóm tắt nguyên văn: “In three experiments, we randomly assigned participants to sad- and neutral-state conditions, and then offered intertemporal choices.” “Relative to median neutral-state participants, median sad-state participants accepted 13% to 34% less money immediately to avoid waiting 3 months for payment.” “Experiment 3 revealed that sadness made people more present biased (i.e., wanting something immediately), but not globally more impatient.”
- Hạn chế: nỗi buồn được tạo ra trong phòng thí nghiệm, không phải mất người thân thật; kết quả là sở thích lựa chọn, không phải kết quả tài chính thực tế. Mục viết rõ “không phải trường hợp mất người thân thật”.

### 3. Cảnh báo người tiêu dùng của Ủy ban Thương mại Liên bang Hoa Kỳ (FTC)

- URL: https://consumer.ftc.gov/consumer-alerts/2023/06/imposters-prey-families-preparing-funeral-loved-one
- Tác giả Alvaro Puig, 2023-06-15. Curl chỉ lấy được trang vỏ 1.3 KB; Chrome không giao diện đồ họa, qua proxy, lấy được nội dung.
- Nguyên văn: “The imposters pretend to be from the funeral home and say that, unless the family pays more money immediately, the funeral will be canceled.” “Resist the pressure to act immediately. Honest businesses will give you time to make a decision.”

### Giữ lại

- Văn bản Quốc vệ y chính phát〔2026〕số 8 (kế hoạch của 25 cơ quan) được giữ nguyên.

## Vì sao cấp độ bằng chứng tăng từ C lên B

- Hướng khuyến nghị (khi đau buồn, khả năng phán đoán có thể giảm; đừng vội quyết định) có hướng dẫn đau buồn chính thức và một thử nghiệm phân nhóm ngẫu nhiên làm căn cứ, đáp ứng tiêu chí “có nghiên cứu hỗ trợ nhưng khó định lượng / chỉ có một nghiên cứu”.
- Không nâng lên A: không có nghiên cứu trực tiếp so sánh kết quả tài chính giữa người mất người thân trì hoãn quyết định và người không trì hoãn; cũng không có phân tích gộp.
- “Ba tháng” và “số tiền vượt một tháng thu nhập” vẫn là ngưỡng do tác giả tự đặt; ghi chú đã nói rõ điều này.

## Đã kiểm tra nhưng không đưa vào

- Các tổng quan về “căng thẳng và ra quyết định” (như Starcke & Brand 2012) nghiên cứu ảnh hưởng của căng thẳng cấp tính lên nhiệm vụ thực nghiệm, không gần với quyết định tài chính trong vài tháng sau khi mất người thân, nên không bổ sung.
- Tìm trên Europe PMC với “bereavement/widowhood + financial decision / fraud”: không thấy nghiên cứu trực tiếp đo chất lượng quyết định tài chính hoặc tỷ lệ bị lừa sau khi mất người thân. Phần lớn kết quả nói về yếu tố rủi ro lừa đảo người cao tuổi nói chung.
- CFPB, NHS Anh và Cruse: lần này không lấy được trang gốc có lời khuyên “hoãn quyết định lớn”; Cruse là tổ chức từ thiện chứ không phải cơ quan chính thức, nên cũng không ưu tiên theo quy tắc.
- Trang Funeral and Cemetery Fraud của FBI: curl chỉ lấy được trang vỏ khoảng 6 KB. Bài FTC đã đủ dùng nên không tìm tiếp.

## Tự kiểm tra

- `node tools/check-plain.mjs`: 676 phần giải thích dễ hiểu, 0 phần không đạt.
- `node tools/check-refs.mjs --check`: cả 1385 tham chiếu đều đạt.
