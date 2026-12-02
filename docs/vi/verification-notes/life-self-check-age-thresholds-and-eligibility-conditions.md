# Tự kiểm tra cuộc sống: ngưỡng tuổi và điều kiện áp dụng

Ngày xác minh: 2026-10-21.

Lần này kiểm tra xem các câu hỏi tự kiểm tra có khớp với nội dung hiện có hay không; không xây dựng lại hướng dẫn sàng lọc hoặc tiêm chủng.

Trước đây, trang dùng các nhóm tuổi 30–44, 45–59 và từ 60 tuổi để quyết định câu hỏi nào được hiển thị. Các nhóm này không phân biệt được các ngưỡng 35, 40, 50 và 65 tuổi trong nội dung chính. Trang hiện yêu cầu nhập tuổi tròn; không quy đổi nhóm tuổi của phiên bản cũ thành tuổi cụ thể. Điều kiện xét câu hỏi viêm gan B đã thay đổi nên không còn tính câu trả lời cũ; các câu trả lời khác được giữ lại. Khi nhập tuổi, trang chỉ vẽ lại những câu hỏi liên quan, không tạo lại các ô thông tin cơ bản để tránh mất tiêu điểm hoặc bỏ qua lần bấm tiếp theo.

| Câu hỏi | Vị trí trong nội dung chính | Ngưỡng tự kiểm tra |
| --- | --- | --- |
| Người thừa cân kiểm tra đường huyết lúc đói | Phần 1, Mục 8 | 35 tuổi; đồng thời hiển thị điều kiện thừa cân |
| Sàng lọc ung thư vú | Phần 1, Mục 17 | Nữ, 40 tuổi |
| Sàng lọc ung thư đại trực tràng | Phần 1, Mục 19 | 45 tuổi, giữ nguyên tuổi bắt đầu tự kiểm tra trước đây |
| Vắc-xin zona | Phần 1, Mục 21 | 50 tuổi |
| Người cao tuổi tiêm vắc-xin cúm hằng năm | Phần 1, Mục 20 | 60 tuổi, giữ nguyên tuổi bắt đầu tự kiểm tra trước đây |
| Vắc-xin phế cầu | Phần 1, Mục 22 | 65 tuổi |
| Đo mật độ xương | Phần 1, Mục 39 | Nữ: 65 tuổi; các trường hợp nguy cơ cao khác xem nội dung chính |

Trước đây, thẻ kết quả có phân tích phần ghi chú nhưng không hiển thị. Vì vậy, cảnh báo về suy giảm chức năng thận và thuốc giữ kali ở Mục 9, Phần 2 không xuất hiện cạnh khuyến nghị dùng muối ít natri. Hiện thẻ hiển thị đầy đủ ghi chú trước phần tóm tắt lợi ích; danh sách việc cần làm được sao chép cũng có ghi chú. Câu hỏi về muối ít natri cũng nhắc riêng những người không phù hợp nên bỏ qua. Câu hỏi viêm gan B đồng thời bỏ điều kiện đơn giản hóa “không có kháng thể thì tiêm”.

Đã thêm kiểm tra không phụ thuộc thư viện `node tools/check-selfcheck.mjs`, sử dụng câu hỏi, nội dung chính và tập lệnh trang thực tế. Kiểm tra bao gồm việc khớp câu hỏi, ranh giới tuổi, tuổi không hợp lệ, giữ lại câu trả lời cũ, hiển thị ghi chú trong kết quả và nội dung sao chép, cũng như thoát ký tự HTML. CI hiện có bước kiểm tra tự đánh giá và `selfcheck.html` đã được thêm vào các đường dẫn kích hoạt.
