# Xử lý tiếp danh sách cần xác minh: Mục 8 (2026-10-14)

Tương ứng với các mục thuộc Mục 8 trong `docs/核实记录/全书审校待核清单-2026-10-14.md`, cùng các mục 12, 13 và 37 trong phần “Các mục mới được nêu khi rà soát lại”.

## Mục 12 và 13: Họ tên
- Ghi chú ban đầu trong danh sách: Phần nội dung ghi “徐某金”, còn mục nguồn ghi “徐加金”; mục 13 ghi đầy đủ tên “樊维秋”. Theo quy tắc về tin tức nguồn cấp một, không nêu đầy đủ tên người chưa bị kết án. Cần xác minh hai người này đã bị kết án chưa.
- Đã kiểm tra: Viện Kiểm sát Nhân dân Tối cao đăng lại tin của Tân Hoa Xã: “无锡校园持刀伤人案罪犯徐加金被执行死刑” <https://www.spp.gov.cn/spp/zdgz/202501/t20250120_680197.shtml>; và “珠海驾车撞人案罪犯樊维秋被执行死刑” <https://www.spp.gov.cn/spp/zdgz/202501/t20250120_680196.shtml>.
- Nguyên văn: “2024年12月17日，无锡市中级人民法院以故意杀人罪判处徐加金死刑，剥夺政治权利终身……依法核准徐加金死刑”; “2024年12月27日，珠海市中级人民法院以以危险方法危害公共安全罪判处樊维秋死刑，剥夺政治权利终身……最高人民法院经复核依法核准樊维秋死刑”.
- Cách xử lý: Cả hai người đều đã bị kết án và thi hành án tử hình, nên không thuộc nhóm “người chưa bị kết án”; có thể ghi đầy đủ tên. Không sửa mục 13. Trong phần nội dung của mục 12, thay cả hai chỗ “徐某金” bằng “徐加金” để thống nhất với nguồn chính thức và mục nguồn.

## Mục 37: “Văn bản giải thích đó”
- Ghi chú ban đầu trong danh sách: Toàn bộ mục gọi 法发〔2023〕14号 là “văn bản giải thích đó”, nhưng văn bản này thực ra là ý kiến hướng dẫn. Cách gọi này là dấu hiệu để check-refs nhận diện trích dẫn pháp luật; cần xác nhận trước rằng thay đổi không ảnh hưởng đến việc kiểm tra.
- Đã kiểm tra: Biểu thức chính quy CITE trong tools/check-refs.mjs là `该(?:解释|意见|办法|规定|条例|通知|法)`. “该意见” cũng được nhận diện là dấu hiệu trích dẫn.
- Cách xử lý: Đổi ba chỗ “该解释第 N 条” thành “该意见第 N 条”. Sau khi đổi, `check-refs --check` chạy đạt; số lần dẫn chiếu đến các mục trong tệp này vẫn là 127 trước và sau khi sửa.

## Tiêu đề mục 7: “Bao gồm xe đạp điện và việc ‘chỉ di chuyển xe một chút’”
- Đã kiểm tra: Ý kiến của Tòa án Nhân dân Tối cao, Viện Kiểm sát Nhân dân Tối cao, Bộ Công an và Bộ Tư pháp về xử lý vụ án hình sự lái xe nguy hiểm khi say rượu <https://www.spp.gov.cn/spp/xwfbh/wsfbt/202312/t20231218_637161.shtml>; Quy định thi hành Luật An toàn giao thông đường bộ <https://www.gov.cn/zhengce/zhengceku/2008-03/28/content_3745.htm>; và Luật An toàn giao thông đường bộ (được Cục Quản lý giao thông Bắc Kinh đăng lại, mục này đã dẫn nguồn).
- Nguyên văn: Khoản 1, mục (3), Điều 12 của Ý kiến quy định trường hợp “在居民小区、停车场等场所因挪车、停车入位等短距离驾驶机动车的” có thể được xem là tình tiết rõ ràng nhẹ; Điều 20 ghi: “公安机关应当在决定不予立案、撤销案件或者移送审查起诉前，给予行为人吊销机动车驾驶证行政处罚。根据本意见第十二条第一款处理的案件，公安机关还应当按照道路交通安全法规定的饮酒后驾驶机动车相应情形，给予行为人罚款、行政拘留的行政处罚”. Điều 72 của Quy định thi hành nêu: “在道路上驾驶自行车、三轮车、电动自行车、残疾人机动轮椅车应当遵守下列规定：……（三）不得醉酒驾驶”. Điều 89 của Luật An toàn giao thông đường bộ quy định người điều khiển phương tiện phi cơ giới vi phạm quy tắc giao thông đường bộ sẽ bị “处警告或者五元以上五十元以下罚款”.
- Cách xử lý: Nội dung đã được xác minh là đúng nên giữ nguyên tiêu đề. Bổ sung vào phần lợi ích rằng trường hợp lái xe cơ giới quãng ngắn khi say để di chuyển xe có thể không bị xử lý hình sự, nhưng vẫn bị thu hồi giấy phép lái xe, phạt tiền và tạm giữ hành chính; đồng thời, không được lái xe đạp điện khi say, vi phạm sẽ bị cảnh cáo hoặc phạt 5 đến 50 nhân dân tệ. Bổ sung Điều 12 và 20 của Ý kiến, Điều 72 của Quy định thi hành và Điều 89 của Luật An toàn giao thông đường bộ vào mục nguồn.

## Tiêu đề mục 10: “Người ra tay trước gần như chắc chắn sẽ chịu thiệt”
- Đã kiểm tra: Nguồn đã có của mục này, 法发〔2020〕31号, Điều 9 (phần lợi ích đã ghi “nếu bên kia ra tay trước, dùng cách thức rõ ràng quá mức, hoặc bạn đã cố tránh mà họ vẫn tiếp tục đánh, thì việc bạn đánh trả thường được xem là phòng vệ”).
- Cách xử lý: Không sửa. Căn cứ chỉ nói rằng trong hai tình huống này, việc bên kia đánh trả thường được xem là phòng vệ; không đủ để khẳng định “gần như chắc chắn sẽ chịu thiệt”. Thêm từ hạn định không xóa được ý “gần như chắc chắn”; cần phải xóa chữ, nên đưa lại cho tác giả quyết định.

## Ghi chú mục 16: “Biết là giả mà vẫn đăng lại thì tính là bịa đặt”
- Đã kiểm tra: Giải thích của Tòa án Nhân dân Tối cao và Viện Kiểm sát Nhân dân Tối cao về một số vấn đề áp dụng pháp luật khi xử lý án hình sự phỉ báng và các hành vi phạm tội khác qua mạng thông tin (法释〔2013〕21号) <https://www.spp.gov.cn/spp/zdgz/201309/t20130910_62417.shtml>; số hiệu văn bản cũng được xác nhận là “法释〔2013〕21号” từ <http://www.whwx.gov.cn/zcfg/sfjs/202106/t20210629_1729027.shtml>.
- Nguyên văn: Khoản 2 Điều 1: “明知是捏造的损害他人名誉的事实，在信息网络上散布，情节恶劣的，以『捏造事实诽谤他人』论。”
- Cách xử lý: Nguyên văn có ba điều kiện mà mục này bỏ sót: “损害他人名誉” (xâm hại danh dự người khác), “在信息网络上” (trên mạng thông tin) và “情节恶劣” (tình tiết nghiêm trọng). Sửa ghi chú cho đúng nguyên văn và thêm Điều 1 của văn bản giải thích này vào mục nguồn.

## Ghi chú mục 21: “Bị hạn chế tiêu dùng không đồng nghĩa với có vết xấu trong hồ sơ tín dụng”
- Đã kiểm tra: Hai nguồn của mục này (quy định về danh sách người mất uy tín và quy định hạn chế tiêu dùng) đều không nói về hồ sơ tín dụng. Câu tương tự trong ghi chú của Mục 7, mục 19 cũng không có nguồn. Không tìm thấy văn bản gốc của Trung tâm Thông tin Tín dụng thuộc Ngân hàng Nhân dân Trung Quốc giải thích liệu thông tin về người mất uy tín hoặc hạn chế tiêu dùng có được đưa vào báo cáo tín dụng cá nhân hay không.
- Cách xử lý: Không xác minh được khẳng định thực tế cụ thể này. Xóa hai câu “这两样也都不等于征信有污点。从名单里删掉不会改征信”, giữ lại phần dẫn chiếu và sửa thành: “Muốn biết cách làm lại sau khi được xóa khỏi danh sách, xem Mục 7, mục 19 (Sau khi bị đưa vào danh sách người mất uy tín thì làm lại thế nào).”

## Phần tóm tắt dễ hiểu của mục 28: “Trong vòng 30 ngày phải xác định người đại diện theo pháp luật mới”
- Đã kiểm tra: Luật Công ty (sửa đổi năm 2023) <https://www.gov.cn/yaowen/liebiao/202312/content_6923395.htm>.
- Nguyên văn: Điều 10: “担任法定代表人的董事或者经理辞任的，视为同时辞去法定代表人。法定代表人辞任的，公司应当在法定代表人辞任之日起三十日内确定新的法定代表人。”
- Cách xử lý: Nội dung đã được xác minh. Bổ sung nguyên văn vào phần lợi ích (mục nguồn đã có Điều 10); giữ nguyên phần tóm tắt dễ hiểu.

## Mục 29: “Nhận hộ bưu kiện trong nước”
- Đã kiểm tra: Cục Quản lý Bưu chính tỉnh Hồ Bắc, “关于防范利用寄递渠道实施诈骗的风险提示” (2025-03-25) <https://hb.spb.gov.cn/hubsyzglj/c100057/c100058/202503/17998076d1f74959b1d4378ddb9d3564.shtml>.
- Nguyên văn: “主要形式为伪造快递单、冒充客服、高额到付、虚假刷单及高价物品代收等”; “凡是以快递『刷单』、『做任务』为名要求垫付资金的，都是诈骗”.
- Cách xử lý: Nội dung đã được xác minh. Thêm hai câu nguyên văn này vào phần lợi ích và bổ sung nguồn vào mục nguồn. Xóa câu trùng lặp trong ghi chú, đổi “本条只引了外交部领事司的页面” thành “Phần xuất nhập cảnh chỉ dẫn trang của Cục Lãnh sự thuộc Bộ Ngoại giao”.

## Ghi chú mục 30: “Chó cắn người, bồi thường hơn chục nghìn là chuyện thường”
- Đã kiểm tra: Các nguồn của mục này (Bộ luật Dân sự, Luật Xử phạt Quản lý Trật tự Công cộng và Luật Phòng chống Dịch bệnh Động vật) không nêu số tiền bồi thường; không tìm thấy thống kê chính thức.
- Cách xử lý: Xóa “一次上万很常见。伤得重，或者伤到小孩的，数目还要更高。” Giữ lại phần liệt kê các khoản bồi thường. Phần tóm tắt dễ hiểu vốn không ghi số tiền nên không cần sửa.

## Phần lợi ích của mục 32: “thêm một tội”; ghi chú về tống tiền bằng video thân mật
- “Thêm một tội”: Căn cứ duy nhất là Điều 1032 và 1033 Bộ luật Dân sự, thuộc hành vi xâm phạm dân sự. Đổi thành “Người kia đã xâm phạm thêm quyền riêng tư của bạn; đây không phải lỗi của bạn”, thống nhất với phần tóm tắt dễ hiểu “cũng đã xâm phạm quyền riêng tư của bạn”.
- Tống tiền bằng video thân mật: Bài viết năm 2024 của Sở Công an tỉnh Phúc Kiến <http://gat.fujian.gov.cn/ztzl/fjjffpzxrx/spjq/202403/t20240307_6410612.htm> nói về “色情引流＋刷单” (dụ dỗ bằng nội dung tình dục + làm nhiệm vụ giả); không nhắc đến băng nhóm ở nước ngoài, quay video, mã độc hay phát tán hàng loạt. Kiểm tra các nguồn sau:
  - Cục Công an thành phố Thâm Quyến, “《「裸聊」诈骗是如何一步步得逞的？》” <https://ga.sz.gov.cn/JMHD/YWZSK/XJGL_ZS/content/post_9577428.html>: “这个所谓的裸聊APP实则是个能获取通讯录的木马程序”; “当受害人和这个视频互动的时候，早已经被犯罪嫌疑人录下了整个过程”; “威胁群发进行敲诈”.
  - Sở Công an tỉnh Phúc Kiến đăng lại bài của Trung tâm Chống lừa đảo Bắc Kinh, “防范裸聊敲诈” <https://gat.fujian.gov.cn/ztzl/fjjffpzxrx/dxal/202302/t20230210_6107918.htm>: “一旦受害人表示出害怕 愿意给钱『私了』 骗子的索取便会无休无止”.
- Cách xử lý: Sửa cách diễn đạt về việc ghi hình và mã độc đọc danh bạ theo đúng nguồn của Công an Thâm Quyến, đồng thời bổ sung nguồn. Không xác minh được “多是境外团伙干的” và “『群发给家人』是话术，报警后照样能立案”; xóa hai câu này và thay bằng lời của Trung tâm Chống lừa đảo Bắc Kinh: trả tiền để dàn xếp riêng sẽ chỉ khiến đối phương đòi mãi không thôi. Đã xác minh nguyên văn “保存好证据，及时拨打110，切勿继续转账” trong bài viết năm 2024 của Phúc Kiến nên giữ lại.
