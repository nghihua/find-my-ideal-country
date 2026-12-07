// Vietnamese relocation notes, Phase 3 (docs/i18n-plan.md §6): per-country
// practical-factor notes mirroring src/data/practicalFactors.ts (6 note fields
// × 200 countries, plus per-route visaRouteNotes for the 197 entries that have
// them). Loaded lazily by loadContentLocale('vi'); validated by
// scripts/qc-notes-vi.mjs against the locked honesty-phrase glossary.

export const PRACTICAL_NOTES_VI = {
  Portugal: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard đánh giá lũ sông, lũ ven biển, sạt lở đất và cháy rừng ở mức cao cấp quốc gia; mức độ phơi nhiễm khác nhau theo vùng và đô thị.',
    tapWaterNote:
      'ERSAR báo cáo mức tuân thủ cao đối với nước máy công cộng ở phần đất liền của Portugal; nguồn nước tư nhân và thông báo địa phương có thể khác.',
    healthcareNote:
      'Dịch vụ y tế quốc gia công lập (SNS) gần như miễn phí ngay khi sử dụng, kèm phí nhẹ; thời gian chờ và chất lượng khác nhau theo nơi. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân của người cư trú theo lũy tiến, với biểu thuế và khoản giảm trừ dựa trên thu nhập và hoàn cảnh hộ gia đình. Nhãn chung này không phải ước tính thuế cá nhân; quy định cư trú và các chế độ đặc biệt có thể làm thay đổi kết quả.',
    visaRouteNotes: { remote: 'Tuyến cư trú làm việc từ xa (digital nomad) của Portugal yêu cầu chứng minh khả năng chi trả dựa trên mức lương tối thiểu quốc gia 2026 là €920 mỗi tháng (hãy kiểm tra yêu cầu hiện tại trên trang AIMA.', mobility: 'Có tuyến du lịch kết hợp làm việc cho người trẻ đến từ một số nước đối tác giới hạn; giới hạn độ tuổi và thời gian lưu trú áp dụng) hãy kiểm tra điều kiện hiện tại trên trang chính thức.' },
  },
  Spain: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard đánh giá khan hiếm nước, cháy rừng, ngập lụt và sạt lở đất ở cấp quốc gia. Phân loại chung này che khuất khác biệt lớn giữa các vùng; hãy kiểm tra đô thị bạn định đến.',
    tapWaterNote:
      'Bộ y tế Spain cho biết các nguồn nước công cộng được giám sát an toàn để sử dụng. Hãy kiểm tra thông báo địa phương và đường ống của tòa nhà.',
    healthcareNote:
      'Spain có hệ thống y tế quốc gia công lập với quản lý phân cấp theo vùng; khả năng tiếp cận phụ thuộc vào điều kiện đủ tiêu chuẩn.',
    taxProfileNote:
      'Thuế thu nhập cá nhân của người cư trú kết hợp biểu thuế quốc gia và vùng, thay đổi theo thu nhập và cộng đồng tự trị. Nhóm chung này không ước tính khoản thuế cuối cùng của từng người.',
    visaRouteNotes: { remote: 'Visa làm việc từ xa (teleworker quốc tế, digital nomad) của Spain yêu cầu thu nhập khoảng 200% lương tối thiểu quốc gia mỗi tháng (hiện là €1,221) và cho phép cư trú và làm việc một năm (hãy kiểm tra các con số hiện tại trên trang chính thức.', mobility: 'Spain cấp visa du lịch kết hợp làm việc (di chuyển giới trẻ) cho người trẻ từ 18 đến 30 tuổi theo các hiệp định với một số nước đối tác giới hạn) hãy kiểm tra danh sách hiện tại trên trang lãnh sự chính thức.' },
  },
  Thailand: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chất lượng không khí khác nhau theo tỉnh; miền bắc Thailand, gồm cả Chiang Mai, thường có PM2.5 cao trong các tháng 2–4.',
    hazardNote:
      'ThinkHazard phân loại ở cấp quốc gia. Mức phơi nhiễm lũ lụt và ven biển khác nhau đáng kể theo tỉnh; hãy kiểm tra huyện bạn định đến.',
    tapWaterNote:
      'CDC khuyến cáo khách du lịch không nên uống nước máy. Đây là hướng dẫn sức khỏe cho người đi du lịch; hãy hỏi ý kiến địa phương cụ thể cho nơi bạn ở.',
    healthcareNote:
      'CDC mô tả chất lượng chăm sóc tốt với chi phí thấp hơn tương đối cùng các bệnh viện tư nhân, tập trung ở các thành phố lớn; vùng nông thôn có ít lựa chọn hơn.',
    taxProfileNote:
      'Cư trú thuế (từ 180 ngày trở lên) chịu thuế Thailand trên thu nhập từ công việc làm tại Thailand và, theo quy định siết chặt từ 2024, trên thu nhập nước ngoài chuyển về, nên cách xử lý tùy từng trường hợp.',
    visaRouteNotes: { remote: 'Visa Destination Thailand (DTV) của Thailand dành cho người làm việc từ xa với visa nhập cảnh nhiều lần 5 năm yêu cầu chứng minh ít nhất 500,000 THB. Hãy kiểm tra điều kiện nhập cảnh và gia hạn hiện tại trên trang chính thức.' },
  },
  Colombia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 11.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard phân loại cấp quốc gia gồm lũ lụt, động đất, sạt lở đất và bão xoáy. Địa hình và mức phơi nhiễm khác nhau rất nhiều trên khắp Colombia.',
    tapWaterNote:
      'Nước máy nhìn chung được xử lý và coi là uống được ở Bogotá và Medellín, nhưng CDC khuyến cáo thận trọng và nhiều khu vực có vấn đề chất lượng đường ống phân phối.',
    healthcareNote:
      'Hệ thống bảo hiểm xã hội EPS cung cấp độ bao phủ rộng bên cạnh các cơ sở tư nhân; chất lượng và khả năng tiếp cận khác nhau rõ rệt theo vùng và nhà bảo hiểm.',
    taxProfileNote:
      'Người cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với biểu thuế lũy tiến từ 0% đến 39% (taxatlas.io/country/colombia).',
    visaRouteNotes: { remote: 'Visa digital nomad của Colombia cho phép làm việc từ xa tại Colombia chỉ dành cho các công ty nước ngoài, với tư cách nhân viên hoặc freelancer. Hãy kiểm tra quy định thu nhập và thời hạn hiện tại trên trang Cancillería.' },
  },
  Australia: {
    englishEaseNote:
      'Tiếng Anh là ngôn ngữ quốc gia của Australia và là ngôn ngữ chính của các dịch vụ công; nhu cầu ngôn ngữ vẫn khác nhau giữa các cộng đồng.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 4.4 µg/m³, trong phạm vi mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện địa phương vẫn có thể khác nhau.',
    hazardNote:
      'ThinkHazard phản ánh mức phơi nhiễm vùng rất khác nhau, gồm bão xoáy, nắng nóng, cháy rừng và động đất; hãy kiểm tra bang và thành phố cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung an toàn để uống; CDC xếp Australia vào nhóm các nước có nước an toàn.',
    healthcareNote:
      'Medicare áp dụng cho công dân, người cư trú vĩnh viễn, một số người cư trú tạm thời và khách từ các nước có hiệp định tương hỗ; nhiều người giữ visa khác cần mua bảo hiểm tư nhân.',
    taxProfileNote:
      'Người cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với biểu thuế lũy tiến đến 45% cộng thêm 2% levy Medicare (ato.gov.au, biểu thuế thu nhập cá nhân).',
    visaRouteNotes: { mobility: 'Visa Working Holiday (subclass 417) của Australia dành cho người từ 18 đến 30 tuổi từ các nước đối tác đủ điều kiện, để du lịch và làm việc nhằm tài trợ cho kỳ lưu trú. Hãy kiểm tra danh sách nước hiện tại trên trang chính thức.' },
  },
  Japan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard phân loại động đất và bão xoáy ở cấp quốc gia; mức phơi nhiễm địa phương khác nhau. Hãy kiểm tra thành phố và quận bạn định đến.',
    tapWaterNote:
      'Bộ Đất đai, Hạ tầng, Giao thông và Du lịch Japan cho biết nước máy công cộng an toàn để uống; thông báo địa phương và giếng tư nhân có thể khác.',
    healthcareNote:
      'Người cư trú đủ điều kiện tham gia bảo hiểm y tế công lập và trả phí cùng phần đồng chi trả; điều kiện cho người nước ngoài cư trú có những yêu cầu riêng.',
    taxProfileNote:
      'Thuế thu nhập quốc gia lũy tiến, cộng thêm thuế cư trú địa phương và các khoản khác có thể ảnh hưởng tổng số. Quy định về cư trú thuế và người cư trú không vĩnh viễn làm thay đổi phần thu nhập chịu thuế; hồ sơ chung này không phải ước tính cá nhân.',
    visaRouteNotes: { mobility: 'Tuyến du lịch kết hợp làm việc của Japan dành cho người trẻ từ 18 đến 30 tuổi (bao gồm cả hai đầu) tại thời điểm nộp đơn, đến từ các nước có hiệp định du lịch kết hợp làm việc với Japan. Hãy kiểm tra danh sách đối tác hiện tại trên trang MOFA.' },
  },
  'New Zealand': {
    englishEaseNote:
      'Tiếng Anh là một trong các ngôn ngữ chính thức của New Zealand và được dùng rộng rãi trong dịch vụ hằng ngày. Tiếng Māori địa phương và ngôn ngữ ký hiệu NZ vẫn là các ngôn ngữ chính thức quan trọng.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 5.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ lụt, động đất, sạt lở đất, sóng thần, núi lửa và cháy rừng ở mức cao cấp quốc gia. Mức phơi nhiễm khác nhau theo vùng; hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước uống an toàn là yêu cầu bắt buộc đối với nhà cung cấp chịu quản lý; nguồn tư nhân và thông báo địa phương cần kiểm tra riêng.',
    healthcareNote:
      'Công dân và người giữ visa diện cư trú đủ điều kiện dùng dịch vụ do ngân sách công chi trả; điều kiện của một số người giữ visa lao động phụ thuộc vào loại visa và thời gian ở lại.',
    taxProfileNote:
      'Người cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với biểu thuế lũy tiến từ 10.5% đến 39% (ird.govt.nz/tax-rates).',
    visaRouteNotes: { mobility: 'Tuyến du lịch kết hợp làm việc của New Zealand thường dành cho người từ 18 đến 30 tuổi (tối đa 35 tuổi với một số nước), lưu trú tối đa 12 tháng, với kỳ lưu trú dài hơn cho công dân Canada và UK. Hãy kiểm tra trên trang chính thức.' },
  },
  Canada: {
    englishEaseNote:
      'Tiếng Anh đủ dùng cho sinh hoạt hằng ngày ở hầu hết các tỉnh; tiếng Pháp là ngôn ngữ chính ở Quebec, nên nhu cầu ngôn ngữ ở cấp thành phố rất quan trọng.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard đưa ra bức tranh cấp quốc gia trên một đất nước rất rộng lớn; hãy dùng nó như lời nhắc để kiểm tra ở cấp thành phố, không phải ước tính rủi ro cá nhân.',
    tapWaterNote:
      'Nước máy từ hệ thống công cộng nhìn chung an toàn để uống; Health Canada phối hợp với các tỉnh và lãnh thổ về hướng dẫn nước uống (canada.ca, hướng dẫn nước uống).',
    healthcareNote:
      'Bao phủ công lập do tỉnh hoặc lãnh thổ phụ trách; điều kiện và thời gian chờ phụ thuộc vào tỉnh và tình trạng của bạn.',
    taxProfileNote:
      'Canada có thuế thu nhập liên bang lũy tiến cộng thêm thuế tỉnh hoặc lãnh thổ. Biểu thuế gộp và các khoản giảm trừ khác nhau nhiều theo nơi bạn ở; nhóm chung này không phải ước tính cá nhân.',
    visaRouteNotes: { mobility: 'Tuyến International Experience Canada (IEC) của Canada vận hành các nhóm (pool) riêng theo nước cho người trẻ từ 18 đến 35 tuổi (18 đến 30 tuổi với một số nước), mỗi danh mục chỉ tham gia một lần. Hãy kiểm tra điều kiện trên trang chính thức.' },
  },
  'United Kingdom': {
    englishEaseNote:
      'Tiếng Anh là ngôn ngữ chính cho các dịch vụ hằng ngày. Ở England và Wales, 91.1% cho biết tiếng Anh (hoặc tiếng Anh/tiếng Welsh tại Wales) là ngôn ngữ chính; nhu cầu khác nhau theo vùng và cộng đồng.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển và cháy rừng ở mức cao cấp quốc gia, các loại còn lại xếp ở mức thấp hơn. Hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy công cộng nhìn chung an toàn để uống. Các cơ quan quản lý phụ trách England và Wales, Scotland và Northern Ireland; nguồn tư nhân và thông báo tạm thời có thể khác.',
    healthcareNote:
      'Quyền dùng NHS phụ thuộc vào tình trạng cư trú và di cư; nhiều người nộp đơn visa dài hạn phải trả phụ phí y tế cho người nhập cư.',
    taxProfileNote:
      'Thuế thu nhập cá nhân chia bậc, với biểu thuế khác ở Scotland và các khoản miễn giảm tùy thu nhập. Hãy xem đây là hồ sơ chung, không phải phép tính lương thực nhận.',
    visaRouteNotes: { mobility: 'Chương trình Youth Mobility Scheme của UK kéo dài tối đa hai năm cho người nộp đơn từ 18 đến 30 tuổi (tối đa 35 tuổi với công dân Australia, Canada, New Zealand và South Korea), yêu cầu tiết kiệm £2,530. Hãy kiểm tra trên trang chính thức.' },
  },
  Switzerland: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ mặt đất và sạt lở đất ở mức cao cấp quốc gia, trong khi hồ sơ địa phương của Geneva thấp hơn nhiều. Hãy kiểm tra canton và địa chỉ cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung an toàn để uống và chịu các tiêu chuẩn quốc gia nghiêm ngặt. Không phải tư vấn cá nhân.',
    healthcareNote:
      'Người cư trú nhìn chung phải mua bảo hiểm cơ bản bắt buộc; một số trường hợp được miễn và các trường hợp qua lại biên giới có quy định riêng.',
    taxProfileNote:
      'Thuế thu nhập lũy tiến, tương đối thấp và khác nhau theo canton và đô thị, cộng thêm thuế tài sản; không phải thuế cố định một mức hay thuế theo lãnh thổ. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Switzerland chỉ tiếp nhận lao động ngoài EU/EFTA khi họ có trình độ cao và trong hạn ngạch liên bang hằng năm, với công ty bảo trợ chứng minh không thể tuyển được ứng viên nào từ Switzerland hoặc EU/EFTA. Hãy kiểm tra trên trang SEM.' },
  },
  'United States': {
    englishEaseNote:
      'Tiếng Anh là ngôn ngữ phổ biến nhất, nhưng khả năng tiếp cận dịch vụ và nhu cầu ngôn ngữ khác nhau theo cộng đồng.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp nhiều loại thiên tai ở mức cao cấp quốc gia trên một đất nước rộng lớn và đa dạng. Hãy xem đây là lời nhắc sàng lọc và kiểm tra bản đồ địa phương cho bang, thành phố và địa chỉ cụ thể.',
    tapWaterNote:
      'Các nhà cung cấp nước công cộng phải đạt chuẩn nước uống của U.S.; giếng tư nhân và thông báo địa phương cần kiểm tra riêng.',
    healthcareNote:
      'Bao phủ kết hợp giữa bảo hiểm tư nhân và các chương trình công; điều kiện và chi phí phụ thuộc vào bang và hoàn cảnh cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân liên bang lũy tiến, cộng thêm thuế bang và thuế địa phương ở nhiều nơi. Tổng gánh nặng của bạn khác nhau đáng kể theo bang, thu nhập và cách khai thuế.',
    visaRouteNotes: { sponsored: 'H-1B yêu cầu một công ty tại United States nộp mẫu đơn I-129 kèm Labor Condition Application đã được DOL chứng nhận, có hạn ngạch 65,000 mỗi năm cộng thêm 20,000 suất cho người có bằng thạc sĩ tại United States, và cho phép làm việc tối đa sáu năm. Hãy kiểm tra thông tin hiện tại trên trang chính thức của USCIS.' },
  },
  Mexico: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'CDC nêu rõ ô nhiễm không khí nghiêm trọng ở Mexico City trong các tháng mùa đông khô; điều kiện khác nhau theo thành phố và mùa.',
    hazardNote:
      'CDC ghi nhận mức phơi nhiễm động đất, núi lửa và bão lớn đáng kể ở các phần khác nhau của Mexico; loại thiên tai có liên quan phụ thuộc vào bang và mùa.',
    tapWaterNote:
      'Hướng dẫn du lịch của CDC khuyến cáo không uống nước máy ở Mexico. Điều kiện và mức xử lý khác nhau theo địa phương; hãy dùng nước niêm phong hoặc được xử lý đúng cách.',
    healthcareNote:
      'CDC ghi nhận chăm sóc tốt ở hầu hết thành phố và các trung tâm du lịch y tế đã thành danh, đồng thời lưu ý trả tiền trước là phổ biến và chuẩn cơ sở khác nhau.',
    taxProfileNote:
      'Người cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với biểu thuế ISR lũy tiến đến 35%.',
    visaRouteNotes: { remote: 'Mexico không có visa riêng cho digital nomad; người làm việc từ xa cho công ty nước ngoài thường dùng giấy phép cư trú tạm thời và phải chứng minh năng lực tài chính (hãy kiểm tra các mức hiện hành trên trang chính thức của INM.', mobility: 'Chương trình du lịch kết hợp làm việc duy nhất của Mexico là chương trình có đi có lại với New Zealand, mở hằng năm cho người từ 18–30 tuổi theo một hạn ngạch hằng năm, dành cho thời gian lưu trú kết hợp nghỉ dưỡng với làm việc ngắn hạn) hãy kiểm tra chi tiết trên trang chính thức của đại sứ quán.', sponsored: 'Công việc do công ty bảo trợ tại Mexico đòi hỏi công ty trước tiên phải xin phê duyệt của National Migration Institute, sau đó lãnh sự quán mới cấp visa (hãy xác nhận quy trình hiện tại trên trang chính thức của INM.' },
  },
  'Costa Rica': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 6.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard phân loại cấp quốc gia gồm lũ lụt, động đất, sạt lở đất, sóng thần và núi lửa. Mức phơi nhiễm khác nhau theo vùng và đô thị.',
    tapWaterNote:
      'Nước máy được xử lý và nhìn chung an toàn ở San José và Central Valley, nhưng vùng nông thôn và ven biển Guanacaste có thể khác; CDC xếp Costa Rica vào nhóm các nước có nước an toàn.',
    healthcareNote:
      'CCSS (Caja) cung cấp độ bao phủ công lập toàn dân, các cơ sở tư nhân đóng vai trò bổ sung; chất lượng công nhìn chung cao nhưng thời gian chờ có thể dài.',
    taxProfileNote:
      'Costa Rica chỉ đánh thuế thu nhập có nguồn gốc Costa Rica với biểu thuế lũy tiến từ 0% đến 25%; thu nhập từ nguồn nước ngoài nhìn chung được miễn (taxsummaries.pwc.com/costa-rica).',
    visaRouteNotes: { remote: 'Chế độ lưu trú digital nomad của Costa Rica cấp một năm, có thể gia hạn thêm một kỳ nữa, cho người làm việc từ xa chứng minh thu nhập hằng tháng trên $3,000 ($4,000 nếu đi cùng gia đình) và có bảo hiểm y tế. Hãy kiểm tra trên trang chính thức về Migration.' },
  },
  Austria: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 10.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đạt chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Bảo hiểm xã hội bắt buộc của Austria bao phủ gần như toàn bộ người cư trú; bạn có thuộc diện bảo hiểm bắt buộc hay không phụ thuộc chủ yếu vào tình trạng lao động và cư trú.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến với các khoản đóng góp xã hội đáng kể; mức thuế thực tế thay đổi theo thu nhập và hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lộ trình du lịch kết hợp làm việc của Austria dựa trên các thỏa thuận có đi có lại với khoảng một tá đối tác, trong đó có Canada, Japan, New Zealand và USA, dành cho người từ 18–30 tuổi trong thời gian tối đa mười hai tháng. Hãy kiểm tra trên trang chính thức của Bộ Ngoại giao.' },
  },
  Denmark: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.2 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đạt chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Người lao động hợp pháp ở Denmark tham gia hệ thống y tế công lập; việc đăng ký và tình trạng cư trú quyết định quyền tiếp cận.',
    taxProfileNote:
      'Denmark kết hợp thuế thu nhập quốc gia và đô thị lũy tiến và duy trì mô hình dịch vụ công rộng. Đây là hồ sơ chung; mức thuế thực tế phụ thuộc thu nhập, đô thị, khoản giảm trừ và tình trạng cư trú.',
    visaRouteNotes: { mobility: 'Denmark chỉ cấp giấy phép du lịch kết hợp làm việc cho một số ít đối tác theo thỏa thuận (Australia, Canada, New Zealand, South Korea, cùng các hạn ngạch của Chile và Argentina), tối đa một năm và chỉ cho làm việc trong giới hạn. Hãy kiểm tra trên trang chính thức của SIRI.' },
  },
  Finland: {
    englishEaseNote:
      'Nhiều người ở Finland nói tiếng Anh tốt, đặc biệt ở các thành phố lớn. Tiếng Phần Lan hoặc tiếng Thụy Điển hữu ích cho việc hòa nhập và là yêu cầu ở một số ngành và vai trò.',
    airQualityNote:
      'Chất lượng không khí chung của Finland rất tốt, nhưng ô nhiễm hạt có thể tăng vào các đợt lạnh mùa đông do đốt củi và vào mùa xuân do rải muối rã băng trên đường.',
    hazardNote:
      'Sàng lọc cấp quốc gia xếp lũ sông ở mức trung bình và hầu hết các loại còn lại ở mức thấp hoặc rất thấp. Hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể; xếp hạng quốc gia không mô tả từng địa điểm.',
    tapWaterNote:
      'Nước máy đạt chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Y tế công lập phổ quát, phần lớn từ nguồn thuế; chất lượng nhìn chung cao, có chênh lệch theo vùng và một số khoản phí. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến cùng các khoản bổ sung thuế đô thị và thuế nhà thờ; mức thuế thực tế khác nhau theo đô thị. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Finland không có giấy phép riêng cho digital nomad, vì Migri sẽ không cấp giấy phép cư trú dựa trên lao động khi công ty nước ngoài không yêu cầu bạn cư trú tại Finland (hãy kiểm tra quy định hiện hành trên trang FAQ chính thức.', mobility: 'Finland chỉ cấp giấy phép cư trú du lịch kết hợp làm việc theo các thỏa thuận có đi có lại với Australia, New Zealand, Japan và Canada; công dân các nước khác không thể nộp đơn trên căn cứ này) hãy kiểm tra điều kiện trên trang chính thức của Migri.', sponsored: 'Làm việc cho công ty bảo trợ tại Finland nghĩa là giấy phép cư trú dựa trên lao động gắn với một lời mời làm việc cụ thể, với các mức yêu cầu thu nhập thay đổi theo loại giấy phép như specialist hay người lao động được tuyển dụng (hãy kiểm tra quy định hiện hành trên trang chính thức của Migri.' },
  },
  Ireland: {
    englishEaseNote:
      'Tiếng Anh là ngôn ngữ chính thức và là ngôn ngữ nói chính ở phần lớn Ireland; tiếng Ireland là ngôn ngữ chính thức đầu tiên và là chính ở một số vùng Gaeltacht.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 6.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đạt chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Ireland có dịch vụ y tế công lập và bảo hiểm tư nhân tự nguyện; quyền dùng dịch vụ công phụ thuộc vào tình trạng cư trú và các quy định đủ điều kiện cụ thể.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến với các khoản xã hội USC và PRSI; mức thuế thực tế thay đổi theo thu nhập. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Working Holiday Authorisation của Ireland áp dụng cho một danh sách cố định các nước đối tác, trong đó có Australia, Canada, Japan, New Zealand, South Korea, Taiwan và USA, với giới hạn tuổi thay đổi theo từng thỏa thuận. Hãy kiểm tra trên trang chính thức.' },
  },
  'South Korea': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'South Korea vận hành giai đoạn quản lý bụi mịn theo mùa xuyên suốt mùa đông và đầu mùa xuân. Mức ô nhiễm thay đổi theo vùng và theo ngày; hãy xem dự báo AirKorea cho thành phố cụ thể.',
    hazardNote:
      'ThinkHazard xếp lũ đô thị, lũ ven biển, sạt lở đất, núi lửa, bão xoáy và cháy rừng ở mức cao cấp quốc gia. Hãy kiểm tra bản đồ địa phương cho thành phố và quận bạn định đến.',
    tapWaterNote:
      'Nước máy đô thị được xử lý đạt chuẩn uống và nhìn chung được coi là an toàn, tuy nhiên nhiều hộ gia đình vẫn dùng máy lọc hoặc nước đóng chai.',
    healthcareNote:
      'Lao động nước ngoài và nhiều người cư trú dài hạn phải tham gia National Health Insurance; quy định về độ bao phủ và đóng phí phụ thuộc vào visa và tình trạng việc làm.',
    taxProfileNote:
      'Người cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với biểu thuế lũy tiến giúp tài trợ cho hệ thống dịch vụ công rộng khắp.',
    visaRouteNotes: { mobility: 'South Korea cấp visa du lịch kết hợp làm việc H-1 cho công dân các nước đối tác theo hạn ngạch hằng năm (2,000 suất cho người tham gia đến từ USA), mở cho độ tuổi 18–30, và loại trừ một số nhóm nghề chuyên môn. Hãy kiểm tra trên trang chính thức.' },
  },
  Taiwan: {
    englishEaseNote:
      'Taipei được xếp mức trung bình trong các đợt so sánh thành phố trước đây của EF; tiếng Quan Thoại là ngôn ngữ chính cho các dịch vụ hằng ngày.',
    airQualityNote:
      'Bộ Môi trường Taiwan cho biết các chất ô nhiễm có thể tích tụ và chất lượng không khí suy giảm từ khoảng tháng 10 đến tháng 3, tùy thời tiết và địa điểm.',
    hazardNote:
      'ThinkHazard phân loại ở cấp quốc gia; mức phơi nhiễm địa phương khác nhau. Hãy kiểm tra thành phố và quận bạn định đến.',
    tapWaterNote:
      'Nước máy đã xử lý ở các thành phố lớn nhìn chung được coi là an toàn, nhưng nhiều cư dân vẫn đun sôi hoặc lọc, và chất lượng có thể khác nhau ở đường ống cũ hoặc vùng nông thôn.',
    healthcareNote:
      'Người nước ngoài cư trú với giấy chứng nhận cư trú hợp lệ nhìn chung tham gia qua chủ sử dụng lao động hoặc sau sáu tháng cư trú; một số trường hợp ngoại lệ đủ điều kiện vẫn áp dụng.',
    taxProfileNote:
      'Người cư trú chịu thuế trên thu nhập có nguồn gốc Taiwan, thu nhập từ nguồn nước ngoài nhìn chung chịu thuế tối thiểu thay thế với người thu nhập cao; người không cư trú chỉ chịu thuế trên thu nhập nguồn Taiwan.',
    visaRouteNotes: { mobility: 'Các chương trình du lịch kết hợp làm việc của Taiwan mở cho một danh sách cố định các nước đối tác, với khoảng tuổi và hạn ngạch hằng năm theo từng thỏa thuận và thời gian lưu trú tối đa một năm không được đổi loại visa. Hãy kiểm tra danh sách đối tác trên trang chính thức.' },
  },
  Indonesia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 30.0 µg/m³, cho thấy ô nhiễm hạt thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard ghi nhận mức cao cho nhiều loại thiên tai ở cấp quốc gia, trong khi mức địa phương khác nhau đáng kể theo đảo và quận.',
    tapWaterNote:
      'Nước máy không an toàn để uống ở bất kỳ đâu tại Indonesia; nước đóng chai, nước đun sôi hoặc nước từ máy chiết rót là chuẩn mực (hướng dẫn của UK FCDO/CDC).',
    healthcareNote:
      'Bảo hiểm y tế quốc gia (BPJS/JKN) bao phủ công dân và một số người cư trú, nhưng nhiều người nước ngoài dùng bệnh viện tư và bảo hiểm quốc tế; chất lượng khác nhau theo vùng.',
    taxProfileNote:
      'Thuế thu nhập người cư trú lũy tiến đến 35% (OECD), trong khi người không cư trú chỉ chịu thuế trên thu nhập nguồn Indonesia; cách xử lý thu nhập làm việc từ xa từ nguồn nước ngoài có thể khác nhau.',
    visaRouteNotes: { remote: 'Visa E33G của Indonesia cấp thời gian lưu trú một năm, gia hạn trực tuyến, cho người làm việc từ xa có thỏa thuận với một công ty nước ngoài và thu nhập hằng năm có thể kiểm chứng tối thiểu US$60,000 (hãy kiểm tra chi tiết trên cổng thông tin di trú chính thức.', sponsored: 'Visa lao động E23 của Indonesia phải do một công ty bảo trợ nộp hồ sơ cùng giấy phép lao động từ Bộ Lao động (Ministry of Manpower), cấp thời gian lưu trú có giới hạn từ 180 ngày đến hai năm và do bên bảo trợ gia hạn) hãy kiểm tra trên cổng thông tin di trú chính thức.' },
  },
  Vietnam: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về trình độ tiếng Anh của người trưởng thành. Khả năng giao tiếp bằng tiếng Anh khi sử dụng dịch vụ còn tùy vào địa phương, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'CDC ghi nhận tình trạng ô nhiễm bụi mịn ở mức cao, đặc biệt tại Hà Nội, TP. Hồ Chí Minh và các tỉnh lân cận. Mức độ ô nhiễm thay đổi theo địa phương và mùa trong năm.',
    hazardNote:
      'ThinkHazard xếp nguy cơ bão nhiệt đới và ngập đô thị ở mức cao trên toàn quốc. Rủi ro thực tế tùy thuộc vào nơi ở, khu vực và mùa trong năm.',
    tapWaterNote:
      'CDC khuyến cáo không uống trực tiếp nước máy tại Việt Nam. Đá trong đồ uống cũng có thể được làm từ nguồn nước này.',
    healthcareNote:
      'CDC ghi nhận Hà Nội và TP. Hồ Chí Minh có bệnh viện, phòng khám tư phục vụ người nước ngoài, nhưng dịch vụ điều trị nội trú và chuyên khoa ở nơi khác còn hạn chế. Du khách nên mua bảo hiểm chi trả chi phí chuyển viện, kể cả ra nước ngoài khi cần cấp cứu.',
    taxProfileNote:
      'Người cư trú thuế tại Việt Nam phải nộp thuế trên thu nhập toàn cầu theo biểu thuế lũy tiến.',
    visaRouteNotes: { remote: 'Vietnam chưa có visa làm việc từ xa riêng; e-Visa chính thức cho phép lưu trú tới 90 ngày (hãy kiểm tra quy định hiện tại trên cổng thông tin của Immigration Department.', sponsored: 'Làm việc tại Vietnam nhìn chung yêu cầu giấy phép lao động) thường có thời hạn hai năm và được gia hạn một lần (và công ty phải trước hết đăng ký nhu cầu sử dụng lao động nước ngoài; hãy kiểm tra các bước trên trang chính thức.' },
  },
  Germany: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Người cư trú bắt buộc phải có bảo hiểm y tế. Phần lớn dùng bảo hiểm theo luật định, trong khi một số nhóm có thể hoặc bắt buộc dùng bảo hiểm tư nhân; quyền tham gia phụ thuộc tình trạng cư trú và thu nhập.',
    taxProfileNote:
      'Thuế thu nhập cá nhân theo lũy tiến, có khoản miễn thuế cơ bản và các bậc cao hơn áp dụng phía trên. Bản chất liệu rộng này không phải ước tính thuế suất thực nộp hay các khoản đóng góp xã hội của bạn.',
    visaRouteNotes: { mobility: 'Germany chỉ cho phép du lịch kết hợp làm việc theo các thỏa thuận song phương với một nhóm đối tác hạn chế như Australia, Japan, South Korea, Israel và Chile; giới hạn độ tuổi và hạn ngạch khác nhau, hãy kiểm tra trang của Federal Foreign Office.' },
  },
  Italy: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xác định nhiều rủi ro đáng kể trên toàn quốc, bao gồm động đất, lũ, núi lửa và cháy rừng. Mức phơi nhiễm khác nhau rất nhiều theo vùng và theo thị xã.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Người cư trú nước ngoài đủ điều kiện có thể đăng ký vào Italy’s National Health Service; việc tham gia có thể là bắt buộc hoặc tự nguyện tùy tình trạng cư trú và lý do lưu trú.',
    taxProfileNote:
      'Thuế thu nhập cá nhân áp thuế suất lũy tiến cấp quốc gia, có thể cộng thêm thuế vùng và thuế thành phố. Tình trạng cư trú, các khoản giảm trừ và thuế suất địa phương đều ảnh hưởng tổng thuế; đây chỉ là bản chất liệu chung, không phải ước tính cho cá nhân.',
    visaRouteNotes: { mobility: 'Italy chỉ cấp visa du lịch kết hợp làm việc thông qua các chương trình di chuyển thanh niên song phương với một nhóm quốc gia đối tác hạn chế; ví dụ với Canada, người 18–35 tuổi có thể lưu trú tới 12 tháng. Hãy xác nhận điều kiện dành cho quốc gia của bạn trên trang chính thức.' },
  },
  Netherlands: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Waternet cho biết nước máy an toàn để uống trên toàn Netherlands; tuy nhiên các khuyến nghị địa phương và nguồn nước tự cấp có thể khác đi.',
    healthcareNote:
      'Người sống hoặc làm việc tại Netherlands bắt buộc phải mua bảo hiểm y tế cơ bản của nước này. Đây là loại bảo hiểm bắt buộc có quy định chặt, không phải nhận định về mức phí bảo hiểm.',
    taxProfileNote:
      'Người cư trú nộp thuế thu nhập lũy tiến, cách tính thuế chia theo loại hình thu nhập. Nhãn rộng này không phản ánh các khoản giảm trừ, quyền hưởng chính sách riêng hay thuế suất thực của bạn.',
    visaRouteNotes: { mobility: 'Netherlands có các chương trình trao đổi du lịch kết hợp làm việc dành cho người trẻ đến từ một nhóm quốc gia đối tác hạn chế; người 18–30 tuổi có thể lưu trú tới một năm. Hãy xác nhận quốc gia của bạn có đủ điều kiện hay không trên trang chính thức.' },
  },
  Malaysia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 16.0 µg/m³, cho thấy ô nhiễm bụi mịn xảy ra thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đã qua xử lý nhưng nhìn chung không khuyến khích uống trực tiếp; phần lớn cư dân và du khách đun sôi hoặc dùng nước đóng chai, chất lượng còn tùy khu vực và hệ thống ống dẫn.',
    healthcareNote:
      'Y tế công được trợ giá mạnh (bao phủ toàn dân) song song với khu vực tư nhân lớn; người nước ngoài thường dùng cơ sở y tế tư và mua bảo hiểm tư nhân.',
    taxProfileNote:
      'Malaysia áp thuế lũy tiến cho cá nhân cư trú và thuế suất cố định cho người không cư trú; một số khoản thu nhập từ nước ngoài chuyển về Malaysia được miễn thuế. Hãy kiểm tra quy định miễn thuế hiện hành và tình trạng cư trú thuế của bạn trước khi dựa vào đó.',
    visaRouteNotes: { remote: 'DE Rantau Nomad Pass của Malaysia là Professional Visit Pass dành cho digital nomad nước ngoài có thu nhập ít nhất USD 36,000 một năm (cao hơn với các vai trò phi công nghệ), có hiệu lực 3–12 tháng và có thể gia hạn lên tới 48 tháng (hãy xác nhận trên trang chính thức của MDEC.', mobility: 'Visa Work and Holiday của Malaysia chỉ chạy theo chương trình song phương với Australia dành cho người 18–30 tuổi; thời hạn lưu trú 12 tháng cho phép làm việc tối đa sáu tháng cho mỗi công ty) hãy xác nhận trên trang của Immigration Department.', sponsored: 'Employment Pass gắn với một công ty Malaysia, nơi phải đăng ký với Expatriate Services Division trước khi hồ sơ cấp pass được xử lý; thời hạn khác nhau tùy theo từng hạng mục (hãy xác nhận trên cổng thông tin chính thức của ESD.' },
  },
  Singapore: {
    englishEaseNote:
      'Tiếng Anh là ngôn ngữ làm việc tại Singapore trong trường học, kinh doanh, chính quyền và biển chỉ dẫn; đời sống hằng ngày cũng đa ngôn ngữ.',
    airQualityNote:
      'Chất lượng không khí tại Singapore nhìn chung khá tốt, nhưng khói cháy rừng vượt biên giới có thể tràn vào trong mùa gió mùa Tây Nam, thường từ tháng 8 đến tháng 10. Đợt khói tháng 10 năm 2026 có thời điểm đạt mức không tốt cho sức khỏe.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'PUB cho biết nước máy đã qua xử lý đạt chuẩn nước uống quốc gia và của WHO, an toàn để uống mà không cần lọc thêm.',
    healthcareNote:
      'Người nước ngoài cư trú nên tính sẵn bảo hiểm qua doanh nghiệp hoặc tư nhân: hướng dẫn của Ministry of Health nói rằng người giữ long-term visit pass không được hưởng các khoản trợ cấp y tế dành cho công dân và thường trú nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân cho người cư trú theo lũy tiến nhưng khá thấp, mức cao nhất 24%; thuế suất cho người không cư trú và quy định về thu nhập từ nguồn nước ngoài khác đi. Đây không phải ước tính thuế cho cá nhân.',
    visaRouteNotes: { sponsored: 'Employment Pass phải do một công ty Singapore nộp đơn; ứng viên cần mức lương đủ điều kiện tối thiểu SGD 5,600 một tháng (SGD 6,200 trong lĩnh vực tài chính), tăng theo độ tuổi, cùng 40 điểm COMPASS. Hãy xác nhận các ngưỡng hiện tại trên trang của MOM.' },
  },
  'United Arab Emirates': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 36.4 µg/m³, cao hơn mức khuyến nghị hằng năm 5 µg/m³ của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp ngập ven biển, sạt lở, thiếu nước và nắng nóng gay gắt ở mức cao trên toàn quốc. Điều kiện khác nhau giữa các tiểu vương quốc; hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy khử mặn từ biển đạt tiêu chuẩn và nhìn chung được coi là an toàn để uống, dù nhiều cư dân vẫn thích nước đóng chai.',
    healthcareNote:
      'Bảo hiểm y tế bắt buộc tại Dubai và Abu Dhabi, yêu cầu áp cho thêm nhiều tiểu vương quốc đang được triển khai dần; hãy xác nhận quy định cho tiểu vương quốc và loại visa cụ thể.',
    taxProfileNote:
      'UAE không đánh thuế thu nhập cá nhân, nhưng VAT là 5% và thuế doanh nghiệp áp dụng cho các công ty. Tình trạng cư trú thuế, cơ cấu doanh nghiệp và nghĩa vụ tại nước gốc của bạn vẫn cần được tính đến.',
    visaRouteNotes: { remote: 'Visa làm việc từ xa (virtual work visa) của UAE là giấy phép cư trú tự bảo trợ một năm dành cho người làm việc cho các công ty bên ngoài UAE, yêu cầu chứng nhận lương tối thiểu USD 3,500 một tháng. Hãy xác nhận trên trang chính thức.', sponsored: 'Visa lao động tiêu chuẩn của UAE do công ty nộp đơn và thường có hiệu lực hai năm, có thể gia hạn; hãy xác nhận các điều kiện trên trang chính thức về visa lao động của chính phủ.' },
  },
  Norway: {
    englishEaseNote:
      'Tiếng Anh được hiểu rộng rãi và dùng được cho nhiều tương tác hằng ngày, nhất là ở các thành phố. Tiếng Na Uy quan trọng cho việc hòa nhập sâu hơn và thường là yêu cầu khi xin việc.',
    airQualityNote:
      'Ô nhiễm không khí khác nhau theo nơi và theo mùa. Giao thông đường bộ và đốt củi là các nguồn chính ở quy mô địa phương, và sưởi ấm nhà ở có thể làm bụi mịn tăng thêm trong những đợt lạnh.',
    hazardNote:
      'Thẩm định rủi ro quốc gia xác định lũ sông, lũ mặt và ngập ven biển cùng sạt lở là các rủi ro chính. Mức phơi nhiễm khác nhau rất mạnh theo địa phương; hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Food Safety Authority của Norway báo cáo khoảng 99.7% cư dân nhận nước có chất lượng vệ sinh đạt yêu cầu từ hệ thống công cộng. Nguồn nước tự cấp có thể khác đi.',
    healthcareNote:
      'Người sống tại Norway và có đủ các mối ràng buộc thuế yêu cầu thường gia nhập hệ thống Bảo hiểm Quốc gia; tình trạng cư trú và làm việc quyết định thời điểm bảo hiểm có hiệu lực.',
    taxProfileNote:
      'Người cư trú thuế nhìn chung bị đánh thuế trên thu nhập và tài sản toàn cầu; thuế theo bậc lũy tiến cộng thêm vào thuế thu nhập chung. Bản chất liệu rộng này không phải ước tính thuế suất thực của bạn.',
    visaRouteNotes: { mobility: 'Giấy phép du lịch kết hợp làm việc của Norway chỉ dành cho người trẻ đến từ các quốc gia đối tác như Canada, Australia, New Zealand, Japan và Argentina, với thời hạn lưu trú tới một năm và giới hạn tối đa sáu tháng cho mỗi công ty. Hãy xác nhận trên trang của UDI.' },
  },
  Sweden: {
    englishEaseNote:
      'Tiếng Anh phổ biến và dùng được cho nhiều tương tác hằng ngày. Tiếng Thụy Điển hữu ích cho việc hòa nhập sâu hơn và là yêu cầu ở nhiều công việc.',
    airQualityNote:
      'Mức nền ô nhiễm không khí nhìn chung thấp, nhưng một số điểm nóng đô thị có nồng độ hạt cao hơn. Giao thông, lốp xe gai và đốt củi địa phương góp phần gây ra các đợt tăng đột biến.',
    hazardNote:
      'Thẩm định quốc gia nêu bật lũ sông và ngập ven biển là rủi ro chính, ngoài ra còn có ngập đô thị và cháy rừng. Mức phơi nhiễm thay đổi theo địa phương; hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Sweden’s Food Agency cho biết nước máy công cộng có thể uống trực tiếp từ vòi. Giếng nước tư nhân vẫn là trách nhiệm của chủ nhà.',
    healthcareNote:
      'Y tế công phổ quát, chủ yếu tài trợ bằng thuế với mức phí thấp; chất lượng nhìn chung cao, nhưng thời gian chờ khác nhau theo vùng. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập gồm cả thuế địa phương tùy từng đô thị, và thuế quốc gia chỉ áp ở mức thu nhập cao hơn. Nhãn rộng này không dự đoán được lương thực lãnh của bạn.',
    visaRouteNotes: { mobility: 'Giấy phép du lịch kết hợp làm việc của Sweden chỉ áp dụng cho người 18–30 tuổi từ các đối tác như Australia, Canada, Japan, New Zealand và South Korea, lưu trú tối đa một năm. Hãy kiểm tra trên trang của Cục Di trú (Migrationsverket).' },
  },
  France: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard nêu bật lũ, sạt lở, thiếu nước và cháy rừng ở cấp quốc gia; các lãnh thổ hải ngoại và vùng chính quốc có mức phơi nhiễm khác nhau.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Hệ thống PUMa của France bao phủ những người làm việc hoặc cư trú ổn định và hợp pháp tại đó; việc mở quyền hưởng bảo hiểm cần đáp ứng điều kiện cư trú hoặc làm việc.',
    taxProfileNote:
      'Thuế thu nhập cho người cư trú theo thang lũy tiến và hệ số hộ gia đình; các khoản đóng góp xã hội và hoàn cảnh gia đình cũng ảnh hưởng tổng thuế. Đây chỉ là bản chất liệu chung.',
    visaRouteNotes: { mobility: 'France cấp visa du lịch kết hợp làm việc theo các thỏa thuận song phương với các quốc gia đối tác; ví dụ với Japan, người 18–30 tuổi có thể lưu trú một năm và chỉ một lần duy nhất. Hãy xác nhận quốc gia của bạn có đủ điều kiện hay không trên trang chính thức France-Visas.' },
  },
  India: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'CDC coi ô nhiễm không khí là mối lo sức khỏe cộng đồng lớn trên khắp India, ảnh hưởng cả vùng đô thị, ven đô và nông thôn. Mức ô nhiễm và khuyến nghị tại chỗ thay đổi từng ngày.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung không an toàn để uống khi chưa xử lý; khoảng một phần tư mẫu tại hộ gia đình không đạt chuẩn vi sinh trong đợt đánh giá năm 2024, vì vậy hãy đun sôi hoặc dùng nước đóng chai.',
    healthcareNote:
      'Hệ thống công lớn (gồm cả các chương trình như Ayushman Bharat) song song với khu vực tư chiếm ưu thế; chất lượng chênh nhau rất nhiều, và nhiều cư dân lẫn người nước ngoài chọn dịch vụ tư.',
    taxProfileNote:
      'Thuế thu nhập lũy tiến theo nhiều bậc, thuế suất biên cao nhất khoảng 30% (cộng thêm phụ thu) theo chế độ mới hơn; người cư trú chịu thuế trên thu nhập toàn cầu.',
    visaRouteNotes: { remote: 'Danh mục visa chính thức của Bureau of Immigration không có hạng mục riêng cho digital nomad, nên người làm việc từ xa hiện dùng visa du lịch hoặc công tác thông thường. Hãy kiểm tra các hạng mục hiện tại trên boi.gov.in.', sponsored: 'Visa lao động Employment (E) của India dành cho chuyên gia tay nghề cao được một tổ chức tại India thuê, yêu cầu tổng lương trên Rs 16.25 lakh mỗi năm; visa gắn với một công ty cụ thể, nên đổi công ty nghĩa là phải xin visa mới.' },
  },
  Greece: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 14.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard nêu bật nhiều rủi ro ở cấp quốc gia, gồm động đất, cháy rừng và thiếu nước. Tổng quan quốc gia của nó chỉ là gợi ý sàng lọc; điều kiện khác nhau rất mạnh theo đảo, vùng và thị xã.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống, dù nước đóng chai phổ biến ở một số vùng.',
    healthcareNote:
      'Hệ thống y tế quốc gia công cộng có bao phủ toàn dân; khả năng tiếp cận và tài trợ theo lịch sử chưa đồng đều, dịch vụ tư nhân rất phổ biến. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến kèm các khoản đóng góp xã hội; thuế suất thực thay đổi theo thu nhập. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Bộ Ngoại giao Greece vận hành Digital Nomad Visa chuyên biệt (một national D visa) dành cho người làm việc cho công ty ở nước ngoài (hãy xác nhận mức thu nhập hiện tại và các bước xin visa trên trang chính thức của MFA.', mobility: 'Visa Work and Holiday của Greece với Australia dành cho người từ 18–30 tuổi, giới hạn 500 người mỗi nước mỗi năm, cho thời gian lưu trú tối đa 12 tháng) hãy kiểm tra hạn mức nhận hiện tại trên trang chính thức của bộ.', sponsored: 'Việc làm đòi hỏi trình độ cao cần sự chấp thuận trước từ Ministry of Migration and Asylum và hợp đồng ít nhất sáu tháng với mức lương gộp hằng năm tối thiểu gấp 1.6 lần trung bình, dẫn tới EU Blue Card.' },
  },
  Belgium: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Bảo hiểm y tế công phổ quát qua an sinh xã hội; phần lớn dịch vụ tiếp cận được, có một số khoản đồng chi trả. Chất lượng và thời gian chờ khác nhau. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến với thuế suất đỉnh cao và các khoản đóng góp xã hội; gánh nặng thực thay đổi. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Các trang di trú chính thức của Belgium không có lộ trình riêng cho digital nomad; người làm việc từ xa ngoài EU thường cần giấy phép gắn với một công ty tại Belgium. Hãy kiểm tra các lựa chọn hiện tại trên các cổng thông tin liên bang.', mobility: 'Các visa du lịch kết hợp làm việc của Belgium cho phép cư trú một năm với công việc có lương thỉnh thoảng, dành cho đối tác như Canada, độ tuổi 18–30 tính cả hai đầu, và thông thường mỗi người chỉ được tham gia một lần.', sponsored: 'Công nhân ngoài EEA lưu trú trên 90 ngày cần giấy phép đơn có thời hạn, do công ty Belgium nộp qua quầy một cửa của vùng và được cấp cùng với Immigration Office.' },
  },
  'Czech Republic': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13 µg/m³, cao hơn mức khuyến nghị hằng năm 5 µg/m³ của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Bảo hiểm y tế công phổ quát; dịch vụ nhìn chung dễ tiếp cận và chi phí hợp lý. Chất lượng và thời gian chờ khác nhau. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân gần như cố định 15%, tăng lên 23% khi vượt ngưỡng thu nhập năm cao; thuế suất tương đối thấp. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Chương trình Digital Nomad Program nhận các chuyên gia IT hoặc marketing tay nghề cao từ mười hai quốc tịch được liệt kê, với thu nhập tối thiểu bằng 1.5 lần tổng mức lương gộp trung bình hằng năm, xem hướng dẫn của Ministry of Industry and Trade.', mobility: 'Visa dài hạn du lịch kết hợp làm việc của Czechia chỉ dành cho công dân của chín nước đối tác, gồm Australia, Canada, Japan, South Korea, Taiwan và New Zealand, với giới hạn tuổi và hạn mức thay đổi theo từng thỏa thuận.', sponsored: 'Employee Card là giấy phép cư trú dài hạn cho phép công dân nước thứ ba cư trú và làm việc tại Czechia, có thể gia hạn lặp lại, tối đa hai năm mỗi lần.' },
  },
  Poland: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 15.4 µg/m³, cho thấy ô nhiễm bụi mịn xảy ra thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Bảo hiểm y tế công (NFZ) phủ rộng, nhưng thời gian chờ có thể dài và dịch vụ tư được dùng phổ biến. Khả năng tiếp cận khác nhau. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến (12%/32%) kèm các khoản đóng góp bảo hiểm xã hội; thuế suất thực thay đổi. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Hướng dẫn chính thức của Poland không liệt kê visa digital nomad riêng, nên lưu trú dài hạn hiện đi qua visa quốc gia cùng giấy phép cư trú mục đích làm việc hoặc kinh doanh (hãy kiểm tra lộ trình hiện tại trên gov.pl.', mobility: 'Poland có thỏa thuận du lịch kết hợp làm việc với New Zealand, Australia, Taiwan, Japan, Chile, South Korea, Argentina và Peru, với mỗi hiệp định song phương đặt giới hạn tuổi và hạn mức riêng.', sponsored: 'Poland xử lý việc làm ngoài EU qua giấy phép lao động gắn với công ty và giấy phép cư trú mục đích làm việc với điều kiện thay đổi theo từng loại) hãy kiểm tra quy định hiện tại trên gov.pl và các trang cổng thông tin dành cho người nước ngoài.' },
  },
  Croatia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy đạt tiêu chuẩn nước uống của EU và nhìn chung an toàn để uống.',
    healthcareNote:
      'Bảo hiểm y tế công phổ quát tài trợ qua quỹ y tế quốc gia; phạm vi bao phủ rộng. Khả năng tiếp cận và thời gian chờ khác nhau. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến kèm thuế phụ địa phương thay đổi theo từng thị xã; thuế suất thực khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Lưu trú tạm thời cho digital nomad của Croatia yêu cầu thu nhập hàng tháng tối thiểu €3,622.50, kéo dài tối đa 18 tháng với một lần gia hạn sáu tháng có thể áp dụng, và cho phép nộp đơn mới sáu tháng sau khi hết hạn.', mobility: 'Croatia cho phép lưu trú tạm thời để làm việc, học tập và mục đích khác, nhưng các trang MUP chính thức không nêu nước đối tác du lịch kết hợp làm việc nào. Hãy xác nhận điều kiện hiện tại cho thanh niên với Ministry of the Interior.', sponsored: 'Lưu trú tạm thời để làm việc được cấp dạng giấy phép kết hợp cư trú và làm việc tối đa một năm, nộp tại lãnh sự quán Croatia hoặc, với công dân được miễn visa, tại cảnh sát địa phương.' },
  },
  Iceland: {
    englishEaseNote:
      'Tiếng Anh được nói phổ biến, trong khi tiếng Iceland vẫn là ngôn ngữ quốc gia.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 3.7 µg/m³, thấp hơn mức khuyến nghị hằng năm 5 µg/m³ của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy nhìn chung an toàn để uống, lấy từ nguồn tự nhiên dồi dào đáp ứng tiêu chuẩn quốc gia khắt khe. Không phải tư vấn cá nhân.',
    healthcareNote:
      'Y tế công phổ quát tài trợ bằng thuế; chất lượng nhìn chung cao, có một số khoản phí và khác biệt theo vùng. Không phải tư vấn cá nhân.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến cộng phần thuế đô thị; thuế suất thực thay đổi. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Visa dài hạn làm việc từ xa của Iceland cho phép lưu trú 90–180 ngày cho người làm việc từ xa cho công ty nước ngoài; áp dụng điều kiện về thu nhập và bảo hiểm y tế (hãy kiểm tra trên trang chính thức island.is.', mobility: 'Hướng dẫn giấy phép lao động chính thức của Iceland liệt kê các giấy phép cư trú dựa trên thỏa thuận thanh niên trong nhóm miễn trừ nhưng không nêu tên nước đối tác) hãy xác nhận điều kiện đủ với Directorate of Immigration.', sponsored: 'Công nhân ngoài EEA cần giấy phép lao động tạm thời gắn với một công ty, do công ty nộp cùng giấy phép cư trú tại Directorate of Immigration, với các loại như chuyên môn chuyên gia và thiếu hụt lao động.' },
  },
  Philippines: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 19.0 µg/m³, cho thấy ô nhiễm bụi mịn xảy ra thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra kỹ thành phố, đảo và quận điểm đến.',
    tapWaterNote:
      'CDC khuyên tuân thủ thói quen ăn uống an toàn và khuyến cáo tiêm chủng thương hàn cho hầu hết du khách, điều này cho thấy nước máy nhìn chung không được coi là an toàn để uống (wwwnc.cdc.gov/travel/destinations/traveler/none/philippines).',
    healthcareNote:
      'PhilHealth cung cấp phạm vi bao phủ công gần như toàn dân, nhưng chất lượng cơ sở giữa vùng đô thị và nông thôn chênh nhau nhiều, và nhiều cư dân lẫn người nước ngoài dựa vào dịch vụ tư.',
    taxProfileNote:
      'Công dân cư trú và người nước ngoài cư trú chịu thuế trên thu nhập toàn cầu theo thang lũy tiến, trong khi người không cư trú nhìn chung chỉ chịu thuế trên thu nhập có nguồn từ Philippines.',
    visaRouteNotes: { remote: 'Không có visa digital nomad hay làm việc từ xa riêng nào xuất hiện trên các trang chính thức của Bureau of Immigration, nên người làm việc từ xa hiện dùng visa nhập cảnh và việc làm thông thường (hãy xác nhận các hạng mục với Bureau.', mobility: 'Philippines không liệt kê chương trình du lịch kết hợp làm việc nào trên các trang chính phủ chính thức, nên khách du lịch trẻ phải dùng nhập cảnh du lịch chuẩn) hãy xác nhận trực tiếp với Department of Foreign Affairs.', sponsored: 'Visa việc làm 9(g) do công ty Philippines tuyển dụng nộp cho Bureau of Immigration và chỉ được cấp ở nước ngoài sau khi Department of Foreign Affairs chấp thuận.' },
  },
  Turkey: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 19.2 µg/m³, cho thấy ô nhiễm bụi mịn xảy ra thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy ở các thành phố lớn được khử chlorine và nhìn chung được coi là an toàn, tuy nhiên nhiều cư dân vẫn thích nước đóng chai và chất lượng có thể khác nhau theo khu vực.',
    healthcareNote:
      'Hệ thống bảo hiểm y tế xã hội phổ quát (GSS) bao phủ người cư trú, song song với khu vực bệnh viện tư lớn mà nhiều người nước ngoài sử dụng.',
    taxProfileNote:
      'Người cư trú chịu thuế trên thu nhập toàn cầu theo thuế suất lũy tiến.',
    visaRouteNotes: { remote: 'Visa digital nomad của Türkiye bắt đầu bằng đăng ký trước trực tuyến qua cổng GoTürkiye chính thức, sau đó là đơn xin visa tại lãnh sự quán, và điều kiện đủ chỉ giới hạn cho các quốc tịch được liệt kê.', mobility: 'Các nguồn chính thức của Türkiye được tra cứu không có danh sách đối tác du lịch kết hợp làm việc công bố nào, nên người xin trẻ nên hỏi Ministry of Foreign Affairs xem hiệp định thanh niên song phương nào có áp dụng cho họ.', sponsored: 'Türkiye yêu cầu đơn xin giấy phép lao động do công ty khởi tạo qua cổng calismaizni.gov.tr chính thức, với giấy phép gắn với công ty và công việc cụ thể. Hãy kiểm tra điều kiện hiện tại tại đó.' },
  },
  Georgia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 16.9 µg/m³, cho thấy ô nhiễm bụi mịn xảy ra thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng như gợi ý sàng lọc và kiểm tra thị xã cùng địa chỉ điểm đến.',
    tapWaterNote:
      'Nước máy ở Tbilisi được xử lý đạt chuẩn WHO và được xem là an toàn rộng rãi (theo Georgian Water and Power), nhưng độ tin cậy giảm xuống ngoài thủ đô và trong các tòa nhà thời Liên Xô cũ.',
    healthcareNote:
      'Chương trình y tế công phổ quát song song với khu vực tư đáng kể; phạm vi bao phủ và chất lượng khác nhau, và nhiều người nước ngoài dùng cơ sở tư hoặc bảo hiểm quốc tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân cố định 20% (OECD), với chế độ 1% cho doanh nghiệp nhỏ/cá nhân kinh doanh dành cho người tự do đủ điều kiện.',
    visaRouteNotes: { remote: 'Người làm việc từ xa thường dựa vào thời gian miễn visa tối đa một năm của Georgia dành cho công dân của nhiều nước (hãy kiểm tra chính sách visa hiện tại trên cổng lãnh sự chính thức.', sponsored: 'Từ 1 March 2026, người nước ngoài không có cư trú vĩnh viễn cần quyền làm việc từ State Employment Support Agency) gắn với công ty cho lao động làm thuê (qua cổng labourmigration chính thức.' },
  },
  Brazil: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 10.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia trên một quốc gia rất rộng lớn; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tiểu bang, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy ở các thành phố lớn thường được xử lý, nhưng CDC khuyến cáo nên tránh nước và đá không đóng chai ở nhiều khu vực, và ghi nhận mức tiếp cận vệ sinh không đồng đều (cdc.gov/yellow-book/hcp/americas-caribbean/brazil.html).',
    healthcareNote:
      'Hệ thống SUS do ngân sách tài trợ cung cấp dịch vụ chăm sóc phổ cập, miễn phí cho người dân và khách đến, với khoảng một phần tư dân số vẫn có thêm bảo hiểm y tế tư nhân (hồ sơ Brazil của Commonwealth Fund).',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế suất lũy tiến từ 7.5% đến 27.5% (taxsummaries.pwc.com/Brazil/Individual/Taxes-on-personal-income).',
    visaRouteNotes: { remote: 'Visa làm việc từ xa (digital nomad) VITEM XIV của Brazil yêu cầu bằng chứng thu nhập nước ngoài khoảng US$1,500 mỗi tháng (hoặc US$18,000 trong quỹ) và cấp cư trú ban đầu tối đa một năm (hãy kiểm tra các ngưỡng hiện tại trên trang chính thức.', mobility: 'Brazil không có chương trình du lịch kết hợp làm việc chung; quyền tiếp cận hiện dựa vào một vài thỏa thuận song phương như thỏa thuận với South Korea, có hiệu lực từ 2025) hãy kiểm tra điều kiện đủ trên trang chính thức.', sponsored: 'Việc làm do công ty bảo trợ đi qua visa lao động tạm thời (temporary work visa), yêu cầu một công ty hoặc bên ký hợp đồng ở Brazil cùng phê duyệt cho phép lao động trước (hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Argentina: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia trên một quốc gia rất rộng lớn; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tỉnh, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy ở Buenos Aires và phần lớn các thành phố lớn thường được xử lý và coi là uống được, nhưng CDC khuyên áp dụng các biện pháp phòng ngừa thức ăn và nước uống thông thường, thêm thận trọng ở vùng nông thôn (wwwnc.cdc.gov/travel/destinations/traveler/none/argentina).',
    healthcareNote:
      'Hệ thống ba tầng gồm bệnh viện công, quỹ y tế theo công đoàn (obras sociales) và bảo hiểm tư nhân prepaga; chăm sóc công miễn phí nhưng chất lượng khác nhau theo tỉnh (Commonwealth Fund/khung PMO).',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế suất lũy tiến từ 5% đến 35% (taxsummaries.pwc.com/argentina/individual/taxes-on-personal-income).',
    visaRouteNotes: { remote: 'Argentina cấp cho digital nomad giấy phép cư trú tạm thời 180 ngày, gia hạn thêm một kỳ bằng, và chỉ dành cho công dân của các nước được nhập cảnh không cần visa khi du lịch (hãy kiểm tra yêu cầu hiện tại trên trang chính thức.', mobility: 'Argentina không công bố hình thức cư trú du lịch kết hợp làm việc chung trong danh sách cư trú tạm thời chính thức; quyền đi lại hiện dựa vào các thỏa thuận song phương cụ thể) hãy kiểm tra điều kiện đủ trên trang chính thức.', sponsored: 'Việc làm bảo trợ dùng hình thức cư trú tạm thời cho lao động di trú, yêu cầu hợp đồng lao động đã ký và công ty đã đăng ký với ARCA và sổ đăng ký requirentes của DNM; được cấp một năm, có thể gia hạn.' },
  },
  Chile: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 17.2 µg/m³, cho thấy ô nhiễm bụi mịn thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia trên dải đất rất dài; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra vùng, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy được xử lý và nhìn chung an toàn ở Santiago và hầu hết thành phố, dù ở vùng Atacama phía bắc thường được khuyên dùng nước đóng chai; CDC xếp Chile vào nhóm các nước có nước máy an toàn.',
    healthcareNote:
      'Khoản đóng góp y tế bắt buộc 7% có thể hướng vào quỹ công FONASA hoặc các gói tư nhân ISAPRE; khoảng tám trên mười người dân dùng FONASA (hồ sơ Chile của Commonwealth Fund).',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế suất lũy tiến lên tới 40%, có thể áp dụng tín dụng thuế nước ngoài (taxatlas.io/country/chile).',
    visaRouteNotes: { remote: 'Chile hiện không liệt kê phân loại riêng cho digital nomad trong các tuyến cư trú tạm thời chính thức; người làm việc từ xa thường nộp đơn theo loại cư trú tạm thời chung (hãy kiểm tra các lựa chọn hiện tại trên trang chính thức.', mobility: 'Chile chấp nhận cư trú tạm thời du lịch kết hợp làm việc cho công dân của các nước có thỏa thuận có đi có lại hiệu lực, với quy định về tuổi và thời hạn do mỗi thỏa thuận quy định) hãy kiểm tra thỏa thuận của bạn trên trang chính thức SERMIG.', sponsored: 'Việc làm bảo trợ dùng hình thức cư trú tạm thời cho hoạt động có trả lương, yêu cầu hợp đồng lao động với một công ty đặt trụ sở tại Chile, được công chứng và thường nộp từ nước ngoài; kéo dài tối đa hai năm và có thể gia hạn.' },
  },
  Panama: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 4.8 µg/m³, trong ngưỡng khuyến nghị hằng năm 5 µg/m³ của WHO. Điều kiện địa phương vẫn có thể khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tỉnh, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy ở thành phố Panama được xử lý và nhìn chung được coi là uống được, dù một số khu vực ngoài thủ đô thì khác nhau.',
    healthcareNote:
      'Hệ thống công (MINSA và CSS) tồn tại song song với các bệnh viện tư nhân được đánh giá cao, đặc biệt ở thành phố Panama.',
    taxProfileNote:
      'Panama chỉ đánh thuế thu nhập có nguồn gốc Panama theo hệ thống lãnh thổ; thu nhập từ nước ngoài nhìn chung được miễn (cẩm nang International Tax của Chambers).',
    visaRouteNotes: { remote: 'Visa làm việc từ xa ngắn hạn của Panama (Executive Decree 198 of 2021) yêu cầu thu nhập nước ngoài hàng năm tối thiểu B/.36,000 và được cấp chín tháng, gia hạn thêm một lần chín tháng khác.', sponsored: 'Việc làm do công ty bảo trợ yêu cầu một công ty hoặc bên ký hợp đồng ở Panama cùng giấy phép lao động liên quan và giấy phép di trú. Hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Uruguay: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 11.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tỉnh (departamento), thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy được doanh nghiệp nhà nước OSE xử lý và nhìn chung được coi là uống được trên toàn quốc.',
    healthcareNote:
      'Hệ thống Y tế Tích hợp Quốc gia (SNIS) cung cấp độ bao phủ gần như phổ quát qua cơ sở công ASSE và các mutualista tư nhân.',
    taxProfileNote:
      'Uruguay vận hành hệ thống thuế theo lãnh thổ, và ưu đãi miễn thuế cho người mới cư trú miễn hầu hết thu nhập nước ngoài trong tối đa 11 năm (PwC Uruguay residence).',
    visaRouteNotes: { remote: 'Uruguay có một tuyến cư trú tạm thời làm việc từ xa chính thức; áp dụng các ngưỡng thu nhập và thời gian cư trú (hãy kiểm tra các ngưỡng hiện tại trên trang chính thức.', mobility: 'Không có tuyến du lịch kết hợp làm việc chung nào hiện được công bố cho Uruguay trên các kênh di trú chính thức) hãy kiểm tra tính khả dụng trên trang chính thức.', sponsored: 'Việc làm do công ty bảo trợ yêu cầu một công ty Uruguay và giấy phép di trú trước; áp dụng các điều kiện về thời hạn và thu nhập (hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  'South Africa': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 15.5 µg/m³, cao hơn mức khuyến nghị hằng năm 5 µg/m³ của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tỉnh, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy nhìn chung an toàn ở các thành phố lớn như Cape Town và Johannesburg, nhưng chất lượng ngày càng thiếu ổn định, và vùng nông thôn có thể cần nước đóng chai.',
    healthcareNote:
      'Nam Phi có hệ thống hai tầng: khu vực công quá tải mà phần lớn dân dùng và các bệnh viện tư nhân chất lượng cao; phần lớn người nước ngoài dùng gói bảo hiểm y tế tư (medical aid).',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến từ 18% đến 45%, người cư trú bị đánh thuế trên thu nhập toàn cầu.',
    visaRouteNotes: { remote: 'Visa khách làm việc từ xa của South Africa yêu cầu hợp đồng với một công ty nước ngoài và bằng chứng lương gộp tối thiểu R650,796 mỗi năm, có thể kéo dài từ ba tháng đến ba năm (hãy kiểm tra trên danh mục chính thức của DHA.', sponsored: 'Việc làm bảo trợ có kỹ năng đi qua Critical Skills Work Visa hoặc visa lao động chung, cả hai đều yêu cầu một công ty South Africa và kiểm định nghề nghiệp hoặc bằng cấp) hãy kiểm tra tiêu chí hiện tại trên trang chính thức.' },
  },
  Morocco: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra vùng, thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Hướng dẫn của Bộ Ngoại giao Mỹ và CDC khuyến cáo không uống nước máy ở hầu hết các vùng của Morocco; nên dùng nước đóng chai hoặc nước đã xử lý.',
    healthcareNote:
      'Morocco có hệ thống hai tầng với bảo hiểm công bắt buộc (AMO) cho người làm việc chính thức và các phòng khám tư phát triển tốt ở thành phố lớn; người không làm công thường không có bảo hiểm tự động, nên nhiều người nước ngoài tự mua bảo hiểm tư.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến từ 0% lên tới 38%, người cư trú bị đánh thuế trên thu nhập toàn cầu.',
    visaRouteNotes: { remote: 'Hiện chưa công bố visa làm việc từ xa riêng trên các kênh di trú chính thức của Morocco; có thể tồn tại một tuyến hạn chế (hãy kiểm tra trên trang chính thức.', sponsored: 'Việc làm do công ty bảo trợ yêu cầu một công ty Morocco và phê duyệt giấy phép lao động của chính phủ; có thể áp dụng các điều kiện về nghề nghiệp và hạn ngạch) hãy kiểm tra trên trang chính thức.' },
  },
  Egypt: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 40.6 µg/m³, cho thấy ô nhiễm bụi mịn thường xuyên ở cấp quốc gia. Điều kiện theo thành phố và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra tỉnh (governorate), thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy nhìn chung không an toàn để uống ngoài các khách sạn du lịch quốc tế; nước đóng chai là chuẩn mực (CDC Yellow Book, Egypt).',
    healthcareNote:
      'Chăm sóc công có sẵn qua hệ thống bảo hiểm y tế toàn dân (Universal Health Insurance System), nhưng phần lớn người nước ngoài dùng bệnh viện tư, được trang bị tốt ở Cairo và Alexandria.',
    taxProfileNote:
      'Thuế thu nhập tính theo nguồn phát sinh: thu nhập làm việc kiếm được trong Egypt bị đánh thuế lũy tiến tới 27.5%, còn lương hưu và tiền công cho công việc làm ở nước ngoài nhìn chung không bị thuế, dù người cư trú vẫn bị thuế với cổ tức và lãi bán cổ phiếu từ nước ngoài.',
    visaRouteNotes: { remote: 'Hiện chưa công bố visa làm việc từ xa riêng trên các kênh di trú chính thức của Egypt; có thể tồn tại một tuyến hạn chế (hãy kiểm tra trên trang chính thức.', sponsored: 'Giấy phép lao động bảo trợ yêu cầu một công ty Egypt và phê duyệt từ bộ lao động; có thể áp dụng hạn ngạch công ty và giới hạn thời hạn) hãy kiểm tra trên trang chính thức.' },
  },
  Kenya: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra hạt (county), thành phố, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy nhìn chung không được khuyên dùng để uống; nước đóng chai hoặc đã xử lý là chuẩn, và nguồn cấp của đô thị khác nhau (hướng dẫn CDC/Bộ Ngoại giao Mỹ).',
    healthcareNote:
      'Hệ thống hỗn hợp với bảo hiểm y tế công (NHIF/SHIF) và khu vực tư phát triển tốt tập trung ở Nairobi và các thị trấn lớn; chất lượng và khả năng tiếp cận khác nhau.',
    taxProfileNote:
      'Thuế thu nhập cá nhân (PAYE) lũy tiến tới 35%; Kenya còn cấp giấy phép digital nomad hạng N (Class N).',
    visaRouteNotes: { remote: 'Kenya cấp giấy phép Class N digital-nomad cho người nước ngoài làm việc từ xa cho các công ty đăng ký ngoài Kenya, trong một hoặc hai năm và có thể gia hạn (hãy kiểm tra bằng chứng thu nhập và phí hiện tại trên trang chính thức eFNS.', sponsored: 'Cư trú theo hình thức việc làm dùng giấy phép Class D, chỉ cấp cho một lời mời cụ thể từ một công ty cụ thể với kỹ năng không có sẵn tại Kenya, kèm một người học việc Kenya được chỉ định) áp dụng phí và gia hạn.' },
  },
  Mauritius: {
    englishEaseNote:
      'Tiếng Anh dùng trong hành chính và giáo dục chính quy, trong khi tiếng Creole là ngôn ngữ gia đình phổ biến nhất.',
    airQualityNote:
      'Mauritius không có mặt trong bảng xếp hạng quốc gia 2025 của IQAir, nên không có con số PM2.5 cấp quốc gia tương đương từ báo cáo này.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; hãy dùng chúng như bước sàng lọc ban đầu và kiểm tra hòn đảo, huyện, địa chỉ cụ thể nơi bạn sẽ đến.',
    tapWaterNote:
      'Nước máy do cơ quan Central Water Authority cung cấp được xử lý và nhìn chung an toàn để uống, dù nhiều khách đến vẫn thích nước đóng chai.',
    healthcareNote:
      'Y tế công miễn phí cho người dân có quốc tịch nhưng nhìn chung không miễn phí cho người nước ngoài; phần lớn người nước ngoài dùng phòng khám tư và mua bảo hiểm y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến tới mức danh nghĩa tương đối thấp 20%, và thu nhập từ nước ngoài chỉ bị thuế khi chuyển về trong nước.',
    visaRouteNotes: { remote: 'Premium Visa của Mauritius cho phép người không mang quốc tịch ở lại tối đa một năm, có thể gia hạn, để làm việc hoặc kinh doanh từ xa từ Mauritius, và miễn phí. Hãy kiểm tra các điều kiện hiện tại trên trang chính thức.', sponsored: 'Việc làm bảo trợ dùng Occupation Permit (hạng Professional), một giấy phép kết hợp làm việc và cư trú do công ty nộp cho Economic Development Board, hiệu lực tối đa ba năm hoặc theo thời hạn hợp đồng, có thể gia hạn.' },
  },
  China: {
    englishEaseNote:
      'Tiếng Quan Thoại là ngôn ngữ chính cho dịch vụ hằng ngày; khả năng tiếp cận tiếng Anh khác nhau theo thành phố và hoàn cảnh.',
    airQualityNote:
      'Giá trị PM2.5 cấp quốc gia năm 2025 của IQAir cho thấy ô nhiễm bụi mịn thường xuyên; điều kiện khác nhau đáng kể theo thành phố và mùa.',
    hazardNote:
      'Việc sàng lọc thiên tai cấp quốc gia bao phủ một quốc gia rất rộng lớn và đa dạng. Hãy kiểm tra bản đồ địa phương cho thành phố và địa chỉ cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung không được coi là an toàn nếu không đun sôi; CDC và hướng dẫn chính thức khuyên đun sôi hoặc dùng nước đóng chai.',
    healthcareNote:
      'Hệ thống bảo hiểm y tế cơ bản hai tầng do nhà nước tài trợ (gói cho lao động đô thị và cư dân) với độ bao phủ khoảng 95% dân số; người nước ngoài cư trú có thể cần tự sắp xếp bảo hiểm tùy tư cách.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến trên thu nhập tổng hợp lên tới 45% (PwC); người cư trú bị thuế trên thu nhập toàn cầu, người không cư trú chỉ trên thu nhập có nguồn gốc từ China.',
    visaRouteNotes: { remote: 'Hiện China chưa vận hành visa làm việc từ xa riêng, nên các kỳ lưu trú dài theo kiểu location-independent sẽ đi qua các loại visa tiêu chuẩn (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức của National Immigration Administration.', sponsored: 'Việc làm được bảo trợ thường yêu cầu Foreigner’s Work Permit và visa Z được sắp xếp trước khi nhập cảnh, với công ty sử dụng lao động được cơ quan chức năng xác minh) hãy kiểm tra yêu cầu hiện tại trên các trang của National Immigration Administration.' },
  },
  Afghanistan: {
    englishEaseNote:
      'Tiếng Dari và Pashto là ngôn ngữ chính cho dịch vụ hằng ngày; tiếng Anh chỉ tiếp cận được hạn chế và tùy theo nơi đến.',
    airQualityNote:
      'Giá trị PM2.5 cấp quốc gia năm 2025 của IQAir cho thấy ô nhiễm bụi mịn thường xuyên; điều kiện khác nhau theo địa phương và mùa.',
    hazardNote:
      'Sàng lọc cấp quốc gia ghi nhận vài loại thiên tai đáng kể; mức phơi nhiễm địa phương khác nhau. Điều kiện an ninh và tiếp cận cũng cần dựa vào hướng dẫn chính thức mới nhất.',
    tapWaterNote:
      'Hướng dẫn du lịch của Bộ Ngoại giao Mỹ và CDC cho biết nước máy không an toàn để uống ở nhiều khu vực, nên dùng nước đóng chai hoặc nước đã xử lý đúng cách.',
    healthcareNote:
      'Hệ thống y tế công của Afghanistan miễn phí cho công dân nhưng nhiều nguồn ghi nhận là thiếu nguồn lực và chất lượng không đồng đều, nên người nước ngoài nhìn chung dựa vào phòng khám tư, phần lớn ở Kabul. Khả năng tiếp cận và chuẩn mực chất lượng khác nhau rõ rệt theo vùng.',
    taxProfileNote:
      'Afghanistan áp thuế thu nhập cá nhân lũy tiến với thuế suất tối đa được ghi nhận quanh 20% (một số nguồn gần đây cho biết đã giảm xuống 15%), nhưng nền thuế hẹp và tổng thu ngân sách thấp.',
    visaRouteNotes: { remote: 'Cơ quan lãnh sự Afghanistan không công bố lộ trình làm việc từ xa riêng nào, nên các kỳ lưu trú dài hơn sẽ đi qua các loại visa tiêu chuẩn (hãy kiểm tra các lựa chọn hiện tại trên các trang visa chính thức của Bộ Ngoại giao (Ministry of Foreign Affairs).', sponsored: 'Các kỳ lưu trú để làm việc được xử lý qua loại visa lao động được công bố chính thức, xin qua các kênh lãnh sự của Bộ Ngoại giao (Ministry of Foreign Affairs) với sự bảo trợ từ công ty) hãy kiểm tra yêu cầu hiện tại trên các trang visa chính thức.' },
  },
  Albania: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.6 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với các đỉnh điểm mùa đông ở khu vực đô thị.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Albania thuộc nhóm các nước có rủi ro thiên tai cao nhất châu Âu, với mức phơi nhiễm động đất và lũ lụt đáng kể.',
    tapWaterNote:
      'Nước máy ở Tirana và các thành phố lớn nhìn chung được xử lý và uống được, nhưng chất lượng kém ổn định hơn ở một số vùng nông thôn, nhiều người dân và khách du lịch vẫn uống nước đóng chai; CDC khuyên áp dụng các biện pháp phòng ngừa thức ăn và nước uống thông thường.',
    healthcareNote:
      'Albania vận hành chế độ bảo hiểm y tế nhà nước bắt buộc, nhưng các cơ sở công được cấp kinh phí không đều và nhiều người dân phải tự trả tiền hoặc dùng phòng khám tư để được khám nhanh hơn hoặc tốt hơn; chất lượng và khả năng tiếp cận khác nhau theo vùng.',
    taxProfileNote:
      'Albania áp thuế thu nhập cá nhân suất cố định 15% và thuế doanh nghiệp 15%, mức danh nghĩa tương đối thấp; khoản đóng góp an sinh xã hội tính riêng và cách xử lý thuế tại địa phương có thể khác nhau.',
    visaRouteNotes: { remote: 'Albania chấp nhận người lao động theo kiểu location-independent dưới Unique Permit (giấy phép kết hợp cư trú và làm việc dành cho digital nomad, với điều kiện thu nhập và gia hạn do quy định đặt ra) hãy kiểm tra chi tiết trên cổng e-Albania chính thức.', mobility: 'Không có chương trình cơ động thanh niên (youth mobility) rộng rãi nào cho Albania, nên các kỳ lưu trú chịu sự điều chỉnh của Law on Aliens và các giấy phép thông thường (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức của Bộ Nội vụ (Ministry of Interior).', sponsored: 'Làm việc do công ty bảo trợ yêu cầu giấy phép gắn với chính công ty đó cùng giấy phép kết hợp cư trú và làm việc, nộp qua các dịch vụ e-Albania chính thức) hãy kiểm tra yêu cầu hiện tại trên các trang của Bộ Nội vụ (Ministry of Interior).' },
  },
  Andorra: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Andorra (kỳ báo chỉ gồm các quốc gia có tối thiểu 700 người làm bài), nên không có nhóm năng lực chính thức nào. Tiếng Anh được hiểu khá rộng trong ngành du lịch và dịch vụ, còn tiếng Tây Ban Nha và tiếng Catalan phổ biến hơn trong đời sống hằng ngày.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 4.3 µg/m³, đạt mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Rủi ro lũ sông được xếp rất thấp, nhưng thiên tai lũ đô thị lại được phân loại cao ở khu vực xây dựng dày đặc.',
    tapWaterNote:
      'Nước máy ở Andorra lấy từ nguồn nước núi và nhìn chung an toàn để uống.',
    healthcareNote:
      'Hệ an sinh xã hội của Andorra (CASS) cung cấp dịch vụ chăm sóc chất lượng cao với mức đồng chi trả thấp cho cư dân thuộc diện bảo hiểm; bảo hiểm tư là phần mua thêm tự nguyện. Mức bao phủ và chi phí khác nhau theo tình trạng việc làm và cư trú.',
    taxProfileNote:
      'Andorra giới hạn thuế thu nhập cá nhân tối đa 10% và thuế doanh nghiệp 10%, thuộc nhóm thấp nhất châu Âu; hệ thống tính theo cư trú và chi tiết có thể khác nhau theo từng địa phương và loại thu nhập.',
    visaRouteNotes: { remote: 'Chế độ cư trú digital-nomad D.3 của Andorra cho phép người lao động kiểu location-independent cư trú ban đầu 2 năm, gia hạn thêm 2 năm, rồi 3 năm và 10 năm, với điều kiện sống tại đó ít nhất 90 ngày mỗi năm (hãy kiểm tra các quy định tài chính trên govern.ad.', mobility: 'Andorra không có chương trình du lịch kết hợp làm việc chung, và các kỳ lưu trú của người trẻ không thuộc EU chịu sự điều chỉnh của chế độ nhập cư chung cùng các giấy phép lao động thời vụ) hãy kiểm tra các lựa chọn hiện tại trên các trang nhập cư chính thức.', sponsored: 'Làm việc hưởng lương yêu cầu giấy phép kết hợp cư trú và làm việc dành cho người không thuộc EU, được cấp theo hạn ngạch nhập cư hằng năm, với giấy phép lao động thời vụ riêng cho công việc mùa đông (hãy kiểm tra quy định hiện tại trên govern.ad.' },
  },
  Belarus: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Belarus không xuất hiện trong bảng xếp hạng PM2.5 tính theo dân số các quốc gia năm 2025 của IQAir, nên không có con số tương đương cho cả năm.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Lũ lụt là loại đáng kể nhất trong số đó.',
    tapWaterNote:
      'Nước máy ở Belarus được xử lý và nhìn chung an toàn ở các thành phố, dù nhiều người dân vẫn thích nước lọc hoặc nước đóng chai, và chất lượng có thể khác nhau ở vùng nông thôn.',
    healthcareNote:
      'Belarus có hệ thống y tế do nhà nước tài trợ (mô hình Semashko), gần như miễn phí tại điểm sử dụng, nhưng chất lượng, trang thiết bị và khả năng tiếp cận khác nhau, còn phòng khám tư tập trung ở Minsk.',
    taxProfileNote:
      'Belarus áp thuế thu nhập cá nhân suất cố định 13% và thuế doanh nghiệp 20% (một số hoạt động chịu thuế suất cao hơn), gánh nặng chung ở mức trung bình; quy tắc có thể thay đổi và cách tính khác nhau theo hoạt động.',
    visaRouteNotes: { remote: 'Belarus hiện chưa công bố visa làm việc từ xa riêng, nên các kỳ lưu trú dài theo kiểu location-independent sẽ đi qua các loại visa nhập cảnh tiêu chuẩn (hãy kiểm tra các lựa chọn hiện tại trên các trang visa chính thức của Bộ Ngoại giao (Foreign Ministry).', mobility: 'Các kỳ lưu trú theo cơ động thanh niên ở Belarus đi qua chế độ visa thông thường, nơi việc nhập cảnh miễn visa thay đổi theo từng quốc tịch) hãy kiểm tra các lựa chọn hiện tại trên các trang visa chính thức của Bộ Ngoại giao (Foreign Ministry).', sponsored: 'Việc làm có lương ở Belarus thường yêu cầu giấy phép lao động do công ty sắp xếp trong hạn ngạch việc làm quốc gia trước khi nộp đơn xin visa (hãy kiểm tra thủ tục hiện tại trên các trang chính thức của Bộ Ngoại giao (Foreign Ministry).' },
  },
  Bulgaria: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.7 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với các đỉnh điểm trong mùa sưởi mùa đông.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Bulgaria nhìn chung an toàn để uống ở các thành phố và thị trấn; chất lượng có thể khác nhau ở một số vùng nông thôn, nơi người ta dùng nước đóng chai nhiều hơn.',
    healthcareNote:
      'Bulgaria có Quỹ Bảo hiểm Y tế Quốc gia với độ bao phủ công, nhưng thiếu kinh phí kinh niên khiến tự trả tiền và chi tiêu tư là chuyện phổ biến; chất lượng và nhân sự khác nhau theo vùng và chuyên khoa.',
    taxProfileNote:
      'Bulgaria áp thuế thu nhập cá nhân suất cố định 10% và thuế doanh nghiệp 10%, thuộc nhóm thấp nhất EU; khoản đóng góp an sinh tính riêng.',
    visaRouteNotes: { remote: 'Foreigners Act của Bulgaria định nghĩa digital nomad, và Bộ Ngoại giao đã mở lộ trình visa riêng qua Visa D dài hạn cùng giấy phép cư trú (hãy kiểm tra điều kiện thu nhập và thời hạn hiện tại trên các trang MFA chính thức.', mobility: 'Các kỳ lưu trú theo cơ động thanh niên ở Bulgaria phụ thuộc vào quốc tịch của người đến và quy tắc visa thông thường, chứ không phải một hạn ngạch du lịch kết hợp làm việc được bảo đảm) hãy kiểm tra các lựa chọn hiện tại trên các trang visa MFA chính thức.', sponsored: 'Làm việc được bảo trợ yêu cầu hợp đồng lao động với một công ty đã đăng ký, xử lý qua giấy phép kết hợp cư trú và làm việc hợp nhất với tùy chọn EU Blue Card (hãy kiểm tra điều kiện trên các trang nhập cư chính thức.' },
  },
  Cyprus: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Cyprus (kỳ báo chỉ gồm các quốc gia có tối thiểu 700 người làm bài), nên không ghi nhận nhóm năng lực chính thức nào. Tiếng Anh được dùng rất rộng rãi trong dịch vụ và kinh doanh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 11.8 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với các sự kiện bụi theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Cháy rừng và động đất là những rủi ro tác động cao nhất theo đánh giá rủi ro quốc gia của Cyprus.',
    tapWaterNote:
      'Nước máy ở Cyprus được xử lý (phần lớn là nước lọc muối) và nhìn chung an toàn để uống, dù vị có thể khác nhau theo khu vực và nhiều hộ gia đình dùng nước đóng chai.',
    healthcareNote:
      'Cyprus vận hành GESY (GeSY), hệ thống y tế quốc gia phổ quát; chất lượng nhìn chung tốt nhưng dịch vụ tư được dùng rộng rãi để bổ sung, và khả năng tiếp cận có thể khác nhau.',
    taxProfileNote:
      'Cyprus có thuế doanh nghiệp 12.5% và chế độ cư trú non-domiciled có thể miễn thu cổ tức và tiền lãi từ nước ngoài; thuế cá nhân lũy tiến. Cách tính thuế khác nhau đáng kể theo tư cách cư trú và loại thu nhập.',
    visaRouteNotes: { remote: 'Digital Nomad Visa của Cyprus cấp cho người làm việc từ xa không thuộc EU giấy phép cư trú 1 năm, gia hạn được tối đa thêm 2 năm, với thu nhập ròng tối thiểu €3,500 mỗi tháng và tổng hạn mức 500 giấy phép (hãy kiểm tra chi tiết trên gov.cy.', mobility: 'Các kỳ lưu trú theo cơ động thanh niên ở Cyprus phụ thuộc vào quốc tịch của người đến và quy tắc visa thông thường) hãy kiểm tra các lựa chọn nhập cảnh hiện tại trên các trang visa chính thức của gov.cy.', sponsored: 'Việc làm được bảo trợ yêu cầu lời mời làm việc từ một công ty đã đăng ký và giấy phép cư trú tạm thời để làm việc, với tùy chọn EU Blue Card cho các vị trí trình độ cao (hãy kiểm tra yêu cầu hiện tại trên gov.cy.' },
  },
  Estonia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Estonia (kỳ báo chỉ gồm các quốc gia có tối thiểu 700 người làm bài), nên không ghi nhận nhóm năng lực chính thức nào. Tiếng Anh được dùng rất rộng rãi, đặc biệt ở người trẻ và trong dịch vụ.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 4.9 µg/m³, đạt mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Rủi ro động đất và sạt lở rất thấp; lũ lụt (sông và ven biển) là nhóm đáng quan tâm nhất.',
    tapWaterNote:
      'Nước máy ở Estonia nhìn chung an toàn để uống và chất lượng tốt trên toàn quốc.',
    healthcareNote:
      'Quỹ Bảo hiểm Y tế của Estonia cung cấp độ bao phủ công phổ quát, tài trợ từ thuế an sinh, với dịch vụ y tế điện tử hiện đại; chất lượng nhìn chung tốt, nhưng khám chuyên khoa đôi khi phải chờ.',
    taxProfileNote:
      'Estonia áp thuế thu nhập cá nhân suất cố định 22% và thuế doanh nghiệp 22%, chỉ thu khi lợi nhuận được phân phối (0% với lợi nhuận giữ lại); điều này khiến gánh nặng thực tế khác nhau tùy cách dùng thu nhập.',
    visaRouteNotes: { remote: 'Digital Nomad Visa của Estonia cho phép nhân viên làm việc từ xa, freelancer và chủ công ty ở nước ngoài lưu trú tối đa 1 năm, với ngưỡng thu nhập ròng €4,500 mỗi tháng (hãy kiểm tra điều kiện hiện tại trên trang e-Residency chính thức.', mobility: 'Estonia có các thỏa thuận cơ động thanh niên với các nước đối tác như Canada, với giới hạn tuổi tác và điều kiện đối tác do từng thỏa thuận đặt ra) hãy kiểm tra danh sách hiện tại trên các trang chính thức của Bộ Ngoại giao (Foreign Ministry).', sponsored: 'Làm việc được bảo trợ cần giấy phép cư trú để làm việc với một công ty Estonia đã đăng ký trả lương ít nhất bằng mức lương gộp trung bình, cộng với giấy phép tuyển dụng từ Unemployment Insurance Fund (hãy kiểm tra điều kiện trên politsei.ee.' },
  },
  Hungary: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.7 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với các đỉnh điểm trong mùa sưởi mùa đông.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Hungary được xử lý và nhìn chung an toàn để uống trên toàn quốc.',
    healthcareNote:
      'Hungary có hệ thống y tế nhà nước một người trả (NEAK) nhìn chung miễn phí cho cư dân, nhưng thời gian chờ và tình trạng thiếu nhân sự khác nhau theo chuyên khoa và vùng, còn phòng khám tư rất phổ biến.',
    taxProfileNote:
      'Hungary có thuế thu nhập cá nhân suất cố định 15% và thuế doanh nghiệp 9% (mức danh nghĩa doanh nghiệp thấp nhất EU), gánh nặng chung tương đối thấp.',
    visaRouteNotes: { remote: 'White Card của Hungary cấp quyền cư trú cho digital nomad làm việc cho công ty hoặc khách hàng ở nước ngoài, với điều kiện thu nhập và bảo hiểm do quy định đặt ra (hãy kiểm tra các con số hiện tại trên các trang của cơ quan quản lý nhập cư chính thức.', mobility: 'Hungary duy trì các thỏa thuận du lịch kết hợp làm việc với một danh sách các nước đối tác, cho phép người trẻ vừa làm việc vừa du lịch theo quy tắc tuổi và hạn ngạch của từng thỏa thuận) hãy kiểm tra danh sách hiện tại trên các trang nhập cư chính thức.', sponsored: 'Việc làm được bảo trợ đi qua thủ tục nộp đơn hợp nhất (single application procedure) cho giấy phép cư trú với mục đích làm việc, dựa trên lời mời làm việc từ một công ty Hungary (hãy kiểm tra yêu cầu hiện tại trên oif.gov.hu.' },
  },
  Kosovo: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Kosovo là một quốc gia độc lập, nên không có nhóm năng lực chính thức nào; tiếng Anh được dùng tương đối rộng rãi ở người trẻ và trong dịch vụ đô thị.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 11.5 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với các đỉnh điểm mùa sưởi mùa đông ở khu vực đô thị.',
    hazardNote:
      'ThinkHazard có liệt kê Kosovo nhưng để giá trị No Data cho các mức phân loại thiên tai cấp quốc gia, nên nguồn này không đưa ra xếp hạng nào.',
    tapWaterNote:
      'Chất lượng nước máy ở Kosovo khác nhau theo đô thị; nước đóng chai được dùng rộng rãi và khách du lịch thường được khuyên uống nước đóng chai hoặc đã xử lý.',
    healthcareNote:
      'Kosovo có hệ thống y tế công, nhưng thiếu nguồn lực, nhiều người dùng phòng khám tư hoặc ra nước ngoài khi cần điều trị nghiêm trọng; chất lượng và khả năng có sẵn khác nhau theo vùng.',
    taxProfileNote:
      'Kosovo áp thuế thu nhập cá nhân suất cố định 10% và thuế doanh nghiệp 10%, gánh nặng chung thấp; thuế suất và cách tính có thể khác nhau theo hoạt động.',
    visaRouteNotes: { remote: 'Kosovo không công bố lộ trình làm việc từ xa riêng nào, nên các kỳ lưu trú dài theo kiểu location-independent sẽ đi qua các thủ tục giấy phép cư trú tiêu chuẩn (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức của Ministry of Internal Affairs.', mobility: 'Các kỳ lưu trú theo cơ động thanh niên ở Kosovo đi qua quy tắc visa và cư trú thông thường chứ không phải một chương trình du lịch kết hợp làm việc thường trực) hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức của Ministry of Internal Affairs.', sponsored: 'Giấy phép cư trú để làm việc được cấp cho công việc với một công ty cụ thể trong hạn ngạch việc làm hằng năm, với yêu cầu giấy tờ do Ministry of Internal Affairs công bố (hãy xác nhận tiêu chí hiện tại trên các trang chính thức của bộ này.' },
  },
  Latvia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 10.5 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Nguy cơ động đất và sạt lở đất rất thấp; lũ sông và lũ ven biển là nhóm rủi ro đáng chú ý nhất.',
    tapWaterNote:
      'Nước máy ở Latvia đã qua xử lý và nhìn chung an toàn để uống, chất lượng tốt ở Riga và các thị trấn lớn.',
    healthcareNote:
      'Dịch vụ Y tế Quốc gia của Latvia cung cấp bảo hiểm công; mức tài trợ ở mức trung bình, người dân thường phải tự trả một phần chi phí, và chất lượng cùng thời gian chờ khác nhau theo vùng.',
    taxProfileNote:
      'Latvia đánh thuế thu nhập cá nhân theo biểu đồ lũy tiến (20%, 23% và 31% tùy mức thu nhập) và thuế lợi nhuận doanh nghiệp 20%, tổng gánh nặng ở mức trung bình.',
    visaRouteNotes: { remote: 'PMLP của Latvia cấp visa dài hạn một năm cho làm việc từ xa cho công dân các nước thứ ba đang làm việc cho một nhà tuyển dụng đăng ký tại quốc gia thành viên OECD, kèm yêu cầu thu nhập (hãy kiểm tra mức hiện tại trên trang chính thức.', mobility: 'Có đường du lịch kết hợp làm việc theo các thỏa thuận thanh niên giữa hai nước với một số đối tác được chọn) hãy xác nhận các đối tác hiện tại, giới hạn tuổi và hạn mức với PMLP.', sponsored: 'Việc làm có bảo trợ đòi hỏi nhà tuyển dụng Latvia và giấy phép lao động và cư trú tiêu chuẩn hoặc EU Blue Card (hãy xác nhận điều kiện và ngưỡng hiện tại trên trang của PMLP.' },
  },
  Liechtenstein: {
    englishEaseNote:
      'EF EPI 2026 không đưa Liechtenstein vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh được hiểu rộng trong môi trường kinh doanh, còn tiếng Đức là ngôn ngữ chính thức chính.',
    airQualityNote:
      'IQAir không xếp Liechtenstein riêng trong bảng xếp hạng PM2.5 quốc gia theo dân số năm 2025, nên không có con số thường niên tương đương để so sánh.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Sạt lở đất và lũ sông là những rủi ro đáng chú ý nhất ở quốc gia nhiều núi này.',
    tapWaterNote:
      'Nước máy ở Liechtenstein là nước uống từ dãy Alps chất lượng cao và nhìn chung an toàn để uống.',
    healthcareNote:
      'Liechtenstein áp dụng mô hình bắt buộc mua bảo hiểm y tế cơ bản theo kiểu Thụy Sĩ: cư dân phải mua bảo hiểm cơ bản từ các công ty tư nhân (có trợ cấp xét theo thu nhập). Chất lượng chăm sóc cao nhưng đắt đỏ.',
    taxProfileNote:
      'Liechtenstein có thuế doanh nghiệp tương đối thấp (tối đa khoảng 12.5%) và thuế thu nhập cá nhân ở mức trung bình (tối đa khoảng 22.4%), cộng thêm thuế tài sản; nơi này thường được dùng làm địa điểm công ty nắm giữ. Cách tính thay đổi theo cấu trúc.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được công bố; làm việc từ xa phải tuân theo quy định giấy phép lao động và cư trú tiêu chuẩn (hãy xác nhận với Cục Di trú và Hộ chiếu (Migration and Passport Office).', mobility: 'Không có đường du lịch kết hợp làm việc nào được công bố trên các trang chính thức) hãy xác nhận trực tiếp các thỏa thuận thanh niên với Cục Di trú và Hộ chiếu (Migration and Passport Office).', sponsored: 'Việc làm cho nhà tuyển dụng địa phương đòi hỏi giấy phép lao động và cư trú theo hạn ngạch tuyển dụng hàng năm của Liechtenstein (hãy kiểm tra hạn mức hiện tại trên trang chính thức.' },
  },
  Lithuania: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 10.5 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Nguy cơ động đất và sạt lở đất rất thấp; lũ sông và lũ ven biển là nhóm rủi ro đáng chú ý nhất.',
    tapWaterNote:
      'Nước máy ở Lithuania đã qua xử lý và nhìn chung an toàn để uống.',
    healthcareNote:
      'Lithuania có quỹ bảo hiểm y tế công bắt buộc; việc chăm sóc tiếp cận được rộng rãi với chất lượng và cơ sở vật chất ngày càng cải thiện, dù vẫn còn phải chờ đợi và khác biệt giữa các vùng.',
    taxProfileNote:
      'Lithuania đánh thuế thu nhập cá nhân với mức phẳng 20% (15% cho một số loại thu nhập kinh doanh) và thuế doanh nghiệp 15%, tổng gánh nặng ở mức trung bình.',
    visaRouteNotes: { remote: 'Cổng thông tin di trú của Lithuania hiện chưa có visa digital nomad riêng; người làm việc từ xa phải dựa trên các căn cứ cư trú tiêu chuẩn (hãy xác nhận căn cứ hiện tại trên migracija.lt.', mobility: 'Đường du lịch kết hợp làm việc có thể hoạt động theo các thỏa thuận thanh niên giữa hai nước) hãy xác nhận các nước đối tác hiện tại, độ tuổi và thời hạn với Cục Di trú (Migration Department).', sponsored: 'Việc làm có bảo trợ cần nhà tuyển dụng Lithuania và giấy phép cư trú tạm thời dựa trên lao động theo hạn ngạch hàng năm (24,706 suất cho năm 2026, đã cạn kiệt vào tháng 9) (hãy kiểm tra tình trạng hiện tại trên migracija.lt.' },
  },
  Luxembourg: {
    englishEaseNote:
      'EF EPI 2026 không đưa Luxembourg vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh được dùng rất phổ biến trong kinh doanh và dịch vụ, cùng với tiếng Pháp, tiếng Đức và tiếng Luxembourg.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.4 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Luxembourg đã qua xử lý và nhìn chung an toàn để uống.',
    healthcareNote:
      'Quỹ CNS của Luxembourg bảo hiểm cho mọi người với quyền tự chọn cơ sở khám chữa bệnh; chăm sóc chất lượng cao, được tài trợ tốt, và cư dân cần đăng ký với hệ thống an sinh xã hội.',
    taxProfileNote:
      'Luxembourg đánh thuế thu nhập cá nhân lũy tiến lên tới khoảng 42% (cộng phụ phí đoàn kết) và thuế doanh nghiệp khoảng 24.94%, đi kèm dịch vụ công chất lượng cao; cách tính thay đổi theo loại hộ gia đình và các khoản giảm trừ.',
    visaRouteNotes: { remote: 'Luxembourg không công bố visa làm việc từ xa riêng; người làm việc từ xa từ các nước thứ ba thường cần giấy phép lao động và cư trú tiêu chuẩn (hãy xác nhận trên guichet.lu.', mobility: 'Luxembourg điều hành chương trình du lịch kết hợp làm việc 12 tháng với Australia, New Zealand, Canada, Chile, Japan, South Korea và Taiwan, mở cho độ tuổi 18–30 (tối đa 35 với Taiwan, Chile, Canada và South Korea). Hãy xác nhận hạn mức trên guichet.lu.', sponsored: 'Việc làm có bảo trợ đòi hỏi giấy phép cư trú do công ty/tổ chức bảo trợ cho công việc hưởng lương hoặc EU Blue Card (hãy xác nhận điều kiện và ngưỡng hiện tại trên guichet.lu.' },
  },
  Malta: {
    englishEaseNote:
      'EF EPI 2026 không đưa Malta vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh là ngôn ngữ chính thức và được dùng rất rộng rãi.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.9 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Lũ lụt là nhóm rủi ro đáng chú ý nhất đối với Malta.',
    tapWaterNote:
      'Nước máy ở Malta (phần lớn là nước khử muối) an toàn để uống, dù vị có thể khác nhau và nhiều gia đình vẫn thích nước đóng chai.',
    healthcareNote:
      'Malta có dịch vụ y tế công phần lớn miễn phí; chất lượng chăm sóc nhìn chung tốt dù vẫn phải chờ đợi, và các cơ sở tư nhân được dùng phổ biến như một phần bổ sung.',
    taxProfileNote:
      'Malta đánh thuế thu nhập cá nhân lũy tiến tới 35%, nhưng theo cơ chế tính trên phần chuyển vào, cư dân không có cư trú thuế thường chỉ chịu thuế trên phần thu nhập chuyển về Malta và thu nhập phát sinh tại Malta; thuế doanh nghiệp 35% kèm hoàn thuế cho cổ đông. Cách tính phụ thuộc tư cách cư trú.',
    visaRouteNotes: { remote: 'Nomad Residence Permit của Malta chấp nhận người làm việc từ xa từ các nước thứ ba làm việc cho hoặc tự do cho khách hàng nước ngoài, yêu cầu thu nhập gộp tối thiểu €42,000 một năm (hãy xác nhận điều kiện hiện tại trên cổng chính thức.', mobility: 'Đường du lịch kết hợp làm việc có thể tồn tại theo các thỏa thuận thanh niên giữa hai nước) hãy xác nhận các nước đối tác hiện tại, giới hạn tuổi và hạn ngạch với Identità hoặc đại sứ quán liên quan.', sponsored: 'Việc làm đòi hỏi lời mời từ nhà tuyển dụng Malta và giấy phép cư trú dựa trên hợp đồng lao động (thường là Single Permit hoặc EU Blue Card) gắn với nhà tuyển dụng và vị trí đó (hãy xác nhận trên Identità.' },
  },
  Moldova: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 15.7 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Chất lượng nước máy ở Moldova khác nhau từng nơi; ở Chișinău nhìn chung uống được sau xử lý, nhưng nước đóng chai rất phổ biến và các vùng nông thôn kém ổn định hơn.',
    healthcareNote:
      'Moldova có hệ thống bảo hiểm y tế công, nhưng thiếu kinh phí và nhiều người phải tự trả chi phí hoặc ra nước ngoài để điều trị phức tạp; chất lượng khác nhau theo vùng.',
    taxProfileNote:
      'Moldova áp thuế thu nhập cá nhân mức phẳng 12% và thuế doanh nghiệp 12%, tổng gánh nặng ở mức thấp.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được công bố; làm việc từ xa phải phù hợp quy định cư trú tiêu chuẩn (hãy xác nhận với Bureau for Migration and Asylum.', mobility: 'Không có đường du lịch kết hợp làm việc nào được công bố trên các trang chính thức) hãy xác nhận trực tiếp các thỏa thuận thanh niên với Bureau for Migration and Asylum.', sponsored: 'Việc làm có bảo trợ đòi hỏi giấy phép lao động do nhà tuyển dụng sắp xếp và cư trú tạm thời (hãy xác nhận điều kiện hiện tại với Bureau for Migration and Asylum.' },
  },
  Monaco: {
    englishEaseNote:
      'EF EPI 2026 không đưa Monaco vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh được hiểu rộng trong ngành dịch vụ, còn tiếng Pháp là ngôn ngữ chính.',
    airQualityNote:
      'IQAir không xếp Monaco riêng trong bảng xếp hạng PM2.5 quốc gia theo dân số năm 2025, nên không có con số thường niên tương đương để so sánh.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Sạt lở đất là rủi ro đáng chú ý nhất do địa hình dốc của Monaco.',
    tapWaterNote:
      'Nước máy ở Monaco đã qua xử lý và nhìn chung an toàn để uống.',
    healthcareNote:
      'Monaco có hệ thống an sinh xã hội quốc gia nhỏ với chất lượng chăm sóc xuất sắc; cư dân được bảo hiểm và dùng cả cơ sở ở Monaco lẫn các cơ sở Pháp/Ý gần đó. Khả năng tiếp cận phụ thuộc tư cách cư trú và tình trạng việc làm.',
    taxProfileNote:
      'Monaco không đánh thuế thu nhập cá nhân với cư dân (trừ công dân Pháp theo hiệp định) và không thu thuế lãi vốn; thuế doanh nghiệp áp dụng với một số công ty nhất định. Điều kiện cư trú là yêu cầu then chốt.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được công bố; thời gian lưu trú và làm việc phải tuân theo quy định cấp phép tiêu chuẩn (hãy xác nhận với chính quyền qua monservicepublic.gouv.mc.', mobility: 'Không có đường du lịch kết hợp làm việc nào được công bố trên các trang chính thức) hãy xác nhận trực tiếp các sắp xếp thanh niên với chính quyền.', sponsored: 'Việc làm có bảo trợ đòi hỏi nhà tuyển dụng Monaco và giấy phép lao động từ chính quyền (hãy xác nhận điều kiện hiện tại qua monservicepublic.gouv.mc.' },
  },
  Montenegro: {
    englishEaseNote:
      'EF EPI 2026 không đưa Montenegro vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh được dùng rộng trong du lịch và dịch vụ ven biển, ít hơn ở các vùng nông thôn phía trong.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 16.5 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với đỉnh ô nhiễm theo mùa vào mùa đông.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Montenegro nhìn chung an toàn ở thành phố và vùng ven biển, dù một số cư dân và khách vẫn thích nước đóng chai, và nguồn cung nông thôn có thể khác nhau.',
    healthcareNote:
      'Quỹ Bảo hiểm Y tế của Montenegro cung cấp bảo hiểm công; chất lượng khác nhau theo vùng, và phòng khám tư nhân bổ sung cho hệ thống công, đặc biệt ở vùng ven biển.',
    taxProfileNote:
      'Montenegro áp thuế thu nhập cá nhân 9% (15% cho phần thu nhập vượt ngưỡng) và thuế doanh nghiệp từ 9% đến 15%, tổng gánh nặng ở mức thấp.',
    visaRouteNotes: { remote: 'Montenegro quảng bá đường cư trú tạm thời riêng cho digital nomad theo chương trình chính thức của nước này (hãy xác nhận yêu cầu thu nhập, thời hạn và điều kiện gia hạn hiện tại trên cổng thông tin chính phủ.', mobility: 'Không có đường du lịch kết hợp làm việc nào được công bố trên các trang chính thức) hãy xác nhận trực tiếp các sắp xếp thanh niên với chính quyền.', sponsored: 'Việc làm có bảo trợ đòi hỏi nhà tuyển dụng Montenegro và giấy phép cư trú tạm thời dựa trên lao động (hãy xác nhận điều kiện hiện tại trên cổng thông tin chính phủ.' },
  },
  Romania: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 15.4 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Vùng Vrancea là một khu vực động đất đáng lưu ý.',
    tapWaterNote:
      'Nước máy ở Romania nhìn chung an toàn để uống ở thành phố, dù chất lượng có thể khác nhau ở vùng nông thôn nơi giếng nước phổ biến.',
    healthcareNote:
      'CNAS của Romania cung cấp bảo hiểm công, nhưng nguồn kinh phí thiếu hụt khiến chi phí tự trả và chi tiêu tư nhân đáng kể; chất lượng chênh lệch rất nhiều giữa thành thị và nông thôn.',
    taxProfileNote:
      'Romania áp thuế thu nhập cá nhân mức phẳng 10% và thuế doanh nghiệp 16%, tổng gánh nặng tương đối thấp.',
    visaRouteNotes: { remote: 'Luật Romania quy định đường digital nomad cho nhân viên hoặc chủ sở hữu công ty đăng ký ở nước ngoài làm việc từ xa, với điều kiện về phương tiện sinh hoạt (hãy xác nhận ngưỡng thu nhập hiện tại với IGI.', mobility: 'Đường du lịch kết hợp làm việc có thể tồn tại theo các thỏa thuận thanh niên giữa hai nước) hãy xác nhận các nước đối tác và điều kiện hiện tại với chính quyền Romania.', sponsored: 'Công việc có bảo trợ cần nhà tuyển dụng Romania, người nộp đơn gộp duy nhất xin giấy phép lao động và cư trú (hoặc EU Blue Card cho vị trí trình độ cao) (hãy xác nhận điều kiện nghề nghiệp với IGI.' },
  },
  'San Marino': {
    englishEaseNote:
      'EF EPI 2026 không đưa San Marino vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Ý là ngôn ngữ chính, còn tiếng Anh chủ yếu dùng trong du lịch và kinh doanh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.7 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở San Marino đã qua xử lý và nhìn chung an toàn để uống.',
    healthcareNote:
      'Viện An sinh Xã hội (ISS) của San Marino cung cấp dịch vụ công cho mọi người; hệ thống nhỏ nhưng chất lượng cao, các ca phức tạp thường được chuyển tới các cơ sở Ý gần đó.',
    taxProfileNote:
      'San Marino có hệ thống thuế ở mức trung bình với thuế doanh nghiệp khoảng 17% và thuế thu nhập cá nhân lũy tiến; nơi này không phải thiên đường thuế thấp như một số vi bang lân cận. Cách tính thay đổi theo loại thu nhập.',
    visaRouteNotes: { remote: 'San Marino không công bố visa làm việc từ xa riêng, và người nước ngoài chỉ có thể lưu trú tối đa 30 ngày mà không cần giấy phép (hãy xác nhận các lựa chọn với Văn phòng Người nước ngoài (Foreigners’ Office).', mobility: 'Có giấy phép cư trú đặc biệt cho các chương trình nghỉ dưỡng/kết hợp làm việc theo các thỏa thuận San Marino ký với các quốc gia khác, có giá trị tối đa một năm và không gia hạn) hãy xác nhận các thỏa thuận và hạn ngạch hiện tại.', sponsored: 'Giấy phép lao động do Văn phòng Lao động cấp theo yêu cầu của công ty/tổ chức bảo trợ trong hạn ngạch dòng người nhập cư hàng năm, với giấy phép theo mùa vụ và tạm thời giới hạn tối đa 12 tháng (hãy xác nhận hạn ngạch hiện tại.' },
  },
  Serbia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 19.8 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với đỉnh mùa sưởi vào mùa đông ở các thành phố.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Serbia nhìn chung an toàn để uống ở thành phố, dù chất lượng có thể khác nhau ở một số vùng nông thôn.',
    healthcareNote:
      'RFZO của Serbia cung cấp bảo hiểm y tế công; cơ sở vật chất và chất lượng khác nhau, và phòng khám tư nhân phổ biến để được khám nhanh hơn, nhất là ở Belgrade và Novi Sad.',
    taxProfileNote:
      'Serbia áp thuế thu nhập cá nhân mức phẳng 10% và thuế doanh nghiệp 15%, tổng gánh nặng tương đối thấp.',
    visaRouteNotes: { remote: 'Serbia chưa có visa digital nomad riêng; hướng dẫn chính thức nêu bật ưu đãi thuế cho người làm việc từ xa, còn việc cư trú được xử lý qua diện giấy phép cư trú tạm thời (hãy xác nhận quy định hiện tại trên cổng thông tin chính thức.', mobility: 'Hướng dẫn chính thức không có chương trình du lịch kết hợp làm việc riêng; du khách trẻ thường dựa vào nhập cảnh miễn visa hoặc diện giấy phép cư trú tạm thời) hãy xác nhận các lựa chọn hiện tại trên cổng thông tin chính thức.', sponsored: 'Việc làm dựa trên một giấy phép cư trú và lao động tạm thời hợp nhất có giá trị tối đa 36 tháng, với công ty/tổ chức bảo trợ khởi động kiểm tra thị trường lao động và có thể nộp đơn thay cho người lao động (hãy xác nhận chi tiết trên cổng thông tin chính thức.' },
  },
  Slovakia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.7 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO, với đỉnh mùa sưởi vào mùa đông.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Slovakia đã qua xử lý và nhìn chung an toàn để uống trên toàn quốc.',
    healthcareNote:
      'Slovakia có hệ thống bảo hiểm công với vài công ty bảo hiểm y tế; việc chăm sóc tiếp cận được rộng rãi, thời gian chờ và chất lượng khác nhau, và phòng khám tư nhân bổ sung cho hệ thống công.',
    taxProfileNote:
      'Slovakia đánh thuế thu nhập cá nhân theo lũy tiến 19% và 25% cùng thuế doanh nghiệp 21% (15% cho công ty nhỏ), tổng gánh nặng ở mức trung bình.',
    visaRouteNotes: { remote: 'Slovakia không công bố visa làm việc từ xa riêng; công dân nước thứ ba dùng visa quốc gia hoặc giấy phép cư trú tạm thời cho mục đích được liệt kê như kinh doanh hoặc việc làm (hãy xác nhận các lựa chọn trên trang chính thức.', mobility: 'Visa quốc gia du lịch kết hợp làm việc song phương áp dụng với Australia (18–30 tuổi) và New Zealand (18–35 tuổi), cộng thêm một chương trình với Taiwan; thời gian lưu trú tối đa một năm và chỉ được cấp một lần) hãy xác nhận hạn mức trên trang chính thức.', sponsored: 'Giấy phép cư trú tạm thời cho mục đích việc làm có thời hạn tối đa năm năm và yêu cầu giấy phép lao động hoặc xác nhận của công ty/tổ chức bảo trợ, trong khi diện EU Blue Card kéo dài tối đa bốn năm (hãy xác nhận giấy tờ trên trang chính thức.' },
  },
  Slovenia: {
    englishEaseNote:
      'EF EPI 2026 không đưa Slovenia vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu. Tiếng Anh được dùng rộng rãi, đặc biệt trong giới trẻ và lĩnh vực dịch vụ.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.4 µg/m³, cao hơn mức khuyến nghị 5 µg/m³ của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Slovenia chất lượng cao và nhìn chung an toàn để uống.',
    healthcareNote:
      'ZZZS của Slovenia cung cấp bảo hiểm công cho mọi người; chăm sóc chất lượng cao, dễ tiếp cận, và có thể mua thêm bảo hiểm tư nhân để được khám nhanh hơn.',
    taxProfileNote:
      'Slovenia đánh thuế thu nhập cá nhân lũy tiến (16% đến 50%) và thuế doanh nghiệp 22% (19% cho công ty nhỏ), tổng gánh nặng tương đối cao.',
    visaRouteNotes: { remote: 'Từ tháng 11 năm 2025, giấy phép cư trú tạm thời dành cho digital nomad cho phép làm việc từ xa cho nhà tuyển dụng ở nước ngoài tối đa một năm không gia hạn, với nguồn tài chính khoảng gấp hai mức lương ròng trung bình hàng tháng (hãy xác nhận trên gov.si.', mobility: 'Thoả thuận di chuyển thanh niên với Canada áp dụng cho lứa tuổi 18–35 bằng visa loại D tối đa 12 tháng, với diện du lịch kết hợp làm việc không cần lời mời làm việc) hãy xác nhận hạn mức theo quốc gia đối tác trên các trang chính thức.', sponsored: 'Công dân ngoài EU cần một giấy phép cư trú và lao động hợp nhất được Cơ quan Việc làm phê duyệt, kèm kiểm tra thuế và điều kiện đủ tiêu chuẩn của công ty/tổ chức bảo trợ; giấy phép lao động thời vụ nông nghiệp tối đa 90 ngày (hãy xác nhận trên gov.si.' },
  },
  'Vatican City': {
    englishEaseNote:
      'EF EPI 2026 không đưa Vatican City vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu.',
    airQualityNote:
      'IQAir không xếp Vatican City riêng trong bảng xếp hạng PM2.5 quốc gia theo dân số năm 2025, nên không có con số thường niên tương đương để so sánh.',
    hazardNote:
      'ThinkHazard xếp cháy rừng ở mức cao và lũ đô thị ở mức rất thấp trên toàn quốc, các loại thiên tai còn lại không có dữ liệu; mức phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước ở Vatican City được cung cấp từ hệ thống dẫn nước của Rome và nhìn chung an toàn để uống.',
    healthcareNote:
      'Vatican City có một cơ sở y tế nội bộ nhỏ cho nhân viên và cư dân, còn phần lớn việc điều trị nghiêm trọng đi qua hệ thống Ý; không có lộ trình y tế công thường lệ cho người chuyển đến định cư.',
    taxProfileNote:
      'Luật cơ bản và quy chế nhân sự của Vatican City không có thuế thu nhập cá nhân, chỉ có các khoản trích nộp y tế, hưu trí và trợ cấp thôi việc, còn tư cách cư trú giới hạn ở công dân và người giữ chức vụ. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Không có diện visa lao động chung; việc làm chỉ dành cho nhân sự của Tòa Thánh và Governorate theo quy định nhân sự riêng, còn giấy phép cư trú chỉ được cấp theo quy định riêng của quốc gia này. Hãy xác nhận qua các kênh chính thức.' },
  },
  Bahrain: {
    englishEaseNote:
      'Bahrain không có trong bảng xếp hạng EF EPI 2026. Tiếng Anh được dùng rộng trong kinh doanh, ngân hàng và dịch vụ, dù tiếng Arabic là ngôn ngữ chính của đời sống hằng ngày.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 35.9 µg/m³, cao hơn nhiều mức khuyến nghị của WHO và thuộc nhóm cao trong khu vực Vịnh.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC xếp Bahrain vào nhóm nơi nước máy nhìn chung an toàn để uống; nguồn nước được khử muối và xử lý, dù nhiều cư dân vẫn thích nước đóng chai.',
    healthcareNote:
      'Bahrain có hệ thống công phủ kín, miễn phí cho công dân tại cơ sở nhà nước, trong khi người nước ngoài thường được bảo hiểm do bên sử dụng lao động sắp xếp và trả phí tượng trưng khi dùng dịch vụ công; nhiều người nước ngoài dùng bệnh viện tư để được khám nhanh hơn. Phạm vi bảo hiểm thay đổi theo gói của công ty.',
    taxProfileNote:
      'Bahrain không đánh thuế thu nhập cá nhân (kể cả người nước ngoài), thuế VAT 10% là thuế tiêu thụ chính. Một số người lao động phải đóng bảo hiểm xã hội gắn với bên sử dụng lao động.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng được công bố rõ ràng trên các cổng thông tin chính thức của Bahrain; lưu trú dài ngày thường qua các diện giấy phép do LMRA quản lý (hãy xác nhận các lựa chọn hiện tại với Labour Market Regulatory Authority.', mobility: 'Các cổng thông tin di trú chính thức của Bahrain không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên; chuyến thăm ngắn dùng visa thăm thông thường) hãy xác nhận quy định hiện tại với cơ quan chức năng.', sponsored: 'Giấy phép lao động do công ty/tổ chức bảo trợ đề nghị từ Labour Market Regulatory Authority cho nhân viên nước ngoài được tuyển theo đăng ký thương mại của bên đó (hãy xác nhận phí và điều kiện hiện tại trên cổng LMRA.' },
  },
  Bhutan: {
    englishEaseNote:
      'Bhutan không có trong bảng xếp hạng EF EPI 2026. Tiếng Anh được dùng rộng trong giáo dục và hành chính, trong khi tiếng Dzongkha là ngôn ngữ hằng ngày chính.',
    airQualityNote:
      'Không có trong Báo cáo Chất lượng Không khí Toàn cầu 2025 của IQAir.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Công tác giám sát nước uống toàn quốc ghi nhận chỉ khoảng 53% mẫu ở đô thị đạt chuẩn vi sinh của Bhutan, nên nước máy chưa qua xử lý không phải lúc nào cũng an toàn để uống.',
    healthcareNote:
      'Bhutan cung cấp dịch vụ y tế công miễn phí cho cư dân qua các bệnh viện và đơn vị y tế nhà nước. Khả năng tiếp cận ở nông thôn và chuyên khoa còn hạn chế hơn so với Thimphu.',
    taxProfileNote:
      'Bhutan đánh thuế thu nhập cá nhân theo biểu đồ lũy tiến; người có mặt 183 ngày trong năm thường được coi là cư trú thuế. Các mức thuế và khung thuế thay đổi định kỳ, nên hãy kiểm tra con số hiện hành với Cục Doanh thu và Hải quan.',
    visaRouteNotes: { remote: 'Hướng dẫn visa chính thức liệt kê visa du lịch, kinh doanh và việc làm, không có diện làm việc từ xa riêng, và visa du lịch phải qua các công ty lữ hành có phép (hãy xác nhận các biện pháp mới với Department of Immigration.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên trong hướng dẫn chính thức; visa nhập cảnh gắn với mục đích du lịch, kinh doanh, học tập hoặc việc làm) hãy xác nhận quy định hiện tại với Department of Immigration.', sponsored: 'Visa việc làm cho phép người nước ngoài lưu trú và làm việc tối đa một năm, còn giấy phép lao động yêu cầu công ty/tổ chức bảo trợ trước hết xin phê duyệt tuyển dụng từ Department of Labour (hãy xác nhận yêu cầu trên các trang chính thức.' },
  },
  Brunei: {
    englishEaseNote:
      'Brunei không có trong bảng xếp hạng EF EPI 2026. Tiếng Anh được dùng rộng trong giáo dục, chính quyền và kinh doanh, cùng với tiếng Malay.',
    airQualityNote:
      'Không có trong Báo cáo Chất lượng Không khí Toàn cầu 2025 của IQAir.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đã xử lý ở Brunei đạt chuẩn WHO và nhìn chung an toàn để uống ở khu vực đô thị; vùng nông thôn hoặc xa xôi cần thận trọng hơn.',
    healthcareNote:
      'Brunei cung cấp dịch vụ y tế công được trợ giá mạnh, về cơ bản miễn phí cho công dân và cư dân qua các bệnh viện, phòng khám nhà nước; cơ sở tư nhân bổ sung cho hệ thống công.',
    taxProfileNote:
      'Brunei không đánh thuế thu nhập cá nhân và cũng không có thuế VAT; thuế con dấu áp dụng cho một số giao dịch bất động sản và chuyển nhượng cổ phần.',
    visaRouteNotes: { remote: 'Hướng dẫn của đại sứ quán chính thức chỉ mô tả visa việc làm do công ty/tổ chức bảo trợ, không có diện làm việc từ xa riêng được công bố (hãy xác nhận các lựa chọn hiện tại qua các kênh chính thức.', mobility: 'Không có chương trình du lịch kết hợp làm việc trong hướng dẫn chính thức của Brunei; nhập cảnh thường dựa vào visa thăm và việc làm do công ty/tổ chức bảo trợ) hãy xác nhận quy định hiện tại trên các trang chính thức.', sponsored: 'Lao động nước ngoài cần visa việc làm với công ty/tổ chức bảo trợ giữ giấy phép hạn ngạch từ Labour Department cộng với phê duyệt work pass từ Immigration and National Registration Department (hãy xác nhận yêu cầu trên các trang chính thức.' },
  },
  Israel: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành (điểm 526). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 16.6 µg/m³, cao hơn mức khuyến nghị của WHO, với các đợt bụi và cát làm ô nhiễm tăng vọt theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đã xử lý của Israel được coi là an toàn để uống trực tiếp trên khắp quốc gia.',
    healthcareNote:
      'Hệ thống Bảo hiểm Y tế Quốc gia của Israel bảo hiểm cho mọi cư dân bất kể mức đóng, thực hiện qua bốn quỹ y tế phi lợi nhuận cạnh tranh nhau. Người lao động nước ngoài phải có bảo hiểm tư nhân, và nhiều cư dân mua thêm bảo hiểm tự nguyện để được khám nhanh hơn.',
    taxProfileNote:
      'Cư dân Israel chịu thuế trên thu nhập toàn cầu với biểu đồ lũy tiến từ 10% đến 50% (gồm phụ thu 3% cho người thu nhập cao); người không cư trú chỉ chịu thuế trên thu nhập phát sinh tại Israel. Người nhập cư mới đủ điều kiện được miễn thuế thu nhập nước ngoài trong 10 năm.',
    visaRouteNotes: { remote: 'Hướng dẫn chính thức không có diện digital nomad riêng; nhập cảnh thăm dùng visa B/2, còn làm việc tại Israel yêu cầu visa lao động riêng (hãy xác nhận quy định hiện tại với Population and Immigration Authority.', mobility: 'Không có thoả thuận du lịch kết hợp làm việc với Israel trong hướng dẫn chính thức; lưu trú ngắn thường dùng visa thăm B/2) hãy xác nhận các lựa chọn hiện tại với Population and Immigration Authority.', sponsored: 'Đơn xin visa lao động chỉ có thể bắt đầu sau khi Population and Immigration Authority phê duyệt hồ sơ được nộp thay cho người xin, với bên mời trả phí lãnh sự (hãy xác nhận trên trang chính thức.' },
  },
  Jordan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành (điểm 422). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 14.8 µg/m³, cao hơn mức khuyến nghị của WHO, với các đợt bụi gây biến động theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy đã xử lý ở Amman nhìn chung dùng được, nhưng ở nơi khác người ta khuyên dùng nước đóng chai hoặc nước đun sôi; CDC khuyến cáo khách du lịch tuân thủ các biện pháp phòng ngừa thực phẩm và nước uống thông thường.',
    healthcareNote:
      'Jordan có hệ thống kết hợp công-tư với khu vực công và các bệnh viện tư đang phát triển; người nước ngoài thường dựa vào bảo hiểm tư nhân, và bảo hiểm qua công ty hoặc tư nhân nói chung là nên có.',
    taxProfileNote:
      'Jordan đánh thuế thu nhập cá nhân lũy tiến từ 5% đến 30% (cộng thêm 1% đóng góp quốc gia với người thu nhập cao); cư dân chịu thuế trên thu nhập phát sinh tại Jordan, và một số thu nhập nước ngoài bị đánh thuế khi đã xác lập tư cách cư trú.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng trong hướng dẫn chính thức; quyền nhập cảnh và cư trú do Ministry of Interior xử lý (hãy xác nhận quy định hiện tại trên các trang chính thức.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên trong hướng dẫn chính thức; lưu trú ngắn thường dựa vào visa thăm từ Ministry of Interior) hãy xác nhận các lựa chọn hiện tại qua kênh chính thức.', sponsored: 'Giấy phép lao động cho lao động không phải người Jordan do Ministry of Labour cấp theo điều kiện dựa trên công ty/tổ chức bảo trợ và quy tắc riêng theo nghề nghiệp (hãy xác nhận yêu cầu hiện tại trên các trang chính thức của Bộ.' },
  },
  Lebanon: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành (điểm 448). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Không có trong Báo cáo Chất lượng Không khí Toàn cầu 2025 của IQAir.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy ở Lebanon nhìn chung không được coi là an toàn để uống và nguồn cung gián đoạn; nước đóng chai hoặc nước đã xử lý được khuyên dùng rộng rãi, nhất là sau những hư hại hạ tầng.',
    healthcareNote:
      'Lebanon có khu vực y tế tư nhân lớn nhất khu vực và mức chi tự trả cao; hơn nửa dân số không có bảo hiểm chính thức, nên để được chăm sóc đáng tin cậy thường cần bảo hiểm tư nhân hoặc tự trả tiền.',
    taxProfileNote:
      'Lebanon theo cách tiếp cận lãnh thổ, đánh thuế lương và lợi nhuận kinh doanh theo biểu đồ lũy tiến (thu nhập từ việc làm tới 25%, lợi nhuận kinh doanh tới 25%); cách tính thay đổi theo nơi cư trú và địa điểm thực hiện dịch vụ.',
    visaRouteNotes: { remote: 'Không có diện làm việc từ xa riêng trong hướng dẫn chính thức; việc cư trú của người nước ngoài do General Security quản lý (hãy xác nhận các lựa chọn hiện tại trên các trang chính thức.', mobility: 'Không có chương trình du lịch kết hợp làm việc trong hướng dẫn chính thức; nhập cảnh và cư trú đi qua visa thông thường do General Security quản lý) hãy xác nhận quy định hiện tại trên các trang chính thức.', sponsored: 'Làm việc tại Lebanon yêu cầu bên bảo trợ là công ty/tổ chức ở Lebanon, giấy phép lao động từ Ministry of Labour và giấy chấp thuận cư trú từ General Security (hãy xác nhận yêu cầu hiện tại trên các trang chính thức.' },
  },
  Maldives: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Maldives. Tiếng Anh được dùng rộng rãi trong du lịch, kinh doanh và ở thủ đô Malé, còn tiếng Dhivehi là ngôn ngữ chính trong đời sống hằng ngày.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO nhưng thấp so với phần lớn khu vực.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Các khu nghỉ dưỡng tự xử lý nước mặn thành nước ngọt riêng và nhìn chung là an toàn, nhưng ở Malé và các đảo dân cư nên dùng nước đóng chai hoặc nước đun sôi, vì hệ thống phân phối và nước mưa có thể không đáng tin.',
    healthcareNote:
      'Maldives có chế độ chăm sóc phổ quát (Aasandha) được bổ trợ bởi các cơ sở tư nhân, nhưng việc điều trị phức tạp thường đòi hỏi đi ra nước ngoài như Ấn Độ, Sri Lanka, Thái Lan hoặc UAE.',
    taxProfileNote:
      'Maldives đánh thuế thu nhập cá nhân theo biểu lũy tiến từ 0% với mức thu nhập thấp lên đến 15% cho bậc cao nhất; người tạm trú chỉ bị đánh thuế trên phần thu nhập phát sinh tại Maldives.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào xuất hiện trên các trang visa chính thức của Maldives Immigration; việc lưu trú dài hạn để làm việc từ xa thuộc hệ thống visa lao động (hãy kiểm tra các hạng mục hiện tại trên trang chính thức.', mobility: 'Maldives Immigration không công bố loại visa du lịch kết hợp làm việc nào, nên các lưu trú của giới trẻ thường dựa vào visa thăm quan tiêu chuẩn) hãy kiểm tra các lựa chọn hiện tại trên trang chính thức.', sponsored: 'Visa lao động do công ty bảo trợ được Maldives Immigration cấp qua hệ thống Xpat trong vòng 15 ngày kể từ ngày nhân viên đến, với thời hạn hiệu lực tương ứng với giấy phép lao động đã được phê duyệt (hãy kiểm tra quy định hiện tại trên trang chính thức.' },
  },
  Mongolia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành (điểm 420). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 17.8 µg/m³, và việc sưởi bằng than vào mùa đông ở Ulaanbaatar tạo ra các đỉnh cao theo mùa nghiêm trọng, cao hơn nhiều so với mức trung bình năm này.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Các đợt dzud mùa đông khắc nghiệt cũng là một mối rủi ro tái diễn lớn, không nằm trong các nhóm này.',
    tapWaterNote:
      'Nước máy nhìn chung không được khuyến nghị để uống, đặc biệt ở Ulaanbaatar và vùng nông thôn; nước đóng chai hoặc nước đun sôi là cách làm phổ biến.',
    healthcareNote:
      'Mongolia có hệ thống bảo hiểm y tế xã hội, với cơ sở công lập tập trung ở Ulaanbaatar và khu vực tư nhân đang phát triển; khả năng tiếp cận ở nông thôn và các dịch vụ chuyên khoa còn hạn chế hơn.',
    taxProfileNote:
      'Mongolia đánh thuế thu nhập từ việc làm lũy tiến từ 10% đến 20% cho người cư trú (người không cư trú chịu mức cố định 20%); người cư trú bị đánh thuế trên thu nhập toàn cầu và thu nhập từ tài sản chịu thuế suất cố định thấp hơn.',
    visaRouteNotes: { remote: 'Hướng dẫn visa chính thức của Mongolia không liệt kê hạng mục digital-nomad nào, nên người làm việc từ xa thường dựa vào visa du lịch hoặc công vụ (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức.', mobility: 'Thỏa thuận du lịch kết hợp làm việc theo nguyên tắc có đi có lại đã được ký với Australia, nhưng quyền tiếp cận và giới hạn số lượng phụ thuộc vào việc triển khai song phương) hãy xác nhận tính khả dụng hiện tại với các cơ quan chức năng của Mongolian.', sponsored: 'Hướng dẫn chính thức của Mongolia yêu cầu có bảo trợ từ công ty cho visa lao động Type C, với công ty phải đăng tuyển nội địa trong 14 ngày làm việc trước khi tuyển người (hãy kiểm tra các bước hiện tại trên các trang chính thức.' },
  },
  'North Korea': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng North Korea. Khả năng tiếng Anh rất thấp, và tiếng Hàn là ngôn ngữ của đời sống và các dịch vụ hằng ngày.',
    airQualityNote:
      'IQAir không đưa quốc gia này vào World Air Quality Report 2025.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Lũ lụt tái diễn, bão, hạn hán và sạt lở đất là các mối rủi ro đã được ghi nhận.',
    tapWaterNote:
      'Chỉ khoảng hai phần ba dân số có tiếp cận nguồn nước uống được quản lý an toàn, nên nước máy nhìn chung không được coi là an toàn để uống nếu không xử lý.',
    healthcareNote:
      'Y tế do nhà nước vận hành và miễn phí trên danh nghĩa, nhưng nhiều nguồn ghi nhận cơ sở y tế thiếu thuốc, thiết bị và nguồn điện ổn định; khả năng tiếp cận của người nước ngoài bị giới hạn nghiêm ngặt.',
    taxProfileNote:
      'North Korea bãi bỏ thuế thu nhập cá nhân từ năm 1974 và dựa vào giá do nhà nước ấn định, chế độ tem phiếu và các cơ chế khác; cách tiếp cận thuế thông thường không áp dụng được. Không phải tư vấn cá nhân.',
  },
  Oman: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành (điểm 418). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir không đưa quốc gia này vào World Air Quality Report 2025.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Lũ quét trên các wadi là thêm một mối lo theo mùa.',
    tapWaterNote:
      'Nước máy ở Muscat và các thành phố chính là nước tách muối đã qua xử lý, nhưng nhiều cư dân vẫn thích dùng nước đóng chai để uống.',
    healthcareNote:
      'Bệnh viện công phục vụ công dân với chi phí thấp, trong khi người cư trú nước ngoài được bảo hiểm qua Dhamani, chế độ bảo hiểm y tế tư nhân bắt buộc, thay vì hệ thống công.',
    taxProfileNote:
      'Oman hiện chưa đánh thuế thu nhập cá nhân; mức thuế 5% với thu nhập hằng năm trên OMR 42,000 được dự kiến áp dụng từ năm 2028 đối với người cư trú chịu thuế.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào xuất hiện trong các hạng mục visa đã công bố của Oman; việc lưu trú dài hạn để làm việc từ xa thường thuộc đường thăm quan hoặc do công ty bảo trợ (hãy kiểm tra các lựa chọn hiện tại trên trang chính thức.', mobility: 'Oman không cung cấp visa du lịch kết hợp làm việc trong các hạng mục visa đã công bố) hãy kiểm tra các lựa chọn hiện tại trên trang chính thức.', sponsored: 'Visa lao động tại Oman do công ty bảo trợ, với bên bảo trợ nộp đơn qua dịch vụ visa trực tuyến của Royal Oman Police (hãy kiểm tra các yêu cầu hiện tại trên trang chính thức.' },
  },
  Palestine: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành (điểm 456). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 17.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO.',
    hazardNote:
      'Phơi nhiễm thiên tai được ghi nhận khắp Palestine, bao gồm nắng nóng gay gắt, thiếu nước và lũ quét; mức độ khác nhau theo từng tỉnh, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tình trạng khan hiếm nước mạn tính và cung cấp nước gián đoạn khiến nước đóng chai hoặc nước đã xử lý nhìn chung được khuyến nghị thay vì dựa vào nước máy chưa xử lý.',
    healthcareNote:
      'Dịch vụ y tế được cung cấp qua sự kết hợp rời rạc giữa Bộ Y tế, UNRWA và các đơn vị tư nhân cùng tổ chức phi chính phủ, với khả năng tiếp cận bị hạn chế do cơ sở hạ tầng hư hại và các hạn chế di chuyển.',
    taxProfileNote:
      'Các lãnh thổ Palestine áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 15%, dù cách quản lý và xử lý khác nhau theo khu vực và hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được công bố cho các vùng lãnh thổ Palestinian; việc lưu trú dài hạn để làm việc từ xa thuộc các quy định thăm quan và cư trú chung (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức.', sponsored: 'Việc làm của người nước ngoài tại các vùng lãnh thổ Palestinian yêu cầu giấy phép lao động từ Bộ Lao động, với việc cư trú do bộ máy hành chính có liên quan xử lý) hãy kiểm tra quy trình hiện tại trên các trang chính thức.' },
  },
  'Sri Lanka': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành (điểm 489). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 18.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung không được khuyến nghị để uống; CDC khuyên du khách tránh thực phẩm và nước bị ô nhiễm, và đun sôi hoặc dùng nước đóng chai là cách làm chuẩn.',
    healthcareNote:
      'Sri Lanka cung cấp y tế công miễn phí qua mạng lưới rộng các bệnh viện và phòng khám nhà nước, song song với khu vực tư dành cho ai muốn được khám nhanh hơn hoặc chủ động chọn dịch vụ.',
    taxProfileNote:
      'Sri Lanka đánh thuế người cư trú trên thu nhập toàn cầu ở mức 6% đến 36%, nhưng phí dịch vụ bằng ngoại tệ chuyển qua ngân hàng bị giới hạn ở 15%. Visa cư trú Digital Nomad gia hạn được (từ 2026) yêu cầu chuyển vào khoảng USD 2,000 mỗi tháng.',
    visaRouteNotes: { remote: 'Visa Digital Nomad của Sri Lanka yêu cầu chuyển tối thiểu USD 2,000 mỗi tháng từ công việc ở nước ngoài, kéo dài một năm và có thể gia hạn hàng năm (hãy kiểm tra chi tiết trên trang chính thức.', mobility: 'Không có hạng mục du lịch kết hợp làm việc nào xuất hiện trong các đường visa đã công bố của Bộ Di trú và Nhập cảnh) hãy kiểm tra các lựa chọn hiện tại trên trang chính thức.', sponsored: 'Visa cư trú lao động yêu cầu thư đề nghị từ công ty hoặc dự án bảo trợ kèm giới thiệu từ bộ ngành, kéo dài một năm và có thể gia hạn hàng năm (hãy kiểm tra chi tiết trên trang chính thức.' },
  },
  'Timor-Leste': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Timor-Leste. Tiếng Anh được dùng trong chính quyền và giáo dục nhưng ít phổ biến hơn tiếng Tetum và tiếng Bồ Đào Nha trong đời sống hằng ngày.',
    airQualityNote:
      'IQAir không đưa quốc gia này vào World Air Quality Report 2025.',
    hazardNote:
      'Các đánh giá rủi ro ghi nhận mức phơi nhiễm đáng kể về động đất, sạt lở đất và lũ lụt; mức độ thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung không được khuyến nghị để uống; nước đóng chai hoặc nước đun sôi là cách làm phổ biến.',
    healthcareNote:
      'Hệ thống y tế công của Timor-Leste cung cấp dịch vụ miễn phí nhưng thiếu nguồn lực, dịch vụ chuyên khoa hạn chế và phụ thuộc vào chuyển tuyến ra nước ngoài; khả năng tiếp cận khác nhau theo từng huyện.',
    taxProfileNote:
      'Timor-Leste áp thuế thu nhập cá nhân lũy tiến ở mức thấp, thuế suất biên cao nhất khoảng 10%, và cơ sở thuế chính thức hẹp; cách xử lý khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được liệt kê bởi Cơ quan Di trú của Timor-Leste; việc lưu trú dài hạn thuộc các hạng mục lao động và cư trú (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức.', sponsored: 'Visa lao động yêu cầu việc làm được SEFOPE xác nhận là hợp pháp, kéo dài một năm với các gia hạn bằng thời gian đó và ràng buộc người giữ visa với công ty được chỉ định) hãy kiểm tra chi tiết trên trang chính thức.' },
  },
  Turkmenistan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành (điểm 476). Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Không xuất hiện trong World Air Quality Report 2025 của IQAir do thiếu dữ liệu.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nước máy nhìn chung không được coi là an toàn để uống ngoài các thành phố lớn, và nước đóng chai hoặc đun sôi thường được khuyến nghị.',
    healthcareNote:
      'Hệ thống y tế nhà nước của Turkmenistan miễn phí trên danh nghĩa nhưng thiếu nguồn lực, và dịch vụ chất lượng phần lớn chỉ có ở thủ đô hoặc qua các đơn vị tư nhân và nước ngoài; mức độ tiếp cận chênh nhau khá lớn.',
    taxProfileNote:
      'Turkmenistan áp thuế suất thu nhập cá nhân cố định khoảng 10%, gánh nặng danh nghĩa tương đối thấp; cách xử lý và thực thi khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Pháp luật Turkmen chỉ cho phép người nước ngoài làm việc thông qua các kênh tuyển dụng mở cho họ, với yêu cầu phải có giấy phép cư trú để sinh sống trong nước. Hãy kiểm tra các yêu cầu hiện tại qua dịch vụ lãnh sự chính thức.' },
  },
  Botswana: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Botswana. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính quyền, giáo dục và kinh doanh, nhưng đời sống thường ngày và vùng nông thôn thường dùng tiếng Setswana, nên mức tiếp cận khác nhau theo vùng.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC ghi nhận chuẩn thực phẩm và nước khác nhau theo nơi; nguồn nước đô thị nhìn chung đã qua xử lý, còn nguồn ở nông thôn và không chính thức có thể không an toàn. Hãy xử lý hoặc kiểm tra nước ngoài các đô thị lớn.',
    healthcareNote:
      'Có hệ thống y tế công, nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC ghi nhận chăm sóc chuyên sâu và cấp cứu tập trung ở các thành phố, và khuyên nên xác nhận trước cơ sở y tế địa phương cùng mua bảo hiểm sơ tán.',
    taxProfileNote:
      'Botswana đánh thuế người cư trú trên thu nhập toàn cầu theo lũy tiến, bậc cao nhất khoảng 25%, với các khoản khấu trừ và miễn giảm khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa riêng nào được công bố trên các trang visa chính thức của Botswana; việc lưu trú dài hạn thuộc các đường thăm quan và lao động (hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức.', mobility: 'Botswana không công bố visa du lịch kết hợp làm việc trong các hạng mục visa chính thức) hãy kiểm tra các lựa chọn hiện tại trên các trang chính thức.', sponsored: 'Visa lao động và giấy phép cư trú tại Botswana gắn với công ty hoặc tổ chức bảo trợ theo đường visa lao động chính thức (hãy kiểm tra các yêu cầu hiện tại trên các trang chính thức.' },
  },
  Burundi: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Burundi. Tiếng Kirundi và tiếng Pháp (với tiếng Anh được thêm làm ngôn ngữ chính thức từ năm 2014) là các ngôn ngữ chính, và khả năng dùng tiếng Anh trong dịch vụ hằng ngày rất hạn chế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Burundi áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cộng các khoản đóng góp xã hội; cách quản lý và gánh nặng thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cơ quan chức năng Burundi không công bố đường làm việc từ xa riêng nào; việc lưu trú để làm việc từ xa thuộc các quy định nhập cảnh chung (hãy kiểm tra các yêu cầu hiện tại với các nguồn chính thức.', mobility: 'Burundi không công bố visa du lịch kết hợp làm việc trong các đường chính thức của mình) hãy kiểm tra các lựa chọn hiện tại với cơ quan di trú.', sponsored: 'Việc cho phép lao động tại Burundi gắn với công ty hoặc tổ chức bảo trợ theo chế độ giấy phép chung (hãy kiểm tra các yêu cầu hiện tại với các nguồn chính thức.' },
  },
  'Cabo Verde': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Cabo Verde. Tiếng Bồ Đào Nha (và tiếng Creole Cabo Verde) là ngôn ngữ chính, tiếng Anh không phải ngôn ngữ chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế và tập trung vào du lịch cùng kinh doanh quốc tế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC ghi nhận chuẩn thực phẩm và nước khác nhau theo nơi. Nước đô thị tách muối nhìn chung đã qua xử lý, nhưng nước khan hiếm và chất lượng khác nhau theo từng đảo, nên nhiều du khách và cư dân uống nước đóng chai hoặc nước đã xử lý.',
    healthcareNote:
      'Cabo Verde có dịch vụ y tế quốc gia, nhưng năng lực và chăm sóc chuyên khoa khác nhau theo từng đảo; ca nặng đôi khi được chuyển ra nước ngoài, còn phòng khám tư dùng để tiếp cận nhanh hơn.',
    taxProfileNote:
      'Cabo Verde dùng thuế suất thu nhập cá nhân lũy tiến lên đến khoảng 27.5%, cùng các khoản đóng góp an sinh xã hội; cách xử lý thực tế khác nhau theo thu nhập và tình trạng cư trú. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Chính phủ Cabo Verde đã triển khai Chương trình Làm việc từ xa và Digital Nomads dành cho người lao động từ xa nước ngoài; có áp dụng ngưỡng thu nhập và thời gian lưu trú. Hãy kiểm tra các điều khoản hiện tại trên trang chính thức của chương trình.' },
  },
  'Central African Republic': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Central African Republic. Tiếng Pháp và tiếng Sango là các ngôn ngữ chính, tiếng Anh không được dùng rộng rãi, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Central African Republic áp thuế thu nhập cá nhân lũy tiến với thuế suất cao nhất khoảng 40%, dù cơ sở thuế chính thức hẹp và việc quản lý không đồng đều. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào được cơ quan chức năng công bố; đại sứ quán chính thức chỉ quảng bá thị thực nhập cảnh thông thường, nên hãy xác nhận trực tiếp việc lưu trú để làm việc từ xa có khả thi hay không.', sponsored: 'Việc làm cho người nước ngoài đi qua visa dài hạn và sự phê duyệt của cơ quan lao động, nhưng trang đại sứ quán chính thức chỉ đề cập thị thực nhập cảnh. Hãy xác nhận trực tiếp các bước giấy phép lao động hiện tại với cơ quan chức năng.' },
  },
  Comoros: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Comoros. Tiếng Comorian, tiếng Pháp và tiếng Ả Rập là các ngôn ngữ chính thức, tiếng Anh không chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế và tập trung vào du lịch cùng các môi trường quốc tế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Comoros đánh thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cộng thêm các khoản thu khác; thực tế thi hành khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào xuất hiện trong hướng dẫn chính thức; lưu trú dài hạn sẽ đi theo thủ tục nhập cảnh và cư trú thông thường (hãy xác nhận với cơ quan chức năng của Union of the Comoros.', sponsored: 'Việc làm của người nước ngoài đòi hỏi giấy phép lao động theo Bộ luật Lao động Comorian, nhưng hướng dẫn chính thức chi tiết rất hiếm trên mạng) hãy xác nhận các bước giấy phép hiện tại với bộ lao động.' },
  },
  Djibouti: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Djibouti. Tiếng Pháp và tiếng Ả Rập là các ngôn ngữ chính thức, tiếng Anh không chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế và tập trung vào cảng biển, logistics và các lĩnh vực quốc tế.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 18.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Djibouti áp thuế thu nhập cá nhân lũy tiến với thuế suất cao nhất khoảng 30%, cộng các khoản đóng góp xã hội; gánh nặng thực tế khác nhau theo thu nhập và lĩnh vực. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Hướng dẫn chính thức không quy định lộ trình làm việc từ xa riêng nào; nền tảng e-visa và luật người nước ngoài chỉ bao gồm lưu trú du lịch, kinh doanh và làm việc (hãy xác nhận mọi sắp xếp làm việc từ xa với cơ quan di trú.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên nào xuất hiện trong luật người nước ngoài chính thức hay nền tảng e-visa; mọi quyền tiếp cận sẽ phụ thuộc thỏa thuận song phương cụ thể) hãy xác nhận với cơ quan chức năng.', sponsored: 'Lưu trú chuyên môn đòi hỏi giấy phép lao động ANEFIP trước khi xin visa, với visa dài hạn từ 90 ngày đến 12 tháng, gia hạn một lần theo luật người nước ngoài năm 2019 (hãy xác nhận thủ tục hiện tại trên trang chính thức.' },
  },
  'Equatorial Guinea': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Equatorial Guinea. Tiếng Tây Ban Nha, tiếng Pháp và tiếng Bồ Đào Nha là các ngôn ngữ chính thức, tiếng Anh không chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế và tập trung vào ngành dầu khí cùng các môi trường quốc tế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Equatorial Guinea áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 25%, cộng các khoản đóng góp xã hội; cách quản lý và gánh nặng thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào được công bố; việc cư trú của lao động nước ngoài đi qua luật người nước ngoài do cơ quan lao động quản lý (hãy xác nhận trực tiếp việc làm việc từ xa có được phép hay không.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên nào được cơ quan chức năng quảng bá; mọi quyền tiếp cận sẽ phụ thuộc thỏa thuận song phương cụ thể) hãy xác nhận với cơ quan di trú chính thức.', sponsored: 'Việc làm của người nước ngoài thuộc General Labour Law (No. 4/2021, sửa đổi bởi Law No. 6/2026) do Ministry of Labour công bố (hãy xác nhận các bước cấp phép lao động hiện tại trên trang chính thức của bộ.' },
  },
  Eritrea: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Eritrea. Tiếng Tigrinya, tiếng Ả Rập và tiếng Anh là các ngôn ngữ làm việc trên thực tế, nhưng đời sống hằng ngày chủ yếu dùng tiếng Tigrinya và tiếng Ả Rập, nên khả năng tiếp cận tiếng Anh hạn chế và tập trung vào giáo dục cùng bộ máy hành chính.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Eritrea đánh thuế thu nhập cá nhân lũy tiến với thuế suất cao nhất khoảng 30%, cộng nhiều khoản thu khác; thông tin hiện tại đáng tin cậy còn hạn chế. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào được công bố; người nước ngoài cư trú hoặc làm việc tại Eritrea phải đăng ký theo Proclamation No. 127/2002 (hãy xác nhận thủ tục hiện tại với cơ quan di trú.', sponsored: 'Việc làm của người nước ngoài thuộc Labour Proclamation và yêu cầu đăng ký năm 2002, nhưng hướng dẫn chính thức được công bố rất ít) hãy xác nhận trực tiếp các bước giấy phép hiện tại với cơ quan chức năng.' },
  },
  Eswatini: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Eswatini. Tiếng Anh là ngôn ngữ chính thức cùng tiếng siSwati và được dùng rộng rãi trong chính quyền, giáo dục và kinh doanh, nhưng đời sống thường ngày và vùng nông thôn thường dùng tiếng siSwati.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 18.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Có hệ thống y tế công, nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC ghi nhận chăm sóc chuyên sâu và cấp cứu tập trung ở các thành phố, và khuyên nên xác nhận trước cơ sở y tế địa phương cùng mua bảo hiểm sơ tán.',
    taxProfileNote:
      'Eswatini dùng biểu thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất 33% cho phần trên E150,000, cộng các khoản đóng góp xã hội; các khoản giảm trừ và cách xử lý khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Ministry of Home Affairs không công bố lộ trình làm việc từ xa riêng nào; người làm việc từ xa sẽ dựa vào các quyền nhập cảnh và cư trú thông thường (hãy xác nhận các lựa chọn hiện tại trên trang chính thức gov.sz.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên nào được quảng bá trong hướng dẫn chính thức; mọi quyền tiếp cận sẽ phụ thuộc thỏa thuận song phương cụ thể) hãy xác nhận với cơ quan di trú.', sponsored: 'Việc làm đòi hỏi giấy phép cư trú tạm thời từ Chief Immigration Officer (Ministry of Home Affairs), nộp đơn trên mẫu Form 3 chính thức kèm chứng từ (hãy xác nhận yêu cầu hiện tại trên trang giấy phép gov.sz.' },
  },
  Gabon: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Gabon. Tiếng Pháp là ngôn ngữ chính thức, tiếng Anh không chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế và tập trung vào ngành dầu khí cùng kinh doanh quốc tế.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Gabon đánh thuế người cư trú trên thu nhập toàn cầu theo lũy tiến lên đến khoảng 35%, với các khoản khấu trừ và đóng góp xã hội khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào xuất hiện trong hướng dẫn chính thức; lưu trú dài hạn của lao động nước ngoài đi qua các giấy phép lao động thông thường (hãy xác nhận trực tiếp với cơ quan chức năng.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên nào được cơ quan chức năng quảng bá; mọi quyền tiếp cận sẽ phụ thuộc thỏa thuận song phương cụ thể) hãy xác nhận với cơ quan di trú chính thức.', sponsored: 'Nghị định Decree 0150/PR/MTLCC năm 2025 giới hạn nhân viên nước ngoài theo nhóm (10% quản lý, 15% kỹ thuật viên, 2% khác) với phí hồ sơ 500,000 CFA không hoàn lại (hãy xác nhận điều khoản hiện tại trong công báo chính thức.' },
  },
  'Guinea-Bissau': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Guinea-Bissau. Tiếng Bồ Đào Nha là ngôn ngữ chính thức (tiếng Creole Guinea-Bissau được dùng rộng rãi), tiếng Anh không chính thức, nên khả năng dùng tiếng Anh hằng ngày hạn chế.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyên nên xác nhận trước cơ sở y tế địa phương và mang theo bảo hiểm sơ tán.',
    taxProfileNote:
      'Guinea-Bissau áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất tương đối thấp, dù cơ sở thuế chính thức hẹp và việc quản lý không đồng đều. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào xuất hiện trong hướng dẫn chính thức; lưu trú dài hạn sẽ đi theo thủ tục visa và cư trú thông thường (hãy xác nhận với cơ quan chức năng Guinea-Bissau.', sponsored: 'Việc làm của người nước ngoài đòi hỏi giấy phép lao động theo quy định lao động, nhưng hướng dẫn chính thức chi tiết rất hiếm trên mạng) hãy xác nhận các bước giấy phép hiện tại với cơ quan lao động.' },
  },
  Lesotho: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Lesotho. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Sesotho và được dùng rộng rãi trong chính quyền, giáo dục và kinh doanh, nhưng đời sống thường ngày và vùng nông thôn thường dùng tiếng Sesotho.',
    airQualityNote:
      'Một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh chưa được xác nhận trong đợt đối soát này; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ thực hành an toàn về thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A vào nhóm vaccine cần cân nhắc, phản ánh chất lượng nước không ổn định; nhiều cư dân và du khách xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Có hệ thống y tế công, nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC ghi nhận chăm sóc chuyên sâu và cấp cứu tập trung ở các thành phố, và khuyên nên xác nhận trước cơ sở y tế địa phương cùng mua bảo hiểm sơ tán.',
    taxProfileNote:
      'Lesotho áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cộng các khoản đóng góp xã hội; các khoản phụ cấp và cách xử lý khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình làm việc từ xa riêng nào được công bố; người làm việc từ xa sẽ dựa vào các quyền nhập cảnh và cư trú thông thường (hãy xác nhận các lựa chọn hiện tại với cơ quan di trú.', mobility: 'Không có chương trình du lịch kết hợp làm việc hay di chuyển thanh niên nào được quảng bá trong hướng dẫn chính thức; mọi quyền tiếp cận sẽ phụ thuộc thỏa thuận song phương cụ thể) hãy xác nhận với cơ quan chức năng.', sponsored: 'Ministry of Labour and Employment của Lesotho cấp giấy phép lao động có bảo trợ của công ty từ sáu tháng đến hai năm (phí M1,500–M3,000, xử lý khoảng 2–3 tuần) (hãy xác nhận điều khoản hiện tại trên trang chính thức.' },
  },
  Liberia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Liberia. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng lời nói hằng ngày thường dùng Liberian English và các ngôn ngữ bản địa, nên khả năng tiếp cận khác nhau theo hoàn cảnh.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Liberia áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 25%, dù cơ sở thuế chính thức còn hẹp; cách quản lý và áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Liberia không có visa làm việc từ xa riêng nào trong các dịch vụ được công bố của Liberia Immigration Service, nên lưu trú dài hơn thường đòi hỏi Resident Permit (hãy xác nhận các danh mục hiện tại trên cổng thông tin chính thức.', mobility: 'Không có chương trình du lịch kết hợp làm việc nào xuất hiện trong hướng dẫn của Liberia Immigration Service, nên lưu trú kéo dài thường đi trên visa du khách và Resident Permit) hãy xác nhận các lựa chọn hiện tại trên cổng thông tin chính thức.', sponsored: 'Người nước ngoài làm việc tại Liberia thường cần Resident Permit từ Liberia Immigration Service bên cạnh thỏa thuận với công ty, và tiêu chí bảo trợ chi tiết không được công bố (hãy xác nhận trên cổng thông tin chính thức.' },
  },
  Mali: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Mali. Tiếng Pháp là ngôn ngữ chính thức chính và tiếng Anh không được sử dụng rộng rãi, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Mali áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cùng các khoản đóng góp xã hội; gánh nặng thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Mali không công bố tuyến làm việc từ xa riêng trong hướng dẫn chính thức, nên người làm việc từ xa thường đi theo khuôn khổ cư trú và cấp phép lao động chung (hãy xác nhận yêu cầu hiện tại với chính quyền.', sponsored: 'Mali yêu cầu giấy phép lao động cho lao động nước ngoài theo chế độ bộ luật lao động, nhưng các hạng mục và ngưỡng hiện hành không được công bố trong hướng dẫn chính thức dễ tiếp cận) hãy xác nhận với chính quyền Mali.' },
  },
  Mauritania: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Mauritania. Tiếng Ả Rập là ngôn ngữ chính thức (tiếng Pháp được dùng rộng rãi) và tiếng Anh không được nói phổ biến, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Mauritania áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cộng thêm các khoản đóng góp xã hội; cách áp dụng thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Mauritania không có visa làm việc từ xa riêng; nghị định về giấy phép lao động nhắm tới việc cấp phép cho một vị trí và công ty cụ thể, nên các thỏa thuận làm việc từ xa cần kiểm tra giấy phép chung (hãy xác nhận với chính quyền.', mobility: 'Không có chương trình du lịch kết hợp làm việc nào xuất hiện trong hướng dẫn chính thức của Mauritania; các kỳ lưu trú dài hơn thường theo quy tắc cư trú chung) hãy xác nhận các lựa chọn hiện tại với chính quyền.', sponsored: 'Nghị định 2022-022 của Mauritania yêu cầu giấy phép lao động cho mọi công việc hưởng lương hoặc tự do, với Permis A gắn với công ty cụ thể có hiệu lực tối đa một năm và gia hạn một lần (hãy xác nhận qua dịch vụ việc làm chính thức.' },
  },
  Namibia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Namibia. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng đời sống hằng ngày và vùng nông thôn thường chạy bằng các ngôn ngữ bản địa như Oshiwambo, nên khả năng tiếp cận khác nhau theo vùng.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo địa phương; nguồn cấp nước đô thị của Windhoek được xử lý kỹ và được coi là an toàn để uống, trong khi nguồn cấp nông thôn và không chính thức có thể không an toàn. Hãy xử lý hoặc kiểm tra nước ngoài các thị trấn lớn.',
    healthcareNote:
      'Hệ thống y tế công cộng hiện hữu nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC lưu ý chăm sóc nâng cao và cấp cứu tập trung ở các thành phố, và khuyên xác nhận cơ sở địa phương cùng mang bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Namibia đánh thuế người cư trú trên thu nhập toàn cầu theo thuế suất lũy tiến tới khoảng 37%, với các khoản khấu trừ và giảm trừ tùy theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Digital Nomad Visa của Namibia cấp thời gian lưu trú sáu tháng cho người làm việc từ xa có thu nhập tối thiểu USD 2,000 mỗi tháng từ nguồn nước ngoài; visa này không gia hạn được, chỉ có thể nộp đơn lại sau 12 tháng kể từ khi hết hạn.' },
  },
  Niger: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Niger. Tiếng Pháp là ngôn ngữ chính thức chính và tiếng Anh không được sử dụng rộng rãi, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Niger thu thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 35%, cùng các khoản đóng góp xã hội; cơ sở thuế chính thức còn hẹp. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Niger không công bố visa làm việc từ xa riêng; quy định lao động chính thức đưa công việc có lương đi qua quy trình visa hợp đồng do dịch vụ việc làm công cộng vận hành. Hãy xác nhận các lựa chọn hiện tại với chính quyền.', sponsored: 'Theo Bộ luật Lao động của Niger, hợp đồng của lao động nước ngoài phải bằng văn bản, được đóng dấu visa bởi dịch vụ việc làm công cộng với sự đồng ý trước của bộ trưởng lao động trước khi nhập cảnh, và công ty là bên nộp đơn xin visa.' },
  },
  'Republic of the Congo': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Republic of the Congo. Tiếng Pháp là ngôn ngữ chính thức và tiếng Anh không phải ngôn ngữ chính thức, nên tiếp cận tiếng Anh hằng ngày bị hạn chế và tập trung vào ngành dầu mỏ và kinh doanh quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Republic of the Congo áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cộng thêm các khoản đóng góp xã hội; cách áp dụng thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Republic of the Congo không công bố tuyến digital nomad riêng; giấy phép cư trú và cấp phép lao động theo quy định chung về người nước ngoài, và bộ nội vụ vận hành dịch vụ visa trực tuyến (hãy xác nhận các lựa chọn hiện tại.', mobility: 'Không có chương trình du lịch kết hợp làm việc nào xuất hiện trong hướng dẫn chính thức của Congo; các kỳ lưu trú kéo dài thường theo quy định di trú và cư trú chung) hãy xác nhận các lựa chọn hiện tại với chính quyền.', sponsored: 'Bộ luật Lao động của Congo xử phạt các công ty thuê người nước ngoài thiếu thẻ cư trú hoặc ủy quyền lao động cho vị trí đang giữ, nên công ty phải được chấp thuận theo quy định lao động (hãy xác nhận quy trình hiện tại.' },
  },
  'Sao Tome and Principe': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Sao Tome and Principe. Tiếng Bồ Đào Nha là ngôn ngữ chính thức và tiếng Anh không phải ngôn ngữ chính thức, nên tiếp cận tiếng Anh hằng ngày bị hạn chế và tập trung vào du lịch và các môi trường quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Sao Tome and Principe áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 25%, dù cơ sở thuế chính thức còn hẹp. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'São Tomé and Príncipe không có visa digital nomad riêng; việc cư trú với tư cách tự do nghề nghiệp có thể theo tuyến hoạt động nghề nghiệp độc lập của Law 5/2008 qua Migration and Borders Service (hãy xác nhận yêu cầu.', sponsored: 'Migration and Borders Service chỉ cấp giấy phép cư trú cho lao động làm thuê khi có hợp đồng lao động và ý kiến của bộ quản lý theo Law 5/2008) hãy kiểm tra trên cổng e-Cidadão.' },
  },
  Seychelles: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Seychelles. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Pháp và tiếng Creole Seychellois, được dùng rộng rãi trong chính phủ, giáo dục và kinh doanh, nhưng đời sống hằng ngày thường chạy bằng tiếng Creole.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Cơ quan tiện ích công của Seychelles xử lý nước đô thị, nhìn chung được coi là an toàn để uống ở các khu vực được phục vụ; điều kiện theo đảo và theo mùa khác nhau, nên hãy xác nhận khuyến nghị địa phương.',
    healthcareNote:
      'Seychelles cung cấp y tế công miễn phí thông qua Bộ Y tế, tuy vậy chăm sóc chuyên khoa có thể cần chuyển đi nước ngoài và có phòng khám tư nhân; khả năng tiếp cận và chất lượng khác nhau theo đảo và cơ sở.',
    taxProfileNote:
      'Seychelles đánh thuế người cư trú trên thu nhập toàn cầu theo thuế suất lũy tiến lên tới khoảng 30% ở bậc cao nhất, với các khoản khấu trừ và đóng góp xã hội khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Seychelles không có visa digital nomad riêng; người làm việc từ xa dùng Gainful Occupation Permit, công ty là bên nộp đơn, còn người tự do nghề nghiệp nộp trực tiếp sau khi có giấy chứng nhận chấp thuận từ Ministry of Employment.' },
  },
  'Sierra Leone': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Sierra Leone. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng lời nói hằng ngày thường dùng tiếng Krio và các ngôn ngữ bản địa, nên khả năng tiếp cận khác nhau theo hoàn cảnh.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Sierra Leone áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; cách quản lý và áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Sierra Leone không công bố tuyến làm việc từ xa riêng; người nước ngoài làm việc hoặc kinh doanh phải dùng quy trình giấy phép lao động chính thức trên cổng Unified Permit (hãy xác nhận yêu cầu hiện tại.', mobility: 'Không có chương trình du lịch kết hợp làm việc nào xuất hiện trong hướng dẫn chính thức của Sierra Leone; lưu trú quá 90 ngày cần giấy phép cư trú còn làm việc cần giấy phép lao động) hãy xác nhận các lựa chọn hiện tại trên cổng chính thức.', sponsored: 'Cổng Unified Permit của Sierra Leone yêu cầu giấy phép lao động cho mọi người không mang quốc tịch làm việc hoặc kinh doanh có thu nhập, kèm giấy phép cư trú cho lưu trú quá 90 ngày (hãy xác nhận phí hiện tại trên cổng chính thức.' },
  },
  Zambia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Zambia. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng đời sống hằng ngày và vùng nông thôn thường chạy bằng các ngôn ngữ bản địa như tiếng Bemba và tiếng Nyanja.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 17.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống y tế công cộng hiện hữu nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC lưu ý chăm sóc nâng cao và cấp cứu tập trung ở các thành phố, và khuyên xác nhận cơ sở địa phương cùng mang bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Zambia đánh thuế người cư trú trên thu nhập toàn cầu theo thuế suất lũy tiến đạt khoảng 37% ở bậc cao nhất, với các khoản phụ cấp và đóng góp xã hội khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cơ quan di trú Zambia không liệt kê visa làm việc từ xa riêng trong các loại giấy phép của mình, nên các kỳ lưu trú làm việc từ xa thường cần giấy phép tiêu chuẩn (hãy xác nhận các lựa chọn hiện tại với cơ quan này.', mobility: 'Không có chương trình du lịch kết hợp làm việc nào xuất hiện trong các loại giấy phép được công bố của Zambia, vốn bao gồm các hạng mục lao động, nhà đầu tư, vợ/chồng và học tập) hãy xác nhận các lựa chọn hiện tại với cơ quan di trú.', sponsored: 'Employment Permit của Zambia dành cho công việc quá sáu tháng, do công ty, luật sư hoặc tư vấn di trú nộp thay vì cá nhân, và có thể gia hạn lên tới tối đa mười năm.' },
  },
  'Antigua and Barbuda': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính trong chính phủ, giáo dục và kinh doanh, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực khác nhau, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao hoặc chuyên khoa.',
    taxProfileNote:
      'Antigua and Barbuda không thu thuế thu nhập cá nhân nói chung; nguồn thu ngân sách chủ yếu dựa vào thuế tiêu dùng, tài sản và doanh nghiệp. Cách áp dụng với từng cá nhân vẫn có thể khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Department of Immigration của Antigua and Barbuda đã vận hành chương trình Nomad Digital Residence cho người có thu nhập từ xa, nên hãy kiểm tra trang thông báo của chính phủ trước khi dựa vào nó vì tính khả dụng của chương trình có thể thay đổi.', sponsored: 'Giấy phép lao động ở Antigua and Barbuda do Labour Department cấp trong khi người được cấp vẫn là khách du lịch chính đáng với hộ chiếu được Department of Immigration đóng dấu. Hãy xác nhận yêu cầu hiện tại trên các FAQ chính thức.' },
  },
  Bahamas: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng có sẵn nhưng năng lực khác nhau theo đảo; phòng khám tư nhân và sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Bahamas không có thuế thu nhập cá nhân; nguồn thu chủ yếu từ VAT, thuế hải quan và các khoản phí. Tư cách cư trú thuế và quy tắc báo cáo vẫn có thể quan trọng. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'The Bahamas đã ra mắt chương trình BEATS lưu trú kéo dài cho phép làm việc từ xa tới 12 tháng với tổng chi phí $1,025 dành cho các chuyên gia (hãy xác nhận tình trạng hồ sơ hiện tại với Department of Immigration.', sponsored: 'Người nước ngoài làm việc tại Bahamas trên 90 ngày cần giấy phép lao động hằng năm từ Department of Immigration, kèm Labour Certificate và quảng cáo trên báo giấy để thử nghiệm thị trường lao động địa phương) hãy kiểm tra các khoản phí hiện tại trên trang chính thức.' },
  },
  Barbados: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 2.6 µg/m³, đạt mức khuyến nghị hằng năm của WHO là 5 µg/m³.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Barbados Water Authority khẳng định nguồn nước của hòn đảo an toàn và dễ chịu khi uống (trích dẫn trên trang du lịch chính thức của Barbados).',
    healthcareNote:
      'Y tế công và tư nhân đều có sẵn; chăm sóc chuyên khoa và nâng cao nhìn chung dễ tiếp cận nhưng chất lượng khác nhau theo cơ sở.',
    taxProfileNote:
      'Barbados đánh thuế thu nhập và có VAT 17.5%, nhưng người làm việc từ xa theo chương trình Welcome Stamp không phải nộp thuế thu nhập Barbados trên thu nhập từ nguồn nước ngoài; thuế suất doanh nghiệp thấp theo trang chính thức của chương trình.',
    visaRouteNotes: { remote: 'Chương trình Barbados Welcome Stamp cấp visa 12 tháng cho người làm việc từ xa, với hồ sơ mới và gia hạn được xử lý trên trang chính thức của chương trình (hãy kiểm tra yêu cầu thu nhập và bảo hiểm hiện tại tại đó.', sponsored: 'Giấy phép lao động Barbados cho phép lưu trú ngắn hạn tối đa 11 tháng và dài hạn tối đa 3 năm, với công ty/tổ chức bảo trợ là bên nộp hồ sơ và phải chứng minh không có người Barbadian nào có thể đảm nhận vị trí đó) hãy kiểm tra chi tiết trên trang chính thức.' },
  },
  Belize: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tây Ban Nha và tiếng Kriol Belize cũng được nói rộng rãi, nên tiếp cận tiếng Anh hằng ngày cao nhưng không bao phủ mọi nơi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực khác nhau, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Belize đánh thuế người cư trú chủ yếu trên thu nhập từ nguồn trong nước ở các mức lũy tiến tương đối thấp, còn thu nhập từ nguồn nước ngoài nhìn chung nằm ngoài diện đánh thuế. Cách áp dụng khác nhau theo loại thu nhập. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Immigration Department chính thức của Belize công bố các quy định nhập cảnh thông thường và Temporary Employment Permit thay vì một trang chuyên biệt về visa làm việc từ xa, vì vậy hãy xác nhận trực tiếp với cơ quan này về yêu cầu lưu trú để làm việc từ xa hiện tại.', sponsored: 'Lao động nước ngoài tại Belize cần Temporary Employment Permit từ Labour Department, do công ty/tổ chức bảo trợ nộp hồ sơ và được cấp cho một tuần, một mùa vụ cây trồng hoặc một năm. Hãy kiểm tra phí hiện tại với cơ quan này.' },
  },
  Dominica: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Dominica trước đây không có thuế thu nhập cá nhân; vào cuối năm 2026 Quốc hội đã phê duyệt mức thuế thu nhập cá nhân 10%, theo văn phòng báo chí của chính phủ.',
    visaRouteNotes: { remote: 'Chương trình Work in Nature chính thức của Dominica cho phép người làm việc từ xa sống trên đảo tới 18 tháng, với lệ phí hồ sơ US$100 và phí visa cá nhân US$800 (hãy kiểm tra yêu cầu thu nhập hiện tại trên FAQ của chương trình.', sponsored: 'Giấy phép lao động ở Dominica do Labour Division xử lý và có hiệu lực một năm, trong quá trình xử lý người nộp hồ sơ thường phải có mặt trên đảo) hãy xác nhận yêu cầu hiện tại với Ministry of Labour.' },
  },
  Grenada: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 4.7 µg/m³, đạt mức khuyến nghị hằng năm của WHO là 5 µg/m³.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Grenada áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp an sinh xã hội; các khoản miễn giảm và cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Giấy phép lao động Grenada do công ty/tổ chức bảo trợ chủ động: công ty/tổ chức bảo trợ tự nộp hồ sơ cho nhân viên nước ngoài của mình, phí thay đổi theo quốc tịch và gia hạn phải hoàn thành trước khi hết hạn 3 tháng. Hãy kiểm tra chi tiết hiện tại trên trang Department of Labour.' },
  },
  Jamaica: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công và tư nhân đều có sẵn; năng lực và chất lượng khác nhau theo địa phương, và sơ tán y tế đôi khi được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Jamaica áp thuế thu nhập cá nhân lũy tiến với thuế suất biên 30%, cùng các khoản đóng góp xã hội và loại trừ khác; cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Giấy phép lao động Jamaica được xử lý qua Ministry of Labour and Social Security thông qua công ty/tổ chức bảo trợ tiềm năng, bên này phải trình bày các nỗ lực tuyển dụng địa phương, với phí phân theo thời gian lên tới 12 tháng. Hãy xác nhận phí hiện tại trên trang chính thức.' },
  },
  'Saint Kitts and Nevis': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Kitts and Nevis không đánh thuế thu nhập cá nhân nói chung; nguồn thu chủ yếu từ thuế tiêu dùng, tài sản và các loại thuế khác. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Theo Immigration Act, hồ sơ xin giấy phép lao động chỉ áp dụng cho các vị trí chuyên biệt, được nộp khi người nộp hồ sơ còn ở nước ngoài và sau khi vị trí đó được đăng tuyển địa phương trong ba tuần liên tiếp. Hãy xác nhận quy trình hiện tại.' },
  },
  'Saint Lucia': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức, dù tiếng Creole gốc Pháp (Kwéyòl) cũng được nói, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Lucia áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; các khoản miễn giảm và cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Chương trình lưu trú kéo dài Live It của Saint Lucia cho phép ở lại đảo tới một năm, với hồ sơ nộp trực tiếp với Immigration Saint Lucia (hãy kiểm tra yêu cầu thu nhập và chi tiết hồ sơ hiện tại trên trang chính thức.', sponsored: 'Giấy phép lao động Saint Lucia do Minister for Labour phê duyệt, phí tính cho mỗi năm làm việc mong muốn và phân bậc theo quốc tịch) hãy xác nhận biểu phí hiện tại với Ministry of Labour.' },
  },
  'Saint Vincent and the Grenadines': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Vincent and the Grenadines áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Saint Vincent and the Grenadines xử lý giấy phép cư trú và giấy phép lao động thông qua Office of the Prime Minister, với lệ phí hồ sơ không hoàn lại phải thanh toán. Hãy kiểm tra yêu cầu hiện tại trên trang biểu mẫu chính thức.' },
  },
  Fiji: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và là ngôn ngữ chung khá phổ biến, nhưng tiếng Fiji và tiếng Hindi Fiji mới là ngôn ngữ cộng đồng chính, nên khả năng tiếp cận tiếng Anh hằng ngày cao nhưng không đồng đều.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực khác nhau giữa các đảo, và người ta thường dùng phòng khám tư nhân hoặc sơ tán y tế cho việc chăm sóc chuyên sâu.',
    taxProfileNote:
      'Fiji áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 20%, cùng thuế giá trị gia tăng và các khoản đóng góp xã hội; cách tính thực tế khác nhau theo mức thu nhập. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Ministry of Immigration của Fiji cấp giấy phép lao động do công ty/tổ chức bảo trợ (loại dài hạn kéo dài ba năm, loại ngắn hạn một năm hoặc ít hơn) và hồ sơ phải được nộp từ bên ngoài Fiji; hãy xác nhận điều kiện hiện tại trên trang chính thức.' },
  },
  Kiribati: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Gilbert (I-Kiribati) mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế trên khắp các đảo san hô xa xôi, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Kiribati đánh thuế thu nhập toàn cầu của người cư trú theo bảng lũy tiến với thuế suất biên tối đa khoảng 30–35%, dù các mức ngưỡng khá cao; thực tế thực thi khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Visa lao động của Kiribati (các hạng mục Essential Skills, Specific Purpose và tương tự) đòi hỏi thư mời làm việc với mức lương và điều kiện theo Immigration Act 2019. Hãy kiểm tra mức phí và thời hạn hiện tại trên các trang chính thức của bộ.' },
  },
  'Marshall Islands': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Marshall và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế sang nước khác để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Quần đảo Marshall đánh thuế người cư trú theo bảng thuế suất thấp với thuế suất biên tối đa khoảng 12%, và ngân sách dựa nhiều vào viện trợ từ bên ngoài cùng nguồn thu khác; cách tính khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Marshall Islands yêu cầu cả giấy phép lao động Labor Division và visa lao động E-1, với người sử dụng lao động phải chứng minh trước rằng không có ứng viên Marshall Islands đủ tiêu chuẩn; E-1 gắn với công ty bảo trợ và có hiệu lực tối đa hai năm. Hãy xác nhận thông tin hiện tại trên trang chính thức.' },
  },
  Micronesia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính quyền và giáo dục, dù các ngôn ngữ địa phương mới là ngôn ngữ cộng đồng chính.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực khác nhau giữa các bang và các đảo, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Liên bang Micronesia áp thuế thu nhập cá nhân thuế suất thấp với thuế suất biên tối đa khoảng 10%, và ngân sách dựa nhiều vào tài trợ từ bên ngoài; cách tính khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Di trú của Micronesia do Division of Immigration & Labor thuộc Department of Justice quản lý, với các quy định nằm trong Immigration Regulations chính thức, các hạng mục, hạn ngạch và mức phí không được tổng hợp trực tuyến, nên hãy xác nhận trực tiếp với Division.' },
  },
  Nauru: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính quyền và giáo dục, dù tiếng Nauru mới là ngôn ngữ cộng đồng chính.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực rất hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Nauru không áp thuế thu nhập cá nhân phổ quát; nguồn thu chủ yếu đến từ các khoản khác như đánh bắt cá và thu nhập từ tài nguyên. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Immigration Regulations 2014 của Nauru quy định các hạng mục visa bao gồm cả lao động, với mức phí công bố trong bảng phí chính thức; trang web chính phủ ít nêu chi tiết về quy trình. Hãy xác nhận điều kiện visa làm việc với Nauru Immigration.' },
  },
  Palau: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Palau và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Palau áp thuế thu nhập cá nhân thuế suất thấp với thuế suất biên tối đa khoảng 12%, cùng các loại thuế và phí khác; cách tính khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Palau điều hành chương trình Digital Residency chính thức thông qua nhà cung cấp được ủy quyền RNS.ID, nhưng trang chính phủ không nêu quyền làm việc từ xa, quy định thu nhập hay thời hạn (hãy kiểm tra chi tiết trên trang Digital Residency Office trước.', sponsored: 'Palau cấp visa làm việc cho lao động nước ngoài và đã điều chỉnh hạn mức theo từng quốc gia bằng sắc lệnh hành pháp, nhưng quy tắc đủ điều kiện chi tiết không có trên một trang chính thức duy nhất) hãy xác nhận quy trình hiện tại với cơ quan di trú của Palau.' },
  },
  'Papua New Guinea': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tok Pisin mới là ngôn ngữ chung chính, nên trình độ tiếng Anh hằng ngày hạn chế ngoài khu vực đô thị và môi trường nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực chênh lệch lớn, và người ta thường dùng phòng khám tư nhân hoặc sơ tán y tế cho việc chăm sóc chuyên sâu.',
    taxProfileNote:
      'Papua New Guinea đánh thuế thu nhập toàn cầu của người cư trú theo mức lũy tiến lên tới khoảng 42% ở bậc cao nhất, dù việc cung ứng dịch vụ công còn không đều. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'ICA của Papua New Guinea yêu cầu visa Employment cho công việc có lương, và hầu hết các visa làm việc còn cần giấy phép lao động từ Department of Labour and Industrial Relations. Hãy xác nhận tiêu chí và mức phí hiện tại với ICA.' },
  },
  Samoa: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Samoa và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Samoa áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 27%, cùng các loại thuế khác; các mức miễn giảm và cách tính khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Samoa yêu cầu Temporary Resident Permit cho việc làm kèm mẫu bảo trợ từ công ty theo Immigration Act 2004, với Ministry of Commerce, Industry and Labour xem xét từng trường hợp, xem hướng dẫn giấy phép chính thức.' },
  },
  'Solomon Islands': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Pijin của Quần đảo Solomon mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế ngoài thủ đô, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Quần đảo Solomon áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 40%, cùng các loại thuế khác; cách tính thực tế khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Visa cư trú làm việc Long-Term Employment của Solomon Islands có thời hạn hai năm và gắn với giấy phép lao động từ Commissioner of Labour, nộp đơn từ ngoài quốc gia. Hãy kiểm tra trên trang Immigration Division chính thức.' },
  },
  Tonga: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Tonga và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Tonga không áp thuế thu nhập cá nhân; nguồn thu chủ yếu từ thuế tiêu dùng, thuế nhập khẩu và các nguồn khác. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Employment Visa của Tonga đòi hỏi thư hỗ trợ từ Ministry of Labour, Commerce & Industries kèm lời mời làm việc, với hồ sơ xử lý khoảng một tháng. Hãy kiểm tra yêu cầu hiện tại trên các trang chính phủ Tonga chính thức.' },
  },
  Tuvalu: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tuvalu mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực rất hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Tuvalu không áp thuế thu nhập cá nhân phổ quát; nguồn thu chủ yếu từ giấy phép đánh bắt cá, tên miền .tv và sự hỗ trợ từ bên ngoài. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Immigration Regulations của Tuvalu yêu cầu mẫu bảo trợ từ công ty cho Permit to Enter and Reside dạng làm việc, cấp tối đa một năm và gia hạn tối đa ba lần trong năm năm. Hãy kiểm tra chi tiết hiện tại trên các trang chính thức.' },
  },
  Vanuatu: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Bislama mới là ngôn ngữ chung hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế ngoài các thị trấn chính, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Vanuatu không có thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp hay thuế lãi vốn; nguồn thu ngân sách dựa nhiều vào thuế giá trị gia tăng và các loại thuế gián thu khác. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Cơ quan di trú của Vanuatu cấp Employment Visa yêu cầu sự bảo trợ của công ty cho công việc có tay nghề trên hai tháng, hiện có hiệu lực 12 tháng và phải tuân theo giấy phép lao động theo Labour Act. Hãy kiểm tra chi tiết trên trang chính thức.' },
  },
  Nigeria: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 23.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống công lập hoạt động song song với các bệnh viện tư nhân tập trung ở các thành phố lớn; CDC khuyến nghị xác nhận cơ sở y tế địa phương, chuẩn bị thanh toán trước và mang theo bảo hiểm sơ tán y tế cho các ca chăm sóc nghiêm trọng.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu theo thuế thu nhập cá nhân lũy tiến lên tới 25% theo Nigeria Tax Act (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cơ quan di trú Nigeria hiện chưa liệt kê visa riêng cho digital nomad; lưu trú dài hạn cho người làm việc từ xa thường yêu cầu giấy phép cư trú như CERPAC (hãy xác nhận thông tin hiện tại trên các trang chính thức.', mobility: 'Cơ quan di trú Nigeria hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu giấy phép cư trú hoặc visa dài hạn) hãy xác nhận thông tin hiện tại trên các trang chính thức.', sponsored: 'Nigeria cấp giấy phép cư trú CERPAC (loại R2A) cho nhân viên nước ngoài làm việc theo hạn ngạch người nước ngoài đã được công ty phê duyệt, qua cơ quan di trú Nigeria (hãy xác nhận yêu cầu hiện tại trên cổng e-CERPAC chính thức.' },
  },
  Ghana: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 21.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống công lập hoạt động song song với các phòng khám tư nhân tập trung ở các thành phố lớn; CDC khuyến nghị xác nhận cơ sở y tế địa phương, chuẩn bị thanh toán trước và mang theo bảo hiểm sơ tán y tế cho các ca chăm sóc nghiêm trọng.',
    taxProfileNote:
      'Cá nhân cư trú bị đánh thuế trên thu nhập toàn cầu theo mức lũy tiến từ 0 đến 35% theo Income Tax Amendment Act 2026 (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Ghana hiện chưa liệt kê visa riêng cho digital nomad trên các kênh chính thức; người làm việc từ xa lưu trú dài hạn thường cần giấy phép lao động và giấy phép cư trú (hãy xác nhận thông tin hiện tại trên các trang GIS chính thức.', mobility: 'Cơ quan di trú Ghana hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu giấy phép lao động và giấy phép cư trú) hãy xác nhận thông tin hiện tại trên các trang chính thức.', sponsored: 'Cơ quan di trú Ghana cấp giấy phép lao động và giấy phép cư trú cho nhân viên nước ngoài của các công ty đã đăng ký, yêu cầu hợp đồng lao động, chứng nhận nộp thuế cùng báo cáo y tế và lý lịch tư pháp (hãy xác nhận yêu cầu trên trang GIS chính thức.' },
  },
  'The Gambia': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng The Gambia. Tiếng Anh là ngôn ngữ chính thức, được dùng trong chính quyền và giáo dục, nhưng đời sống hằng ngày thường diễn ra bằng các ngôn ngữ địa phương như Mandinka và Wolof.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 27.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'The Gambia đánh thuế thu nhập từ việc làm theo bảng PAYE do Gambia Revenue Authority quản lý, và các thuế suất cùng mức miễn giảm thay đổi qua các đạo luật tài chính. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'The Gambia hiện chưa liệt kê visa riêng cho digital nomad qua các kênh chính thức; lưu trú dài hạn thường yêu cầu tình trạng cư trú hợp thức hóa ngay tại địa phương (hãy xác nhận yêu cầu hiện tại với Sở di trú The Gambia.', mobility: 'Cơ quan chức năng của The Gambia hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu tình trạng cư trú hợp thức hóa) hãy xác nhận yêu cầu hiện tại với Sở di trú The Gambia.' },
  },
  Senegal: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 21.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Senegal đánh thuế thu nhập toàn cầu của người cư trú theo thuế thu nhập cá nhân lũy tiến lên tới 43% ở bậc cao nhất, với các khoản theo suất khẩu phần gia đình và thuế tối thiểu ảnh hưởng tới kết quả (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Bộ ngoại giao Senegal liệt kê miễn visa cho lưu trú dưới ba tháng nhưng hiện chưa có visa riêng cho làm việc từ xa; lưu trú dài hạn yêu cầu giấy phép phù hợp (hãy xác nhận trên trang chính thức.', mobility: 'Bộ ngoại giao Senegal hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu visa dài hạn hoặc giấy phép cư trú phù hợp) hãy xác nhận trên trang chính thức.' },
  },
  Guinea: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Guinea. Tiếng Pháp là ngôn ngữ chính thức và tiếng Anh không phải ngôn ngữ chính thức, nên khả năng tiếp cận tiếng Anh hằng ngày hạn chế, tập trung trong môi trường quốc tế và kinh doanh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 20.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một bảng thuế thu nhập cá nhân quốc gia hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Cơ quan cảnh sát biên giới của Guinea (PAF) hiện không liệt kê chương trình du lịch kết hợp làm việc; lưu trú dài hạn thường yêu cầu visa dài hạn hoặc giấy phép cư trú. Hãy xác nhận trên trang visa PAF chính thức.' },
  },
  Togo: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một bảng thuế thu nhập cá nhân quốc gia hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'DGDN của Togo nêu rõ visa lao động yêu cầu hợp đồng lao động với một công ty Togo và hiện chưa liệt kê visa riêng cho làm việc từ xa (hãy xác nhận các loại visa hiện tại trên cổng chính thức.', mobility: 'DGDN của Togo hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu visa dài hạn hoặc giấy phép cư trú) hãy xác nhận các lựa chọn hiện tại trên cổng chính thức.' },
  },
  'Burkina Faso': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Burkina Faso đánh thuế lương theo bảng IUTS do Direction Générale des Impôts quản lý, với các thuế suất và ngưỡng được đặt qua các đạo luật tài chính hằng năm và thực tế thực thi khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Burkina Faso hiện không công bố chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu visa dài hạn hoặc giấy phép cư trú. Hãy xác nhận yêu cầu hiện tại với cơ quan di trú.' },
  },
  Benin: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 14.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một bảng thuế thu nhập cá nhân quốc gia hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Direction de l’Émigration et de l’Immigration của Benin cấp visa cư trú sáu hoặc mười hai tháng, phụ thuộc vào sự phê duyệt trước của Giám đốc, nhưng chưa liệt kê visa riêng cho làm việc từ xa (hãy xác nhận các loại hiện tại trên các trang chính thức.', mobility: 'DEI của Benin hiện không liệt kê chương trình du lịch kết hợp làm việc chính thức; lưu trú dài hạn thường yêu cầu visa cư trú dài hạn) hãy xác nhận các lựa chọn hiện tại trên các trang chính thức.' },
  },
  "Côte d'Ivoire": {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 15.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Biểu thuế thu nhập cá nhân cấp quốc gia hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú vẫn khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có lộ trình riêng cho digital nomad trong danh mục cư trú chính thức của ONECI; thẻ cư trú tạm thời áp dụng cho lưu trú dưới khoảng 90 ngày. Hãy xác nhận các lựa chọn hiện tại trên trang chính thức.', mobility: 'Không thấy đối tác du lịch kết hợp làm việc nào với Côte d’Ivoire trong các danh sách đối tác chính thức đã tra cứu; hãy xác nhận trực tiếp với cơ quan chức năng về bất kỳ thỏa thuận di chuyển thanh niên hiện hành nào.' },
  },
  Libya: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 24.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Xung đột đã làm gián đoạn các dịch vụ y tế; các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài, và CDC khuyến nghị xác nhận trước cơ sở y tế địa phương cùng mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Libya chỉ đánh thuế thu nhập từ việc làm phát sinh tại Libya với mức thấp từ 5 đến 10% sau các khoản đóng góp xã hội, và công tác quản lý thuế chịu ảnh hưởng của tình trạng bất ổn (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Các cổng thông tin chính thức mô tả loại phê duyệt tuyển dụng do công ty yêu cầu cho lao động nước ngoài, có thời hạn giới hạn trước khi tiến hành thủ tục hợp đồng. Hãy xác nhận yêu cầu hiện tại với cơ quan lao động.' },
  },
  Algeria: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 12.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức công ty cấp nước về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC đưa thương hàn và viêm gan A vào danh mục vaccine nên cân nhắc, và điều kiện khác nhau theo nơi.',
    healthcareNote:
      'Algeria vận hành hệ thống y tế công song hành với phòng khám tư nhân, chất lượng và khả năng tiếp cận khác nhau theo vùng; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và sắp xếp thanh toán trước khi điều trị.',
    taxProfileNote:
      'Biểu thuế thu nhập cá nhân hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú vẫn khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Algeria nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Cơ quan việc làm quốc gia mô tả lộ trình do công ty bảo trợ cho lao động nước ngoài; áp dụng điều kiện bảo trợ của công ty và điều kiện thị trường lao động. Hãy xác nhận ngưỡng hiện tại trên trang chính thức.' },
  },
  Tunisia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tổng công ty nước quốc gia SONEDE mô tả dịch vụ của mình là sản xuất và phân phối nước uống, nhưng chất lượng và tính liên tục của nguồn cung khác nhau theo khu vực và theo mùa; CDC đưa thương hàn và viêm gan A vào danh mục vaccine nên cân nhắc cho người đi du lịch.',
    healthcareNote:
      'Các cơ sở công hoạt động song hành với phòng khám tư nhân, tiêu chuẩn khác nhau theo vùng; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và sắp xếp thanh toán trước khi điều trị.',
    taxProfileNote:
      'Tunisia đánh thuế người cư trú trên toàn bộ thu nhập toàn cầu theo biểu thuế thu nhập cá nhân lũy tiến đã điều chỉnh cho năm 2025, mức cao nhất 40%, kèm thuế suất trọn gói riêng cho một số nhóm (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Tồn tại một chương trình trao đổi chuyên gia trẻ France–Tunisia giới hạn theo hiệp định song phương, nhưng không có chương trình du lịch kết hợp làm việc chung nào xuất hiện trong các danh sách đối tác chính thức. Hãy xác nhận các điều kiện đủ điều kiện tham gia.' },
  },
  Ethiopia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 22.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thu nhập từ việc làm chịu thuế lũy tiến, mức cao nhất 35% theo tóm tắt của PwC; công tác quản lý và các khoản giảm trừ khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Danh mục dịch vụ của cơ quan di trú chính thức không liệt kê visa digital nomad nào; người làm việc từ xa thường dựa vào visa nhập cảnh và các dịch vụ cư trú (hãy kiểm tra các lựa chọn hiện tại trên cổng thông tin chính thức.', mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Ethiopia nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Bộ Lao động và Kỹ năng cấp giấy phép lao động gia hạn cho nhân viên nước ngoài qua một cổng thông tin chuyên về giấy phép lao động cho lao động nước ngoài, và các tổ chức phi chính phủ đã đăng ký xin giấy phép cho nhân viên nước ngoài theo hợp đồng) hãy xác nhận giấy tờ và thời hạn.' },
  },
  Tanzania: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 17.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, núi lửa và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thu nhập từ việc làm của người cư trú chịu thuế lũy tiến, mức cao nhất 30% theo tóm tắt của PwC, riêng người không cư trú áp cách xử lý khác; các khoản giảm trừ và công tác quản lý vẫn khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Hướng dẫn visa chính thức liệt kê sáu loại visa nhập cảnh không có loại làm việc từ xa, và visa kinh doanh có thể không thay thế được giấy phép cư trú (hãy kiểm tra các lộ trình giấy phép cho thời gian lưu trú vượt quá khoảng ba tháng.', mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Tanzania nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Giấy phép cư trú Class B do công ty bảo trợ cho nhân viên nước ngoài yêu cầu có giấy phép lao động trước đó, giấy phép thường có hiệu lực hai năm và có thể gia hạn trong một hạn mức tổng thể) hãy xác nhận chi tiết trên các trang chính thức.' },
  },
  Uganda: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 43.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến đạt mức cao nhất 40% theo tóm tắt của PwC; cách xử lý thu nhập nước ngoài và các khoản giảm trừ khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Tồn tại hạng cư trú Class H cho người có thu nhập đảm bảo từ nước ngoài ít nhất USD 36,000 một năm, nhưng hạng này cấm việc làm tại chỗ hoặc hoạt động kiếm thu nhập. Hãy xác nhận điều kiện hiện tại với cơ quan di trú.', mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Uganda nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Giấy phép lao động do công ty bảo trợ cho người nước ngoài yêu cầu tổ chức bảo trợ có mã chính thức, bằng chứng cho thấy không có người Uganda đủ tiêu chuẩn sẵn có, và lệ phí theo bậc cho sáu đến ba mươi sáu tháng.' },
  },
  Madagascar: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 14.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, sạt lở đất, bão xoáy và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến đạt mức cao nhất 25% theo tóm tắt của PwC; công tác quản lý và các khoản giảm trừ khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cổng e-visa chính thức chỉ áp dụng cho visa du lịch, với thời gian lưu trú tối đa khoảng 60 ngày, và không có loại làm việc từ xa. Hãy xác nhận các lựa chọn lưu trú dài hạn với cơ quan di trú.', mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Madagascar nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.' },
  },
  Rwanda: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 34.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống công có bảo hiểm y tế cộng đồng bao phủ nhiều người dân (RSSB cho biết mức đóng CBHI thay đổi theo thu nhập) nhưng năng lực vẫn khác nhau giữa các cơ sở; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế trừ trực tiếp theo thu nhập (pay-as-you-earn) áp lũy tiến với mức cao nhất 30% theo tóm tắt của PwC; công tác quản lý và các khoản giảm trừ khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Hướng dẫn chính thức nêu rõ không được làm việc khi nhập cảnh theo chế độ miễn visa, và các hạng visa không có lộ trình digital nomad nào; tồn tại loại visa tìm việc khoảng 90 ngày (hãy xác nhận quy định hiện tại.', mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Rwanda nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Giấy phép lao động như hạng lao động lành nghề do công ty bảo trợ được nộp sau khi đến với visa hợp lệ, thời gian xử lý chính thức ngắn và hiệu lực tối đa hai năm) hãy xác nhận hạng và lệ phí hiện tại.' },
  },
  Somalia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một khung thuế thu nhập cá nhân cấp quốc gia hoạt động hiệu quả cho người nước ngoài cư trú chưa được xác nhận trong đợt đối soát này; các chính quyền vùng khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Không có quan hệ đối tác du lịch kết hợp làm việc với Somalia nào xuất hiện trong các danh sách đối tác chính thức đã tham khảo; hãy xác nhận trực tiếp với chính quyền về bất kỳ thỏa thuận cơ động giới trẻ nào hiện có.', sponsored: 'Cơ quan di trú cho biết cơ quan này cấp và gia hạn giấy phép lao động cho người nước ngoài làm việc tại Somalia, cần thư của công ty hoặc bên bảo trợ, yêu cầu chi tiết chưa được công bố, nên hãy xác nhận trực tiếp.' },
  },
  'South Sudan': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng South Sudan. Tiếng Anh là ngôn ngữ chính thức được dùng trong chính quyền và giáo dục, nhưng giao tiếp hằng ngày thường diễn ra bằng các ngôn ngữ địa phương và các biến thể tiếng Ả Rập, nên khả năng dùng tiếng Anh thực tế khác nhau rất nhiều.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Financial Act đã công bố quy định các mức PAYE lũy tiến đạt cao nhất 20%, kèm thuế phụ tính trên chính số thuế; công tác quản lý không đồng đều và việc thực thi khác nhau rất nhiều. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn chính thức của South Sudan không quy định hạng du lịch kết hợp làm việc nào, và lao động nước ngoài thay vào đó cần giấy phép của Bộ Lao động (hãy xác nhận trực tiếp với chính quyền về bất kỳ lựa chọn cơ động giới trẻ nào.', sponsored: 'Bộ Lao động của South Sudan cấp giấy phép lao động cho người nước ngoài thông qua Cục Việc làm Người nước ngoài (Department of Alien Employment), với mẫu đơn, lệ phí và giấy tờ được liệt kê trên mạng và giấy phép có hiệu lực một năm) hãy xác nhận điều khoản hiện tại.' },
  },
  Chad: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Chad. Tiếng Pháp và tiếng Ả Rập là ngôn ngữ chính thức còn tiếng Anh không phải ngôn ngữ chính thức, nên khả năng tiếp cận tiếng Anh hằng ngày hạn chế và tập trung chủ yếu ở ngành dầu mỏ và các môi trường quốc tế.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 53.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến đạt khoảng 30% ở mức cao nhất theo tóm tắt của PwC; công tác quản lý không đồng đều và cơ sở thuế chính thức còn hẹp. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Cổng e-visa chính thức của Chad chỉ áp dụng cho các chuyến thăm ngắn hạn và hướng dẫn chính thức không công bố route du lịch kết hợp làm việc nào (hãy xác nhận trực tiếp với cơ quan có thẩm quyền về bất kỳ phương án giao lưu thanh niên nào.', sponsored: 'E-visa của Chad chỉ dành cho mục đích thăm, nên lao động do công ty/tổ chức bảo trợ yêu cầu giấy phép riêng chưa được công bố đầy đủ trong hướng dẫn chính thức) hãy xác nhận trực tiếp với cơ quan có thẩm quyền về thủ tục giấy phép lao động hiện tại.' },
  },
  'Democratic Republic of the Congo': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 50.2 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị và cháy rừng ở mức cao trên toàn quốc, với một số nguy cơ khác ở mức trung bình; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến đạt mức cao nhất 40% theo tóm tắt của PwC; công tác quản lý không đồng đều và các khoản giảm trừ khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn chính thức của DRC không liệt kê hạng mục du lịch kết hợp làm việc nào, nên các phương án giao lưu thanh niên vẫn chưa rõ ràng (hãy xác nhận trực tiếp với Direction Générale de Migration.', sponsored: 'Việc tuyển dụng lao động nước ngoài tại DRC đi qua giấy phép lao động do công ty/tổ chức bảo trợ và cơ quan di trú) hãy xác nhận các yêu cầu visa lao động và giấy phép hiện tại với Direction Générale de Migration.' },
  },
  Cameroon: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 21.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, sạt lở đất, núi lửa, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế thu nhập cá nhân lũy tiến đạt khoảng 38.5% ở mức cao nhất theo tóm tắt của PwC; công tác quản lý và các khoản giảm trừ khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn chính thức của Cameroon không công bố hạng mục du lịch kết hợp làm việc nào (hãy xác nhận trực tiếp với cơ quan di trú về bất kỳ phương án giao lưu thanh niên nào.', sponsored: 'Lao động nước ngoài tại Cameroon cần giấy phép lao động do công ty/tổ chức bảo trợ theo bộ luật lao động, được xử lý cùng cơ quan lao động) hãy kiểm tra thủ tục hiện tại trên các trang chính thức của bộ.' },
  },
  Angola: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, khan hiếm nước và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thu nhập từ việc làm chịu thuế lũy tiến với mức cao nhất 25% theo tóm tắt của PwC; thu nhập tự kinh doanh áp biểu thuế riêng và công tác quản lý vẫn khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn di trú của Angola không liệt kê hạng mục du lịch kết hợp làm việc nào, và visa ngắn hạn của nước này rõ ràng cấm làm việc có trả lương (hãy xác nhận trực tiếp với cơ quan di trú SME về bất kỳ phương án giao lưu thanh niên nào.', sponsored: 'Thời gian lưu trú để làm việc tại Angola được cơ quan di trú SME quản lý theo Law 13/19, và visa du lịch hoặc ngắn hạn rõ ràng không bao gồm làm việc có trả lương) hãy kiểm tra route visa lao động hiện tại trên cổng thông tin chính thức của SME.' },
  },
  Zimbabwe: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 18.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, khan hiếm nước và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống y tế công tồn tại song song với các cơ sở tư nhân, nhưng năng lực, nhân sự và điều kiện vật tư khác nhau giữa các cơ sở; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'ZIMRA áp bảng PAYE lũy tiến đạt cao nhất 40%, kèm phụ thu AIDS 3% tính trên số thuế phải nộp và các bảng riêng cho USD và ZiG; các chế độ đặc biệt có thể làm thay đổi kết quả. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Zimbabwe không công bố hạng mục digital nomad riêng trong hướng dẫn di trú chính thức, nên làm việc từ xa cho nhà tuyển dụng nước ngoài thuộc về quy định thông thường cho du khách (hãy xác nhận với Department of Immigration.', mobility: 'Hướng dẫn di trú của Zimbabwe không liệt kê hạng mục du lịch kết hợp làm việc nào) hãy xác nhận trực tiếp với Department of Immigration về bất kỳ phương án giao lưu thanh niên nào.', sponsored: 'Department of Immigration của Zimbabwe cấp Temporary Employment Permit gắn với một công ty/tổ chức bảo trợ, với yêu cầu hồ sơ, phí và gia hạn được quy định trên cổng thông tin chính thức (hãy xác nhận điều kiện hiện tại.' },
  },
  Mozambique: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, bão xoáy, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Người cư trú chịu thuế lũy tiến với mức cao nhất 32% theo tóm tắt của PwC, còn người không cư trú áp thuế suất khác; công tác quản lý và các khoản giảm trừ vẫn khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn chính thức của Mozambique không công bố hạng mục du lịch kết hợp làm việc nào (hãy xác nhận trực tiếp với cơ quan di trú về bất kỳ phương án giao lưu thanh niên nào.', sponsored: 'Mozambique quản lý việc tuyển dụng người nước ngoài theo Decree 88/2024, do Ministry of Labour, Gender and Social Action thực hiện với thủ tục cấp phép và hạn ngạch) hãy kiểm tra các bước hiện tại trên trang chính thức của bộ.' },
  },
  Malawi: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, núi lửa, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống y tế công hiện diện nhưng năng lực và nhân sự còn hạn chế và không đồng đều; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Các biện pháp tháng 12 năm 2025 của Malawi Revenue Authority quy định các mức PAYE lũy tiến đạt 40% với thu nhập tháng cao; thuế suất vừa được điều chỉnh gần đây. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Hướng dẫn di trú chính thức của Malawi không công bố route digital nomad riêng, nên làm việc từ xa cho nhà tuyển dụng nước ngoài thuộc về quy định thông thường cho du khách (hãy xác nhận với Department of Immigration.', mobility: 'Hướng dẫn di trú của Malawi không liệt kê hạng mục du lịch kết hợp làm việc nào) hãy xác nhận trực tiếp với Department of Immigration về bất kỳ phương án giao lưu thanh niên nào.' },
  },
  Sudan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, núi lửa, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Quy định và công tác quản lý thuế thu nhập cá nhân chưa được xác nhận trong đợt đối soát này do xung đột đang diễn ra và sự gián đoạn các chức năng nhà nước. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Hướng dẫn nhập cảnh chính thức của Sudan hiện chưa quy định route du lịch kết hợp làm việc nào và dịch vụ visa vẫn bị hạn chế nặng nề do xung đột đang diễn ra. Hãy xác nhận trực tiếp với đại sứ quán liên quan.' },
  },
  Peru: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 19.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC’s Yellow Book khuyến cáo tránh nước chưa qua xử lý, kể cả nước vòi ở khách sạn và nhà hàng, và ghi nhận nước đóng chai thường an toàn; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'CDC’s Yellow Book mô tả một hệ thống kết hợp công và tư, khuyên dùng phòng khám tư ở Lima cho các ca nặng và ghi nhận chất lượng giảm ra ngoài thủ đô; rào cản ngôn ngữ có thể gặp ở bệnh viện công.',
    taxProfileNote:
      'Cá nhân có nơi cư trú chịu thuế trên toàn bộ thu nhập toàn cầu theo lũy tiến tối đa 30%, còn cá nhân không có nơi cư trú chỉ chịu thuế trên thu nhập có nguồn gốc từ Peru (taxsummaries.pwc.com/peru). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Luật di trú của Peru tạo ra diện ‘nómada digital’ cho phép lưu trú tối đa 365 ngày, có thể gia hạn, cho những người làm việc từ xa cho nhà tuyển dụng nước ngoài (hãy xác nhận tính khả dụng hiện tại với Migraciones.', mobility: 'Việc tham gia du lịch kết hợp làm việc của Peru bị giới hạn ở các thỏa thuận song phương như chương trình vacaciones y trabajo Peru–Australia, mà các kỳ nhận hồ sơ thường bị tạm ngưng) hãy xác nhận điều kiện hiện tại qua các kênh chính thức.', sponsored: 'Cư trú do công ty/tổ chức bảo trợ tại Peru đi qua thủ tục lao động thường trú của Migraciones, yêu cầu một đơn vị sử dụng lao động tại địa phương bảo trợ (hãy kiểm tra yêu cầu hiện tại trên trang chính thức gob.pe.' },
  },
  Ecuador: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 7.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống công cộng tồn tại song song với các phòng khám tư tập trung ở những thành phố lớn nhất; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên toàn bộ thu nhập toàn cầu với thuế suất lũy tiến lên tới 37% theo biểu thuế năm 2026, còn người không cư trú chỉ bị đánh thuế trên thu nhập có nguồn gốc Ecuador (taxsummaries.pwc.com/ecuador). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Visa Nómada chính thức của Ecuador yêu cầu thu nhập từ nguồn nước ngoài tối thiểu ba mức lương cơ bản hợp nhất mỗi tháng, một nhà tuyển dụng hoặc khách hàng ở nước ngoài, và bảo hiểm y tế; hồ sơ nộp qua nền tảng e-VISAS chính thức.', mobility: 'Ecuador hiện chưa quảng bá chương trình du lịch kết hợp làm việc nào; lưu trú dài hạn đi qua các visa cư trú tạm thời và thường trú chính thức (hãy kiểm tra trên trang chính thức.', sponsored: 'Visa cư trú lao động tạm thời của Ecuador yêu cầu hợp đồng lao động có chữ ký được đăng ký với bộ lao động cùng các chứng nhận tuân thủ của người sử dụng lao động; hồ sơ nộp qua nền tảng e-VISAS chính thức) hãy xác nhận yêu cầu hiện tại.' },
  },
  Bolivia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 6.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở những thành phố lớn nhất; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Bolivia chỉ đánh thuế cá nhân trên thu nhập có nguồn gốc Bolivia với thuế suất RC-IVA cố định 13%, và không đánh thuế thu nhập cá nhân trên nguồn thu nhập từ nước ngoài (taxsummaries.pwc.com/bolivia). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Bolivia không quảng bá visa digital nomad hay visa làm việc từ xa trên các trang lãnh sự chính thức; visa Objeto Determinado chỉ áp dụng cho mục đích làm việc và yêu cầu bằng chứng khả năng tài chính (hãy xác nhận với Dirección General de Migración.', mobility: 'Bolivia hiện chưa quảng bá chương trình du lịch kết hợp làm việc; các lưu trú ngắn hạn thuộc các nhóm visa du lịch chính thức) hãy xác nhận quy định hiện tại trên trang chính thức.', sponsored: 'Visa Objeto Determinado của Bolivia áp dụng cho mục đích làm việc; người nộp đơn cần thư từ đơn vị sử dụng lao động kèm tài liệu chứng minh và bằng chứng khả năng tài chính (hãy xác nhận thời hạn hiệu lực hiện tại trên trang chính thức.' },
  },
  Paraguay: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 10.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở Asunción; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Cá nhân chỉ chịu thuế trên thu nhập có nguồn gốc Paraguay, với thuế suất lũy tiến 8% đến 10% cho thu nhập từ dịch vụ cá nhân trong nước và 8% cho lợi nhuận vốn (taxsummaries.pwc.com/paraguay). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Paraguay không quảng bá visa digital nomad chuyên biệt trên cổng thông tin chính thức; người làm việc từ xa dùng lộ trình cư trú tạm thời thông thường, có hiệu lực tối đa hai năm và gia hạn được (hãy xác nhận các diện hiện tại trên trang chính thức.', mobility: 'Paraguay hiện chưa quảng bá chương trình du lịch kết hợp làm việc; lưu trú dài hơn đi qua các diện cư trú tạm thời chính thức) hãy xác nhận trên trang chính thức.', sponsored: 'Cư trú tạm thời theo Luật 6984/2022 của Paraguay có hiệu lực tối đa hai năm, gia hạn được, và là tiền đề cho cư trú thường trú của lao động định cư qua một hoạt động hợp pháp (hãy xác nhận yêu cầu của diện lao động trên trang chính thức.' },
  },
  Venezuela: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công bị ảnh hưởng nặng nề bởi khủng hoảng kinh tế của quốc gia, và khả năng tiếp cận thuốc cùng chuyên khoa không đáng tin cậy; những ai có điều kiện dùng phòng khám tư, và CDC khuyến nghị xác nhận cơ sở y tế địa phương cùng mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Theo quy định, cá nhân cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với thuế suất bậc thang lên tới 34%, nhưng công tác quản lý thuế thiếu ổn định và thực tế áp dụng khác nhau (taxsummaries.pwc.com/venezuela). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Diện rentista transeúnte của Venezuela, theo yêu cầu chính thức của Saime, cần thu nhập cho thuê hoặc lương hưu hợp pháp tương đương khoảng US$1,200 mỗi tháng; không có visa digital nomad chuyên biệt được quảng bá (hãy xác nhận trên trang chính thức.', mobility: 'Venezuela hiện chưa quảng bá chương trình du lịch kết hợp làm việc; các lưu trú ngắn hạn thuộc các diện transeúnte do Saime quản lý) hãy xác nhận trên trang chính thức.', sponsored: 'Diện transeúnte lao động (TR-L) của Venezuela yêu cầu giấy phép làm việc do Bộ Lao động cấp, với hồ sơ nộp qua nền tảng chính thức của Saime (hãy xác nhận yêu cầu hiện tại trên trang chính thức.' },
  },
  Guyana: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Guyana. Tiếng Anh là ngôn ngữ chính thức, được dùng trong chính phủ, giáo dục và truyền thông, nên khả năng tiếp cận tiếng Anh hằng ngày tốt; tuy nhiên tiếng Creole Guyana là ngôn ngữ cộng đồng phổ biến nhất.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13.2 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người du lịch tiêm vắc-xin phòng thương hàn và viêm gan A, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công hạn chế ngoài Georgetown và các ca nghiêm trọng thường được xử lý tại phòng khám tư; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Cá nhân cư trú từ 183 ngày trở lên bị đánh thuế trên thu nhập toàn cầu với thuế suất 25%, và thuế suất 35% áp dụng cho thu nhập chịu thuế trên 3.36 triệu GYD (taxsummaries.pwc.com/guyana). Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Guyana hiện chưa quảng bá chương trình du lịch kết hợp làm việc; các lưu trú để làm việc thay vào đó đi qua lộ trình visa lao động và giấy phép lao động chính thức (hãy xác nhận trên trang chính thức.', sponsored: 'Visa lao động và giấy phép lao động của Guyana yêu cầu nhà bảo trợ là nhà tuyển dụng đã đăng ký và tuân thủ thuế, một vị trí tuyển dụng được đăng tin tại địa phương trong ba tháng liên tục, và hợp đồng lao động đã ký) hãy xác nhận trên trang chính thức.' },
  },
  Suriname: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Suriname. Tiếng Hà Lan là ngôn ngữ chính thức của chính phủ và giáo dục, trong khi tiếng Anh được dùng rộng rãi trong thương mại và du lịch, nên khả năng tiếp cận tiếng Anh hằng ngày khả thi nhưng khác nhau theo từng bối cảnh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.2 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở Paramaribo; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên tổng thu nhập với thuế suất lũy tiến lên tới 38% theo luật Wet Inkomstenbelasting 1922 đã sửa đổi (belastingdienst.sr). Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Suriname hiện chưa quảng bá chương trình du lịch kết hợp làm việc; các lưu trú ngắn hạn thông thường kéo dài tối đa 30 ngày và có thể được Aliens Department gia hạn thêm 60 ngày (hãy xác nhận điều kiện hiện tại trên trang chính thức.', sponsored: 'Giấy phép lao động của Suriname phải do nhà tuyển dụng đề nghị, có hiệu lực một năm, và yêu cầu lưu trú hợp pháp cùng bài kiểm tra cơ bản về ngôn ngữ và xã hội; công dân CARICOM có tay nghề được miễn) hãy xác nhận trên trang chính thức.' },
  },
  Honduras: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm cao về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 6.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở những thành phố lớn nhất; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Hệ thống thuế mang tính lãnh thổ, nên công dân và người cư trú chỉ bị đánh thuế trên thu nhập có nguồn gốc Honduras với thuế suất lũy tiến 15% đến 25% (taxsummaries.pwc.com/honduras). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Honduras không có visa digital nomad chuyên biệt; diện cư trú rentista chính thức yêu cầu thu nhập hợp pháp, ổn định tối thiểu US$2,500 mỗi tháng, được chi trả qua một định chế tài chính trong nước (hãy xác nhận trên trang chính thức.', mobility: 'Honduras hiện chưa quảng bá chương trình du lịch kết hợp làm việc; lưu trú dài hơn đi qua các diện cư trú chính thức) hãy xác nhận trên trang chính thức.', sponsored: 'Honduras cấp giấy phép cư trú cho lao động nước ngoài thông qua Instituto Nacional de Migración; hồ sơ yêu cầu tài liệu cảnh sát, y tế và nhập cảnh lãnh sự (hãy xác nhận diện lao động hiện tại trên trang chính thức.' },
  },
  Nicaragua: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở Managua; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Nicaragua chỉ đánh thuế công dân và người cư trú trên thu nhập có nguồn gốc Nicaragua với thuế suất lũy tiến lên tới 30% (taxsummaries.pwc.com/nicaragua). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Nicaragua hiện chưa quảng bá visa làm việc từ xa chuyên biệt; hồ sơ cư trú do Dirección General de Migración y Extranjería xử lý (hãy xác nhận các diện hiện tại trên trang chính thức.', mobility: 'Nicaragua hiện chưa quảng bá chương trình du lịch kết hợp làm việc; lưu trú dài hơn đi qua các diện cư trú chính thức) hãy xác nhận trên trang chính thức.', sponsored: 'Dirección General de Migración y Extranjería của Nicaragua cấp cư trú tạm thời cho lao động trong quan hệ việc làm; có các yêu cầu và thời hạn riêng theo diện phụ (hãy xác nhận chi tiết hiện tại trên trang chính thức.' },
  },
  Guatemala: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 13.0 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người du lịch tiêm vắc-xin phòng thương hàn và viêm gan A, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở Guatemala City; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Guatemala đánh thuế cá nhân trên thu nhập có nguồn gốc Guatemala, với hai bậc thuế thu nhập từ việc làm lũy tiến 5% và 7% (taxsummaries.pwc.com/guatemala). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Guatemala không quảng bá visa digital nomad chuyên biệt trên các trang chính thức của IGM; người làm việc từ xa dùng các lộ trình cư trú tạm thời thông thường (hãy xác nhận các diện hiện tại trên trang chính thức.', mobility: 'Guatemala hiện chưa quảng bá chương trình du lịch kết hợp làm việc; lưu trú dài hơn đi qua các diện cư trú chính thức) hãy xác nhận trên trang chính thức.', sponsored: 'Cư trú tạm thời cho lao động di cư của Guatemala kéo dài từ một đến năm năm và cần thư đề nghị việc làm, người bảo lãnh và giấy phép lao động của bộ lao động trong vòng ba tháng kể từ khi được duyệt (hãy xác nhận trên trang chính thức.' },
  },
  'El Salvador': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 8.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người du lịch tiêm vắc-xin phòng thương hàn và viêm gan A, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công không đồng đều và các ca nghiêm trọng thường được xử lý tại phòng khám tư ở San Salvador; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'El Salvador đánh thuế thu nhập kiếm được trong nước và các khoản thu nhập khác có nguồn gốc Salvador với thuế suất lũy tiến lên tới 30% đối với cá nhân có cư trú tại nước này (taxsummaries.pwc.com/el-salvador). Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'El Salvador hiện chưa quảng bá visa digital nomad chuyên biệt trên các trang chính thức của DGME; người làm việc từ xa dùng các diện cư trú tạm thời (hãy xác nhận các lựa chọn hiện tại trên trang chính thức.', mobility: 'El Salvador hiện chưa quảng bá chương trình du lịch kết hợp làm việc; lưu trú dài hơn đi qua các diện cư trú chính thức) hãy xác nhận trên trang chính thức.', sponsored: 'El Salvador yêu cầu cư trú tạm thời kèm giấy phép làm việc cùng giấy phép lao động, và nhà tuyển dụng phải thông báo cho DGME trong vòng tám ngày làm việc kể từ khi việc làm kết thúc (hãy xác nhận yêu cầu trên trang chính thức.' },
  },
  'Dominican Republic': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, lũ ven biển, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc tại quốc gia Caribbean này; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Hướng dẫn du lịch của FCDO cho biết nước máy ở Cộng hòa Dominica không thể uống trực tiếp, và CDC khuyến cáo tiêm vắc-xin thương hàn khi đi đến vùng nông thôn có điều kiện vệ sinh kém và nước không an toàn; hãy dùng nước chai niêm phong hoặc nước được xử lý đúng cách.',
    healthcareNote:
      'FCDO cho biết cơ sở y tế công nhìn chung còn hạn chế trong khi các bệnh viện tư mang lại chất lượng chăm sóc tốt với chi phí tương ứng, và CDC khuyên nên mang bảo hiểm sơ tán y tế; khả năng tiếp cận và chất lượng khác nhau theo địa phương.',
    taxProfileNote:
      'Cộng hòa Dominica áp dụng nền thuế thu nhập theo lãnh thổ: thu nhập có nguồn gốc Dominica chịu thuế suất lũy tiến 15% đến 25%, tăng lên 27% từ năm 2027; thu nhập từ nước ngoài của người cư trú nhìn chung không bị đánh thuế, trừ đầu tư nước ngoài và lãi tài chính bị thu sau năm cư trú thứ ba. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cổng thông tin di trú hiện chưa hiển thị diện digital nomad chuyên biệt, nên người làm việc từ xa thường dựa vào thời gian lưu trú du lịch và dịch vụ gia hạn lưu trú chính thức (hãy xác nhận các lựa chọn hiện tại trên trang chính thức.', mobility: 'Quyền tiếp cận du lịch kết hợp làm việc có vẻ giới hạn trong các thỏa thuận song phương cụ thể thay vì một chương trình di động giới trẻ chung) hãy xác nhận các lựa chọn hiện tại trên trang di trú chính thức.', sponsored: 'Labor Temporary Residence (RT-3) từ cơ quan di trú có hiệu lực một năm và yêu cầu hợp đồng lao động được công chứng và đóng dấu bởi Ministry of Labor (hãy xác nhận yêu cầu hiện tại.' },
  },
  Haiti: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC ghi nhận dịch tả đang lưu hành rộng rãi tại Haiti và khuyến cáo hầu hết du khách tiêm vắc-xin thương hàn, người chưa tiêm thì tiêm viêm gan A, phản ánh nguồn nước không an toàn; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO cho biết dịch vụ y tế cực kỳ hạn chế và dễ bị quá tải, nhiều người phải dựa vào y tế tư nhân và dịch vụ xe cấp cứu; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Bộ luật tài chính của Haiti, được thay thế bởi nghị định tháng 9 năm 2026 có hiệu lực từ tháng 10 năm 2026, áp dụng thuế thu nhập cá nhân lũy tiến 12% đến 30% trên thu nhập vượt mức miễn thuế HTG 360,000; công tác quản lý không đồng đều và nền thuế chính thức hẹp. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Cơ quan di trú Haiti hiện chưa liệt kê một chương trình du lịch kết hợp làm việc nói chung (mọi lối vào di động tuổi trẻ đều theo các thỏa thuận cụ thể, nên hãy xác nhận thông tin hiện tại trên trang chính thức.', sponsored: 'Người nước ngoài nhìn chung cần giấy phép cư trú từ cơ quan di trú để cư trú và làm việc tại chỗ) hãy kiểm tra các yêu cầu cấp quyền làm việc hiện tại trên trang chính thức.' },
  },
  Cuba: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, lũ ven biển, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tuyên bố ở cấp cơ quan cấp nước về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn về thức ăn và nước uống có thể khác nhau trong nội địa Cuba và khuyến cáo tiêm vắc-xin thương hàn cho vùng nông thôn có nước không an toàn và cho các kỳ lưu trú từ một tháng trở lên.',
    healthcareNote:
      'Hệ thống nhà nước của Cuba cung cấp chăm sóc miễn phí cho người dân Cuba và thường trú nhân, còn người nước ngoài nói chung phải trả phí điều trị; FCDO cho biết thuốc cơ bản thiếu hụt nghiêm trọng và cơ sở y tế ở Havana tốt hơn các nơi khác.',
    taxProfileNote:
      'Khung thuế của Cuba theo luật hệ thống thuế năm 2012 (Ley 113) áp dụng thuế thu nhập chủ yếu cho hoạt động kinh tế tư nhân, còn việc làm trong khu vực nhà nước hầu như nằm ngoài biểu thuế này; thuế suất và công tác quản lý hiện hành chưa được xác nhận đầy đủ trong đợt đối soát này. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát (hãy kiểm tra các lựa chọn hiện tại trên trang lãnh sự chính thức.', sponsored: 'Người nước ngoài nhìn chung cần có sự chấp thuận được sắp xếp qua các thực thể nhà nước Cuba hoặc liên doanh trước khi visa lao động lãnh sự được cấp) hãy xác nhận yêu cầu hiện tại trên trang chính thức.' },
  },
  'Trinidad and Tobago': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Trinidad and Tobago. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính phủ, giáo dục và kinh doanh, dù tiếng Creole Trinidad và Tobago là ngôn ngữ nói thường ngày của nhiều người.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 5.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, động đất, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Doanh nghiệp cấp nước quốc gia WASA xử lý và phân phối nước máy, đồng thời đăng thông báo gián đoạn dịch vụ theo từng khu vực; CDC lưu ý tiêu chuẩn có thể khác nhau trong nội địa quốc gia và khuyến cáo tiêm vắc-xin thương hàn cho vùng nông thôn có nước không an toàn và cho các kỳ lưu trú dài hơn.',
    healthcareNote:
      'Hệ thống công gồm các cơ quan y tế theo vùng và bệnh viện công vận hành song song với các phòng khám tư; FCDO lưu ý cơ sở y tế có thể hạn chế ở một số khu vực, phòng khám tư xử lý phần lớn bệnh thông thường, và ca nghiêm trọng có thể cần sơ tán y tế.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế suất 25% cho thu nhập chịu thuế tới 1 triệu TTD và 30% cho phần vượt mức, kèm mức miễn thuế cá nhân và khoản thu 0.6% đối với doanh thu tự kinh doanh lớn; cách xử lý khác nhau theo tình trạng cư trú và nơi định cư. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát (hãy kiểm tra các lựa chọn hiện tại trên trang di trú chính thức.', sponsored: 'Giấy phép lao động được xử lý trực tuyến qua Ministry of Homeland Security, yêu cầu lý do từ phía công ty thuê và đăng tin tuyển dụng, cùng phí TT$1,200 không hoàn lại) hãy xác nhận thời hạn hiện tại.' },
  },
  Pakistan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 67.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO cho biết tiêu chuẩn cơ sở y tế địa phương thấp hơn ở Anh, nhất là ở vùng xa, trong khi chăm sóc y tế tư nhân đắt đỏ nhưng có mặt ở mọi thành phố lớn; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Pakistan đánh thuế người cư trú trên thu nhập toàn cầu, với thuế suất lũy tiến cho người làm công ăn lương lên tới 35% và biểu cao hơn cho thu nhập không phải lương (PwC). Nhãn phân loại rộng này không phải là ước tính thuế cho cá nhân cụ thể. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Visa lao động chạy qua cổng NADRA e-visa với thư từ công ty thuê của một công ty đăng ký SECP; visa nhập cảnh và gia hạn nhìn chung có hiệu lực hai năm, nhiều lần nhập cảnh. Hãy xác nhận quy tắc hiện tại.' },
  },
  Bangladesh: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 66.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO mô tả cơ sở y tế ở Bangladesh còn kém, các xét nghiệm thông thường và chụp X-quang không đáng tin cậy; cơ sở tư ở Dhaka là lựa chọn phổ biến cho người có khả năng chi trả, và CDC khuyến nghị xác nhận cơ sở y tế địa phương cùng mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Bangladesh đánh thuế cá nhân cư trú theo biểu lũy tiến với thuế suất cao nhất 30% cho năm tài chính FY2025/26 và FY2026/27, còn người nộp thuế không cư trú nhìn chung chịu thuế suất tối đa (PwC). Nhãn phân loại rộng này không phải là ước tính thuế cho cá nhân cụ thể. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Quyền tiếp cận du lịch kết hợp làm việc nhìn chung được định hình bởi các thỏa thuận song phương cụ thể thay vì một chương trình tổng quát mở (hãy kiểm tra các thỏa thuận đối tác, độ tuổi và thời hạn hiện tại trên trang chính thức.', sponsored: 'Người lao động nước ngoài thường cần một khuyến nghị visa do công ty thuê bảo trợ và giấy phép lao động được xử lý qua dịch vụ một cửa BIDA) hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Nepal: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 37.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO cho biết dịch vụ y tế kém ở hầu hết nơi ngoài thung lũng Kathmandu và Pokhara, và sơ tán bằng trực thăng từ vùng xa có thể khó khăn, nên bảo hiểm đầy đủ bao gồm sơ tán là lời khuyên chuẩn.',
    taxProfileNote:
      'Nepal đánh thuế cá nhân theo Luật thuế thu nhập trên biểu lũy tiến phân bậc được Luật tài chính hằng năm điều chỉnh; Cục thuế nội địa công bố biểu thuế suất cho cá nhân mỗi năm tài chính, và cách xử lý khác nhau theo thu nhập và tình trạng cư trú. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát. Hãy kiểm tra các lựa chọn hiện tại trên trang di trú chính thức.' },
  },
  'Saudi Arabia': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 28.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tuyên bố ở cấp cơ quan cấp nước về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC liệt kê thương hàn và viêm gan A trong các vắc-xin du lịch cần cân nhắc cho quốc gia này. Hãy kiểm tra hướng dẫn địa phương hiện hành cho nơi ở cụ thể.',
    healthcareNote:
      'Cơ sở y tế ở các thành phố lớn của Saudi Arabia đạt tiêu chuẩn cao (FCDO), và người bảo lãnh phải mua bảo hiểm y tế cho nhân viên; loại phạm vi bảo hiểm quyết định bạn được dùng cơ sở y tế nào.',
    taxProfileNote:
      'Saudi Arabia không đánh thuế thu nhập cá nhân trên thu nhập từ việc làm, và thu nhập ngoài việc làm của cá nhân bị đánh thuế ở cấp pháp nhân thay vì như thu nhập cá nhân (PwC); các khoản thu khác vẫn có thể ảnh hưởng chi phí sinh hoạt. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát (hãy kiểm tra các lựa chọn hiện tại trên cổng visa chính thức.', sponsored: 'Bảo trợ của công ty thuê nhìn chung được yêu cầu cho giấy phép lao động, với hồ sơ chạy qua các nền tảng lao động chính phủ chính thức) hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Iran: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 28.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO cho biết cơ sở y tế khá ổn ở các thành phố lớn nhưng kém ở vùng xa, có ghi nhận thiếu hụt một số thuốc cơ bản; nhiều nhân viên y tế nói được chút tiếng Anh.',
    taxProfileNote:
      'Quy định thuế thu nhập cá nhân hiện hành của Iran chưa được xác minh qua nguồn chính thức hoặc nguồn thứ cấp chất lượng cao trong đợt đối soát này; cổng thông tin thuế của Iran không truy cập được từ môi trường này, nên hãy xác nhận với cơ quan thuế quốc gia. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát (hãy kiểm tra các lựa chọn hiện tại trên cổng visa chính thức.', sponsored: 'Việc làm nhìn chung yêu cầu một sự chấp thuận giấy phép lao động đi cùng visa nhập cảnh, thường được sắp xếp qua công ty thuê tại chỗ) hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Qatar: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 33.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tuyên bố ở cấp cơ quan cấp nước về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC liệt kê thương hàn và viêm gan A trong các vắc-xin du lịch cần cân nhắc cho quốc gia này. Hãy kiểm tra hướng dẫn địa phương hiện hành cho nơi ở cụ thể.',
    healthcareNote:
      'Cơ sở y tế tương đương mức ở Anh (FCDO) nhưng khách lưu trú phải trả phí điều trị; kỳ lưu trú trên 30 ngày yêu cầu bảo hiểm từ đơn vị đã đăng ký với Bộ Y tế, còn người cư trú tiếp cận chăm sóc công qua thẻ y tế của chính phủ.',
    taxProfileNote:
      'Qatar vận hành hệ thống theo lãnh thổ và không đánh thuế thu nhập đối với lương, tiền công và phụ cấp của cá nhân đi làm, dù thu nhập tự kinh doanh đủ điều kiện có nguồn gốc Qatar có thể bị đánh thuế (PwC). Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Lối vào di động tuổi trẻ dường như giới hạn ở các thỏa thuận song phương cụ thể thay vì một chương trình du lịch kết hợp làm việc tổng quát (hãy kiểm tra các lựa chọn hiện tại trên cổng di trú chính thức.', sponsored: 'Visa lao động nhìn chung được cấp dưới bảo trợ của công ty thuê qua Ministry of Labour, với giấy phép cư trú theo sau) hãy kiểm tra yêu cầu hiện tại trên trang chính thức.' },
  },
  Kuwait: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 45.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Chưa được xác nhận trong đợt đối soát này một tuyên bố của đơn vị cung cấp nước về độ an toàn của nước máy; CDC đưa sốt thương hàn và viêm gan A vào các điểm cân nhắc tiêm chủng khi đi du lịch cho quốc gia này. Hãy kiểm tra hướng dẫn địa phương hiện hành cho nơi ở cụ thể.',
    healthcareNote:
      'Kuwait có dịch vụ y tế công lập với một số bệnh viện tốt bên cạnh các cơ sở tư nhân thu phí cao (FCDO); chính phủ đã tăng phí dịch vụ công cho người nước ngoài cư trú và du khách, và FCDO khuyên nên kiểm tra bảo hiểm do chủ lao động cung cấp, nếu không thì tự duy trì bảo hiểm y tế cá nhân.',
    taxProfileNote:
      'Kuwait không đánh thuế thu nhập cá nhân đối với cá nhân (PwC); nhãn phân loại rộng này không phải là ước tính thuế cho từng người. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Không có tuyến du lịch kết hợp làm việc riêng biệt nào xuất hiện trên các kênh chính thức; lưu trú ngắn dùng visa thăm chuẩn và làm việc yêu cầu cư trú theo người bảo trợ (hãy xác nhận với Ministry of Interior.', sponsored: 'Cư trú khu vực tư nhân (Article 18) chạy qua một người bảo trợ tại chỗ, với giấy phép lao động từ Ministry of Social Affairs and Labour trong số các giấy tờ yêu cầu) hãy xác nhận các bước hiện tại trên trang MOI.' },
  },
  Iraq: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 38.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn thực phẩm và nước uống, và đưa sốt thương hàn cùng viêm gan A vào các điểm cân nhắc tiêm chủng, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách xử lý hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế đã bị căng thẳng sau nhiều năm xung đột và năng lực khác nhau theo vùng; FCDO khuyên không nên đi tới một số khu vực của Iraq, và CDC khuyến nghị xác nhận các cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Iraq đánh thuế thu nhập có nguồn gốc Iraq bất kể nơi cư trú, và đánh thuế người cư trú trên một số thu nhập nước ngoài gắn với Iraq, theo biểu lũy tiến lên tới 15% (PwC); năng lực quản trị và thực thi khác nhau theo vùng. Không phải tư vấn cá nhân.',
  },
  Syria: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 20.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn thực phẩm và nước uống, và đưa sốt thương hàn cùng viêm gan A vào các điểm cân nhắc tiêm chủng, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách xử lý hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO ghi nhận chất lượng chăm sóc y tế đã suy giảm đáng kể do xung đột, với các cơ sở y tế bị phá hủy hoặc hư hỏng, nhiều bệnh viện không còn hoạt động, và tình trạng thiếu hụt thuốc cùng vật tư cơ bản, nhất là ở vùng nông thôn.',
    taxProfileNote:
      'Chưa được xác nhận trong đợt đối soát này một tuyên bố đáng tin cậy và cập nhật về quy tắc thuế thu nhập cá nhân của Syria; nguồn chính thống còn mỏng giữa lúc xung đột, nên hãy coi mọi biểu thuế trước xung đột là chưa được kiểm chứng. Không phải tư vấn cá nhân.',
  },
  Yemen: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa tả, sốt thương hàn và viêm gan A vào các điểm cân nhắc cho Yemen và duy trì thông báo hiện hành về sốt paratyphoid cho du khách trở về, phản ánh độ an toàn nước biến động nghiêm trọng; nước đóng chai hoặc đã xử lý là cần thiết.',
    healthcareNote:
      'Xung đột khiến dịch vụ y tế công bị thu hẹp nghiêm trọng và phụ thuộc vào viện trợ nhân đạo; CDC lưu ý vắc xin dại thường không dễ có sẵn và khuyến nghị xác nhận các cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Yemen trên danh nghĩa đánh thuế thu nhập cá nhân lũy tiến ở mức thấp, nhưng nhiều năm xung đột đã làm gián đoạn công tác quản thuế và nền kinh tế chính thức, nên thông tin cập nhật đáng tin cậy còn hạn chế. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Các phái bộ Yemen hiện chỉ cấp visa nhập cảnh trong một số trường hợp hạn chế, chủ yếu dành cho người nước ngoài gốc Yemen, nhân viên tổ chức quốc tế, nhà báo và nhà ngoại giao, với thư mời từ IPNA của Bộ Nội vụ (hãy xác nhận với đại sứ quán.', sponsored: 'Công việc có lương đòi hỏi loại visa dựa trên thư mời được cơ quan Immigration, Passport and Naturalization Authority cùng một tổ chức bảo trợ duyệt qua, trong khi visa nhập cảnh hiện tạm dừng với phần lớn người nộp đơn) hãy xác nhận với cơ quan phái bộ chính thức.' },
  },
  Uzbekistan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 38.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa viêm gan A và sốt thương hàn vào các điểm cân nhắc tiêm chủng cho vùng nông thôn và thời gian lưu trú dài, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách thích nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Hệ thống công lập cung cấp chăm sóc cơ bản nhưng thiếu nguồn lực ngoài các thành phố lớn, nơi các phòng khám tư tập trung; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế thu nhập cá nhân cố định thấp 12%, có mức ưu đãi cho cổ tức và tiền lãi. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Uzbekistan cấp visa IT nhiều lần nhập cảnh dành cho chuyên gia IT, nhà đầu tư và học giả nước ngoài gắn với IT Park nhà nước (hãy kiểm tra điều kiện và thời hạn hiện tại trên các trang chính thức.', mobility: 'Uzbekistan không chạy chương trình du lịch kết hợp làm việc; nhiều quốc tịch được nhập cảnh miễn visa cho thời gian lưu trú ngắn trong khi việc làm đòi hỏi xác nhận lao động) hãy kiểm tra quy định hiện tại trên các cổng chính thức.', sponsored: 'Việc làm cần xác nhận hoạt động lao động do người sử dụng lao động xin trước khi visa lao động tương ứng được cấp; các bước thực hiện qua các cổng dịch vụ quốc gia (hãy kiểm tra yêu cầu hiện tại tại đó.' },
  },
  Tajikistan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 57.3 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa viêm gan A và sốt thương hàn vào các điểm cân nhắc tiêm chủng cho vùng nông thôn và thời gian lưu trú dài, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách thích nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đều, những người đủ khả năng thường dùng phòng khám tư hoặc đi chữa bệnh nghiêm trọng ở nước ngoài; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Mức cố định thấp 12% áp dụng cho thu nhập lương của người cư trú theo Bộ luật thuế có hiệu lực từ 2022, thêm các khoản đóng góp xã hội, và cách xử lý các loại thu nhập khác tùy theo nhóm. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Không có lộ trình du lịch kết hợp làm việc nào được liệt kê trên các kênh chính thức; việc làm dùng visa loại M, nhập cảnh một lần đến ba tháng, có thể gia hạn dựa trên hợp đồng lao động lên một năm với công ty mời có giấy phép.' },
  },
  Kyrgyzstan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 29.7 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa viêm gan A và sốt thương hàn vào các điểm cân nhắc tiêm chủng cho vùng nông thôn và thời gian lưu trú dài, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách thích nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Hệ thống bảo hiểm y tế bắt buộc cung cấp phạm vi chăm sóc công cơ bản, các phòng khám tư tập trung ở Bishkek; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Kyrgyzstan áp thuế thu nhập cá nhân cố định 10%, với người cư trú bị đánh thuế trên thu nhập toàn cầu. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Trạng thái digital nomad được xử lý qua dnomad.e-gov.kg, cấp lần đầu 60 ngày và gia hạn hằng năm tối đa 10 năm, cần khoảng $5,000 thu nhập hợp đồng được chứng minh và $3,000 tiền trong ngân hàng (hãy kiểm tra trên cổng chính thức.', mobility: 'Không có lộ trình du lịch kết hợp làm việc cổ điển nào được cung cấp qua các kênh chính thức; nhiều quốc tịch được lưu trú miễn visa cho chuyến thăm ngắn trong khi làm việc cần trạng thái riêng) hãy kiểm tra quy định hiện tại trên các cổng chính thức.' },
  },
  Kazakhstan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 23.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa viêm gan A và sốt thương hàn vào các điểm cân nhắc tiêm chủng cho vùng nông thôn và thời gian lưu trú dài, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách thích nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Hệ thống bảo hiểm y tế xã hội bắt buộc hoạt động song song với các cơ sở tư nhân; CDC lưu ý vắc xin dại thường có sẵn trên toàn quốc, và lời khuyên chuẩn là xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu, với thuế thu nhập cá nhân thấp 10% và tăng lên 15% vượt ngưỡng cao từ 2026. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Visa Neo Nomad (B12-1) nhiều lần nhập cảnh dành cho người làm việc từ xa với thu nhập nước ngoài, có hiệu lực đến một năm và gia hạn thêm một năm, yêu cầu khoảng $3,000 thu nhập hàng tháng được chứng minh (hãy kiểm tra quy định hiện tại trên gov.kz.', mobility: 'Không lộ trình du lịch kết hợp làm việc nào xuất hiện trong các loại visa chính thức của Kazakhstan; nhiều quốc tịch nhập cảnh miễn visa cho thời gian lưu trú ngắn trong khi công việc có lương cần giấy phép do công ty sắp xếp) hãy kiểm tra trên gov.kz.', sponsored: 'Công ty xin giấy phép cho từng lao động di trú nước ngoài qua gov.kz, xử lý trong khoảng hai ngày làm việc miễn phí, với hạn ngạch lực lượng lao động nước ngoài áp dụng (hãy kiểm tra quy định hiện tại trên trang chính thức.' },
  },
  Armenia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 26.9 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Trang Armenia của CDC đưa viêm gan A nhưng không có khuyến nghị về sốt thương hàn, và nguồn nước đã xử lý phục vụ thủ đô, dù điều kiện ở vùng nông thôn và các tòa nhà cũ khác nhau; hãy hỏi ý kiến địa phương cho ngôi nhà cụ thể.',
    healthcareNote:
      'Hệ thống công lập cung cấp chăm sóc cơ bản và chăm sóc ban đầu với chi phí tự trả đáng kể, các cơ sở tư tập trung ở Yerevan; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Thu nhập từ làm thuê của người cư trú bị đánh thuế cố định 20% (với 10% cho một số loại thu nhập), và người cư trú chịu thuế trên thu nhập toàn cầu. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không có visa làm việc từ xa chuyên dụng nào được liệt kê; người kiếm thu nhập từ xa thường dùng giấy phép cư trú tạm thời, một chiếc thẻ cấp tối đa một năm và gia hạn khi có căn cứ hợp lệ (hãy kiểm tra căn cứ trên trang di trú chính thức.', mobility: 'Armenia không vận hành chương trình du lịch kết hợp làm việc; nhiều quốc tịch lưu trú miễn visa đến 180 ngày trong khi cư trú dựa trên việc làm cần công ty nộp hồ sơ) hãy kiểm tra trên các trang chính thức.', sponsored: 'Công ty nộp đơn trực tuyến qua workpermit.am để xin giấy phép cho lao động nước ngoài, cần sự đồng ý của Bộ Lao động, với thẻ cư trú dựa trên hợp đồng lao động cấp trong 30 ngày (hãy kiểm tra các bước hiện tại trên trang chính thức.' },
  },
  Azerbaijan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 16.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Trang Azerbaijan của CDC đưa viêm gan A nhưng không có khuyến nghị về sốt thương hàn, gợi ý mức rủi ro trung gian; chất lượng nước máy vẫn khác nhau theo quận, tòa nhà và mùa, nên hãy hỏi ý kiến địa phương cho ngôi nhà cụ thể.',
    healthcareNote:
      'Chế độ bảo hiểm y tế nhà nước bắt buộc hoạt động song song với các phòng khám tư tập trung ở Baku; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Thuế thu nhập cá nhân cho người cư trú là 14% với bậc 25% vượt ngưỡng hàng tháng trên thu nhập toàn cầu, và cách xử lý thực tế khác nhau theo loại thu nhập và khu vực. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Không lộ trình làm việc từ xa chuyên dụng nào xuất hiện trên các kênh chính thức; công việc có lương đòi hỏi giấy phép lao động do công ty xin (hãy kiểm tra giới hạn lưu trú hiện tại với Cơ quan Di trú Nhà nước (State Migration Service).', mobility: 'Azerbaijan không chạy chương trình du lịch kết hợp làm việc; chuyến thăm ngắn dùng e-visa tiêu chuẩn trong khi việc làm phụ thuộc vào hệ thống giấy phép) hãy kiểm tra quy định hiện tại trên các trang chính thức.', sponsored: 'Công ty đảm bảo giấy phép lao động, thường cấp cho một năm hoặc theo độ dài hợp đồng và có thể gia hạn thêm đến một năm mỗi lần, với hợp đồng lao động bắt buộc khớp thời hạn của nó (hãy kiểm tra trên trang chính thức.' },
  },
  Myanmar: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 23.5 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến nghị tiêm phòng sốt thương hàn cho hầu hết du khách tới Burma và đưa viêm gan A vào danh mục, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách dùng nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Hệ thống công lập bị kiệt quệ nghiêm trọng, chăm sóc bệnh nặng thường phải qua phòng khám tư ở Yangon và Mandalay hoặc chuyển viện ra nước ngoài; CDC lưu ý vắc xin dại có thể chỉ có ở các cơ sở đô thị lớn và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Công dân cư trú và người nước ngoài đều bị đánh thuế trên thu nhập toàn cầu theo biểu lũy tiến lên tới 25%, dù quy tắc và thực tiễn đã thay đổi sau cuộc tiếp quản năm 2021. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Người nước ngoài làm việc tại Myanmar thường cần giấy phép do công ty sắp xếp từ Bộ Lao động (Ministry of Labour), và các yêu cầu chi tiết khó kiểm chứng trên mạng. Hãy kiểm tra quy định mới nhất trên cổng chính thức của bộ.' },
  },
  Cambodia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 18.1 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến nghị tiêm phòng sốt thương hàn cho hầu hết du khách và đưa viêm gan A vào danh mục, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách dùng nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Cơ sở công còn hạn chế, phần lớn người nước ngoài dựa vào các phòng khám tư ở Phnom Penh và Siem Reap, ca bệnh nặng thường được chuyển sang Bangkok; CDC lưu ý vắc xin dại thường có sẵn trên toàn quốc và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Cambodia đánh thuế lương của người cư trú lũy tiến lên tới 20%, và PwC lưu ý lương toàn cầu của người cư trú nằm trong mạng lưới thuế lương, nên cách xử lý khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Cambodia hiện chưa có visa digital nomad chuyên dụng, nên người làm việc từ xa thường dựa vào visa kinh doanh thông thường vốn không chính thức bao gồm việc làm (hãy kiểm tra điều kiện hiện tại trên cổng e-visa chính thức.', mobility: 'Các lựa chọn du lịch kết hợp làm việc đến Cambodia hiện rất hạn chế, với du khách trẻ thường nhập cảnh bằng e-visa du lịch thời gian ngắn không bao gồm quyền làm việc) hãy kiểm tra cổng e-visa chính thức.', sponsored: 'Nhân viên nước ngoài tại Cambodia cần giấy phép lao động và thẻ việc làm quản lý qua hệ thống trực tuyến FWCMS của Bộ Lao động (hãy kiểm tra quy trình công ty nộp hồ sơ hiện tại trên cổng chính thức.' },
  },
  Laos: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 22.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến nghị tiêm phòng sốt thương hàn cho hầu hết du khách và đưa viêm gan A vào danh mục, phản ánh độ an toàn nước biến động; nhiều dân cư và du khách dùng nước đun sôi hoặc nước đóng chai.',
    healthcareNote:
      'Năng lực công còn mỏng ngoài Vientiane, chăm sóc bệnh nặng thường qua phòng khám tư hoặc sang bên kia biên giới tại Thailand; CDC lưu ý vắc xin dại thường có sẵn trên toàn quốc và khuyến nghị xác nhận cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Thu nhập cá nhân bị đánh thuế lũy tiến từ 0% tới 25%, với mức khấu trừ 10% trên cổ tức và một số loại tiền lãi. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'Laos không có visa digital nomad chuyên dụng, nên người làm việc từ xa hiện dùng visa du lịch hoặc kinh doanh thông thường vốn không chính thức bao gồm việc làm tại chỗ (hãy kiểm tra điều kiện hiện tại trên các trang di trú chính thức.', mobility: 'Các lộ trình du lịch kết hợp làm việc đến Laos hiện rất hạn chế, với thời gian lưu trú của người trẻ thường chạy trên visa thông thường thay vì một chương trình chuyên dụng) hãy kiểm tra các trang di trú chính thức để cập nhật.' },
  },
  Russia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.6 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê các mức phân loại tối đa cấp quốc gia trên một lãnh thổ rộng lớn; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Đơn vị cấp nước của Moscow và văn phòng Rospotrebnadzor của thành phố báo cáo nước máy đã xử lý đạt chuẩn vệ sinh, trong khi chất lượng khác nhau rất nhiều giữa các vùng của Russia và các tòa nhà cũ.',
    healthcareNote:
      'Russia tài trợ việc chăm sóc được nhà nước bảo đảm qua hệ thống bảo hiểm y tế bắt buộc, nhưng hồ sơ hệ thống y tế của WHO lưu ý chất lượng và khả năng tiếp cận khác nhau rất nhiều giữa các vùng.',
    taxProfileNote:
      'Hướng dẫn của Cơ quan Thuế Liên bang áp thang thuế thu nhập cá nhân lũy tiến năm bậc từ 13% tới 22% từ 2025 cho thu nhập toàn cầu của người cư trú; tình trạng cư trú và loại thu nhập thay đổi kết quả. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Russia hiện chưa có visa du lịch kết hợp làm việc được áp dụng rộng rãi, nên kỳ lưu trú của người trẻ thường phải dựa vào các tuyến lưu trú ngắn hạn thông thường không có quyền làm việc (hãy kiểm tra các lựa chọn mới nhất trong hướng dẫn lãnh sự chính thức.', sponsored: 'Nhập cảnh theo diện lao động đòi hỏi visa lao động thông thường dựa trên thư mời từ cơ quan di trú của Russia, với loại visa nhiều lần nhập cảnh có hiệu lực từ một đến ba năm) hãy xác nhận thủ tục hiện tại trên các trang lãnh sự chính thức.' },
  },
  Ukraine: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 9.8 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Đơn vị cấp nước của Kyiv báo cáo nước máy đã xử lý đạt chuẩn vệ sinh nhà nước, nhưng thiệt hại do chiến tranh và các sự cố cầu điện ảnh tới các hệ thống địa phương khác, nên điều kiện khác nhau theo nơi.',
    healthcareNote:
      'Một bên chi trả quốc gia duy nhất, National Health Service of Ukraine, tài trợ một gói chăm sóc do nhà nước bảo đảm đã được xác định tại các cơ sở có ký hợp đồng bất kể hình thức sở hữu, trong khi điều kiện chiến sự ảnh hưởng tới tính sẵn có và nhân sự.',
    taxProfileNote:
      'Người cư trú bị đánh thuế trên thu nhập toàn cầu với thuế cố định 18% cộng thêm phụ thu quân sự tạm thời đã được tăng trong thời thiết quân luật, nên gánh nặng thực tế tùy hoàn cảnh. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Các lựa chọn du lịch kết hợp làm việc cho Ukraine hiện rất hạn chế, kỳ lưu trú của người trẻ thường chạy trên visa lưu trú ngắn hạn thông thường (hãy kiểm tra các trang visa của Bộ Ngoại giao Ukraine để biết thông tin mới nhất.', sponsored: 'Nhà tuyển dụng phải nộp đơn xin giấy phép lao động gắn với hợp đồng lao động tại trung tâm việc làm khu vực, thường có hiệu lực tối đa hai năm đối với hầu hết lao động nước ngoài) hãy xác nhận quy định hiện tại trên trang của State Employment Service.' },
  },
  'Bosnia and Herzegovina': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Bosnia and Herzegovina. Tiếng Bosnia, tiếng Croatia và tiếng Serbia là các ngôn ngữ chính thức, tiếng Anh không phải ngôn ngữ chính thức nhưng được dạy rộng rãi trong giới trẻ, nên khả năng tiếp cận hằng ngày khác nhau theo thế hệ và bối cảnh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 23.4 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Đơn vị cấp nước của Sarajevo khẳng định nước máy thành phố an toàn cho sức khỏe dưới sự giám sát hằng ngày và độc lập, nhưng nguồn nước và khâu xử lý khác nhau giữa các đô thị, nên hãy kiểm tra thông báo địa phương.',
    healthcareNote:
      'Phạm vi bảo hiểm chạy qua các quỹ bảo hiểm cấp thực thể và cấp canton với quyền lợi khác nhau trên cả nước, và WHO lưu ý bảo hiểm chưa phổ quát, nên nhiều người dân kết hợp chăm sóc công lập với dịch vụ tư.',
    taxProfileNote:
      'Thuế thu nhập cá nhân được đặt ở cấp thực thể, với mức cố định 10% ở Federation of Bosnia and Herzegovina và Brčko District, 8% ở Republika Srpska, và người cư trú bị đánh thuế trên thu nhập toàn cầu; kết quả phụ thuộc vào nơi bạn sống. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Các tuyến du lịch kết hợp làm việc đến Bosnia and Herzegovina hiện rất hạn chế, người trẻ thường lưu trú theo diện lưu trú ngắn hạn hoặc miễn visa không cho phép làm việc (hãy xác nhận quy định hiện tại trên các trang di trú chính thức.', sponsored: 'Việc làm có lương đòi hỏi giấy phép lao động làm cơ sở cho giấy phép cư trú tạm thời, thường được cấp tối đa một năm và đơn đầu tiên phải nộp từ nước ngoài) hãy xác nhận quy định hiện tại trên trang của Service for Foreigners’ Affairs.' },
  },
  'North Macedonia': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng North Macedonia. Tiếng Macedonia và tiếng Albania là các ngôn ngữ chính thức, tiếng Anh không phải ngôn ngữ chính thức, nên khả năng tiếp cận tiếng Anh hằng ngày còn hạn chế và tập trung ở Skopje, du lịch và các khu vực có liên kết quốc tế.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 21.2 µg/m³, cao hơn mức khuyến nghị hằng năm của WHO. Điều kiện theo địa phương và theo mùa vẫn khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Giám sát hằng tuần của đơn vị cấp nước Skopje cho thấy các mẫu nước thành phố đạt quy chuẩn nước uống quốc gia, trong khi nguồn nước nông thôn và đường ống cũ có thể khác nhau.',
    healthcareNote:
      'Quỹ Bảo hiểm Y tế bắt buộc chi trả một gói rộng với các khoản đồng thanh toán, nhưng mức chi tiêu tự trả thuộc nhóm cao nhất đông nam châu Âu và các khoản thanh toán không chính thức vẫn tồn tại.',
    taxProfileNote:
      'Thuế thu nhập cá nhân cố định 10% áp dụng cho thu nhập toàn cầu của người cư trú, với mức 15% cho thu nhập cá cược, nên gánh nặng danh nghĩa thấp dù cơ sở thuế là thu nhập toàn cầu. Không phải tư vấn cá nhân.',
    visaRouteNotes: { remote: 'North Macedonia hiện chưa triển khai visa digital nomad riêng, nên người làm việc từ xa thường dùng các tuyến lưu trú ngắn hạn hoặc cư trú tạm thời tiêu chuẩn (hãy kiểm tra các trang visa MFA chính thức để cập nhật.', mobility: 'Các lựa chọn du lịch kết hợp làm việc cho North Macedonia hiện rất hạn chế, kỳ lưu trú của người trẻ thường dựa vào visa thông thường không có quyền làm việc) hãy xác nhận thông tin mới nhất trên các trang chính phủ chính thức.', sponsored: 'Tuyển dụng người nước ngoài đòi hỏi giấy phép lao động cho phía công ty, tiếp theo là quyết định cư trú tạm thời từ Bộ Nội vụ và visa dài hạn loại D (hãy xác nhận các bước hiện tại qua hướng dẫn chính phủ chính thức.' },
  },
  Greenland: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Greenland. Tiếng Greenland (Kalaallisut) là ngôn ngữ chính thức, tiếng Đan Mạch được dùng rộng rãi trong công việc chính thức, và tiếng Anh còn hạn chế ngoài du lịch, nghiên cứu và các nơi làm việc quốc tế.',
    airQualityNote:
      'Cả bảng xếp hạng quốc gia 2025 của IQAir lẫn chuỗi PM2.5 trung bình năm 2023 theo dân số của World Bank đều không có con số cấp quốc gia tương đương; điều kiện thay đổi theo địa phương và mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nguồn nước của các thị trấn được xử lý theo một hệ thống an toàn nước uống được ghi chép đầy đủ, nhưng lệnh đun sôi vẫn lặp lại ở các điểm định cư, nên chất lượng và độ tin cậy khác nhau theo nơi và theo mùa.',
    healthcareNote:
      'Hệ thống công lập miễn phí tại điểm sử dụng cho người cư trú, xoay quanh bệnh viện quốc gia ở Nuuk vốn tiếp nhận bệnh nhân chuyển từ các bệnh viện vùng, với một số điều trị chuyên sâu tiếp tục chuyển sang Denmark; khả năng tiếp cận khác biệt rất lớn giữa các thị trấn và điểm định cư.',
    taxProfileNote:
      'Chính quyền tự trị của Greenland đánh thuế người cư trú trên thu nhập toàn cầu qua các mức thuế quốc gia và đô thị cộng lại tổng 42% tới 44%, có các khoản khấu trừ và một chế độ cố định đặc biệt 35% cho một số công việc ngành tài nguyên; cách xử lý khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Greenland hiện chưa có tuyến du lịch kết hợp làm việc riêng, nên du khách trẻ cần giấy phép di trú Greenland thông thường cho bất kỳ kỳ lưu trú nào có liên quan đến công việc (hãy kiểm tra các lựa chọn trên các trang di trú chính thức của Denmark.', sponsored: 'Đề nghị làm việc tại Greenland đòi hỏi giấy phép cư trú và lao động theo quy định đặc biệt của Greenland, do cơ quan di trú Denmark là SIRI xử lý và thường được chủ sử dụng lao động Greenland khởi tạo) hãy xác nhận chi tiết trên trang chính thức.' },
  },
  'Puerto Rico': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Puerto Rico. Tiếng Tây Ban Nha là ngôn ngữ sinh hoạt hằng ngày chiếm ưu thế, nhưng tiếng Anh cũng là ngôn ngữ chính thức và được dùng trong chính phủ, giáo dục và tòa án, nên khả năng tiếp cận tiếng Anh hằng ngày là mạnh.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 2.4 µg/m³, nằm trong mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện địa phương vẫn có thể khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê các mức phân loại tối đa cấp quốc gia và không ghi nhận xếp hạng bão cho lãnh thổ này; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Đơn vị cấp nước công xử lý nước theo tiêu chuẩn liên bang của US, nhưng khoảng 90,000 người dân phụ thuộc các hệ thống cộng đồng nhỏ với mức giám sát không đều; CDC khuyến nghị tiêm phòng viêm gan A và tuân thủ các thực hành an toàn thực phẩm và nước uống.',
    healthcareNote:
      'Hệ thống hỗn hợp kiểu US: kế hoạch chính phủ Vital do Medicaid tài trợ che phủ hơn một triệu người dân qua các nhà bảo hiểm quản lý chăm sóc, song song với Medicare và bảo hiểm tư nhân; khả năng tiếp cận và chất lượng khác nhau theo khu vực.',
    taxProfileNote:
      'Puerto Rico đánh thuế người cư trú trên thu nhập toàn cầu theo bộ luật riêng, với mức thông thường lên tới 33% cộng thuế điều chỉnh lũy tiến, trong khi chương trình Act 60 cấp mức ưu đãi đàm phán cho người cư trú mới đủ điều kiện; cách xử lý khác nhau rất nhiều. Không phải tư vấn cá nhân.',
    visaRouteNotes: { sponsored: 'Là lãnh thổ của United States, Puerto Rico áp dụng quy định di trú liên bang, nên công dân nước ngoài cần giấy phép làm việc của Mỹ chẳng hạn như đơn bảo trợ visa do công ty nộp. Hãy kiểm tra uscis.gov cho các diện hiện hành.' },
  },
  'New Caledonia': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng New Caledonia. Tiếng Pháp là ngôn ngữ chính thức trong hành chính, giáo dục và các dịch vụ hằng ngày, nên khả năng tiếp cận tiếng Anh hằng ngày còn hạn chế ngoài du lịch và kinh doanh quốc tế.',
    airQualityNote:
      'IQAir: giá trị PM2.5 trung bình năm 2025 tính theo dân số là 3.6 µg/m³, nằm trong mức khuyến nghị hằng năm của WHO là 5 µg/m³. Điều kiện địa phương vẫn có thể khác nhau.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nguồn nước đã xử lý của Nouméa được giám sát theo kế hoạch an toàn nước của đô thị, trong khi khâu xử lý và giám sát khác nhau giữa các xã nhỏ và các hải đảo; hãy kiểm tra nguồn nước địa phương trước khi tin vào vòi.',
    healthcareNote:
      'Lãnh thổ tự vận hành chế độ bảo trợ xã hội kiểu Pháp, tách biệt với hệ thống của chính nước France: chế độ an sinh xã hội CAFAT che phủ người lao động làm thuê và tự doanh, với các quỹ bổ trợ (mutuelles) và nhà bảo hiểm tư nhân cho phạm vi bổ sung.',
    taxProfileNote:
      'New Caledonia tự điều hành thuế thu nhập kiểu Pháp trên thu nhập toàn cầu của người cư trú, với các bậc lũy tiến địa phương lên tới 40% ở đỉnh và loại trừ thu nhập nước ngoài đã bị đánh thuế ở nước ngoài; cách xử lý khác nhau. Không phải tư vấn cá nhân.',
    visaRouteNotes: { mobility: 'Chương trình di trú thanh niên chính thức của New Caledonia là Piirog-NC hiện gửi thanh niên 21–30 tuổi của địa phương ra nước ngoài và mới chỉ dự kiến đón thanh niên nước ngoài trong thời gian tới (hãy kiểm tra trang chính phủ để biết các lựa chọn mới nhất.', sponsored: 'Người không mang quốc tịch Pháp cần giấy phép làm việc nộp tại cơ quan quản lý lao động của New Caledonia (DTEFP), cộng thêm visa dài hạn cho kỳ lưu trú trên ba tháng) công ty có thể bắt đầu yêu cầu trực tuyến, hãy xác nhận quy định hiện tại.' },
  },
};
