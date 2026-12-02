# 07 Hồ sơ xác minh mục 2 (nợ lương)

Ngày xác minh: 2026-09-07. Tất cả URL đều được mở bằng WebFetch (trừ trường hợp nêu ở mục 9); các đoạn trích dẫn là nguyên văn từ nguồn.

## 1. Bộ Nhân lực và An sinh Xã hội, 《2024 年度人力资源和社会保障事业发展统计公报》 (“Báo cáo thống kê về sự phát triển nhân lực và an sinh xã hội năm 2024”)
- URL: <https://www.mohrss.gov.cn/SYrlzyhshbzb/zwgk/szrs/tjgb/202506/W020250616518526345602.pdf>
- Trạng thái: Mở thành công (PDF, 13 trang). Mô hình tóm tắt của WebFetch không đọc được tiếng Trung, nên văn bản được trích xuất cục bộ bằng pypdf và đối chiếu.
- Văn bản gốc (Phần IV, “Quan hệ lao động”):
  - “全年全国各级劳动人事争议调解组织和仲裁机构共办理劳动人事争议案件 425.7 万件，涉及劳动者 454.9 万人。全年办结争议案件 415.6 万件，结案金额 934.7 亿元。全年劳动人事争议调解成功率 79.6%，仲裁结案率 98.2%，仲裁终结率 73.7%。”
  - “全年全国各级劳动保障监察机构共主动检查用人单位 64.0 万户次，涉及劳动者 2577.4 万人，查处各类劳动保障违法案件 13.7 万件，为 65.4 万名劳动者解决工资 86.5 亿元。”
- Ghi chú: Báo cáo không định nghĩa “tỷ lệ kết thúc trọng tài”. Mục này hiểu là “tỷ lệ phán quyết không tiếp tục bị đưa ra tòa” và đã ghi rõ cách hiểu đó trong phần ghi chú. Báo cáo không nêu thời gian xử lý trung bình.

## 2. 最高人民法院工作报告（2025 年 3 月，中国政府网） (Báo cáo công tác của Tòa án Nhân dân Tối cao; tháng 3 năm 2025, trang web Chính phủ Trung Quốc)
- URL: <https://www.gov.cn/yaowen/liebiao/202503/content_7013680.htm>
- Trạng thái: Mở thành công.
- Văn bản gốc:
  - “审结劳动争议案件61.4万件，同比增长5.5%”
  - “审结追索劳动报酬案件8.8万件，帮助追回薪酬285.4亿元，同比分别增长4.3%、16%，其中农民工工资18.6亿元”
  - “对998人以拒不支付劳动报酬罪定罪判刑，同比增长8.6%”
  - “执行到位金额2.3万亿元，同比增长3.5%”
- Không tìm thấy: tỷ lệ tuyệt đối của việc thi hành án hoàn tất, khoản tiền thu hồi được qua thi hành án, hoặc các vụ án khép lại mà không thi hành được.

## 3. 最高人民法院 2024 年 1-9 月 / 2025 年司法审判工作主要数据 (Tòa án Nhân dân Tối cao, số liệu xét xử chính từ tháng 1 đến tháng 9 năm 2024 / năm 2025)
- URL: <https://www.court.gov.cn/zixun/xiangqing/445321.html> (công bố ngày 2024-10-16, về giai đoạn tháng 1–9 năm 2024)
  - “执行完毕率同比增长6.17个百分点，执行到位率同比增长7.88百分点”“首次执行案件终结本次率同比下降8.53个百分点，新增终结本次执行案件同比减少28.33%” — chỉ nêu mức thay đổi so với cùng kỳ, không có giá trị tuyệt đối.
- URL: <https://www.court.gov.cn/zixun/xiangqing/486671.html> (công bố ngày 2026-01-19, về cả năm 2025)
  - “受理首次执行案件数量超过1000万件”“执行完毕率、执行到位率保持高位，执行到位金额2.16万亿元” — không nêu tỷ lệ phần trăm.
- Kết luận: Không tìm thấy số liệu tuyệt đối về tỷ lệ thi hành án hoàn tất hoặc tỷ lệ khép lại vụ án trong dữ liệu công khai của Tòa án Nhân dân Tối cao. Theo yêu cầu, ghi chú của mục này chỉ nêu định tính rằng “không có dữ liệu chính thức”; không tự tạo số liệu.

## 4. 《劳动保障监察条例》 (“Quy định về giám sát an sinh lao động”; Lệnh Quốc vụ viện số 423)
- URL: <https://www.gov.cn/gongbao/content/2004/content_63042.htm>
- Trạng thái: Mở thành công. Ban hành ngày 2004-11-01; có hiệu lực từ ngày 2004-12-01.
- Điều 9: “任何组织或者个人对违反劳动保障法律、法规或者规章的行为，有权向劳动保障行政部门举报。劳动者认为用人单位侵犯其劳动保障合法权益的，有权向劳动保障行政部门投诉。”
- Điều 10(3): “受理对违反劳动保障法律、法规或者规章的行为的举报、投诉”
- Điều 17: “劳动保障行政部门对违反劳动保障法律、法规或者规章的行为的调查，应当自立案之日起60个工作日内完成；对情况复杂的，经劳动保障行政部门负责人批准，可以延长30个工作日。”
- Điều 26: “……逾期不支付的，责令用人单位按照应付金额50%以上1倍以下的标准计算，向劳动者加付赔偿金。”

## 5. 《劳动争议调解仲裁法》 (“Luật Hòa giải và Trọng tài Tranh chấp Lao động”; Lệnh Chủ tịch nước số 80)
- URL: <https://chinajob.mohrss.gov.cn/h5/c/2022-07-15/356212.shtml> (Mạng Việc làm Trung Quốc thuộc Bộ Nhân lực và An sinh Xã hội)
- Trạng thái: Mở thành công.
- Điều 27: “劳动争议申请仲裁的时效期间为一年。……劳动关系存续期间因拖欠劳动报酬发生争议的，劳动者申请仲裁不受本条第一款规定的仲裁时效期间的限制；但是，劳动关系终止的，应当自劳动关系终止之日起一年内提出。”
- Điều 43: “仲裁庭裁决劳动争议案件，应当自劳动争议仲裁委员会受理仲裁申请之日起四十五日内结束。……延长期限不得超过十五日。”
- Điều 44: “仲裁庭对追索劳动报酬、工伤医疗费、经济补偿或者赔偿金的案件，根据当事人的申请，可以裁决先予执行，移送人民法院执行。”
- Điều 47: Các tranh chấp “追索劳动报酬、工伤医疗费、经济补偿或者赔偿金，不超过当地月最低工资标准十二个月金额的争议” thuộc diện phán quyết trọng tài chung thẩm.
- Điều 48 và 49: Người lao động không đồng ý với phán quyết chung thẩm có thể khởi kiện trong vòng 15 ngày; người sử dụng lao động chỉ có thể yêu cầu tòa án nhân dân trung cấp hủy phán quyết trong vòng 30 ngày.
- Điều 50: “当事人对本法第四十七条规定以外的其他劳动争议案件的仲裁裁决不服的，可以自收到劳动争议仲裁裁决书之日起十五日内向人民法院提起诉讼”
- Điều 53: “劳动争议仲裁不收费。劳动争议仲裁委员会的经费由财政予以保障。”

## 6. 《劳动合同法》 (“Luật Hợp đồng Lao động”; sửa đổi năm 2012)
- URL ưu tiên không truy cập được: <https://www.gov.cn/jrzg/2007-06/29/content_667720.htm> (trang trống), <https://www.gov.cn/flfg/2007-06/29/content_669394.htm> (404), và flk.npc.gov.cn (cần JavaScript).
- URL thực tế sử dụng: <https://fgk.chinatax.gov.cn/zcfgk/c100009/c5193025/content.html> (Cơ sở dữ liệu chính sách và quy định của Tổng cục Thuế Nhà nước, thuộc tên miền gov.cn)
- Trạng thái: Mở thành công; phiên bản sửa đổi ngày 2012-12-28.
- Khoản 2 Điều 30: “用人单位拖欠或者未足额支付劳动报酬的，劳动者可以依法向当地人民法院申请支付令，人民法院应当依法发出支付令。”
- Điều 85: “……逾期不支付的，责令用人单位按应付金额百分之五十以上百分之一百以下的标准向劳动者加付赔偿金：（一）未按照劳动合同的约定或者国家规定及时足额支付劳动者劳动报酬的……”

## 7. 《民事诉讼法》 (“Luật Tố tụng Dân sự”; sửa đổi năm 2023)
- URL ưu tiên không truy cập được: <https://www.ssf.gov.cn/...pdf> (lỗi chứng chỉ); không tìm thấy trang toàn văn có thể truy cập trực tiếp trên trang web Đại hội Đại biểu Nhân dân Toàn quốc.
- URL thực tế sử dụng: <https://amr.guizhou.gov.cn/zwgk/xxgkml/jcxxgk/zcfg/fl/202401/t20240129_83645867.html> (đăng lại bởi Cục Quản lý Thị trường tỉnh Quý Châu, thuộc tên miền gov.cn)
- Trạng thái: Mở thành công.
- Điều 109: “人民法院对下列案件，根据当事人的申请，可以裁定先予执行：……（二）追索劳动报酬的”
- Điều 152: “人民法院适用普通程序审理的案件，应当在立案之日起六个月内审结。……可以延长六个月”
- Điều 164: “人民法院适用简易程序审理案件，应当在立案之日起三个月内审结。……可以延长一个月”
- Điều 183: “人民法院审理对判决的上诉案件，应当在第二审立案之日起三个月内审结。”
- Điều 225: “债权人请求债务人给付金钱、有价证券，符合下列条件的，可以向有管辖权的基层人民法院申请支付令：（一）债权人与债务人没有其他债务纠纷的；（二）支付令能够送达债务人的。”
- Điều 227: “人民法院受理申请后，经审查债权人提供的事实、证据，对债权债务关系明确、合法的，应当在受理之日起十五日内向债务人发出支付令。”
- Điều 228: Nếu phản đối bằng văn bản của người mắc nợ được chấp nhận, “裁定终结督促程序，支付令自行失效”. Vì vậy, mục này chỉ giới hạn lệnh thanh toán ở trường hợp “có giấy xác nhận nợ hoặc bảng lương và sự việc rõ ràng”.

## 8. 最高人民法院法释〔2013〕3 号 (Giải thích tư pháp Fa Shi [2013] số 3 của Tòa án Nhân dân Tối cao)
- URL ưu tiên không truy cập được: <https://www.court.gov.cn/fabu-xiangqing-5459.html> (404) và <http://gongbao.court.gov.cn/Details/9cc6f93c9e7a7a3d2c93009a581a7b.html> (502).
- URL thực tế sử dụng: <https://www.court.gov.cn/fabu/xiangqing/5041.html>
- Trạng thái: Mở thành công. Fa Shi [2013] số 3, được thông qua ngày 2013-01-14 và có hiệu lực ngày 2013-01-23.
- Điều 3: “具有下列情形之一的，应当认定为刑法第二百七十六条之一第一款规定的『数额较大』：（一）拒不支付一名劳动者三个月以上的劳动报酬且数额在五千元至二万元以上的；（二）拒不支付十名以上劳动者的劳动报酬且数额累计在三万元至十万元以上的。” Tòa án nhân dân cấp cao cấp tỉnh có thể ấn định ngưỡng tại địa phương trong phạm vi các mức này.

## 9. 《刑法修正案（八）》第四十一条（刑法第二百七十六条之一） (Điều 41 “Luật sửa đổi Hình sự lần thứ tám”; Điều 276-1 Bộ luật Hình sự)
- URL: <http://www.npc.gov.cn/cwhhdbdh/c6626/c14002/c14003/201905/t20190523_390477.html> (Đại hội Đại biểu Nhân dân Toàn quốc Trung Quốc)
- Trạng thái: WebFetch không thiết lập được kết nối SSL (SSLV3_ALERT_HANDSHAKE_FAILURE); mở thành công bằng curl qua HTTP (HTTP 200, 49712 byte) và đã đối chiếu văn bản gốc. Các trang đăng lại trên gov.cn có mã content_2602254 / content_1810969 / content_1810794 đều trả về 404.
- Văn bản gốc: “四十一、在刑法第二百七十六条后增加一条，作为第二百七十六条之一：『以转移财产、逃匿等方法逃避支付劳动者的劳动报酬或者有能力支付而不支付劳动者的劳动报酬，数额较大，经政府有关部门责令支付仍不支付的，处三年以下有期徒刑或者拘役，并处或者单处罚金；造成严重后果的，处三年以上七年以下有期徒刑，并处罚金。』” Được thông qua ngày 2011-02-25.

## 10. 《保障农民工工资支付条例》 (“Quy định về thanh toán tiền lương cho lao động di cư”; Lệnh Quốc vụ viện số 724)
- URL: <https://www.gov.cn/gongbao/content/2020/content_5469641.htm>
- Trạng thái: Mở thành công. Có hiệu lực từ ngày 2020-05-01.
- Điều 10: “被拖欠工资的农民工有权依法投诉，或者申请劳动争议调解仲裁和提起诉讼。任何单位和个人对拖欠农民工工资的行为，有权向人力资源社会保障行政部门或者其他有关部门举报。”
- Điều 24: “……人工费用拨付周期不得超过1个月。”
- Điều 26: “施工总承包单位应当按照有关规定开设农民工工资专用账户，专项用于支付该工程建设项目农民工工资。”
- Điều 30: “分包单位拖欠农民工工资的，由施工总承包单位先行清偿，再依法进行追偿。”
- Điều 31: “工程建设领域推行分包单位农民工工资委托施工总承包单位代发制度……通过农民工工资专用账户直接将工资支付到农民工本人的银行账户。”
- Điều 32: “施工总承包单位应当按照有关规定存储工资保证金……”
- Điều 36: Nếu giao thầu cho cá nhân hoặc đơn vị không đủ tư cách khiến tiền lương bị nợ, “由建设单位或者施工总承包单位清偿”.
- Điều 41: Trường hợp có dấu hiệu phạm tội từ chối trả thù lao lao động “应当按照有关规定及时移送公安机关审查并作出决定”.

## 11. 《法律援助法》 (“Luật Trợ giúp Pháp lý”)
- URL: <https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202504/t20250402_4053713.html>
- Trạng thái: Giữ nguyên nguồn đã dùng trong mục gốc; lần xác minh này không mở lại. Mục chỉ giữ lại kết luận đã xác minh trước đây theo Điều 31 và 42: lao động di cư xin lệnh thanh toán để đòi tiền lương được miễn kiểm tra điều kiện kinh tế.

## Không tìm thấy / không có dữ liệu chính thức
- Thời gian xử lý trọng tài lao động trung bình trên toàn quốc và tỷ lệ vụ việc vượt thời hạn: báo cáo của Bộ Nhân lực và An sinh Xã hội không có các chỉ số này.
- Số liệu tuyệt đối về tỷ lệ thi hành án hoàn tất, tỷ lệ thu hồi và tỷ lệ khép lại vụ án mà không thi hành trong các vụ nợ lương: báo cáo công tác và số liệu xét xử chính của Tòa án Nhân dân Tối cao chỉ nêu mức thay đổi so với cùng kỳ và tổng số tiền đã thu hồi.
- Số liệu khác biệt đáng kể giữa các địa phương (ví dụ, tỷ lệ hòa giải thành công năm 2024 là 69.66% ở Hồ Nam và 89.31% ở Vô Tích). Mục này chỉ dùng số liệu toàn quốc.
