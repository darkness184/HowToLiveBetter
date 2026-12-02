# Quy tắc gắn nhãn nhóm người (issue #122)

Trong issue #122, một độc giả đề nghị lọc các mục theo giai đoạn cuộc đời: người chưa có con có thể tạm thời không xem các mục về trẻ em; người chưa đến 35 tuổi có thể bỏ qua các xét nghiệm chỉ bắt đầu từ tuổi 35. Vì vậy, trang tìm kiếm đã thêm mục “Tình trạng của tôi” ở thanh bên. Độc giả chọn các nhóm phù hợp với mình; những mục chỉ hữu ích cho nhóm khác sẽ được ẩn. Nếu không nhóm nào phù hợp, hãy chọn “Không có mục nào ở trên”. Các mục được gắn nhãn bằng trường `人群=` ở cuối chú thích nhãn chi phí.

## Định dạng

```
<!-- 成本标签: 钱=0 时间=少 毅力=否 收益=大 口径=死亡率 人群=婴幼儿,孩子 -->
```

- Thêm trường này sau `口径=…` và trước ` -->`, phía trước có một dấu cách ASCII. Không sửa dù chỉ một ký tự ở các trường khác.
- Dấu phẩy `,` có nghĩa là “hoặc”: mục sẽ hiện nếu độc giả thuộc bất kỳ nhóm nào trong danh sách.
- Dấu cộng `+` có nghĩa là “và”: `女性+60岁` nghĩa là chỉ hiện mục khi đồng thời đáp ứng cả hai điều kiện. Dùng dấu phẩy và dấu cộng ASCII, không thêm khoảng trắng.
- **Mục không có `人群=` sẽ hiện với tất cả mọi người. Phần lớn các mục không cần trường này.**

## Chỉ được dùng 7 giá trị này, không tự tạo giá trị mới

| Giá trị | Ý nghĩa (như độc giả thấy khi chọn) |
|---|---|
| 怀孕 | Bản thân độc giả hoặc bạn đời đang mang thai, chuẩn bị mang thai, trong vòng một năm sau sinh hoặc đang cho con bú |
| 婴幼儿 | Trong nhà có trẻ dưới 3 tuổi |
| 孩子 | Trong nhà có trẻ từ 3 đến 18 tuổi |
| 老人 | Độc giả cần chăm sóc người lớn tuổi trong gia đình (cha mẹ, ông bà) |
| 35岁 | Độc giả từ 35 tuổi trở lên |
| 60岁 | Độc giả từ 60 tuổi trở lên |
| 女性 | Độc giả là phụ nữ |

Trên trang tìm kiếm, người chọn `60岁` cũng được tự động tính là đã chọn `35岁`.

## Khi nào cần thêm nhãn

Tiêu chí: **Độc giả không thuộc nhóm này sẽ không được lợi gì nếu làm theo lời khuyên ngay lúc này, và cũng không cần biết trước.** Nếu chưa chắc, đừng thêm nhãn. Ẩn nhầm một mục (khiến độc giả bỏ lỡ điều họ cần xem) gây hại hơn nhiều so với việc hiện thêm một mục.

- Thêm nhãn nếu hành động được khuyên chỉ áp dụng cho một nhóm nhất định. Ví dụ: “Từ 35 tuổi trở lên, nếu thừa cân thì đi xét nghiệm đường huyết lúc đói một lần” → `35岁`; “Nếu nhà có trẻ nhỏ, hãy lắp chốt hạn chế mở ở cửa sổ và ban công” → `婴幼儿,孩子`; “Tiêm mũi đầu vắc-xin viêm gan B trong vòng 24 giờ sau sinh” → `婴幼儿,怀孕` (cha mẹ sắp sinh cần biết trước); “Quanh thời kỳ mãn kinh, đến khám phụ khoa để đánh giá liệu pháp hormone cho cơn bốc hỏa và đổ mồ hôi ban đêm” → `女性+35岁`.
- Căn cứ vào tuổi bắt đầu ghi trong phần Lợi ích hoặc tiêu đề của mục: nếu bắt đầu từ tuổi 40, 45 hoặc 50 thì dùng `35岁`; nếu bắt đầu từ tuổi 60 hoặc 65 thì dùng `60岁`. Không thêm nhãn tuổi nếu ngưỡng thấp hơn 35.
- Với lời khuyên liên quan đến người lớn tuổi mà con cái có thể thực hiện để chăm sóc họ, hoặc chính người lớn tuổi có thể tự thực hiện, hãy dùng `老人,60岁`.
- Với mục về trẻ sơ sinh và trẻ nhỏ mà cha mẹ sắp sinh cần biết trước, hãy thêm `怀孕`.
- Với mục áp dụng cho trẻ ở cả hai phía của mốc 3 tuổi (ví dụ: ghế an toàn trên ô tô cho trẻ dưới 4 tuổi), hãy dùng `婴幼儿,孩子`.
- Chỉ thêm `女性` cho lời khuyên liên quan riêng đến sức khỏe phụ nữ (phụ khoa, vú, cổ tử cung hoặc bản thân việc mang thai). Với mục chỉ liên quan đến thai kỳ, chỉ cần `怀孕`, không cần thêm `女性` (bạn đời cũng cần xem).

## Khi nào không thêm nhãn

- Những việc cần cân nhắc trước khi quyết định: có nên kết hôn hay không (Phần 10), có đáng để sinh con hay không (Phần 18). Đây là những phép tính dành cho người chưa bước vào giai đoạn đó, nên không thêm nhãn. Axit folic là trường hợp khác: cần uống khi chuẩn bị mang thai, nên dùng `怀孕`.
- Những việc cần thu xếp trước cho tương lai của bản thân (chỉ định người giám hộ, lập di chúc, lương hưu cá nhân) cũng cần thiết với người trẻ, nên không thêm nhãn.
- Không thêm nhãn cho sơ cứu áp dụng cho mọi người (hồi sinh tim phổi, thủ thuật Heimlich). Với cách sơ cứu chỉ dùng cho trẻ nhỏ (vỗ lưng khi trẻ dưới 1 tuổi bị hóc), dùng `婴幼儿,怀孕`.
- Các tình huống như vấn đề chỉ dành cho nam giới, học sinh, khuyết tật, bệnh mạn tính, thất nghiệp hoặc thành lập công ty **không có giá trị tương ứng**. Không thêm nhãn và không cố gán vào một giá trị khác.
- Về nguyên tắc, không thêm nhãn cho các mục về ranh giới pháp luật (chẳng hạn Phần 9 và 11), trừ khi bản thân mục đó chỉ áp dụng cho một nhóm nhất định (ví dụ: việc cho con làm con nuôi chỉ cha mẹ mới gặp phải, dùng `婴幼儿,孩子,怀孕`).

## Đợt gắn nhãn đầu tiên (2026-10-12)

Sáu tác tử phụ cùng gắn nhãn theo từng phần, sau khi đọc tiêu đề, phần diễn giải dễ hiểu, phần Lợi ích và ghi chú của từng mục. Tổng cộng có 81 mục được gắn nhãn. Khi rà soát, tác vụ chính đã thêm `怀孕` vào mục 10 Phần 1 (ghế an toàn ô tô), vì trẻ cần dùng ghế này trên đường từ bệnh viện về nhà:

- Phần 1, 13 mục: xét nghiệm đường huyết từ tuổi 35, ghế an toàn ô tô cho trẻ, chốt hạn chế mở cửa sổ, tập giữ thăng bằng cho người lớn tuổi, HPV, ung thư vú, ung thư cổ tử cung, ung thư đại trực tràng, zona, bệnh do phế cầu, CT liều thấp, đo mật độ xương và thuốc điều trị loãng xương.
- Phần 2, mục 43 (liệu pháp hormone thời kỳ mãn kinh); Phần 3, mục 25 (đau bụng kinh); Phần 5, mục 9 và 10 (hoàn tiền khi trẻ mua hàng và dạy trẻ tránh lừa đảo); Phần 9, mục 20 (cho con làm con nuôi hợp pháp).
- Phần 13, mục 10 (tụ máu dưới màng cứng mạn tính ở người lớn tuổi), và mục 43, 44 (trẻ nhỏ bị hóc và hồi sinh tim phổi cho trẻ nhỏ).
- Phần 17, mục 3–6, 9 và 10; toàn bộ 14 mục Phần 20; toàn bộ 17 mục Phần 27; toàn bộ 18 mục Phần 30.
- Phần 33, mục 8 và 14 (hỗ trợ phục hồi chức năng cho trẻ khuyết tật và nhập học); Phần 34, mục 2, 4 và 5 (thuốc hạ sốt cho trẻ, thuốc cảm phối hợp cho trẻ dưới 2 tuổi và ibuprofen sau tuần thai thứ 20).

Các trường hợp ranh giới đã cân nhắc nhưng không thêm nhãn (nếu chưa chắc thì không thêm):

- Phần 1, mục 20, vắc-xin cúm: bằng chứng cấp A áp dụng cho người mắc bệnh tim mạch, không phụ thuộc tuổi; bệnh mạn tính không có giá trị tương ứng.
- Phần 17, mục 1 và 2, chỉ định người giám hộ và di chúc: việc sắp xếp cho tương lai của bản thân. Mục 7, bảo hiểm chăm sóc dài hạn, không có ngưỡng tuổi. Mục 8, loét do tì đè, áp dụng cho người nằm liệt giường, không nhất thiết là người lớn tuổi.
- Toàn bộ Phần 18: đây là những điều cần tính toán trước khi quyết định có sinh con hay không.
- Phần 23, mục 1–6 (người dưới 16 tuổi có được đi làm không, nên đi học hay đi làm): độc giả có thể chính là đứa trẻ đó; gắn nhãn `孩子` sẽ khiến mục bị ẩn với họ.
- Phần 29, mục 7 (nói với trẻ sau khi cha hoặc mẹ qua đời): người làm việc này thường là ông bà hoặc họ hàng tiếp nhận việc chăm sóc trẻ, họ có thể không chọn `孩子`.
- Phần 34, mục 3 (nhóm có nguy cơ xuất huyết dạ dày cao khi dùng ibuprofen): tuổi từ 60 chỉ là một trong nhiều điều kiện thay thế.
- Phần 13, mục 42 (sau khi bị xâm hại tình dục) và Phần 8, mục 43 (bạo lực gia đình): nạn nhân không nhất thiết là phụ nữ.
- Phần 30, mục 6, 9 và 12 (hậu quả của cận thị, sản phẩm tuyên bố chữa khỏi cận thị và khám giãn đồng tử) đã được gắn `孩子`, nhưng người trưởng thành bị cận thị cũng có thể muốn xem. Đây là ba trường hợp ranh giới nhất; nếu độc giả phản đối thì bỏ nhãn.
