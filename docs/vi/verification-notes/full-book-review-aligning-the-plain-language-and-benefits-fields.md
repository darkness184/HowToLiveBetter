# Rà soát toàn bộ sách: Căn chỉnh mục diễn giải dễ hiểu với mục lợi ích (2026-09-19)

Lý do bắt đầu rà soát: Một độc giả không hiểu câu “Những lời nói rằng ‘da xanh xao, sợ lạnh’ không phải bịa đặt” trong mục hiến máu ở Phần 6. Anh ấy không biết ai từng nói da xanh xao, trong khi sách thực sự không có nguồn nào nhắc đến “da xanh xao”. Sau đó, độc giả chỉ ra rằng đây là vấn đề phổ biến hơn: “Nhiều độc giả có thói quen chỉ đọc mục diễn giải dễ hiểu, không xem nguồn hay ghi chép xác minh.” Anh ấy đề nghị rà soát toàn bộ sách để tìm những vấn đề tương tự.

## Phương pháp rà soát

Trước tiên đã thực hiện hai lượt quét máy: tìm 19 cụm từ kiểu phản bác trong các mục diễn giải dễ hiểu, và đối chiếu từng nhận định được đặt trong ngoặc kép ở Phần 6 với mục lợi ích. Chỉ phát hiện thêm một vấn đề trong mục tắm nước lạnh, cho thấy quét máy chưa bao phủ đủ. Sau đó, giao cho 6 agent rà soát đối chiếu từng mục song song, bao phủ toàn bộ 32 tệp và 544 mục trong `book/`. Mỗi agent nhận cùng một bộ tiêu chí:

Bốn loại vấn đề cần tìm: **【Số liệu được thêm】** số liệu trong mục diễn giải dễ hiểu không có trong mục lợi ích của chính mục đó; **【Sự thật được thêm】** triệu chứng, hậu quả hoặc khẳng định sự thật trong mục diễn giải dễ hiểu không có căn cứ trong mục lợi ích hay nguồn của mục đó; **【Cơ chế tự suy diễn】** mục diễn giải dễ hiểu giải thích quan hệ nhân quả hoặc cơ chế từ số liệu trong mục lợi ích, trong khi nghiên cứu gốc không đưa ra cách diễn giải đó; **【Không tự đủ nghĩa】** mục diễn giải dễ hiểu nhắc đến một nhận định mà độc giả chưa thấy rồi đánh giá nhận định ấy.

Đồng thời, cung cấp sáu ví dụ **không tính là vấn đề** để tránh báo nhầm: dùng từ khác nhưng cùng ý; diễn giải thuật ngữ chuyên môn theo cách dễ hiểu; chuyển HR/RR thành cách nói đời thường; mạch chuyển ý logic tự đủ nghĩa; nhận định phổ biến rộng rãi hoặc đã giải thích xuất xứ ngay trong mục đó; và lời khuyên hành động ở cuối.

Tổng cộng có 104 chỗ được báo cáo. Kiểm tra ba chỗ (nhóm đối chứng trong mục nước nóng ở Phần 2, phạm vi áp dụng của tiêu chuẩn Bắc Kinh trong mục phân loại cấp cứu ở Phần 24, và thời gian phục vụ của sinh viên y khoa theo diện định hướng ở Phần 31), cả ba đều được xác nhận. Sau đó lần lượt đối chiếu và xử lý từng chỗ theo báo cáo.

## Đã sửa những gì

**Viết ngược hoặc thu hẹp ý (loại quan trọng nhất)**

| Mục | Cách viết ban đầu | Nội dung thực tế trong mục lợi ích |
|---|---|---|
| Phần 31, sinh viên y khoa theo diện định hướng | Đào tạo nội trú: “3 năm này được tính vào thời gian phục vụ” | “Thời gian đào tạo do vi phạm hợp đồng **không** được tính vào thời gian phục vụ”; ý nghĩa hoàn toàn ngược lại |
| Phần 24, phân loại cấp cứu | 10 phút/30 phút/4 giờ là thời hạn áp dụng chung | “Tiêu chuẩn bốn cấp là tiêu chuẩn toàn quốc; **thời gian phản hồi theo tiêu chuẩn Bắc Kinh**” |
| Phần 24, khám chữa bệnh khác tỉnh | Mức hoàn trả “thấp hơn một chút” | “Duy trì **chênh lệch hợp lý**”; nguồn không nói rõ theo hướng nào |
| Phần 9, tin đồn | Có thể bị phạt nếu “tự mình chưa xác minh đã chuyển tiếp” | Yếu tố cấu thành của cả hai mức phạt đều yêu cầu **biết rõ** đó là tin giả |
| Phần 11, khai thác tiền điện tử | “Cũng **sẽ** bị phạt 50.000 đến 500.000 nhân dân tệ” | “**Có thể** bị phạt”; việc phạt tiền là tùy nghi |
| Phần 12, nhập hàng | “**Trực tiếp** bị coi là đã biết” | “**Có thể** bị coi là đã biết” (trừ khi có bằng chứng chứng minh thực sự không biết) |
| Phần 28, rối loạn ăn uống | “Xem riêng từng yếu tố cũng không dự đoán được” | “Sau khi **điều chỉnh theo** chế độ ăn kiêng trước đó và triệu chứng tâm thần” |
| Phần 29, thất nghiệp | “Gần một phần tư chênh lệch được giải thích bởi hút thuốc và uống rượu” | “Trong nhóm nghiên cứu đã kiểm soát hành vi sức khỏe, HR thấp hơn 24%”; đây không phải cùng một đại lượng |
| Phần 23, lao động trẻ em | “Nếu xảy ra chuyện thì thương lượng bồi thường riêng” | Điều 10 của 《禁止使用童工规定》 (*Quy định cấm sử dụng lao động trẻ em*) quy định rõ nghĩa vụ bồi thường theo luật của đơn vị sử dụng lao động |
| Phần 1, nội soi đại tràng | “Thực hiện một lần nội soi đại tràng” làm tỷ lệ giảm xuống 0.98% | “**Được mời** nội soi đại tràng”; NordICC là phân tích theo ý định sàng lọc, tỷ lệ thực tế được sàng lọc khoảng 40% |
| Phần 2, nước nóng | “Đợi hai phút là giảm hơn một nửa” | Nhóm đối chứng là nhóm đợi **ít nhất 4 phút**; không có nhóm đợi hai phút |
| Phần 2, số bước chân | “Từ 7.800 bước trở lên thì gần như đi ngang” | Điểm bắt đầu đi ngang tùy độ tuổi: 6.000–8.000 bước với người từ 60 tuổi trở lên, và 8.000–10.000 bước với người dưới 60 tuổi |

**Xóa các sự thật, cơ chế và khẳng định về tần suất không tìm thấy trong mục lợi ích**: “bị thương nặng trong tai nạn” ở mục thắt dây an toàn; “không cài quai mũ thì cũng như không đội” ở mục mũ bảo hiểm; “hiếm khi gây tử vong” và đau dây thần kinh ở mục zona; “tiểu ra máu thường tự hết”; hồ sơ tìm kiếm và vết phanh trong vụ giết vợ để trục lợi bảo hiểm ở Phần 8; “iPad 2” và số tiền tự bịa “bốn, năm trăm nghìn nhân dân tệ” trong vụ bán thận ở Phần 9; “thường cả hai người cùng chết”, “người can ngăn thường là người cuối cùng bị tính vào” và “xe dễ bị tìm thấy nhất” ở Phần 13; cơ chế cầm máu do đè ép của dị vật ở Phần 13; “da trầy chuyển đen” ở mục loét tì đè tại Phần 17; so sánh dạng uống của vitamin K và nguyên nhân hăm tã ở Phần 20; từ chối bồi thường khi dùng bằng lái xe nước ngoài ở Phần 21; chiếm đoạt lương hưu ở Phần 25; các hạng mục tái khám sau sinh và chi phí nằm viện ở Phần 27; cơ chế tắc mạch của chất làm đầy ở Phần 28; “sẽ chuyển máy”, “chủ động tìm đến” và “kẻ lừa đảo tập trung nhiều nhất” ở Phần 29; “thường kèm buồn nôn, nôn” trong mục xoắn tinh hoàn và “không phải là tập môn thể thao nào” trong mục hoạt động ngoài trời ở Phần 30; khẳng định áp dụng một mức cho mọi khoản vay trực tuyến ở Phần 31; và quy đổi tiền tệ ở Phần 32.

**Bổ sung nguồn thay vì xóa nội dung** (nội dung đúng, chỉ là mục đó chưa ghi nguồn):

- Phần 6, vitamin C: Mức rút ngắn thời gian bệnh 8% và RR 0.48 ở nhóm vận động cường độ cực cao vốn đã có trong ghi chú, cùng thuộc một tổng quan Cochrane, nên đã chuyển vào mục lợi ích.
- Phần 7, trợ cấp thất nghiệp: Bổ sung Điều 48 của 《社会保险法》 (*Luật Bảo hiểm xã hội*) (người đang nhận trợ cấp thất nghiệp tham gia bảo hiểm y tế dành cho người lao động; quỹ bảo hiểm thất nghiệp đóng phí, cá nhân không phải đóng).
- Phần 10, khám sức khỏe trước hôn nhân: Bổ sung Điều 1.053 của 《民法典》 (*Bộ luật Dân sự*) (quyền yêu cầu hủy bỏ phải được thực hiện trong vòng một năm kể từ ngày biết hoặc đáng lẽ phải biết).
- Phần 1, xét nghiệm HIV: Bản gốc ghi “có thể ẩn danh”. Xác minh chỉ tìm thấy căn cứ về **bảo mật** (《全国艾滋病检测工作管理办法》, *Biện pháp quản lý công tác xét nghiệm HIV toàn quốc*, quy định nhân viên không được tiết lộ tên, địa chỉ, kết quả xét nghiệm), không tìm thấy quy định chính thức cho phép xét nghiệm không cần khai tên thật. Bảo mật không đồng nghĩa với ẩn danh, nên tiêu đề và nội dung mục đã đổi thành “bảo mật kết quả”, đồng thời bổ sung văn bản này vào phần nguồn.

**Tiện thể sửa các tham chiếu nội bộ trong Phần 7 bị dẫn sai** (agent phát hiện thêm, không liên quan đến mục diễn giải dễ hiểu): Mục 5 dẫn người cần trợ giúp y tế đến mục 8 (đúng ra là mục 11); mục 8 dẫn trợ giúp pháp lý và hỗ trợ tham gia bảo hiểm đến mục 2 và 8 (mục 8 tự dẫn đến chính nó; đúng ra là mục 3, 10 và 11); mục 11 dẫn giới hạn bốn lần LPR đến mục 13 (đúng ra là mục 16); mục 19 và 21 dẫn bảo hiểm y tế cư dân đến mục 8 (đúng ra là mục 10); mục 22 dẫn trạm cứu trợ đến mục 3 (đúng ra là mục 4). Sau đó đã quét toàn sách để tìm tham chiếu vượt phạm vi (số mục được dẫn lớn hơn tổng số mục trong phần đó), không tìm thấy chỗ nào khác. Những lỗi dẫn nhầm mục nhưng số vẫn nằm trong phạm vi chỉ có thể phát hiện bằng cách kiểm tra thủ công.

## Hai lỗi cùng loại tôi mắc phải khi tự sửa

Nên ghi lại riêng vì những lỗi này cho thấy rất dễ mắc phải:

1. Trong mục mù lòa do thẩm mỹ ở Phần 28, tôi viết lại cơ chế tắc mạch ban đầu thành “Trong 48 ca, sáu phần mười xảy ra ở sống mũi, giữa hai lông mày và trán” — con số “sáu phần mười” là do tôi nhớ mang máng. Số liệu thực tế trong mục lợi ích là 56.3% ở mũi, 27.1% ở giữa hai lông mày, 18.8% ở trán và 14.6% ở rãnh mũi má. Một ca có thể liên quan đến nhiều vị trí, tổng các tỷ lệ vượt 100%, nên không thể gộp thành “sáu phần mười”. Đã sửa thành chép riêng từng số liệu.
2. Trong mục sinh mổ ở Phần 27, tôi đổi câu của WHO “không có bằng chứng cho thấy tỷ lệ tử vong giảm sau khi vượt quá 10%” thành “tỷ lệ tử vong mẹ và trẻ **không còn giảm**”. Thiếu bằng chứng và chứng minh không có hiệu quả là hai chuyện khác nhau. Đã khôi phục cách diễn đạt ban đầu.

**Bài học**: Khi viết lại mục diễn giải dễ hiểu, phải mở mục lợi ích và đối chiếu trực tiếp ngay lúc đó. Không được kể lại theo trí nhớ, dù vừa mới đọc xong.

## Những trường hợp được đánh giá là không cần sửa

Những câu trong mục diễn giải dễ hiểu có nhắc đến nội dung ở phần khác nhưng **ghi rõ tham chiếu sang phần khác** (chẳng hạn mục 20, Phần 3, khi nói về phong bì cảm ơn có ghi “(Phần 24…)”) không bị coi là thêm sự thật. Độc giả sẽ không nhầm đó là kết luận từ nghiên cứu trong mục này. Trường hợp này khác với khẳng định vô căn cứ kiểu “da xanh xao”. Tiêu chí này đã được thêm vào thông lệ đánh giá bên ngoài CLAUDE.md và ghi lại ở đây để tra cứu.

## Đã đồng bộ quy tắc

Trước đây, quy tắc về mục diễn giải dễ hiểu trong CLAUDE.md chỉ cấm “**số liệu**” không có trong mục lợi ích. Phần lớn lỗi phát hiện lần này không phải là số liệu. Quy tắc đã được mở rộng: cũng không được tự thêm triệu chứng, khẳng định sự thật hay diễn giải cơ chế; mục diễn giải dễ hiểu phải tự đủ nghĩa. Cấm cách viết như “‘XX’ không phải bịa đặt” hoặc “‘XX’ là thật” nếu người đọc không thể hiểu khi chưa thấy nhận định được nhắc đến trước đó.
