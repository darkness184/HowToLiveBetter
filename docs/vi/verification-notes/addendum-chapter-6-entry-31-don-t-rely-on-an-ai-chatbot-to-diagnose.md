# Bổ sung: Mục 31 phần 6 — Đừng tự dựa vào chatbot AI để đánh giá bệnh tình hoặc vấn đề pháp lý

2026-10-09, issue #103, “Khi nào không thể tin AI?”. Độc giả muốn sách giải đáp ba điều: vì sao mô hình ngôn ngữ lớn tạo ra thông tin bịa đặt, cách kiểm chứng câu trả lời bằng nguồn bên ngoài và vì sao không nên mù quáng tin câu trả lời chuyên môn của AI trước các quyết định lớn. Đã cân nhắc bốn câu hỏi: độc giả thông thường hiện hay hỏi AI về sức khỏe và pháp lý; câu trả lời của AI nghe rất chắc chắn nên nhiều người không nghĩ đến việc kiểm tra; các mục AI hiện có trong sách chỉ nói về dịch vụ trung chuyển (mục 19 phần 11 và mục 10 phần 14), ảnh do AI tạo (mục 1 phần 9) và việc đăng ký dịch vụ (mục 17 phần 11), chưa nói có nên tin câu trả lời của AI hay không; nguồn là thử nghiệm ngẫu nhiên có bình duyệt và tạp chí luật. Người dùng quyết định đưa vào danh sách mặt trái phần 6.

Theo quy tắc của sách, không trình bày dài về cơ chế (ý 1 trong issue); chỉ ghi một câu trong ghi chú.

## 1. Thử nghiệm ngẫu nhiên về người bình thường dùng AI để đánh giá tình trạng sức khỏe
- Trích dẫn: Bean AM và cộng sự (2026). Nature Medicine 32(2):609-615. <https://doi.org/10.1038/s41591-025-04074-y> (PMID 41663592, PMC12920132); lấy XML toàn văn qua REST API của Europe PMC. Đối chiếu tập, số và trang với Crossref.
- Tóm tắt nguyên văn: “We tested whether LLMs can assist members of the public in identifying underlying conditions and choosing a course of action (disposition) in ten medical scenarios in a controlled study with 1,298 participants. Participants were randomly assigned to receive assistance from an LLM (GPT-4o, Llama 3, Command R+) or a source of their choice (control). Tested alone, LLMs complete the scenarios accurately, correctly identifying conditions in 94.9% of cases and disposition in 56.3% on average. However, participants using the same LLMs identified relevant conditions in fewer than 34.5% of cases and disposition in fewer than 44.2%, both no better than the control group.”
- Nội dung chính nguyên văn: “Participants in the control group had 1.76 (95% CI = 1.45–2.13) times higher odds of identifying a relevant condition than the aggregate of the participants using LLMs. They were also 1.57 (95% CI = 1.28–1.92) times more likely to identify conditions from the more serious 'red flag' list.”
- Nội dung chính nguyên văn: “Participants using LLMs did not have statistically significant differences in disposition accuracy from the control group”
- Nhóm đối chứng dùng gì: “Post-treatment surveys indicated that most participants used a search engine or went directly to trusted websites, most often the NHS website”
- Nguyên nhân thất bại: “with both users providing LLMs with incomplete information and LLMs suggesting correct answers but not effectively conveying this information to the users”; “Despite these correct suggestions appearing in the conversations, users did not consistently include them in the final responses”
- Mỗi người làm hai tình huống: “We assigned each participant two scenarios to complete consecutively.” Mẫu được phân tầng theo cơ cấu dân số Vương quốc Anh: “stratified to reflect the demographics of the UK”.
- “Điểm của AI khi tự làm bài không dự đoán được hiệu quả khi người bình thường dùng AI”: “Standard benchmarks for medical knowledge and simulated patient interactions do not predict the failures we find with human participants.”

## 2. Mô hình ngôn ngữ lớn phổ thông trả lời câu hỏi pháp lý
- Trích dẫn: Dahl M, Magesh V, Suzgun M, Ho DE (2024). Journal of Legal Analysis 16(1):64-93. <https://doi.org/10.1093/jla/laae003>; lấy tóm tắt qua Crossref.
- Tóm tắt nguyên văn: “Using OpenAI's ChatGPT 4 and other public models, we show that LLMs hallucinate at least 58% of the time, struggle to predict their own hallucinations, and often uncritically accept users' incorrect legal assumptions.” Định nghĩa thông tin bịa đặt: “textual output that is not consistent with legal facts”.
- Tóm tắt bản arXiv của cùng bài báo (<https://arxiv.org/abs/2401.01301>, lấy qua API arXiv) ghi rõ phạm vi câu hỏi và số liệu của từng mô hình: “legal hallucinations are alarmingly prevalent, occurring between 58% of the time with ChatGPT 4 and 88% with Llama 2, when these models are asked specific, verifiable questions about random federal court cases”. Các ý trong mục “hỏi về án của tòa liên bang Hoa Kỳ” và “Llama 2 lên đến 88%” dựa trên câu này. Chưa kiểm tra riêng cơ quan công tác của từng tác giả; mục chỉ ghi “một nhóm nghiên cứu Hoa Kỳ”.

## 3. Công cụ AI chuyên dùng cho công việc pháp lý
- Trích dẫn: Magesh V và cộng sự (2025). Journal of Empirical Legal Studies 22(2):216-242. <https://doi.org/10.1111/jels.12413>; lấy tóm tắt qua Crossref.
- Tóm tắt nguyên văn: “the AI research tools made by LexisNexis (Lexis+ AI) and Thomson Reuters (Westlaw AI-Assisted Research and Ask Practical Law AI) each hallucinate between 17% and 33% of the time”; “certain legal research providers have touted methods such as retrieval-augmented generation (RAG) as "eliminating" or "avoid[ing]" hallucinations”

## 4. Nguyên nhân tạo thông tin bịa đặt (chỉ ghi trong chú thích)
- Trích dẫn: Kalai AT, Nachum O, Vempala SS, Zhang E (2025). Why Language Models Hallucinate. arXiv:2509.04664, lấy qua API arXiv. Trang tiếng Trung của OpenAI mà issue đính kèm nói về bài này. Bài chưa qua bình duyệt nên chỉ nhắc một câu trong chú thích, không đưa vào mục lợi ích.
- Tóm tắt nguyên văn: “We argue that language models hallucinate because the training and evaluation procedures reward guessing over acknowledging uncertainty”; “language models are optimized to be good test-takers, and guessing when uncertain improves test performance”

## 5. Bằng chứng ngược chiều
- Trích dẫn: Ayers JW và cộng sự (2023). JAMA Internal Medicine 183(6):589. <https://doi.org/10.1001/jamainternmed.2023.1838>; lấy tóm tắt qua Europe PMC.
- Tóm tắt nguyên văn: “a public and nonidentifiable database of questions from a public social media forum (Reddit's r/AskDocs) was used to randomly draw 195 exchanges”; “evaluators preferred chatbot responses to physician responses in 78.6% (95% CI, 75.0%-81.8%) of the 585 evaluations”
- Nghiên cứu đánh giá chất lượng câu trả lời và sự đồng cảm, không xem người hỏi cuối cùng có đánh giá đúng hay không, nên không mâu thuẫn với Bean 2026. Ghi chú đã nêu rõ điểm này.

## Không đưa vào

- Mata v. Avianca (luật sư Hoa Kỳ bị phạt vì dùng ChatGPT bịa án lệ): API tìm kiếm CourtListener không tìm được ý kiến của tòa; không lấy được văn bản gốc nên không viết.
- Đợt này không tìm số liệu chính thức hoặc bản án về việc người bình thường ở Trung Quốc hỏi AI về sức khỏe hay pháp luật rồi nhận câu trả lời sai.
- Lợi ích xếp nhỏ: kết quả của Bean 2026 là người tham gia có nhận ra bệnh liên quan hay không, đây là chỉ số trung gian; không có số liệu tử vong hoặc nhập viện.
