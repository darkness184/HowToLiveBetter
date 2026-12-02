# Bổ sung nguồn cho Mục 3 và 6, Phần 14 (2026-10-10)

Nhiệm vụ: Bổ sung nguồn gốc cho hai mục mà phần nguồn chỉ ghi “kinh nghiệm của tác giả, không có tài liệu trực tiếp”. Đã tìm thấy nguồn chính thức cho cả hai; cấp độ bằng chứng của mỗi mục vẫn là C.

## Mục 3 (đặt mật khẩu khóa màn hình điện thoại và mã PIN cho SIM)

| Nguồn | Cách lấy | Ý chính trong bản gốc | Xử lý |
|---|---|---|---|
| 工业和信息化部《工信部提醒！强化个人信息保护意识》，中国政府网转载工信微报，2020-10-22。<https://app.www.gov.cn/govdata/gov/202010/22/464049/article.html> | Lấy trực tiếp bằng curl, 200 | “Sau khi điện thoại của người dùng bị mất cắp, nếu họ không kịp thời báo mất SIM thì sẽ tạo cơ hội cho kẻ xấu. Kẻ xấu dùng cách xác thực yếu ‘số điện thoại + mã xác minh’ để lấy thông tin cá nhân quan trọng của người dùng, chẳng hạn số giấy tờ tùy thân, từ một ứng dụng dịch vụ công. Chúng dùng thông tin cá nhân của người dùng để đổi mật khẩu dịch vụ di động, dụ dỗ nhân viên chăm sóc khách hàng của doanh nghiệp viễn thông mở lại SIM đã được báo mất, rồi lợi dụng lỗ hổng ‘khôi phục mật khẩu người dùng’ trên một số nền tảng cho vay trực tuyến để đặt lại mật khẩu thanh toán của người dùng và chiếm đoạt tiền vay, cuối cùng khiến người dùng bị thiệt hại tài sản.” “Bộ Công nghiệp và Công nghệ thông tin cũng nhắc người dùng kịp thời đặt mật khẩu SIM, báo mất điện thoại ngay khi có thể và nâng cao ý thức về rủi ro an ninh.” | Chấp nhận; diễn biến vụ việc và lời nhắc được đưa vào mục lợi ích |
| US FCC. Protect Your Smart Device. <https://www.fcc.gov/consumers/guides/protect-your-mobile-device> | curl trả về 403; lấy được bằng Chrome chạy không giao diện qua proxy | “Establish a strong password to restrict access. If your device is stolen or lost, this will help protect you from both unwanted usage charges and from theft and misuse of your personal data.” | Chấp nhận; bổ sung phần về mật khẩu khóa màn hình (mục lợi ích trước đó chỉ nói về SIM) |
| 央视网 2020-10-21《工信部提醒：手机要及时设置SIM卡密码》 | Lấy trực tiếp bằng curl | Nội dung thuật lại bài của Bộ Công nghiệp và Công nghệ thông tin, kèm hướng dẫn cài đặt; chỉ nguồn này nói “mỗi lần bật máy sẽ tự động yêu cầu nhập mã PIN” | Không chấp nhận. Có nguồn chính thức nên không trích dẫn bài báo thuật lại; nội dung sẵn có của mục về việc nhập mã khi khởi động vốn không dựa vào nguồn này |
| FCC DOC-398483A1（换卡诈骗规则） | Xem hồ sơ xác minh issue #28 | Nói về hành vi lừa đảo đổi SIM khi đối phương không có SIM vật lý | Vẫn không chấp nhận, cùng lý do như trong hồ sơ xác minh issue #28 |

Không tìm thấy nghiên cứu: chưa có nghiên cứu nào so sánh thiệt hại giữa trường hợp có và không đặt mã PIN cho SIM hoặc mật khẩu khóa màn hình, nên không nâng cấp lên B. Theo cách làm của cuốn sách, hướng dẫn thao tác của cơ quan chính thức được xếp C (Mục 2 và 4 trong phần này cũng vậy).

## Mục 6 (định kỳ kiểm tra thiết bị đang đăng nhập và ứng dụng đã cấp quyền)

| Nguồn | Cách lấy | Ý chính trong bản gốc | Xử lý |
|---|---|---|---|
| UK NCSC. Recovering a hacked account. <https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account> | Lấy bằng Chrome chạy không giao diện qua proxy | Các dấu hiệu cần kiểm tra gồm “logins or attempted logins from strange locations or at unusual times”; “A common tactic used by cyber criminals is to set up a forwarding rule, which means that they will automatically be sent a copy of all emails sent to your account (which would allow them to reset your passwords).” Bước 3, đổi mật khẩu, bắt đầu bằng “Once you have confirmed there are no unwanted email forwarding rules in place”; bước 4 viết: “Once you have changed your passwords, you need to make sure that any devices and apps (that may still be logged in) are logged out of the relevant account… Once you've done this, anyone else attempting to use your account will be prompted to supply the new password.” | Chấp nhận |
| US FTC. How To Recover Your Hacked Email or Social Media Account. <https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account> | Lấy bằng Chrome chạy không giao diện qua proxy | Một dấu hiệu: “You get a notification that someone logged into your account from a device you don't recognize”; sau khi lấy lại tài khoản: “Sign out of all devices. That way anyone who's logged in to your account on another device will get kicked out.” “Check your email settings to see if there are rules set up to forward emails. Delete any rules you didn't set up” | Chấp nhận |
| Onaolapo, Mariconti, Stringhini (2016). What Happens After You Are Pwnd. IMC '16. doi:10.1145/2987443.2987475 | Crossref có thông tin trích dẫn; Semantic Scholar cho biết nhà xuất bản ẩn phần tóm tắt; trang toàn văn trên ACM không lấy được bằng Chrome chạy không giao diện; Unpaywall không có bản truy cập mở | Không lấy được toàn văn | Không chấp nhận. Ban đầu định dùng tài liệu này để hỗ trợ nhận định “kẻ chiếm tài khoản thường ẩn mình một thời gian”, nhưng không thể kiểm chứng nên không đưa vào |

### Những gì đã thay đổi

- **Đổi thứ tự:** Bản gốc ghi “đăng xuất khỏi mọi phiên rồi đổi mật khẩu” ở cả phần diễn giải dễ hiểu và phần ghi chú. Trình tự của NCSC là kiểm tra quy tắc chuyển tiếp thư trước, sau đó đổi mật khẩu, cuối cùng đăng xuất khỏi mọi thiết bị. Sau khi đăng xuất, người khác phải nhập mật khẩu mới mới có thể đăng nhập lại. Cả hai chỗ nay đều ghi “đổi mật khẩu trước, rồi đăng xuất khỏi mọi phiên”. Nếu đăng xuất trước, người kia vẫn có thể lập tức dùng mật khẩu cũ để đăng nhập lại.
- **Xóa câu không có nguồn:** Phần đầu mục lợi ích ghi “Kẻ lấy cắp tài khoản thường không hành động ngay; họ ẩn mình một thời gian”, và phần diễn giải dễ hiểu cũng có câu tương ứng. Không tìm được nguồn có thể kiểm chứng nên đã xóa cả hai. Thay vào đó là ý được NCSC hỗ trợ: “Kẻ xấu thường cài quy tắc chuyển tiếp để âm thầm nhận email của bạn”; phần diễn giải dễ hiểu cũng được bổ sung lời nhắc kiểm tra tính năng tự động chuyển tiếp.
- Cả hai hướng dẫn đều nói cách xử lý **sau khi tài khoản bị xâm nhập**, không nói cần chủ động kiểm tra định kỳ. Vì vậy, phần nguồn ghi rõ việc chủ động kiểm tra định kỳ vẫn là kinh nghiệm của tác giả; tiêu đề không đổi.

Cấp độ bằng chứng vẫn là C: cả hai đều là hướng dẫn thao tác chính thức, không có nghiên cứu nào tính toán mức giảm thiệt hại nhờ thường xuyên kiểm tra thiết bị đang đăng nhập. Mức lợi ích “trung bình” và nhãn chi phí không đổi.

## Tự kiểm tra

- `node tools/check-plain.mjs`: tổng cộng 676 phần diễn giải dễ hiểu; 0 phần không đạt.
- `node tools/check-refs.mjs --check`: đạt; cả 1.389 chỗ dẫn chiếu đều trỏ đúng mục và có từ khóa neo. Ghi chú của Mục 3 thêm một dẫn chiếu: “xem Mục 4 (làm theo thứ tự này nếu mất điện thoại)”.
