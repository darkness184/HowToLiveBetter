# Bổ sung: Mục 21, mục 12 — Đi nước ngoài mang thuốc thì hãy kiểm tra quy định của nơi đến trước

Bổ sung ngày 2026-10-14. Trước đây sách chưa có mục nào về “mang thuốc qua biên giới” (tìm `伪麻黄碱`, `可待因`, `带药`, và `携带药品` không có kết quả). Mục 29, Mục 8 nói về việc mang đồ giúp người khác; Mục 34 nói về cách dùng thuốc tại nhà. Cả hai đều không đề cập việc mang thuốc qua biên giới.

Bốn câu hỏi: Người đi du lịch hoặc du học thường mang thuốc cảm và thuốc kê đơn của mình; phần lớn không biết Nhật Bản quản lý pseudoephedrine như nguyên liệu sản xuất chất kích thích và codeine như thuốc gây nghiện. Sách chưa có các hành động sau: kiểm tra quy định, mang theo bao bì gốc và giấy tờ chứng minh, chỉ mang lượng dùng cho cá nhân, và tự mình mang thuốc. Có thể tìm được trang web chính thức của nước đến và nguyên văn quy định của Trung Quốc.

Chỉ chọn Nhật Bản và Singapore làm nơi đến; có thể lấy nguyên văn quy định của cả hai nước từ trang web chính thức. Chưa lấy được trang của cơ quan y tế UAE nên mục này không nhắc đến UAE. Trang cũ của Mạng lưới Dịch vụ Lãnh sự Bộ Ngoại giao Trung Quốc, `cs.mfa.gov.cn/gyls/lscs/201106/t20110615_876383.shtml` (được dẫn ở Mục 8, mục 29, với câu “Có lời khuyên nào dành cho công dân Trung Quốc chuẩn bị ra nước ngoài?”), lần này trả về thông báo “Trang bạn truy cập không tồn tại hoặc đã bị xóa”, nên không được trích dẫn. Thay vào đó, mục này dẫn lời nhắc lãnh sự của Đại sứ quán Trung Quốc tại Nhật Bản. Liên kết nguồn ở Mục 8, mục 29 hiện đã hỏng, cần được xử lý trong nhiệm vụ chính.

Đã truy cập tất cả các trang vào ngày 2026-10-14 bằng curl (các trang nước ngoài được truy cập qua proxy 127.0.0.1:7890). Đây đều là trang web của cơ quan chính phủ, không phải bài báo, nên quy tắc trích dẫn không yêu cầu lưu trữ trang web.

## 1. Cục Kiểm soát Ma túy, Bộ Y tế, Lao động và Phúc lợi Nhật Bản: Mang thuốc có chứa chất bị kiểm soát qua biên giới

- URL: <https://www.ncd.mhlw.go.jp/en/application2.html>
- “When you enter/leave Japan carrying your medicine containing controlled substances in Japan for your own medical use, you needto get a permission in advance.” (Bản gốc viết liền “needto”.)
- “Some medicines can't be imported/exported to/from Japan, even if these are prescription medicines in your country.”
- “If your medicine is in "Narcotics" and/or "Stimulants' Raw Materials", you need to get a permission before you enter/leave Japan.”
- Ví dụ: “Narcotics:Morphine, Fentanyl, Oxycodone, Codeine, Tapentadol, GHB…”; “Srimulants Raw Materisls:Lisdexamfetamine(Vyvanse, Elvanse...), Pseudoephedrine…”; “Psycotropics (no permission required) : Methylphenidate(Dexmethylphenidate), Zolpidem, Alprazolam, Clonazepam,Diazepam, Buprenorphine …” (giữ nguyên lỗi chính tả như bản gốc).
- Yêu cầu về giấy chứng nhận của bác sĩ: “You need to get a medical certificate from the doctor who prescribed your medicine.” Giấy phải có họ tên và địa chỉ của người dùng thuốc, lý do cụ thể cần dùng thuốc, tên thuốc, liều lượng và hàm lượng, chữ ký bác sĩ, và ngày cấp trong vòng 3 tháng.
- “You should apply at least 14 days prior to your travel.”
- “When you enter/leave Japan, you must carry your medicine with yourself. (You can't send your medicine to/from Japan and you can't also entrust carrying it to other people, such as your family.)”
- Thuốc hướng thần: “If you intend to import / export the psychotropicsequal to or less than the amount indicated in the Table(*3) (excluding injection form), you don't need a certificate written by yourdoctor nor the permission by authorities”. Nếu lượng thuốc vượt quá mức trong bảng, cần có giấy chứng nhận của bác sĩ.
- Các chất bị cấm mang theo: heroin, bột thuốc phiện, methamphetamine và amphetamine, methaqualone, “even if they are prescribed medicines in yourcountry”.

## 2. Danh mục chất bị kiểm soát của Nhật Bản (bản ngày 2024-12-12)

- URL: <https://www.ncd.mhlw.go.jp/dl_data/keitai/cotrolled_substances_list20241212%20.pdf>; có thể trích xuất văn bản bằng pdftotext.
- “Ephedrine, Pseudoephedrine (*Any substances containing 10% or less of ephedrine or pseudoephedrine are excluded.)”, thuộc nhóm SRM (Stimulants' Raw Materials, nguyên liệu sản xuất chất kích thích).
- “Codeine, Ethylmorphine, other morphine ether (*Any substances containing 1% or less of codeine or its salt are excluded.)”. Theo trang hướng dẫn nộp đơn, codeine được xếp vào nhóm thuốc gây nghiện (“Narcotics: … Codeine”); cột phân loại bị lệch trong văn bản trích xuất từ PDF bằng `-layout`, nên loại chất được xác định theo trang hướng dẫn.
- Mục này chỉ ghi ngưỡng “trên 10%” và “trên 1%”. Không tính xem một loại thuốc cảm cụ thể bán ở Trung Quốc có vượt ngưỡng hay không: tỷ lệ được tính theo trọng lượng của toàn bộ chế phẩm, còn hướng dẫn sử dụng thường chỉ ghi số miligam trong mỗi viên, người đọc không thể tự tính được. Vì vậy, ghi chú khuyên người đọc xem bảng thành phần và hỏi bác sĩ.

## 3. Bộ Y tế, Lao động và Phúc lợi Nhật Bản: Số lượng thuốc mang theo để sử dụng cá nhân

- URL trang tiếng Anh: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html>
  - “when you bring medicines for personal use into Japan, you have to apply for Import Confirmation, and receive it before you leave home, and show it to the officer at customs. When you bring medicines for personal use into Japan up to the amount described below, you do not have to apply for Import Confirmation.”
  - “Poison, Deadly poison, Prescription drug : Up to 1 month supply”; “Drug for external use (excluding Poison, Deadly poison, Prescription drug) : Up to 24 per one item”; “Other Drugs, Quasi drugs : Up to 2 month supply”
  - “It is strictly prohibited to import narcotics and Stimulants' Raw Materials into Japan except in the case of prescribed narcotics and Stimulants' Raw Materials for a specific patient bringing them with permission before you enter Japan.”
- URL trang tiếng Nhật: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1.html>
  - “令和2年9月1日以降、薬監証明に代えて輸入確認証を取得していただくことになりました” (Từ ngày 2020-09-01, “Giấy chứng nhận xác nhận nhập khẩu” thay cho “Giấy chứng nhận giám sát nhập khẩu”; mục này dùng tên mới.)
  - “毒薬、劇薬又は処方箋薬 :用法用量からみて 1ヶ月分以内”; “上記以外の医薬品・医薬部外品:用法用量からみて 2ヶ月分以内”
  - “医療用向精神薬(ジアゼパム、トリアゾラム等)の携帯輸入: 1ヶ月分を超える分量又は注射剤を携帯輸入する場合は、事前に輸入確認証を取得する必要があります” (Trong mục, “ジアゼパム、トリアゾラム” được dịch là “diazepam và triazolam”.)
  - “本人が携帯せずに、他の人に持ち込んでもらったり、国際郵便等によって海外から取り寄せることはできません”
- Từ ngày 2025-07-01, về nguyên tắc phải nộp đơn xin xác nhận nhập khẩu trực tuyến (“令和７年７月１日より上記の申請区分についてはオンライン申請が原則となっております”, trên trang “医薬品等輸入確認情報システム”: <https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/index_00021.html>). Mục này không ghi chi tiết đó.

## 4. Lời nhắc lãnh sự của Đại sứ quán Trung Quốc tại Nhật Bản

- URL: <https://jp.china-embassy.gov.cn/jbwzlmnew/lszcnew/LSBHYXZ/LSBHLBZN/201811/t20181113_9475556.htm> (2018-11-13, “Loạt lời nhắc lãnh sự số 93 của Đại sứ quán Trung Quốc tại Nhật Bản”)
- “根据日本法律规定，违法违规携带免税品、药品及其他禁止和限制性商品入境日本，违者将被罚款、拘留甚至判刑，违禁品将被没收。”
- “中国驻日本大使馆提醒来日中国公民遵守日本法律法规，向海关主动、如实申报携带物品，切勿携带违禁品入境。”

## 5. Cơ quan Khoa học Y tế Singapore (HSA): Mang thuốc cá nhân vào Singapore

- URL: <https://www.hsa.gov.sg/travelling-with-medication-and-medical-devices/personal-medications/> (chân trang ghi “last updated on 14 October 2026”). Địa chỉ cũ `/personal-medication` trả về lỗi 404; địa chỉ hiện tại được tìm thấy trong sitemap.xml.
- “You may bring up to 3 months' supply if no approval is needed and the medication is not prohibited. You are required to carry with you a copy of a valid prescription/doctor's letter from your country of residence. Each medication should be in their original container/packaging and also labelled with the patient name, medication name and quantity by the dispensing pharmacy.”
- “Please note that imports of quantities exceeding 3 months' supply are not allowed.”
- “You are not allowed to import or carry personal medications for another person, except for immediate family members for whom the products were prescribed.” Mục này diễn đạt câu đó như sau: “Chỉ được mang thuốc cho người khác nếu đó là thuốc kê đơn cho người thân trực hệ.”
- “Failure to comply will result in your medication being confiscated or enforcement action may be taken.”
- Các mặt hàng bị cấm gồm “Medications in chewing gum form”, cùng những mặt hàng khác.
- “You must apply for approval if you intend to bring personal medications which contain controlled substances.” “Submit your application at least 2 weeks before your arrival in Singapore”
- Danh sách thành phần bị kiểm soát nằm ở Phụ lục A của tài liệu Document Guide được liên kết trên trang; lần này chưa lấy được, nên mục này không nói pseudoephedrine hoặc codeine có cần xin phép ở Singapore hay không.

## 6. Trung Quốc: Mang thuốc qua biên giới

- Luật Hải quan (sửa đổi năm 2021, flk sxx=3, còn hiệu lực), Điều 46: “个人携带进出境的行李物品、邮寄进出境的物品，应当以自用、合理数量为限，并接受海关监管。” <https://flk.npc.gov.cn/detail?id=ff8081817ab22b8a017abd719e0f05c0>
- Quy định về quản lý thuốc gây nghiện và thuốc hướng thần (sửa đổi lần thứ ba ngày 2024-12-06, có hiệu lực từ 2025-01-20, flk sxx=3, còn hiệu lực), Điều 44: “因治疗疾病需要，个人凭医疗机构出具的医疗诊断书、本人身份证明，可以携带单张处方最大用量以内的麻醉药品和第一类精神药品；携带麻醉药品和第一类精神药品出入境的，由海关根据自用、合理的原则放行。” <https://flk.npc.gov.cn/detail?id=ff8081819c230ff2019c2d0fcaed641d>
- Đã tải cả hai văn bản dưới dạng tệp docx qua API flk và đối chiếu nguyên văn.

## Cấp độ bằng chứng và mức lợi ích

- Cấp độ bằng chứng A: Tất cả căn cứ đều là nguyên văn trên trang web của cơ quan chính phủ. Các con số (10%, 1%, 14 ngày, một tháng, hai tháng, 3 tháng và 2 tuần) đều đã được đối chiếu nguyên văn.
- Mức lợi ích “lớn”: Phạm vi là quyền tự do cá nhân. Với việc mang thuốc trái quy định của Nhật Bản, nguyên văn của Đại sứ quán Trung Quốc tại Nhật Bản nêu hậu quả gồm “phạt tiền, tạm giữ, thậm chí bị kết án”, tương ứng với “tránh trách nhiệm hình sự = lớn”. Mức này dựa trên hậu quả nghiêm trọng nhất có thể xảy ra; đa số vi phạm (như mang quá lượng thuốc thông thường) thực tế chỉ dẫn đến tịch thu hoặc phải làm thêm thủ tục, không đến mức bị truy cứu hình sự.
- Nhãn chi phí: Phần lớn mọi người chỉ cần kiểm tra trang web chính thức một lần; tiền=0, thời gian=ít. Người mang thuốc bị kiểm soát phải xin giấy chứng nhận của bác sĩ và nộp đơn trước ít nhất hai tuần; chi phí này đã ghi trong mục chi phí. Nhãn được xác định theo trường hợp của đa số độc giả.
