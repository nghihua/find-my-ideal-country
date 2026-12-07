---
title: 'Cách trang xây dựng 200 hồ sơ quốc gia'
description: 'Tất cả hồ sơ quốc gia đều ra từ một hàm duy nhất, đi qua bảy script kiểm định, và dừng lại ở những chỗ trang công bố rõ.'
pubDate: '2026-12-07'
---

Mở một quốc gia trên bản đồ tương tác rồi mở trang hướng dẫn của nước đó, các con số không bao giờ mâu thuẫn nhau. Cả hai nơi, cùng mọi con số chi phí và điểm số trong 200 hồ sơ, đều ra từ một hàm duy nhất. Bài này ghi lại quy trình đó: cái gì có nguồn, cái gì là ước lượng, script nào kiểm tra, và quy trình dừng ở đâu.

## Một nguồn duy nhất cho mọi hồ sơ

Mọi hồ sơ quốc gia, dù trên bản đồ, trong ô tìm kiếm, trong kết quả trắc nghiệm hay trên các trang tĩnh, đều ra từ `getCompleteCountryProfile()` trong `src/data/globalCountries.ts`. Chọn [Bồ Đào Nha](/vi/countries/portugal/) trong ứng dụng thì bảng thông tin hiện từ hàm đó; Google quét tới [trang hồ sơ Bồ Đào Nha](/vi/countries/portugal/) thì phần HTML dựng sẵn cũng do đúng hàm đó tạo ra lúc build. Không có bản sao thứ hai của quy trình nội dung, nên ứng dụng và các trang hướng dẫn không thể trôi lệch nhau.

Đường thứ nhất phục vụ 22 quốc gia chủ lực, nằm trong một file riêng được chăm chút. Đường thứ hai phục vụ 178 nước còn lại trong danh mục, lấy văn bản từ các file nội dung chia theo khu vực. Đường thứ ba là phương án dự phòng theo mẫu khu vực, dành cho những vùng lãnh thổ chỉ có trên bản đồ, chưa có trang hồ sơ; nhờ vậy một cú bấm nhầm cũng không làm ứng dụng lỗi. Trang đã soát bản dựng trước khi viết bài này; cả 200 hồ sơ đã lập chỉ mục đều có văn bản viết riêng, không trang nào rơi vào mẫu đó.

Bản đồ cũng nối vào hệ thống này qua đường dẫn sâu; một URL như [/?country=portugal](/vi/?country=portugal) được đọc ngay lúc ứng dụng khởi động, để một trang hồ sơ đưa bạn thẳng vào phiên bản tương tác.

## 22 hồ sơ viết tay, 178 nước soạn theo lô

Nhóm một, gồm 22 hồ sơ chủ lực, là những nước được chăm chút riêng. Ở châu Á có Nhật Bản, Việt Nam, Hàn Quốc, Thái Lan, Đài Loan và Indonesia. Ở châu Âu có Bồ Đào Nha, Hà Lan, Na Uy, Tây Ban Nha, Đức, Ý, Pháp, Vương quốc Anh, Thụy Sĩ và Hy Lạp. Sáu nước còn lại là Mexico, Canada, Úc, New Zealand, Costa Rica và Colombia. Mỗi hồ sơ qua một đợt duyệt văn bản riêng với chuẩn độ dài và chất lượng khắt khe, và văn bản được phối giữa cả 22 nước để các phần không đọc như bản sao của nhau.

178 nước còn lại nằm giữa hai mức đó. Mỗi nước có đủ mười ba trường văn bản riêng: tagline, điều cần cân nhắc, văn hóa, con người, chi phí sinh hoạt, ngày làm việc, buổi tối, ba mặt tích cực và ba mặt tiêu cực. Các trường viết theo cùng một khuôn, nhưng soạn theo lô thay vì từng nước một. Có những trang mỏng hơn những trang khác; trang không né điều này. Nếu Search Console báo một khu vực có các trang đọc quá na ná nhau, cách xử lý là nâng những trang đó lên độ sâu của hồ sơ chủ lực trước khi thêm nước mới.

Một ví dụ ở nhóm hai là [Slovakia](/vi/countries/slovakia/), có hồ sơ đầy đủ riêng với chiếc sáo chăn cừu fujara, món bryndzové halušky và Vienna cách một giờ tàu về phía tây. Mức chi phí trong bộ dữ liệu là ≈ 28–35 triệu ₫/tháng, 7.5 / 10 cân bằng công việc–cuộc sống, 8.0 / 10 an toàn. Văn bản đó viết riêng cho Slovakia nhưng soạn theo lô, trong khi [Bồ Đào Nha](/vi/countries/portugal/) được chăm chút riêng với ≈ 32–39 triệu ₫/tháng, 8.8 / 10 công việc–cuộc sống, 9.3 / 10 an toàn. Các trang ở nhóm hai nên được xem là điểm khởi đầu vững, không hơn.

## Khối thông tin thực tế: có nguồn hoặc để trống

Phần nhạy cảm nhất của mỗi hồ sơ là khối thông tin thực tế, gồm tiếng Anh, chất lượng không khí, thiên tai, nước máy, lộ trình visa và y tế. Mỗi nhận định ở đó neo vào một nguồn có tên, và trường nào không xác minh được thì để trống, không đoán mò.

- **Tiếng Anh** mang điểm mức độ phổ biến từ 1 đến 5, neo vào bảng xếp hạng EF EPI 2026, kèm ghi chú trích đúng nhóm xếp hạng (Bồ Đào Nha đạt 5, nhóm rất cao; Thái Lan và Nhật Bản đạt 1, nhóm rất thấp). Nước nào không nằm trong bảng EF EPI sẽ có ghi chú nói rõ điều đó, không có điểm nào bịa ra.
- **Chất lượng không khí** trích trung bình năm PM2.5 theo dân số của IQAir 2025 (Bồ Đào Nha là 7.9 µg/m³) và nói rõ mức đó có nằm trong ngưỡng khuyến nghị hằng năm của WHO hay không.
- **Thiên tai** lấy từ phân loại quốc gia của ThinkHazard, kèm ghi chú rằng mức cao nhất cấp quốc gia che khuất khác biệt rất lớn giữa các vùng.
- **Nước máy** dựa vào hướng dẫn y tế du lịch của CDC, và ở nước nào có trang của cơ quan quản lý nước (ERSAR với Bồ Đào Nha), nguồn đó cũng được trích kèm.
- **Lộ trình visa** chỉ được đánh dấu khả dụng khi một trang nhập cư chính thức cho thấy lộ trình đó tồn tại, mỗi lộ trình kèm ghi chú nhắc xác nhận điều kiện hiện hành trên trang chính thức. Lộ trình chưa xác minh được thì lưu là chưa xác định, không đoán mò gì.
- Mỗi mục thực tế đều mang ngày xác minh `verifiedAt` (khối thông tin thực tế của Bồ Đào Nha được xác minh ngày 03/12/2026) và danh sách URL nguồn.

Cùng quy tắc đó chạy phần dữ liệu working holiday trong `src/data/visaPartners.ts`. Nước nào không có chương trình xác minh được thì vắng mặt khỏi bộ dữ liệu, và sự vắng mặt nghĩa là chưa biết. Một chương trình chỉ được đánh dấu là liệt kê đầy đủ khi trang chính thức nêu đủ mọi quốc tịch đối tác.

## Khí hậu và độ ấm xã hội

Phần khí hậu của mỗi hồ sơ là một nhãn định tính kèm khoảng nhiệt độ ban ngày điển hình, từ mùa mát sang mùa nóng. Bồ Đào Nha ghi là ấm, 13–30 °C. Đây là mức cho những ngày điển hình, không phải lời hứa về một tháng cụ thể hay một cực trị. Nước nào chưa có hồ sơ khí hậu nhập tay sẽ nhận một ước lượng suy từ vĩ độ, và script QC khí hậu đối chiếu từng mục với nhóm khí hậu ghi trong dữ liệu gốc, báo lỗi khi có mâu thuẫn hẳn.

Độ ấm xã hội dùng thang 1–5 với các mức có tên, từ giữ khoảng cách, riêng tư (1) qua lịch sự, dè dặt (2), cân bằng (3), thân thiện, cởi mở (4) đến gắn kết cộng đồng (5). Đây là các phán đoán biên tập, và chính điểm số đã tự nói điều đó. [Na Uy](/vi/countries/norway/) ở mức 1, [Nhật Bản](/vi/countries/japan/) ở mức 2, Bồ Đào Nha ở mức 4, [Việt Nam](/vi/countries/vietnam/) ở mức 5.

Mỗi nước còn có một ghi chú cho người mới đến về sự thân thiện trên thực tế và những vướng mắc nằm ở đâu, và script QC giới hạn nó trong khoảng 80–240 ký tự để không ai nhồi vào đó một lời trấn an chung chung.

## Bảy script kiểm định

Không gì vào được bộ dữ liệu nếu chưa vượt qua các script trong `scripts/`: các script Node thuần, chạy bằng tay thay vì gắn vào bước dựng trang, mỗi script kết thúc bằng một con số lỗi.

- `qc-profile-sections.mjs` kiểm 200 hồ sơ ở cả hai ngôn ngữ, soát độ dài theo từng ngôn ngữ và hình dáng gạch đầu dòng, cùng quy tắc nguyên văn rằng mặt tiêu cực đầu tiên của một nước phải trùng với phần hạn chế của chính nước đó. Script chặn các cụm sáo rỗng; hidden gem và các biến thể bị loại thẳng.
- `qc-i18n.mjs` so từng mục một giữa bộ từ điển giao diện tiếng Anh và tiếng Việt (319 mục), để không nút nào biến mất ở một trong hai ngôn ngữ.
- `qc-climate-profiles.mjs` soát mục trùng, độ phủ đầy đủ, các giá trị chọn sẵn có hợp lệ không, khoảng số có hợp lý không, cùng sự khớp giữa nhãn định tính và khoảng nhiệt độ nói trên.
- `qc-social-warmth.mjs` ép độ phủ độ ấm 200/200, các mức 1–5, độ dài ghi chú, dấu chấm cuối câu và các từ cấm.
- `qc-visa-facts.mjs` bảo đảm dữ liệu visa có cấu trúc chỉ tồn tại trên lộ trình đã có nguồn, không bao giờ mâu thuẫn với trạng thái đã lưu, và danh sách đối tác working holiday khớp với các trang chính thức.
- `qc-social-rights.mjs` ghim các bậc quyền xã hội vào một bảng tính có nguồn, để code và bảng tính không trôi xa nhau.
- `qc-notes-vi.mjs` khóa cách dịch chuẩn của các câu hạn định tiếng Việt (các mẫu EF EPI, ghi chú không khí, câu không phải tư vấn cá nhân), để trang tiếng Việt hạn định cẩn thận đúng bằng trang tiếng Anh.

Khi một bài viết hay một chỉnh sửa dữ liệu được đưa lên, các script này chạy lại, các trang hồ sơ được tạo lại, và mọi chỗ lệch giữa hai ngôn ngữ hay giữa các file đều báo lỗi ngay.

## Những chỗ bộ dữ liệu dừng lại

**Chi phí là ước lượng cho một người sống tiết kiệm**, lấy từ các trang quốc gia trên livingcost.org (cập nhật 2026-06). Đầu dưới là một căn phòng ngủ một góc rẻ ngoài trung tâm cộng giỏ chi tiêu chưa gồm tiền thuê; đầu trên là tổng chi một người đã công bố, có tính tiền thuê. Nó không tính gia đình, khả năng mặc cả tiền thuê, hay gu chi tiêu của bạn. Trang tiếng Việt quy đổi các mức USD bằng một tỷ giá có ngày cố định, 25.682 ₫/USD, tỷ giá tham chiếu của Ngân hàng Nhà nước ngày 30/11/2026, nên chúng sẽ trôi đi khi tỷ giá đổi giữa các lần build.

Cân bằng công việc–cuộc sống, an toàn, độ ấm xã hội và các mức thực tế 1–5 là những phán đoán có cấu trúc để so sánh. Không cơ quan thống kê nào đo chúng. Chúng trả lời câu hỏi nước nào nghiêng về chiều nào, và không xác nhận trải nghiệm cá nhân.

**Đây không phải lời khuyên.** Các ghi chú y tế và thuế trong bộ dữ liệu cũng nói đúng như thế, mô tả những nhãn rộng áp cho trường hợp chung. Luật cư trú, cách thuế xử thu nhập ngoại hối và các chế độ đặc biệt sẽ làm kết quả thật khác đi.

Mỗi nhận định visa đều mang ngày trang xác minh nó với một trang chính thức. Luật nhập cư luôn dịch chuyển, nên ngày ấy chỉ cho biết lúc trang đọc được thông tin, không bảo đảm hôm nay vẫn đúng. Các ghi chú trong bộ dữ liệu cũng nhắc đúng một việc: xem lại điều kiện hiện hành trên trang chính thức trước khi nộp.

**Bộ dữ liệu còn nhiều khoảng trống**: không có dữ liệu thị trường lao động, không có chất lượng trường học, không tách chi phí theo thành phố ngoài phần mô tả trong văn bản, và không có lời tiên đoán cuộc đời bạn ở tháng thứ sáu. Người muốn hiểu kết quả trắc nghiệm hứa gì và không hứa gì có thể đọc [bài giải nghĩa kết quả trắc nghiệm](/vi/blog/what-quiz-results-mean/). Người muốn thấy các con số của một hồ sơ được kiểm tra kỹ nên bắt đầu với [một tháng ở Bồ Đào Nha thật tốn bao nhiêu](/vi/blog/portugal-cost-of-living/).

[Trang giới thiệu](/vi/about/) trình bày các quyết định về phương pháp, hoặc là chỗ để tranh luận với chúng. Quy trình được viết ra để bạn biết phần nào đáng tin, phần nào cần kiểm tra lại, và phần nào trang từ chối đoán.
