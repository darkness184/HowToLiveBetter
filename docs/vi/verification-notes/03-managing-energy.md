# Hồ sơ xác minh nguồn, Mục 3

Ghi chú: Hầu hết trang của nhà xuất bản (APA psycnet, Elsevier, SAGE, PNAS, Springer, PubMed) trả về lỗi 403 / CAPTCHA / chỉ hiện thông báo yêu cầu cookie khi dùng WebFetch trên máy này. Vì vậy, quy trình xác minh là: trước tiên dùng <https://doi.org/>... để xác nhận DOI tồn tại và xem đích chuyển hướng (xác nhận nhà xuất bản và tạp chí), sau đó dùng Europe PMC REST API / Crossref API / OpenAlex API / trang toàn văn PMC / PDF chính thức của tác giả hoặc trường đại học để lấy tiêu đề, tác giả, năm và nguyên văn tóm tắt. Mỗi mục liệt kê URL đã thực sự mở và vị trí trong nguồn của các con số được trích dẫn.

## Mục 1

- <https://doi.org/10.1037/xhp0000100> → chuyển hướng 302 tới doi.apa.org; DOI tồn tại; trang psycnet trả về 403
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1037/xhp0000100&format=json&resultType=core> → Đã xác nhận: Stothart C, Mitchum A, Yehnert C (2015) The attentional cost of receiving a cell phone notification. J Exp Psychol Hum Percept Perform
  - Nguyên văn tóm tắt: "cellular phone notifications alone significantly disrupted performance on an attention-demanding task, even when participants did not directly interact with a mobile device during the task. The magnitude of observed distraction effects was comparable in magnitude to those seen when users actively used a mobile phone, either for voice calls or text messaging."
- <https://doi.org/10.1086/691462> → chuyển hướng 302 tới journals.uchicago.edu; DOI tồn tại; trang nhà xuất bản trả về 403
- <https://api.crossref.org/works/10.1086/691462> → Đã xác nhận: Ward AF, Duke K, Gneezy A, Bos MW (2017) Brain Drain: The Mere Presence of One's Own Smartphone Reduces Available Cognitive Capacity. J Assoc Consum Res 2(2):140-154
- <https://api.openalex.org/works/doi:10.1086/691462> → Nguyên văn tóm tắt: "Results from two experiments indicate that even when people are successful at maintaining sustained attention—as when avoiding the temptation to check their phones—the mere presence of these devices reduces available cognitive capacity. Moreover, these costs are highest for those in smartphone dependence."
  - Ba điều kiện "trên bàn / trong túi / ở phòng khác" và hai chỉ số "trí nhớ làm việc / trí thông minh linh hoạt" là những chi tiết tôi nhớ từ bài báo. Tóm tắt không xác nhận nguyên văn các chi tiết này (tóm tắt chỉ nói "two experiments" và "available cognitive capacity"), còn toàn văn không mở được. Tôi đã xóa chúng khỏi mục này, chỉ giữ lại nội dung được tóm tắt hỗ trợ.

## Mục 2

- <https://doi.org/10.1038/s41598-017-03171-4> → chuyển hướng 302 tới nature.com; DOI tồn tại; trang Nature yêu cầu xác thực để tiếp tục
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1038/s41598-017-03171-4&format=json&resultType=core> → Đã xác nhận: Phillips AJK, Clerx WM, O'Brien CS, Sano A, Barger LK, Picard RW, Lockley SW, Klerman EB, Czeisler CA (2017) Irregular sleep/wake patterns are associated with poorer academic performance and delayed circadian and sleep/wake timing. Sci Rep
  - Nguyên văn tóm tắt: "We studied 61 undergraduates for 30 days ... DLMO occurred later (00:08 ± 1:54 vs. 21:32 ± 1:48; p < 0.003); the daily sleep propensity rhythm peaked later (06:33 ± 0:19 vs. 04:45 ± 0:11; p < 0.005) ... A positive correlation (r = 0.37; p < 0.004) between academic performance and SRI was observed ... Irregular vs. Regular group differences in circadian timing were likely primarily due to their different patterns of light exposure."
  - "Khoảng 2,5 giờ" và "khoảng 1,8 giờ" là các ước tính tôi tính từ chênh lệch thời gian nêu trên.

## Mục 3

- <https://doi.org/10.1093/sleep/26.2.117> → chuyển hướng 302 tới academic.oup.com, sau đó mở thành công <https://academic.oup.com/sleep/article-lookup/doi/10.1093/sleep/26.2.117>
  - Đã xác nhận: Van Dongen HPA, Maislin G, Mullington JM, Dinges DF (2003) The Cumulative Cost of Additional Wakefulness: Dose-Response Effects on Neurobehavioral Functions and Sleep Physiology From Chronic Sleep Restriction and Total Sleep Deprivation. Sleep 26(2):117-126
  - Nguyên văn tóm tắt (trang OUP và Europe PMC thống nhất): "A total of n = 48 healthy adults (ages 21-38)"; "Chronic restriction of sleep periods to 4 h or 6 h per night over 14 consecutive days resulted in significant cumulative, dose-dependent deficits in cognitive performance on all tasks"; "chronic restriction of sleep to 6 h or less per night produced cognitive performance deficits equivalent to up to 2 nights of total sleep deprivation"; "Subjective sleepiness ratings showed an acute response to sleep restriction but only small further increases on subsequent days, and did not significantly differentiate the 6 h and 4 h conditions."
- <https://doi.org/10.1037/a0018883> → chuyển hướng 302 tới doi.apa.org; DOI tồn tại
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1037/a0018883&format=json&resultType=core> → Đã xác nhận: Lim J, Dinges DF (2010) A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. Psychol Bull
  - Nguyên văn tóm tắt: "short-term (<48 hr) total sleep deprivation"; "70 articles containing 147 cognitive tests"; "lapses in simple attention: g = -0.776, 95% CI [-0.96, -0.60], p < .001"; "reasoning accuracy: g = -0.125, 95% CI [-0.27, 0.02]"

## Mục 4

- <https://doi.org/10.5664/jcsm.3170> → chuyển hướng 302; DOI tồn tại; jcsm.aasm.org báo lỗi chứng chỉ; Springer yêu cầu xác thực
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.5664/jcsm.3170&format=json&resultType=core> → Đã xác nhận: Drake C, Roehrs T, Shambroom J, Roth T (2013) Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med; PMID 24235903, PMCID PMC3805807
- <https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807/> → Mở toàn văn thành công
  - Nguyên văn trong bài: "For TST, reductions in duration relative to placebo were significant at each of the caffeine administration time points, reducing TST between 1.1 to 1.2 hours."; "Caffeine administered 6 h prior to bedtime reduced total sleep time by 41 min, which approached significance (p = 0.08)." (nhật ký); "only the objective measure detected differences when caffeine was taken 6 hours prior to bedtime"
- <https://doi.org/10.1016/j.smrv.2023.101764> → chuyển hướng 302 tới linkinghub.elsevier.com; DOI tồn tại
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1016/j.smrv.2023.101764&format=json&resultType=core> → Đã xác nhận: Gardiner C, Weakley J, Burke LM, Roach GD, Sargent C, Maniar N, Townshend A, Halson SL (2023) The effect of caffeine on subsequent sleep: A systematic review and meta-analysis. Sleep Med Rev
  - Nguyên văn tóm tắt: "Caffeine consumption reduced total sleep time by 45 min and sleep efficiency by 7%"; "coffee (107 mg per 250 mL) should be consumed at least 8.8 h prior to bedtime"

## Mục 5

- <https://doi.org/10.1016/j.chb.2014.11.005> → chuyển hướng 302 tới linkinghub.elsevier.com; DOI tồn tại; ScienceDirect trả về 403
- <https://api.crossref.org/works/10.1016/j.chb.2014.11.005> → Đã xác nhận: Kushlev K, Dunn EW (2015) Checking email less frequently reduces stress. Comput Hum Behav 43:220-228
- <https://dunn.psych.ubc.ca/wp-content/uploads/2010/11/kushlev-dunn-email-and-stress-in-press1.pdf> (bản PDF bài đã được chấp nhận đăng, trên trang chính thức của phòng thí nghiệm của tác giả; trích xuất cục bộ bằng pdftotext)
  - Nguyên văn tóm tắt: "During one week, 124 adults were randomly assigned to limit checking their email to three times a day; during the other week, participants could check their email an unlimited number of times per day."
  - Nguyên văn trong bài: "participants felt less daily stress in the limited as compared to the unlimited email condition, F(1, 121) = 4.18, p = .04, Cohen's d = .37"; "the average number of times people reported checking their email on a normal day at work was 15.48 at baseline (SD = 8.69)"; "there were no significant differences between conditions in how many emails people received (Mlimited = 16.64 vs. Munlimited = 16.04 ...) or responded to"

## Mục 6

- <https://doi.org/10.1037/a0030986> → chuyển hướng 302 tới doi.apa.org; DOI tồn tại
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1037/a0030986&format=json&resultType=core> → Đã xác nhận: Altmann EM, Trafton JG, Hambrick DZ (2014) Momentary interruptions can derail the train of thought. J Exp Psychol Gen
  - Nguyên văn tóm tắt: "Interruptions averaging 4.4 s long tripled the rate of sequence errors on post-interruption trials relative to baseline trials. Interruptions averaging 2.8 s long--about the time to perform a step in the interrupted task--doubled the rate of sequence errors."
- <https://www.ics.uci.edu/~gmark/CHI2005.pdf> (PDF trên trang chính thức của tác giả tại UCI; trích xuất cục bộ bằng pdftotext)
  - Nguyên văn tóm tắt: "detailed observation of 24 information workers"; "57% of their working spheres are interrupted"; trong bài: "11 min. 4 sec." (thời gian trung bình làm một chủ đề công việc trọng tâm/ngoại vi trước khi chuyển việc); "When people did resume work on the same day, it took an average length of time of 25 min. 26 sec (sd=54 min. 48 sec.) ... before resuming work, our informants worked in an average of 2.26 (sd=2.79) working spheres."
  - Xác minh DOI: DOI tôi ghi ban đầu là 10.1145/1054972.1054989, qua OpenAlex xác nhận thuộc về một bài khác (Marshall & Bly). Tôi đã sửa lại. <https://api.crossref.org/works/10.1145/1054972.1055017> và <https://api.openalex.org/works/doi:10.1145/1054972.1055017> đều xác nhận Mark, Gonzalez, Harris (2005) No task left behind? Examining the nature of fragmented work. CHI 2005 pp.321-330
- <https://www.ics.uci.edu/~gmark/chi08-mark.pdf> (PDF chính thức của tác giả; đã trích xuất)
  - Nguyên văn tóm tắt: "people completed interrupted tasks in less time with no difference in quality ... but this comes at a price: experiencing more stress, higher frustration, time pressure and effort."; trong bài: "Forty-eight subjects participated."
  - <https://api.crossref.org/works/10.1145/1357054.1357072> → Đã xác nhận: Mark G, Gudith D, Klocke U (2008) The cost of interrupted work: more speed and stress. CHI 2008 pp.107-110
  - Ghi chú "khoảng một nửa số lần gián đoạn do chính người tham gia gây ra" dựa trên trí nhớ của tôi về bài báo, không được đối chiếu nguyên văn trong văn bản đã trích xuất. Tôi đã xóa ghi chú này khỏi mục.

## Mục 7

- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE:%22Task%20switching%22%20AND%20AUTH:Monsell%20AND%20PUB_YEAR:2003&format=json&resultType=core> → Đã xác nhận: Monsell S (2003) Task switching. Trends Cogn Sci; DOI 10.1016/s1364-6613(03)00028-7; PMID 12639695
  - Nguyên văn tóm tắt: "Subjects' responses are substantially slower and, usually, more error-prone immediately after a task switch."
  - Ghi chú: Tìm trực tiếp trên Europe PMC bằng DOI cho kết quả 0 bài (do lỗi mã hóa dấu ngoặc); tìm theo tiêu đề và tác giả thì thấy.
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.0903620106&format=json&resultType=core> → Đã xác nhận: Ophir E, Nass C, Wagner AD (2009) Cognitive control in media multitaskers. PNAS
  - Nguyên văn tóm tắt: "heavy media multitaskers are more susceptible to interference from irrelevant environmental stimuli and from irrelevant representations in memory ... heavy media multitaskers performed worse on a test of task-switching ability"
  - Ghi chú: DOI này được xác nhận trong cơ sở dữ liệu của Europe PMC, nhưng không được mở trực tiếp qua doi.org.
- Một lần kiểm tra riêng <https://api.crossref.org/works/10.1037/0096-1523.27.4.763> xác nhận bài của Rubinstein, Meyer & Evans (2001) tồn tại, nhưng không lấy được tóm tắt nên cuối cùng không trích dẫn trong mục.

## Mục 8

- <https://doi.org/10.1073/pnas.1418490112> → chuyển hướng 302 tới pnas.org; DOI tồn tại; pnas.org trả về 403
- Tra cứu Europe PMC xác nhận: Chang AM, Aeschbach D, Duffy JF, Czeisler CA (2015) Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. PNAS; PMCID PMC4313820
- <https://pmc.ncbi.nlm.nih.gov/articles/PMC4313820/> → Mở toàn văn thành công
  - Nguyên văn trong bài: "took longer to fall asleep ... 25.65 ± 18.78 min vs. 15.75 ± 13.09 min"; "suppressed evening levels of melatonin by 55.12 ± 20.12%"; "Dim light melatonin onset was >1.5 h later on the day following the LE-eBook condition (22:31 ± 0:42) than in the print-book condition (21:01 ± 0:49)"; "feeling sleepier the morning after reading an LE-eBook ... it took them hours longer to fully wake up"
  - Ghi chú "độ sáng tối đa" và "đọc liên tục nhiều giờ" dựa trên trí nhớ của tôi về thiết kế thí nghiệm, không được xác minh nguyên văn. Tôi đã xóa chúng khỏi ghi chú của mục.

## Mục 9

- <https://doi.org/10.1093/sleep/29.6.831> → chuyển hướng 302, sau đó mở thành công <https://academic.oup.com/sleep/article-lookup/doi/10.1093/sleep/29.6.831>
  - Đã xác nhận: Brooks A, Lack L (2006) A Brief Afternoon Nap Following Nocturnal Sleep Restriction: Which Nap Duration is Most Recuperative? Sleep 29(6):831-840
  - Nguyên văn tóm tắt: "The 5-minute nap produced few benefits in comparison with the no-nap control."; "The 10-minute nap produced immediate improvements in all outcome measures (including sleep latency, subjective sleepiness, fatigue, vigor, and cognitive performance), with some of these benefits maintained for as long as 155 minutes."; với giấc ngủ 20 phút: cải thiện xuất hiện 35 phút sau khi ngủ và kéo dài đến 125 phút; "The 30-minute nap produced a period of impaired alertness and performance immediately after napping, indicative of sleep inertia, followed by improvements lasting up to 155 minutes after the nap."

## Mục 10

- <https://doi.org/10.1016/j.jenvp.2011.07.002> → chuyển hướng 302 tới linkinghub.elsevier.com; DOI tồn tại; ScienceDirect trả về 403; PubMed không có bài này (tạp chí không thuộc MEDLINE)
- <https://api.crossref.org/works/10.1016/j.jenvp.2011.07.002> → Đã xác nhận: Jahncke H, Hygge S, Halin N, Green AM, Dimberg K (2011) Open-plan office noise: Cognitive performance and restoration. J Environ Psychol 31(4):373-382
- <http://hig.diva-portal.org/smash/record.jsf?pid=diva2%3A434794&dswid=2269> (bản ghi trong kho lưu trữ chính thức của Đại học Gävle) → mở thành công; tiêu đề/tác giả/tạp chí/DOI khớp
  - Nguyên văn tóm tắt: "The background sound level increased by 12 dB, from 39 to 51 dB LAeq."; "Decreased word memory performance, increased fatigue and motivational deficits when the background sound level increased."; "A break with a nature movie with corresponding sound increased energy ratings compared to just listening to river sounds or office noise."
  - N = 47 và mỗi buổi làm việc kéo dài 2 giờ lấy từ đoạn trích tóm tắt do WebSearch trả về; tôi không thấy nguyên văn các chi tiết này trên trang diva nên đã xóa khỏi mục.

## Mục 11

- <https://doi.org/10.1111/ecoj.12166> → chuyển hướng 302 tới academic.oup.com/ej/article/125/589/2052-2076/5078088; DOI tồn tại; trang OUP chỉ hiển thị thanh điều hướng
- <https://api.crossref.org/works/10.1111/ecoj.12166> → Đã xác nhận: Pencavel J (2015) The Productivity of Working Hours. The Economic Journal 125(589):2052-2076
- <https://api.semanticscholar.org/graph/v1/paper/DOI:10.1111/ecoj.12166> → Nguyên văn tóm tắt: "below an hours threshold, output is proportional to hours; above a threshold, output rises at a decreasing rate as hours increase."
- <https://docs.iza.org/dp8129.pdf> (IZA DP No. 8129, bản working paper của cùng nghiên cứu, trên trang chính thức của tổ chức; trích xuất cục bộ bằng pdftotext)
  - Nguyên văn trong bài: "below 49 weekly hours, variations in output are proportional to variations in hours; for those observations corresponding to 49 or more hours, output rises with hours at a decreasing rate and a maximum of output occurs at about 63 hours. Output at 70 hours differs little from output at 56 hours"; phần kết luận: "The working week threshold for the munition workers considered in this paper was at 48 hours, but for other workers it may be more or less."
  - Ghi chú: Phân tích chính dùng 49 giờ làm mốc, còn phần kết luận ghi 48 giờ; mục này dùng 49. Các con số được đối chiếu với bản working paper vì không mở được bản chính thức trên tạp chí.

## Mục 12

- <https://doi.org/10.1111/j.1745-6924.2008.00088.x> → chuyển hướng 302 tới journals.sagepub.com; DOI tồn tại; trang SAGE trả về 403
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1111/j.1745-6924.2008.00088.x&format=json&resultType=core> → Đã xác nhận: Nolen-Hoeksema S, Wisco BE, Lyubomirsky S (2008) Rethinking Rumination. Perspect Psychol Sci
  - Nguyên văn tóm tắt: "rumination exacerbates depression, enhances negative thinking, impairs problem solving, interferes with instrumental behavior, and erodes social support"; bài còn đề cập "anxiety, binge eating, binge drinking, and self-harm".

## Mục 13

- <https://api.crossref.org/works/10.1037/0022-3514.46.5.1097> → Đã xác nhận: Rook KS (1984) The negative side of social interaction: Impact on psychological well-being. J Pers Soc Psychol 46(5):1097-1108
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE:%22The%20negative%20side%20of%20social%20interaction%22%20AND%20AUTH:Rook&format=json&resultType=core> → PMID 6737206, DOI 10.1037//0022-3514.46.5.1097
  - Nguyên văn tóm tắt: "negative social outcomes were more consistently and more strongly related to well-being than were positive social outcomes"; mẫu nghiên cứu gồm 120 phụ nữ góa chồng từ 60 đến 89 tuổi
- Ghi chú: Bản thân <https://doi.org/10.1037/0022-3514.46.5.1097> chưa được mở trực tiếp (các DOI APA cũ cùng loại đều chuyển tới psycnet, nơi trả về 403), nhưng cả Crossref và Europe PMC đều độc lập ghi nhận DOI này.

## Mục 14

- <https://api.crossref.org/works/10.1037/0022-3514.74.5.1252> → Đã xác nhận: Baumeister RF, Bratslavsky E, Muraven M, Tice DM (1998) Ego depletion: Is the active self a limited resource? J Pers Soc Psychol 74:1252-1265
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE:%22Ego%20depletion%3A%20is%20the%20active%20self%20a%20limited%20resource%22&format=json&resultType=core> → PMID 9599441; nguyên văn tóm tắt: "Choice, active response, self-regulation, and other volition may all draw on a common inner resource."
- <https://doi.org/10.1177/1745691616652873> → chuyển hướng 302 tới SAGE; DOI tồn tại; SAGE trả về 403
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1177/1745691616652873&format=json&resultType=core> → Đã xác nhận: Hagger MS, Chatzisarantis NLD, Alberts H, et al. (2016) A Multilab Preregistered Replication of the Ego-Depletion Effect. Perspect Psychol Sci
  - Nguyên văn tóm tắt: 23 phòng thí nghiệm, 2141 người tham gia; "the size of the ego-depletion effect was small with 95% confidence intervals (CIs) that encompassed zero (d = 0.04, 95% CI [-0.07, 0.15]"
- <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1177/0956797621989733&format=json&resultType=core> → Đã xác nhận: Vohs KD, Schmeichel BJ, Lohmann S, et al. (2021) A Multisite Preregistered Paradigmatic Test of the Ego-Depletion Effect. Psychol Sci
  - Nguyên văn tóm tắt: "preregistered multilaboratory project (k = 36; N = 3,531) ... Confirmatory tests found a nonsignificant result (d = 0.06)"
  - Ghi chú: DOI này được xác nhận trong cơ sở dữ liệu Europe PMC, nhưng không được mở trực tiếp qua doi.org.

## Tổng hợp các nội dung chưa xác nhận

- Bản nháp ban đầu của Mục 1 ghi "trên bàn / trong túi / ở phòng khác" và "trí nhớ làm việc và trí thông minh linh hoạt". Vì không thể xác nhận nguyên văn trong nguồn có thể truy cập, tôi đã xóa chúng khỏi mục và chỉ giữ lại nội dung được tóm tắt hỗ trợ.
- Các ghi chú ban đầu của Mục 6 ("khoảng một nửa số lần gián đoạn do chính người tham gia gây ra"), Mục 8 ("độ sáng tối đa, đọc liên tục nhiều giờ") và Mục 10 ("N = 47, làm việc 2 giờ") cũng đã bị xóa vì không thể xác minh nguyên văn.
- Tất cả con số trong phần "Lợi ích" của 14 mục hiện tại đều có nguồn dẫn ở trên. Không mục nào cần đánh dấu TODO / chờ xác minh.
