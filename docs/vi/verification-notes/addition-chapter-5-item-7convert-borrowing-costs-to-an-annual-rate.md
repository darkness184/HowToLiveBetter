# Bổ sung: Mục 5, điều 7—Quy đổi tiền lãi vay sang lãi suất năm rồi mới so sánh

2026-10-03. Từ issue #64 (độc giả muốn biết các loại khoản vay có đáng tiền không và cần lưu ý gì).

## Vì sao bổ sung vào điều 7 thay vì viết điều mới
Phần giải thích bằng ngôn ngữ thông thường trong điều 7 vốn đã ghi: “Khi xem lãi suất, chỉ căn cứ vào con số tính theo năm.” Hành động và tiêu chí đều giống nhau (tiền), nên theo nguyên tắc “không viết mục trùng lặp”, nội dung này được gộp vào điều 7. Tiêu đề chỉ được bổ sung chữ: “; nếu buộc phải vay, hãy quy đổi tiền lãi sang lãi suất năm rồi so sánh”. Không xóa chữ nào trong tiêu đề cũ, nên từ khóa neo “不用信用卡最低还款” được dùng trong các chỗ dẫn chiếu khác không bị ảnh hưởng. Cấp độ bằng chứng vẫn giữ nguyên là C, không thay đổi.

Ngưỡng lãi suất LPR nhân 4 đã được ghi ở mục 7, điều 15 (Không vay nặng lãi). Điều 7 chỉ giữ lại một con số về ngưỡng này, đồng thời bổ sung hai điểm mà điều 15 chưa có: ngưỡng này không áp dụng cho tổ chức được cấp phép và bảy loại tổ chức tài chính địa phương; tiền lãi bị trừ trước được tính trên số tiền thực nhận. Phần ghi chú dẫn đến mục 7, điều 15.

## 1. Thông báo〔2021〕số 3 của Ngân hàng Nhân dân Trung Quốc
- URL: <https://www.gov.cn/zhengce/zhengceku/2021-03/31/content_5597156.htm> (dùng curl truy cập trực tiếp ngày 2026-10-03; trang có cả nội dung chính và ví dụ trong phụ lục)
- Nguyên văn Điều 1:「所有从事贷款业务的机构，在网站、移动端应用程序、宣传海报等渠道进行营销时，应当以明显的方式向借款人展示年化利率，并在签订贷款合同时载明,也可根据需要同时展示日利率、月利率等信息，但不应比年化利率更明显。」
- Nguyên văn Điều 2:「从事贷款业务的机构包括但不限于存款类金融机构、汽车金融公司、消费金融公司、小额贷款公司以及为贷款业务提供广告或展示平台的互联网平台等。」
- Nguyên văn Điều 3:「贷款年化利率应以对借款人收取的所有贷款成本与其实际占用的贷款本金的比例计算，并折算为年化形式。其中，贷款成本应包括利息及与贷款直接相关的各类费用。……若采用分期偿还本金方式，则应以每期还款后剩余本金计算实际占用的贷款本金。」
- Nguyên văn Điều 4:「贷款年化利率可采用复利或单利方法计算。复利计算方法即内部收益率法，具体示例见附件。采用单利计算方法的，应说明是单利。」
- Nguyên văn ví dụ thứ ba trong phụ lục:「某消费金融公司贷款，期限为1年，按月还款，共12期，本金为10万元。按照还款计划，借款人在借款当期一次性支付1000元服务费，并从借款后第一个月末起，每月等额偿还8833.3元，其中本金100000/12=8333.3元，分期费（按初始贷款本金的0.5%计算）100000*0.5%=500元。上述贷款以单利计算的综合年化利率约为12.80%。以IRR方法计算的综合年化利率约为13.58%」
- Công thức tính trong phụ lục là hình ảnh nên không thể lấy phần chữ từ trang này.

## 2. Tính lại ví dụ chính thức và các con số do cuốn sách tự tính
Cách tính: Gọi tiền gốc thực nhận là P (đã trừ phí trả một lần lúc vay), số tiền trả mỗi tháng là A, số kỳ là n. Tìm lãi suất tháng m sao cho A/(1+m) + A/(1+m)^2 + … + A/(1+m)^n = P. Lãi suất kép năm = (1+m)^12 − 1; lãi suất đơn năm = m × 12. Dùng phương pháp chia đôi để tìm m (trong Excel có thể dùng `=(1+RATE(n,-A,P))^12-1`).

- Tính lại ví dụ chính thức thứ ba: P = 100000 − 1000 = 99000, A = 8833.33, n = 12. m ≈ 1.0670%, m × 12 = 12.80%, và (1+m)^12 − 1 = 13.58%, khớp với hai con số trong phụ lục. Vậy “lãi đơn” trong phụ lục chính là lãi suất hoàn vốn nội bộ theo tháng nhân với 12.
- “0.5% × 12 + 1% = 7%” trong mục sách là phép tính đối chiếu do cuốn sách tự làm: cộng phí trả góp 0.5% mỗi tháng trong 12 tháng, rồi cộng phí dịch vụ 1000 nhân dân tệ, bằng 1% tiền gốc. Đó là con số thu được nếu chỉ nhìn vào mức phí. 13.58 ÷ 7 ≈ 1.94.
- Ví dụ trả góp thẻ tín dụng (cuốn sách tự tính, không phải ví dụ chính thức): P = 100000, phí mỗi kỳ là 0.6%, không có phí nào khác, A = 100000/12 + 600 = 8933.33, và n = 12. m ≈ 1.0862%, lãi suất kép năm là 13.84%, được ghi là “khoảng 13.8%”. Mức danh nghĩa là 0.6% × 12 = 7.2%; 13.84 ÷ 7.2 ≈ 1.92, được ghi là “khoảng 1.9 lần”.
- Các kỳ hạn trả khác nhau (phí mỗi kỳ 0.6%, không có phí nào khác): 3 kỳ 11.32% (1.57 lần), 6 kỳ 12.95% (1.80 lần), 12 kỳ 13.84% (1.92 lần), 24 kỳ 14.10% (1.96 lần), 36 kỳ 14.00% (1.94 lần). Mục sách ghi “trả trong 6 đến 36 kỳ thì đều ở mức 1.8 đến 2 lần”. Với 3 kỳ, con số chỉ là 1.57 lần, nên không viết “mọi khoản trả góp đều tăng gấp đôi”.
- Tỷ lệ này không phụ thuộc nhiều vào mức phí: phí mỗi kỳ 0.5%, trả trong 12 kỳ là 11.46% (1.91 lần); phí 0.75% thì là 17.48% (1.94 lần).

## 3. Giải thích tư pháp về cho vay tư nhân (sửa đổi lần thứ hai năm 2020)
- URL: <http://gongbao.court.gov.cn/Details/94b6623974526df7d2430a3c73f050.html> (curl trả về trang vỏ WAF với mã 302; lấy được toàn văn bằng Chrome chạy không giao diện, không dùng proxy. Ghi chú trên văn bản nêu lần sửa đổi thứ hai tại cuộc họp lần thứ 1823 ngày 23 tháng 12 năm 2020.)
- Nguyên văn Điều 1:「本规定所称的民间借贷，是指自然人、法人和非法人组织之间进行资金融通的行为。经金融监管部门批准设立的从事贷款业务的金融机构及其分支机构，因发放贷款等相关金融业务引发的纠纷，不适用本规定。」
- Nguyên văn Điều 25:「出借人请求借款人按照合同约定利率支付利息的，人民法院应予支持，但是双方约定的利率超过合同成立时一年期贷款市场报价利率四倍的除外。」
- Nguyên văn Điều 26:「借据、收据、欠条等债权凭证载明的借款金额，一般认定为本金。预先在本金中扣除利息的，人民法院应当将实际出借的金额认定为本金。」
- Mục 7, điều 15 dẫn Điều 26 trong quyết định sửa đổi tháng 8 năm 2020 (法释〔2020〕6 号); trong văn bản hiện hành, nội dung đó là Điều 25. Mục 7 không nằm trong phạm vi sửa đổi lần này nên không chỉnh sửa.

## 4. 法释〔2020〕27 号
- URL: <https://www.court.gov.cn/fabu/xiangqing/285171.html> (dùng curl truy cập trực tiếp)
- Nguyên văn:「由地方金融监管部门监管的小额贷款公司、融资担保公司、区域性股权市场、典当行、融资租赁公司、商业保理公司、地方资产管理公司等七类地方金融组织，属于经金融监管部门批准设立的金融机构，其因从事相关金融业务引发的纠纷，不适用新民间借贷司法解释。」
- Trong mục sách, “công ty tài chính tiêu dùng” được xếp vào nhóm tổ chức tài chính được cấp phép, căn cứ vào câu ở Điều 1 phía trên: “tổ chức tài chính được cơ quan quản lý tài chính phê duyệt thành lập để kinh doanh cho vay”. Công ty tài chính tiêu dùng là tổ chức tài chính phi ngân hàng được Tổng cục Quản lý Giám sát Tài chính Quốc gia phê duyệt thành lập.

## 5. LPR kỳ hạn một năm
- URL: <https://www.chinamoney.com.cn/chinese/rdgz/20260820/3399885.html> (lấy được bằng Chrome chạy không giao diện; điều 28 đã sử dụng nguồn này)
- Nguyên văn:「2026年8月20日贷款市场报价利率（LPR）为：1年期LPR为3.0%，5年期以上LPR为3.5%。」4 × 3.0% = 12%. Dùng con số cùng kỳ với điều 28, không tra con số tháng 9.

## Nội dung không đưa vào
- Trần lãi suất của tổ chức được cấp phép: 法释〔2020〕27 号 chỉ nói quy tắc LPR nhân 4 không áp dụng cho bảy loại tổ chức, không quy định một con số khác cho họ. Các con số “24%” và “36%” lan truyền trên mạng xuất phát từ bài viết trong giới luật và cách quản lý của một số địa phương; không đưa vào vì chưa thể đối chiếu nguyên văn với nguồn chính thức áp dụng toàn quốc.
- Quy định mới về thẻ tín dụng năm 2022 (银保监规〔2022〕13 号) yêu cầu công bố lãi suất năm của khoản trả góp. Lần này chưa lấy được nguyên văn nên không đưa vào. Văn bản số 327 và Thông báo〔2021〕số 3 đã đủ căn cứ cho việc “xem lãi suất năm”.
- Các chủ đề vay trực tuyến, vay trá hình lừa đảo và thu hồi nợ nằm ngoài phạm vi lần này nên không triển khai.
