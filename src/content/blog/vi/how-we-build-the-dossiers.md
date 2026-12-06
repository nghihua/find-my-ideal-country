---
title: 'Cách Tui đi đâu tạo ra các hồ sơ quốc gia (và chúng dừng lại ở đâu)'
description: 'Toàn bộ 200 hồ sơ quốc gia chạy trên một quy trình dữ liệu duy nhất: nguồn gốc từng con số, script kiểm định, và những gì bộ dữ liệu không nói tới.'
pubDate: '2026-12-07'
---

Nếu bạn từng mở cùng một quốc gia trên bản đồ tương tác rồi lại mở trang hướng dẫn của nước đó, chắc bạn nhận ra các con số chưa bao giờ mâu thuẫn nhau. Không phải may mắn — cả hai nơi đều lấy dữ liệu từ cùng một hàm. Bài này giải thích hàm đó làm gì, từng con số chi phí và điểm số đến từ đâu, các script kiểm định chặn gì trước khi một chỉnh sửa được đưa lên, và — quan trọng không kém — bộ dữ liệu dừng lại ở đâu.

## Một bộ tạo dữ liệu chung — và không có bản sao thứ hai

Mọi hồ sơ quốc gia bạn thấy — trên bản đồ, trong ô tìm kiếm, trong kết quả trắc nghiệm, trên các trang tĩnh — đều ra từ một hàm duy nhất: `getCompleteCountryProfile()` trong `src/data/globalCountries.ts`. Bạn chọn [Bồ Đào Nha](/vi/countries/portugal/) trong ứng dụng, bảng thông tin hiển thị từ hàm đó; máy chủ Google quét tới [trang hồ sơ Bồ Đào Nha](/vi/countries/portugal/), phần HTML dựng sẵn cũng do đúng hàm đó tạo ra lúc build. Không có bản sao thứ hai của quy trình nội dung, nên ứng dụng và các trang hướng dẫn không bao giờ trôi lệch nhau.

Bộ tạo dữ liệu có ba nhánh. Nhánh đầu phục vụ 22 quốc gia chủ lực, nằm trong một file riêng được chăm chút kỹ. Nhánh hai phục vụ 178 nước còn lại trong danh mục, lấy văn bản từ các file nội dung chia theo khu vực. Nhánh ba là phương án dự phòng theo mẫu khu vực, dành cho những vùng lãnh thổ chỉ tồn tại trên bản đồ và chưa có trang hồ sơ — một tấm lưới an toàn để một cú bấm không bao giờ làm ứng dụng sập. Trước khi viết bài này chúng tôi đã soát lại bản dựng: hiện không trang hồ sơ nào được xuất bản dùng văn bản mẫu đó; cả 200 hồ sơ đã lập chỉ mục đều có nội dung viết riêng cho từng nước.

Bản đồ cũng móc vào hệ thống này qua đường dẫn sâu: một URL như [/?country=portugal](/vi/?country=portugal) được đọc ngay lúc ứng dụng khởi động, để một trang hồ sơ có thể đưa bạn thẳng vào phiên bản tương tác.

## Hai mươi hai hồ sơ chủ lực, và 178 nước còn lại thực chất là gì

Phần này nói thẳng luôn, vì nó quyết định bạn nên tin từng trang ở mức nào. 22 quốc gia tier-1 — Nhật Bản, Việt Nam, Bồ Đào Nha, Mexico, Na Uy, Tây Ban Nha, Hàn Quốc, Canada, Thái Lan, New Zealand, Đức, Ý, Pháp, Vương quốc Anh, Úc, Thụy Sĩ, Costa Rica, Hy Lạp, Đài Loan, Colombia, Indonesia và Hà Lan — là các hồ sơ chủ lực. Chúng đã trải qua một đợt duyệt văn bản riêng với chuẩn độ dài và chất lượng khắt khe, và văn bản giữa 22 hồ sơ được phối với nhau để các phần không đọc lên như bản sao của nhau.

178 nước còn lại không phải nội dung đắp từ mẫu, nhưng cũng không phải hồ sơ chủ lực. Mỗi nước đều có đủ mười ba mục văn bản riêng của mình — tagline, kiểm nghiệm thực tế, văn hóa, con người, chi phí sinh hoạt, ngày làm việc, buổi tối, ba mặt tích cực, ba mặt tiêu cực — viết riêng cho từng nước theo cùng một schema, nhưng soạn theo lô chứ không từng nước một. Có những trang hướng dẫn mỏng hơn những trang khác, và chúng tôi sẽ không nói ngược lại. Nếu Search Console báo một khu vực có các trang đọc quá na ná nhau, cách xử lý là nâng những trang đó lên độ sâu của hồ sơ chủ lực trước khi thêm nước mới.

Một ví dụ tier-2 cụ thể: [Slovakia](/vi/countries/slovakia/) có hồ sơ đầy đủ riêng của mình — chiếc sáo chăn cừu fujara, món bryndzové halušky, Vienna cách một giờ tàu — với mức chi phí ≈ 28–35 triệu ₫/tháng, điểm cân bằng công việc–cuộc sống 7.5 / 10, điểm an toàn 8.0 / 10. Đó là văn bản thật, viết riêng cho Slovakia. Nhưng nó được soạn theo lô, chứ không được chăm chút như [Bồ Đào Nha](/vi/countries/portugal/) với ≈ 32–39 triệu ₫/tháng, 8.8 / 10 công việc–cuộc sống, 9.3 / 10 an toàn. Hãy xem các trang tier-2 là điểm khởi đầu chắc chắn, chứ không phải kết luận cuối cùng.

## Các mục thực dụng: chỉ ghi thứ có nguồn

Tầng nhạy cảm nhất của mỗi hồ sơ là khối thông tin thực dụng — tiếng Anh, chất lượng không khí, thiên tai, nước máy, lộ trình visa, y tế. Mỗi nhận định ở đó đều neo vào một nguồn có tên, và quy tắc rất cứng: trường nào không xác minh được thì cố tình bỏ trống, chứ không điền đại một phỏng đoán.

- **Tiếng Anh** mang điểm mức độ phổ biến của tiếng Anh từ 1 đến 5, neo vào bảng xếp hạng EF EPI 2026, kèm ghi chú trích đúng nhóm xếp hạng (Bồ Đào Nha đạt 5, nhóm rất cao; Thái Lan và Nhật Bản đạt 1, nhóm rất thấp). Nước nào không nằm trong bảng EF EPI sẽ có ghi chú nói rõ điều đó, thay vì một điểm bịa ra.
- **Chất lượng không khí** trích trung bình năm PM2.5 theo dân số của IQAir 2025 — Bồ Đào Nha là 7.9 µg/m³ — và nói rõ mức đó nằm trong hay ngoài ngưỡng khuyến nghị hằng năm của WHO.
- **Thiên tai** lấy từ phân loại quốc gia của ThinkHazard, kèm ghi chú rằng cờ cấp quốc gia che giấu khác biệt rất lớn giữa các vùng.
- **Nước máy** dựa vào hướng dẫn y tế du lịch của CDC, và ở nước nào có trang của cơ quan quản lý nước (ERSAR với Bồ Đào Nha), nguồn đó cũng được trích kèm.
- **Lộ trình visa** chỉ được đánh dấu là khả dụng khi một trang nhập cư chính thức cho thấy lộ trình đó tồn tại, mỗi lộ trình kèm ghi chú nhắc bạn xác nhận điều kiện hiện hành trên trang chính thức. Lộ trình nào chưa xác minh được thì được lưu là unknown, không đoán mò.
- Mỗi mục thực dụng đều mang ngày xác minh `verifiedAt` (khối thực dụng của Bồ Đào Nha được xác minh ngày 03/12/2026) và danh sách URL nguồn.

Cùng quy tắc đó chạy phần dữ liệu working holiday trong `src/data/visaPartners.ts`: nước nào không có chương trình xác minh được thì vắng mặt khỏi bộ dữ liệu, và sự vắng mặt nghĩa là chưa biết — một chương trình chỉ được đánh dấu là liệt kê đầy đủ khi trang chính thức nêu đủ mọi quốc tịch đối tác.

## Khí hậu và độ ấm xã hội, dán nhãn trung thực

Phần khí hậu của mỗi hồ sơ là một nhãn định tính kèm dải nhiệt độ ban ngày điển hình từ mùa mát sang mùa nóng — Bồ Đào Nha ghi là ấm, 13–30 °C — chứ không phải lời hứa về một tháng cụ thể, càng không nói đến cực trị. Nước nào chưa có hồ sơ khí hậu nhập tay sẽ nhận một ước lượng suy từ dải vĩ độ, và script QC khí hậu đối chiếu từng mục với nhóm khí hậu lưu trong metadata, báo lỗi khi mâu thuẫn hẳn.

Độ ấm xã hội dùng thang 1–5 với các dải có tên, từ giữ khoảng cách, riêng tư (1) qua lịch sự, dè dặt (2), cân bằng (3), thân thiện, cởi mở (4) đến gắn kết cộng đồng (5). Đây là các phán đoán biên tập, và được ghi như thế: [Na Uy](/vi/countries/norway/) ở mức 1, [Nhật Bản](/vi/countries/japan/) ở mức 2, Bồ Đào Nha ở mức 4, [Việt Nam](/vi/countries/vietnam/) ở mức 5. Mỗi nước còn có một ghi chú dành cho người mới đến — sự thân thiện hiện lên thế nào trên thực tế và ma sát nằm ở đâu — bị script QC giới hạn trong khoảng 80–240 ký tự để không ai nhồi vào đó một lời trấn an chung chung.

## Các script QC gác cửa cho mọi chỉnh sửa

Không gì vào được bộ dữ liệu nếu chưa vượt qua các script trong `scripts/`. Chúng là các script Node thuần, chạy bằng tay thay vì cắm vào bước build, và mỗi script kết thúc bằng một con số lỗi:

- `qc-profile-sections.mjs` kiểm 200 hồ sơ ở cả hai ngôn ngữ: dải độ dài theo từng ngôn ngữ, hình dáng gạch đầu dòng, và quy tắc nguyên văn rằng mặt tiêu cực đầu tiên của một nước phải trùng với kiểm nghiệm thực tế của chính nước đó. Script này còn cấm các cụm sáo rỗng — hidden gem và họ hàng của nó bị từ chối thẳng tay.
- `qc-i18n.mjs` ép key parity từng key một giữa bộ từ điển giao diện tiếng Anh và tiếng Việt (203 key), để không nút nào biến mất ở một trong hai ngôn ngữ.
- `qc-climate-profiles.mjs` soát key trùng, độ phủ đầy đủ, enum hợp lệ, dải số hợp lý, và sự khớp giữa nhãn định tính với dải nhiệt độ nói trên.
- `qc-social-warmth.mjs` ép độ phủ độ ấm 200/200, các mức 1–5, độ dài ghi chú, dấu chấm cuối câu, và các từ cấm.
- `qc-visa-facts.mjs` bảo đảm dữ liệu visa có cấu trúc chỉ tồn tại trên lộ trình đã có nguồn và không bao giờ mâu thuẫn với trạng thái đã lưu, và danh sách đối tác working holiday khớp với các trang chính thức.
- `qc-social-rights.mjs` ghim các bậc quyền xã hội vào một bảng tính có nguồn, để code và bảng tính không trôi xa nhau.
- `qc-notes-vi.mjs` khóa cách dịch chuẩn của các câu hạn định tiếng Việt — các mẫu EF EPI, ghi chú không khí, câu không phải tư vấn cá nhân — để trang tiếng Việt hạn định cẩn thận đúng bằng trang tiếng Anh.

Khi một bài viết hay một chỉnh sửa dữ liệu được đưa lên, các script này chạy lại, các trang hồ sơ được tạo lại, và bất kỳ lệch nhau nào giữa hai ngôn ngữ hay giữa các file đều thất bại ồn ào.

## Những chỗ bộ dữ liệu dừng lại

Giờ đến phần giới hạn, nói rõ nhất có thể:

**Chi phí là ước lượng cho một người sống tiết kiệm, không phải ngân sách của bạn.** Các dải chi phí lấy từ các trang quốc gia trên livingcost.org (cập nhật 2026-06): đầu dưới là một căn phòng ngủ một góc rẻ ngoài trung tâm cộng giỏ chi tiêu chưa gồm tiền thuê; đầu trên là tổng chi một người đã công bố, có tính tiền thuê. Đó là giỏ chi tiêu một người, cố tính khiêm tốn. Nó không tính gia đình của bạn, không tính khả năng mặc cả tiền thuê, không tính gu chi tiêu của bạn. Trang tiếng Việt quy đổi các dải USD bằng một tỷ giá có ngày cố định — 25.682 ₫/USD, tỷ giá tham chiếu của Ngân hàng Nhà nước ngày 30/11/2026 — nên các con số gần đúng đó sẽ trôi đi khi tỷ giá đổi giữa các lần build.

**Điểm số là phán đoán biên tập, không phải số liệu chính thống.** Cân bằng công việc–cuộc sống, an toàn, độ ấm xã hội, các mức thực dụng 1–5 — đây là những phán đoán có cấu trúc, làm để so sánh, không phải phép đo của một cơ quan thống kê. Chúng trả lời cho câu hỏi nước nào nghiêng về chiều nào; chúng không xác nhận trải nghiệm cá nhân của bạn.

**Đây không phải tư vấn.** Các ghi chú y tế và thuế trong bộ dữ liệu nói đúng như thế: nhãn rộng, không phải ước tính cá nhân. Luật cư trú, cách thuế xử thu nhập ngoại hối, và các chế độ đặc biệt sẽ thay đổi kết quả thật của bạn.

**Luật visa thay đổi liên tục.** Mỗi nhận định visa đều mang ngày chúng tôi xác minh nó với một trang chính thức, và luật nhập cư luôn dịch chuyển. Chính ghi chú trong bộ dữ liệu bảo bạn xác nhận điều kiện hiện hành với nguồn chính thức, và bạn nên làm thế — ngày của chúng tôi là điểm khởi đầu, không phải bản thay thế.

**Có nhiều thứ bộ dữ liệu không nói tới.** Không có dữ liệu thị trường lao động, không có chất lượng trường học, không có tách chi phí theo thành phố ngoài phần mô tả trong văn bản, và không có lời tiên đoán cuộc đời bạn sẽ thế nào ở tháng thứ sáu. Nếu bạn muốn hiểu kết quả trắc nghiệm hứa gì và không hứa gì, hãy đọc [kết quả trắc nghiệm thực ra có nghĩa là gì](/vi/blog/what-quiz-results-mean/); nếu muốn thấy các con số của một hồ sơ bị xoáy thử, hãy bắt đầu với [một tháng ở Bồ Đào Nha thật tốn bao nhiêu](/vi/blog/portugal-cost-of-living/).

Hãy dùng các hồ sơ đúng như cách chúng được tạo ra: một điểm khởi đầu có nguồn, có ngày, sẵn sàng để so sánh. Xác minh lại các phần dễ thay đổi với trang chính thức, và vào [trang giới thiệu](/vi/about/) nếu bạn muốn xem các quyết định phương pháp luận được đưa ra thế nào — hoặc tranh luận với chúng. Mục đích của việc viết cả quy trình này ra giấy chính là để bạn biết chính xác phần nào đáng tin, phần nào cần kiểm tra lại, và phần nào chúng tôi từ chối đoán.
