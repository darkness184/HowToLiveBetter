# Issue #28: Bổ sung nguồn cho tám mục (2026-09-23)

Nguồn yêu cầu: GitHub issue #28 (dlgrv), đề xuất bổ sung tài liệu gốc cho tám mục được đánh dấu “kinh nghiệm của tác giả”, “cần xác minh” hoặc “TODO”, mỗi mục kèm một trích dẫn và liên kết. Các trích dẫn trong issue chỉ được xem là manh mối; từng mục trong bảng dưới đây đều được tự truy cập nguồn gốc và đối chiếu từng chữ trong đợt này.

## Đối chiếu và xử lý từng mục

| Mục | Nguồn | Đã kiểm tra lại | Ý chính trong nguyên văn | Xử lý |
|---|---|---|---|---|
| Mục 18, phần 13 (điện giật) | <https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html> | Có (curl trả 403; lấy được bằng Chrome không giao diện) | Phần First aid: “Look first. Don't touch. The person may still be in contact with the electrical source.” “Turn off the source of electricity if possible. If not, move the source away from you and the affected person using a non-conducting object made of cardboard, plastic or wood.” “If either has stopped or seems dangerously slow or shallow, begin cardiopulmonary resuscitation (CPR) immediately.” | Chấp nhận |
| Như trên | <https://doi.org/10.7326/0003-4819-145-7-200610030-00011> (Spies & Trohman 2006) | Có (tóm tắt Europe PMC) | “patients successfully resuscitated after cardiopulmonary arrest often have a favorable prognosis” | Chấp nhận |
| Như trên | Moran 1986 JAMA (10.1001/jama.1986.03370160055007) | Không | Europe PMC không có tóm tắt; không thể xác minh nội dung | Không chấp nhận |
| Như trên | ERC 2021 ngừng tim trong tình huống đặc biệt (10.1016/j.resuscitation.2021.02.011) | Có (tóm tắt) | Các nguyên nhân, tình huống và nhóm người đặc biệt được liệt kê trong tóm tắt không có điện giật. Nhận định trong issue rằng “bản 2021 không có chương về điện giật” là đúng. | Xóa khỏi mục nguồn; nội dung trước đây trong mục nguồn nói tài liệu này “có chương về điện giật” là sai |
| Mục 9, phần 20 (không lắc trẻ sơ sinh) | <https://doi.org/10.15585/mmwr.mm6520a1> (MMWR 2016) | Có (tóm tắt) | “During this period, AHT resulted in nearly 2,250 deaths among U.S. resident children aged <5 years” | Chấp nhận |
| Như trên | <https://doi.org/10.1007/s00247-018-4149-1> (tuyên bố đồng thuận Choudhary 2018) | Có (tóm tắt) | “Abusive head trauma (AHT) is the leading cause of fatal head injuries in children younger than 2 years”; nguyên nhân: “multifactorial (shaking, shaking and impact, impact, etc.)”; “subdural hematoma… complex retinal hemorrhages” | Chấp nhận |
| Như trên | Bản được AAP xác nhận (10.1542/peds.2018-1504) | Chưa kiểm tra | Đây là nội dung xác nhận cùng tuyên bố đồng thuận, nên không bổ sung riêng | Không chấp nhận |
| Mục 27, phần 13 (khu vực hẻo lánh) | <https://www.nps.gov/articles/000/desertdrivingsafety.htm> | Có (lấy trực tiếp bằng curl) | “Staying with your car is the most important thing you can do in the event of an emergency. While not often, people have died from exposure trying to walk back to the paved roads.” | Chấp nhận; cấp độ bằng chứng không đổi |
| Mục 15, phần 4 (giới hạn lướt màn hình) | PDF báo cáo lần thứ 56 của CNNIC | Có (trích xuất nguyên văn tiếng Trung bằng pdftotext) | Dòng 821: “截至 2025 年 6 月，我国网民的人均每周上网时长为 30.6 个小时，较 2024 年 12 月提升 1.9 个小时”; dòng 94: “短视频用户规模达 10.68 亿人，占网民整体的 95.1%” | Chấp nhận; xóa TODO |
| Mục 17, phần 5 (quỹ chỉ số) | SPIVA U.S. Scorecard Year-End 2024 | Có (trang chính thức trả 403 và Chrome không giao diện bị từ chối; đối chiếu bản lưu Wayback ngày 2025-05-12) | “65% of all active large-cap U.S. equity funds underperformed the S&P 500, worse than the 60% rate observed in 2023 and slightly above the 64% average annual rate reported over the 24-year history”; “Over the 15-year period ending December 2024, there were no categories in which a majority of active managers outperformed.” | Chấp nhận; xóa TODO. Mục này thiếu số liệu “dài hạn”, nên ngoài mức 65% của một năm được issue dẫn, còn bổ sung mức trung bình 24 năm và kết luận 15 năm |
| Như trên | SPIVA Institutional Scorecard Year-End 2024 PDF | Không dùng | Tài khoản tổ chức và tài khoản wrap; độc giả thông thường không thể mua loại sản phẩm này | Không chấp nhận |
| Mục 2, phần 14 (mật khẩu email) | <https://www.cisa.gov/secure-our-world/use-strong-passwords> | Có (lấy trực tiếp bằng curl) | “Create long, random, unique passwords with a password manager”; “At least 16 characters—longer is stronger!”; “Use a different strong password for each account” | Chấp nhận; cấp độ bằng chứng không đổi |
| Mục 3, phần 14 (mã PIN SIM) | FCC DOC-398483A1 (thông cáo báo chí, 2023-11-15) | Có (pdftotext) | Nội dung nói về việc nhà mạng xác minh danh tính trước khi chuyển số hoặc đổi SIM, nhằm ngăn gian lận đổi SIM “without ever gaining physical control of a consumer's phone” | **Không chấp nhận**. Mục này nhằm vào trường hợp mất điện thoại, SIM bị tháo ra rồi lắp vào máy khác. Đây chính là tình huống người kia đã cầm được SIM vật lý; hai trường hợp không giống nhau |
| Mục 4, phần 14 (mất điện thoại) | <https://www.fcc.gov/consumers/guides/protect-your-mobile-device> | Có (curl trả 403; lấy được bằng Chrome không giao diện) | “Even if you think you may have only lost the device, you should remotely lock it to be safe. If the device was stolen, immediately report the theft to the police, including the make and model, serial and IMEI or MEID or ESN number.” “Immediately report the theft or loss to your service provider.” | Chấp nhận; trình tự các bước vẫn là kinh nghiệm của tác giả và được ghi rõ như vậy trong mục nguồn |

## Xếp cấp độ bằng chứng

**Chỉ hai mục thay đổi cấp độ: mục 18, phần 13 và mục 9, phần 20; cả hai tăng từ C lên B.** Mỗi mục hiện có hướng dẫn chính thức hoặc tuyên bố đồng thuận chuyên môn, cùng một nghiên cứu hỗ trợ, nhưng không mục nào có số liệu có thể quy đổi trực tiếp thành “làm việc này giúp giảm bao nhiêu ca tử vong”; theo tiêu chí của sách, cả hai là B.

Cấp độ của các mục còn lại không đổi. Hướng dẫn thao tác của cơ quan chính thức (NPS, CISA, FCC) không phải nghiên cứu, nên theo cách phân loại thông thường của sách vẫn là C (mục 27, phần 13 từ trước đến nay cũng được xử lý như vậy). Hai mục ở phần 4 và phần 5 chỉ xóa TODO và bổ sung số liệu; cấp độ không đổi.

## Những điểm không làm theo đề xuất trong issue

- Bản dịch không được đưa vào kho lưu trữ này (quy định trong CLAUDE.md). Đợt này chỉ xử lý các đề xuất về nguồn cho bản tiếng Trung.
- Issue đề xuất mở PR trực tiếp. Các chỉnh sửa đã được hoàn tất tại máy trong đợt này nên không cần PR.
