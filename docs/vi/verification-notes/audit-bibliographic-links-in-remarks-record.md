# Rà soát: Liên kết tài liệu trong phần ghi chú — hồ sơ (2026-09-21)

Nguồn gốc công việc: Người dùng thấy phần ghi chú của Mục 1, Phần 2 (bỏ thuốc lá) trên trang tìm kiếm có cả một chuỗi trích dẫn tiếng Anh và hỏi “这里怎么还有啊，读者都是中国人，你整个一长串这些放着”.

Trước đó cùng ngày đã xử lý hai mục (Mục 41, Phần 2 về làm ca đêm; Mục 26, Phần 6 về bữa sáng). Khi ấy chỉ sửa hai mục có nhiều liên kết nhất, chưa rà soát toàn sách. Lần này đã hoàn tất rà soát.

## Tiêu chí và cách làm

- **Mọi liên kết tài liệu phải nằm trong phần “Nguồn”, không để trong ghi chú.** Ghi chú tối đa giữ một liên kết, và liên kết đó chỉ được trỏ tương đối đến tài liệu dài trong docs/.
- Căn cứ: quy tắc viết dễ hiểu trong CLAUDE.md ghi rõ “**来源栏除外**，文献题录和条款号照原样留着才能核对” — nói cách khác, phần Nguồn là nơi để trích dẫn tiếng Anh. Ghi chú là nội dung tiếng Trung dành cho độc giả Trung Quốc; nhét một chuỗi tên bài và DOI bằng tiếng Anh vào đó vừa khó đọc, vừa không phù hợp.
- Lệnh quét: dùng `grep -c http` quét toàn bộ dòng `- 备注：` trong sách.

## Trước và sau khi xử lý

| | Trước | Sau |
|---|---|---|
| Số mục có liên kết trong ghi chú | 19 mục (trong đó 11 mục có nguyên chuỗi trích dẫn tiếng Anh xen trong tiếng Trung) | **0 mục** |
| Số liên kết tối đa trong một ghi chú | 3 | 0 |
| Tổng số liên kết tài liệu trong sách | 1234 | **1234 (không đổi)** |

Tổng số liên kết không đổi là điều kiện cốt lõi của lần xử lý này: **chuyển trích dẫn từ ghi chú sang phần Nguồn, không xóa chúng**. Khi chuyển vào phần Nguồn, mỗi trích dẫn được thêm một chú thích ngắn bằng tiếng Trung nêu nó làm căn cứ cho ý nào (chẳng hạn “（争议方）”, “（备注里那项高纯度处方鱼油试验）”), để phần Nguồn không biến thành một chuỗi tài liệu mà không rõ dùng vào đâu.

## Danh sách từng mục

Phần 1: Mục 20 (Cochrane về vắc-xin cúm), Mục 28 (PrEP, Fonner 2016), Mục 29 (thời kỳ cửa sổ, trang CDC Quảng Đông).
Phần 2: Mục 1 (khói thuốc thụ động, Oberg 2011), Mục 9 (bằng chứng phản đối về muối ít natri, PURE), Mục 19 (hướng dẫn NutriRECS phản đối về thịt chế biến), Mục 20 (bằng chứng phản đối về rượu, Di Castelnuovo 2006), Mục 34 (bằng chứng phản đối về BMI, Flegal 2013), Mục 41 (hai bài về ung thư do làm ca đêm + ánh sáng, Czeisler; đã xử lý ở đợt trước).
Phần 3: Mục 9 (hai bài bằng chứng phản đối, Grubbs 2018 và Prause & Pfaus 2015).
Phần 5: Mục 17 (bằng chứng phản đối về quỹ chỉ số, Harvey & Liu 2022).
Phần 6: Mục 1 (vitamin tổng hợp, Gaziano 2012), Mục 2 (dầu cá, Bhatt 2019 REDUCE-IT), Mục 26 (ba bài về bữa sáng; đã xử lý ở đợt trước).
Phần 10: Mục 3 (Perilloux & Kurzban 2015), Mục 6 (Dargie 2015).
Phần 20: Mục 12 (thử nghiệm EAT ở trẻ sơ sinh nói chung, Perkin 2016).
Phần 29: Mục 4 (Kristensen 2012), Mục 9 (Stroebe 2007).

## Bổ sung tên bài

Năm trích dẫn ban đầu được ghi tắt trong phần ghi chú (chỉ có tác giả, năm và tạp chí). Khi chuyển sang phần Nguồn, đã bổ sung tên bài. **Không tự nhớ rồi điền tên**; tra từng bài trên Crossref bằng DOI:

| DOI | Tên bài lấy được |
|---|---|
| 10.1097/QAD.0000000000001145 | Effectiveness and safety of oral HIV preexposure prophylaxis for all populations（AIDS, 2016） |
| 10.1001/jama.2012.14641 | Multivitamins in the Prevention of Cancer in Men（JAMA, 2012） |
| 10.1056/NEJMoa1812792 | Cardiovascular Risk Reduction with Icosapent Ethyl for Hypertriglyceridemia（NEJM, 2019） |
| 10.1007/s10508-018-1248-x | Pornography Problems Due to Moral Incongruence: An Integrative Model with a Systematic Review and Meta-Analysis（Arch Sex Behav，**Crossref ghi năm 2018, không phải 2019 như bản gốc; đã sửa thành 2018**） |
| 10.1002/sm2.58 | Viewing Sexual Stimuli Associated with Greater Sexual Responsiveness, Not Erectile Dysfunction（Sexual Medicine, 2015） |

## Kiểm tra

- Số dòng `- 备注：` có chứa http trong toàn sách: **0**.
- Sau khi xóa trích dẫn, đã rà dấu câu; không còn dấu chấm kép, ngoặc trống hoặc ký tự “。” đứng riêng.
- `node tools/check-refs.mjs --check`: cả 454 tham chiếu đều trỏ đúng và có từ khóa neo; tổng số không đổi.
- `sync-stats.ps1`: 600 mục, 404 mục cấp A, 1234 liên kết; cả tám vị trí thống kê đều không đổi.
