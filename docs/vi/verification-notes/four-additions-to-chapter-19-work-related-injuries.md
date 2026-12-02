# Hồ sơ kiểm chứng: Bổ sung 4 mục vào Phần 19 (tai nạn lao động)

Ngày kiểm chứng: 2026-09-07. Phần 19 tăng từ 6 lên 10 mục; tiêu đề phần đổi từ “Bị sa thải và chủ động nghỉ việc” thành “Bị sa thải, nghỉ việc và tai nạn lao động”; toàn sách tăng từ 318 lên 322 mục.

Tai nạn lao động vốn là khoảng trống đơn lẻ lớn nhất trong sách. Mục 3, Phần 7 chỉ nói vụ việc tai nạn lao động thuộc diện được trợ giúp pháp lý, nhưng không có mục nào giải thích cách xác định, thời hạn hay số tiền được nhận. Khoản này có thể lớn hơn trợ cấp thôi việc khi bị sa thải cả một bậc độ lớn, và thời hạn cũng nghiêm ngặt hơn.

Phương pháp: dùng `Invoke-WebRequest` lấy byte gốc từ trang Công báo trên gov.cn, giải mã GB18030, bỏ thẻ định dạng rồi đối chiếu nguyên văn từng điều luật.

---

## I. Nguyên văn đã kiểm tra từng điều

Tất cả nguồn đều là toàn văn Quy định về Bảo hiểm Tai nạn Lao động (Lệnh Quốc vụ viện số 586, sửa đổi năm 2010), đăng trong Công báo Quốc vụ viện trên website Chính phủ Trung Quốc: <https://www.gov.cn/gongbao/content/2011/content_1778064.htm>.

| Điều luật | Nguyên văn đã đối chiếu | Dùng ở |
|---|---|---|
| Điều 14 | Bảy trường hợp “应当认定为工伤”. Điểm (6), theo cách diễn đạt sau sửa đổi năm 2010: “在上下班途中，受到非本人主要责任的交通事故或者城市轨道交通、客运轮渡、火车事故伤害的” | Mục 7 (bị xe đâm trên đường đi làm hoặc về nhà cũng có thể được xác định là tai nạn lao động) |
| Điều 15 | Ba trường hợp “视同工伤”, gồm “（一）在工作时间和工作岗位，突发疾病死亡或者在48小时之内经抢救无效死亡的” | Ghi chú Mục 7 |
| Điều 16 | Không được xác định là tai nạn lao động nếu “（一）故意犯罪的；（二）醉酒或者吸毒的；（三）自残或者自杀的” | Ghi chú Mục 7 |
| Điều 17 | “所在单位应当自事故伤害发生之日或者被诊断、鉴定为职业病之日起30日内……提出工伤认定申请”; “用人单位未按前款规定提出工伤认定申请的，工伤职工或者其近亲属、工会组织在事故伤害发生之日或者被诊断、鉴定为职业病之日起1年内，可以直接向用人单位所在地统筹地区社会保险行政部门提出工伤认定申请”; “用人单位未在本条第一款规定的时限内提交工伤认定申请，在此期间发生符合本条例规定的工伤待遇等有关费用由该用人单位负担” | Hai thời hạn ở Mục 7 |
| Điều 18 | Ba giấy tờ cần nộp: đơn đề nghị xác định tai nạn lao động, giấy tờ chứng minh quan hệ lao động, giấy chẩn đoán y khoa hoặc giấy chẩn đoán bệnh nghề nghiệp | Phần chi phí của Mục 7 |
| Điều 19 | “职工或者其近亲属认为是工伤，用人单位不认为是工伤的，由用人单位承担举证责任。” | Mục 7 |
| Điều 20 | “社会保险行政部门应当自受理工伤认定申请之日起60日内作出工伤认定的决定” | Phần nguồn của Mục 7 |
| Điều 21, 22 | “经治疗伤情相对稳定后存在残疾、影响劳动能力的，应当进行劳动能力鉴定”; “劳动功能障碍分为十个伤残等级，最重的为一级，最轻的为十级” | Mục 9 |
| Điều 36 | Mức 5 và 6: trợ cấp thương tật một lần lần lượt bằng 18 và 16 tháng tiền lương của chính người lao động; nếu khó bố trí công việc thì trợ cấp thương tật hằng tháng lần lượt bằng 70% và 60% tiền lương của người lao động | Mục 9 |
| Điều 37 | Mức 7 đến 10: trợ cấp thương tật một lần bằng 13, 11, 9 và 7 tháng tiền lương của người lao động; khi hợp đồng hết hạn hoặc người lao động đề nghị chấm dứt hợp đồng, quỹ bảo hiểm trả trợ cấp y tế tai nạn lao động một lần, còn đơn vị trả trợ cấp việc làm cho người khuyết tật một lần; chính quyền cấp tỉnh quy định mức tiền | Mục 9 |
| Điều 39 | “（一）丧葬补助金为6个月的统筹地区上年度职工月平均工资；（二）供养亲属抚恤金……配偶每月40%，其他亲属每人每月30%，孤寡老人或者孤儿每人每月在上述标准的基础上增加10%……（三）一次性工亡补助金标准为上一年度全国城镇居民人均可支配收入的20倍。” | Mục 10 |
| Điều 62 | Khoản 2: “依照本条例规定应当参加工伤保险而未参加工伤保险的用人单位职工发生工伤的，由该用人单位按照本条例规定的工伤保险待遇项目和标准支付费用。” Khoản 1: yêu cầu tham gia và đóng bù; “按日加收万分之五的滞纳金；逾期仍不缴纳的，处欠缴数额1倍以上3倍以下的罚款” | Mục 8 |

## II. Không lấy được / không sử dụng

| Nội dung cần tìm | Kết quả | Cách xử lý |
|---|---|---|
| Số tiền cụ thể của trợ cấp tử tuất do tai nạn lao động trong năm đó | Cần số thu nhập khả dụng bình quân đầu người của cư dân thành thị toàn quốc năm 2025. Không tìm thấy bản thân báo cáo thống kê trong kho văn bản chính sách của Quốc vụ viện. Bài giải thích báo cáo trên gov.cn chỉ nêu “居民人均可支配收入比上年实际增长5.0%”, không có số tuyệt đối; danh sách thông báo mới nhất trên stats.gov.cn cũng không có mục này. | Mục 10 chỉ ghi công thức bội số; số tiền được đánh dấu TODO. |
| Tài liệu về tranh cãi trong thực tế áp dụng điều khoản 48 giờ | Chỉ tìm thấy nhiều bài bình luận thứ cấp, không lấy được bản án hoặc cách giải thích chính thức có thể trích dẫn. | Nội dung chính chỉ nêu nguyên văn điều luật, không bình luận thêm. |

## III. Cách tính và mức lợi ích

Cả bốn mục đều tính theo thang tiền tệ. Mức lợi ích theo ngưỡng tiền tệ dùng từ Phần 8: trợ cấp thương tật một lần được tính theo số tháng lương, ngay cả mức thương tật cấp 10 thấp nhất cũng bằng 7 tháng lương; trợ cấp tử vong do tai nạn lao động bằng “20 lần thu nhập khả dụng bình quân đầu người của cư dân thành thị toàn quốc trong năm trước”. Cả hai đều từ hàng chục nghìn nhân dân tệ trở lên, nên tất cả được xếp “lớn”. Về chi phí, bản thân việc xác định và giám định không tốn tiền, nhưng cần làm thủ tục và chờ kết quả nên thời gian ở mức “trung bình”. Mục 8 (đơn vị không tham gia bảo hiểm) còn được gắn “sự kiên trì=có chút”, vì bên kia nhiều khả năng sẽ không thừa nhận và người lao động phải theo đuổi vụ việc đến trọng tài.
