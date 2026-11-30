// Vietnamese relocation notes — Phase 3 (docs/i18n-plan.md §6): per-country
// practical-factor notes mirroring src/data/practicalFactors.ts (6 fields ×
// 200 countries). Loaded lazily by loadContentLocale('vi'); validated by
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
  },
  'Vatican City': {
    englishEaseNote:
      'EF EPI 2026 không đưa Vatican City vào danh sách, nên không có nhóm năng lực chính thức để đối chiếu.',
    airQualityNote:
      'IQAir không xếp Vatican City riêng trong bảng xếp hạng PM2.5 quốc gia theo dân số năm 2025, nên không có con số thường niên tương đương để so sánh.',
    hazardNote:
      'ThinkHazard không đưa Vatican City vào bộ dữ liệu rủi ro thiên tai cấp quốc gia, nên không có phân loại rủi ro quốc gia nào.',
    tapWaterNote:
      'Nước ở Vatican City được cung cấp từ hệ thống dẫn nước của Rome và nhìn chung an toàn để uống.',
    healthcareNote:
      'Vatican City có một cơ sở y tế nội bộ nhỏ cho nhân viên và cư dân, còn phần lớn việc điều trị nghiêm trọng đi qua hệ thống Ý; không có lộ trình y tế công thường lệ cho người chuyển đến định cư.',
    taxProfileNote:
      'Vatican City có tư cách tài chính đặc biệt, không có hệ thống thuế thu nhập thông thường cho số cư dân rất ít ỏi; nơi này không phải điểm định cư thông thường và cách xử lý rất riêng biệt.',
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
  },
  Liberia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Liberia. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng lời nói hằng ngày thường dùng Liberian English và các ngôn ngữ bản địa, nên khả năng tiếp cận khác nhau theo hoàn cảnh.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Liberia áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 25%, dù cơ sở thuế chính thức còn hẹp; cách quản lý và áp dụng khác nhau. Không phải tư vấn cá nhân.',
  },
  Mali: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Mali. Tiếng Pháp là ngôn ngữ chính thức chính và tiếng Anh không được sử dụng rộng rãi, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Mali áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cùng các khoản đóng góp xã hội; gánh nặng thực tế khác nhau. Không phải tư vấn cá nhân.',
  },
  Mauritania: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Mauritania. Tiếng Ả Rập là ngôn ngữ chính thức (tiếng Pháp được dùng rộng rãi) và tiếng Anh không được nói phổ biến, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Mauritania áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cộng thêm các khoản đóng góp xã hội; cách áp dụng thực tế khác nhau. Không phải tư vấn cá nhân.',
  },
  Namibia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Namibia. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng đời sống hằng ngày và vùng nông thôn thường chạy bằng các ngôn ngữ bản địa như Oshiwambo, nên khả năng tiếp cận khác nhau theo vùng.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo địa phương; nguồn cấp nước đô thị của Windhoek được xử lý kỹ và được coi là an toàn để uống, trong khi nguồn cấp nông thôn và không chính thức có thể không an toàn. Hãy xử lý hoặc kiểm tra nước ngoài các thị trấn lớn.',
    healthcareNote:
      'Hệ thống y tế công cộng hiện hữu nhưng năng lực, nhân sự và chất lượng khác nhau theo vùng và cơ sở; CDC lưu ý chăm sóc nâng cao và cấp cứu tập trung ở các thành phố, và khuyên xác nhận cơ sở địa phương cùng mang bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Namibia đánh thuế người cư trú trên thu nhập toàn cầu theo thuế suất lũy tiến tới khoảng 37%, với các khoản khấu trừ và giảm trừ tùy theo hoàn cảnh. Không phải tư vấn cá nhân.',
  },
  Niger: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Niger. Tiếng Pháp là ngôn ngữ chính thức chính và tiếng Anh không được sử dụng rộng rãi, nên khả năng tiếp cận dịch vụ bằng tiếng Anh rất hạn chế ngoài các môi trường quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Niger thu thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 35%, cùng các khoản đóng góp xã hội; cơ sở thuế chính thức còn hẹp. Không phải tư vấn cá nhân.',
  },
  'Republic of the Congo': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Republic of the Congo. Tiếng Pháp là ngôn ngữ chính thức và tiếng Anh không phải ngôn ngữ chính thức, nên tiếp cận tiếng Anh hằng ngày bị hạn chế và tập trung vào ngành dầu mỏ và kinh doanh quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Republic of the Congo áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 40%, cộng thêm các khoản đóng góp xã hội; cách áp dụng thực tế khác nhau. Không phải tư vấn cá nhân.',
  },
  'Sao Tome and Principe': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Sao Tome and Principe. Tiếng Bồ Đào Nha là ngôn ngữ chính thức và tiếng Anh không phải ngôn ngữ chính thức, nên tiếp cận tiếng Anh hằng ngày bị hạn chế và tập trung vào du lịch và các môi trường quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Sao Tome and Principe áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 25%, dù cơ sở thuế chính thức còn hẹp. Không phải tư vấn cá nhân.',
  },
  Seychelles: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Seychelles. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Pháp và tiếng Creole Seychellois, được dùng rộng rãi trong chính phủ, giáo dục và kinh doanh, nhưng đời sống hằng ngày thường chạy bằng tiếng Creole.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Cơ quan tiện ích công của Seychelles xử lý nước đô thị, nhìn chung được coi là an toàn để uống ở các khu vực được phục vụ; điều kiện theo đảo và theo mùa khác nhau, nên hãy xác nhận khuyến nghị địa phương.',
    healthcareNote:
      'Seychelles cung cấp y tế công miễn phí thông qua Bộ Y tế, tuy vậy chăm sóc chuyên khoa có thể cần chuyển đi nước ngoài và có phòng khám tư nhân; khả năng tiếp cận và chất lượng khác nhau theo đảo và cơ sở.',
    taxProfileNote:
      'Seychelles đánh thuế người cư trú trên thu nhập toàn cầu theo thuế suất lũy tiến lên tới khoảng 30% ở bậc cao nhất, với các khoản khấu trừ và đóng góp xã hội khác nhau. Không phải tư vấn cá nhân.',
  },
  'Sierra Leone': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Sierra Leone. Tiếng Anh là ngôn ngữ chính thức, dùng trong chính phủ, giáo dục và kinh doanh, nhưng lời nói hằng ngày thường dùng tiếng Krio và các ngôn ngữ bản địa, nên khả năng tiếp cận khác nhau theo hoàn cảnh.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyên du khách tuân thủ các thực hành an toàn về thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào nhóm vaccine cân nhắc, phản ánh độ an toàn của nước biến động; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ y tế công còn hạn chế và không đồng đều, việc điều trị bệnh nghiêm trọng thường cần phòng khám tư nhân hoặc chuyển viện ra nước ngoài; CDC khuyên nên xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Sierra Leone áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; cách quản lý và áp dụng khác nhau. Không phải tư vấn cá nhân.',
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
  },
  'Antigua and Barbuda': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính trong chính phủ, giáo dục và kinh doanh, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực khác nhau, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao hoặc chuyên khoa.',
    taxProfileNote:
      'Antigua and Barbuda không thu thuế thu nhập cá nhân nói chung; nguồn thu ngân sách chủ yếu dựa vào thuế tiêu dùng, tài sản và doanh nghiệp. Cách áp dụng với từng cá nhân vẫn có thể khác nhau. Không phải tư vấn cá nhân.',
  },
  Bahamas: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng có sẵn nhưng năng lực khác nhau theo đảo; phòng khám tư nhân và sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Bahamas không có thuế thu nhập cá nhân; nguồn thu chủ yếu từ VAT, thuế hải quan và các khoản phí. Tư cách cư trú thuế và quy tắc báo cáo vẫn có thể quan trọng. Không phải tư vấn cá nhân.',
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
  },
  Belize: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tây Ban Nha và tiếng Kriol Belize cũng được nói rộng rãi, nên tiếp cận tiếng Anh hằng ngày cao nhưng không bao phủ mọi nơi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực khác nhau, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Belize đánh thuế người cư trú chủ yếu trên thu nhập từ nguồn trong nước ở các mức lũy tiến tương đối thấp, còn thu nhập từ nguồn nước ngoài nhìn chung nằm ngoài diện đánh thuế. Cách áp dụng khác nhau theo loại thu nhập. Không phải tư vấn cá nhân.',
  },
  Dominica: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Dominica trước đây không có thuế thu nhập cá nhân; vào cuối năm 2026 Quốc hội đã phê duyệt mức thuế thu nhập cá nhân 10%, theo văn phòng báo chí của chính phủ.',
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
  },
  Jamaica: {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công và tư nhân đều có sẵn; năng lực và chất lượng khác nhau theo địa phương, và sơ tán y tế đôi khi được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Jamaica áp thuế thu nhập cá nhân lũy tiến với thuế suất biên 30%, cùng các khoản đóng góp xã hội và loại trừ khác; cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
  },
  'Saint Kitts and Nevis': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Kitts and Nevis không đánh thuế thu nhập cá nhân nói chung; nguồn thu chủ yếu từ thuế tiêu dùng, tài sản và các loại thuế khác. Không phải tư vấn cá nhân.',
  },
  'Saint Lucia': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức, dù tiếng Creole gốc Pháp (Kwéyòl) cũng được nói, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Lucia áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; các khoản miễn giảm và cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
  },
  'Saint Vincent and the Grenadines': {
    englishEaseNote:
      'Quốc gia này không được xếp hạng trong EF EPI 2026. Tiếng Anh là ngôn ngữ chính thức và chính, nên tiếp cận tiếng Anh hằng ngày nhìn chung thuận lợi.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể. Dữ liệu xoáy nghịch không có sẵn trong lớp dữ liệu này cho hòn đảo này, dù nó nằm trong vành đai bão Đại Tây Dương.',
    tapWaterNote:
      'Một tuyên bố ở mức cơ quan tiện ích về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn thực phẩm và nước uống khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công cộng hiện hữu nhưng năng lực hạn chế, và phòng khám tư nhân cùng sơ tán y tế thường được dùng cho chăm sóc nâng cao.',
    taxProfileNote:
      'Saint Vincent and the Grenadines áp thuế thu nhập cá nhân lũy tiến với thuế suất biên cao nhất khoảng 30%, cùng các khoản đóng góp xã hội; cách áp dụng khác nhau. Không phải tư vấn cá nhân.',
  },
  Fiji: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và là ngôn ngữ chung khá phổ biến, nhưng tiếng Fiji và tiếng Hindi Fiji mới là ngôn ngữ cộng đồng chính, nên khả năng tiếp cận tiếng Anh hằng ngày cao nhưng không đồng đều.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực khác nhau giữa các đảo, và người ta thường dùng phòng khám tư nhân hoặc sơ tán y tế cho việc chăm sóc chuyên sâu.',
    taxProfileNote:
      'Fiji áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 20%, cùng thuế giá trị gia tăng và các khoản đóng góp xã hội; cách tính thực tế khác nhau theo mức thu nhập. Không phải tư vấn cá nhân.',
  },
  Kiribati: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Gilbert (I-Kiribati) mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế trên khắp các đảo san hô xa xôi, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Kiribati đánh thuế thu nhập toàn cầu của người cư trú theo bảng lũy tiến với thuế suất biên tối đa khoảng 30–35%, dù các mức ngưỡng khá cao; thực tế thực thi khác nhau. Không phải tư vấn cá nhân.',
  },
  'Marshall Islands': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Marshall và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế sang nước khác để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Quần đảo Marshall đánh thuế người cư trú theo bảng thuế suất thấp với thuế suất biên tối đa khoảng 12%, và ngân sách dựa nhiều vào viện trợ từ bên ngoài cùng nguồn thu khác; cách tính khác nhau. Không phải tư vấn cá nhân.',
  },
  Micronesia: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính quyền và giáo dục, dù các ngôn ngữ địa phương mới là ngôn ngữ cộng đồng chính.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực khác nhau giữa các bang và các đảo, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Liên bang Micronesia áp thuế thu nhập cá nhân thuế suất thấp với thuế suất biên tối đa khoảng 10%, và ngân sách dựa nhiều vào tài trợ từ bên ngoài; cách tính khác nhau. Không phải tư vấn cá nhân.',
  },
  Nauru: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức và được dùng rộng rãi trong chính quyền và giáo dục, dù tiếng Nauru mới là ngôn ngữ cộng đồng chính.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực rất hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Nauru không áp thuế thu nhập cá nhân phổ quát; nguồn thu chủ yếu đến từ các khoản khác như đánh bắt cá và thu nhập từ tài nguyên. Không phải tư vấn cá nhân.',
  },
  Palau: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Palau và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Palau áp thuế thu nhập cá nhân thuế suất thấp với thuế suất biên tối đa khoảng 12%, cùng các loại thuế và phí khác; cách tính khác nhau. Không phải tư vấn cá nhân.',
  },
  'Papua New Guinea': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tok Pisin mới là ngôn ngữ chung chính, nên trình độ tiếng Anh hằng ngày hạn chế ngoài khu vực đô thị và môi trường nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực chênh lệch lớn, và người ta thường dùng phòng khám tư nhân hoặc sơ tán y tế cho việc chăm sóc chuyên sâu.',
    taxProfileNote:
      'Papua New Guinea đánh thuế thu nhập toàn cầu của người cư trú theo mức lũy tiến lên tới khoảng 42% ở bậc cao nhất, dù việc cung ứng dịch vụ công còn không đều. Không phải tư vấn cá nhân.',
  },
  Samoa: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Samoa và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Samoa áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 27%, cùng các loại thuế khác; các mức miễn giảm và cách tính khác nhau. Không phải tư vấn cá nhân.',
  },
  'Solomon Islands': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Pijin của Quần đảo Solomon mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế ngoài thủ đô, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Quần đảo Solomon áp thuế thu nhập cá nhân lũy tiến với thuế suất biên tối đa khoảng 40%, cùng các loại thuế khác; cách tính thực tế khác nhau. Không phải tư vấn cá nhân.',
  },
  Tonga: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức cùng tiếng Tonga và được dùng rộng rãi trong chính quyền và giáo dục, nên khả năng tiếp cận tiếng Anh hằng ngày khá tốt.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Tonga không áp thuế thu nhập cá nhân; nguồn thu chủ yếu từ thuế tiêu dùng, thuế nhập khẩu và các nguồn khác. Không phải tư vấn cá nhân.',
  },
  Tuvalu: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Tuvalu mới là ngôn ngữ hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; nguồn nước ngọt hạn chế trên các đảo san hô thấp và có thể khác nhau theo địa phương và theo mùa.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực rất hạn chế, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Tuvalu không áp thuế thu nhập cá nhân phổ quát; nguồn thu chủ yếu từ giấy phép đánh bắt cá, tên miền .tv và sự hỗ trợ từ bên ngoài. Không phải tư vấn cá nhân.',
  },
  Vanuatu: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng quốc gia này. Tiếng Anh là ngôn ngữ chính thức, nhưng tiếng Bislama mới là ngôn ngữ chung hằng ngày chính, nên khả năng tiếp cận tiếng Anh hằng ngày ở mức trung bình.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'An toàn nước máy ở cấp đơn vị cung cấp chưa được xác nhận trong đợt đối soát này; CDC lưu ý rằng tiêu chuẩn thực phẩm và nước khác nhau theo điểm đến.',
    healthcareNote:
      'Y tế công lập có nhưng năng lực hạn chế ngoài các thị trấn chính, và thường cần sơ tán y tế để được chăm sóc chuyên sâu.',
    taxProfileNote:
      'Vanuatu không có thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp hay thuế lãi vốn; nguồn thu ngân sách dựa nhiều vào thuế giá trị gia tăng và các loại thuế gián thu khác. Không phải tư vấn cá nhân.',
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
  },
  Togo: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một bảng thuế thu nhập cá nhân quốc gia hiện hành chưa được xác nhận trong đợt đối soát này; cách xử lý thu nhập nước ngoài và tình trạng cư trú khác nhau. Không phải tư vấn cá nhân.',
  },
  'Burkina Faso': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các thực hành an toàn thực phẩm và nước, và liệt kê thương hàn cùng viêm gan A trong các loại vắc-xin cần cân nhắc, phản ánh độ an toàn của nước thay đổi; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công còn hạn chế và không đồng đều, và chăm sóc nghiêm trọng thường cần phòng khám tư nhân hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Burkina Faso đánh thuế lương theo bảng IUTS do Direction Générale des Impôts quản lý, với các thuế suất và ngưỡng được đặt qua các đạo luật tài chính hằng năm và thực tế thực thi khác nhau. Không phải tư vấn cá nhân.',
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
  },
  Tunisia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tổng công ty nước quốc gia SONEDE mô tả dịch vụ của mình là sản xuất và phân phối nước uống, nhưng chất lượng và tính liên tục của nguồn cung khác nhau theo khu vực và theo mùa; CDC đưa thương hàn và viêm gan A vào danh mục vaccine nên cân nhắc cho người đi du lịch.',
    healthcareNote:
      'Các cơ sở công hoạt động song hành với phòng khám tư nhân, tiêu chuẩn khác nhau theo vùng; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và sắp xếp thanh toán trước khi điều trị.',
    taxProfileNote:
      'Tunisia đánh thuế người cư trú trên toàn bộ thu nhập toàn cầu theo biểu thuế thu nhập cá nhân lũy tiến đã điều chỉnh cho năm 2025, mức cao nhất 40%, kèm thuế suất trọn gói riêng cho một số nhóm (PwC Worldwide Tax Summaries). Không phải tư vấn cá nhân.',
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
      'Hệ thống công có bảo hiểm y tế cộng đồng bao phủ nhiều người dân — RSSB cho biết mức đóng CBHI thay đổi theo thu nhập — nhưng năng lực vẫn khác nhau giữa các cơ sở; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thuế trừ trực tiếp theo thu nhập (pay-as-you-earn) áp lũy tiến với mức cao nhất 30% theo tóm tắt của PwC; công tác quản lý và các khoản giảm trừ khác nhau theo hoàn cảnh. Không phải tư vấn cá nhân.',
  },
  Somalia: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Một khung thuế thu nhập cá nhân cấp quốc gia hoạt động hiệu quả cho người nước ngoài cư trú chưa được xác nhận trong đợt đối soát này; các chính quyền vùng khác nhau. Không phải tư vấn cá nhân.',
  },
  'South Sudan': {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng South Sudan. Tiếng Anh là ngôn ngữ chính thức được dùng trong chính quyền và giáo dục, nhưng giao tiếp hằng ngày thường diễn ra bằng các ngôn ngữ địa phương và các biến thể tiếng Ả Rập, nên khả năng dùng tiếng Anh thực tế khác nhau rất nhiều.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Financial Act đã công bố quy định các mức PAYE lũy tiến đạt cao nhất 20%, kèm thuế phụ tính trên chính số thuế; công tác quản lý không đồng đều và việc thực thi khác nhau rất nhiều. Không phải tư vấn cá nhân.',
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
  },
  Angola: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, khan hiếm nước và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Thu nhập từ việc làm chịu thuế lũy tiến với mức cao nhất 25% theo tóm tắt của PwC; thu nhập tự kinh doanh áp biểu thuế riêng và công tác quản lý vẫn khác nhau. Không phải tư vấn cá nhân.',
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
  },
  Mozambique: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, bão xoáy, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Người cư trú chịu thuế lũy tiến với mức cao nhất 32% theo tóm tắt của PwC, còn người không cư trú áp thuế suất khác; công tác quản lý và các khoản giảm trừ vẫn khác nhau. Không phải tư vấn cá nhân.',
  },
  Malawi: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ đô thị, núi lửa, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Hệ thống y tế công hiện diện nhưng năng lực và nhân sự còn hạn chế và không đồng đều; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Các biện pháp tháng 12 năm 2025 của Malawi Revenue Authority quy định các mức PAYE lũy tiến đạt 40% với thu nhập tháng cao; thuế suất vừa được điều chỉnh gần đây. Không phải tư vấn cá nhân.',
  },
  Sudan: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm rất thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard xếp lũ sông, lũ ven biển, núi lửa, khan hiếm nước, nắng nóng cực độ và cháy rừng ở mức cao tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến cáo người đi du lịch tuân thủ các nguyên tắc an toàn thực phẩm và nước uống, và đưa thương hàn cùng viêm gan A vào danh mục vaccine nên cân nhắc, phản ánh mức an toàn của nước thay đổi theo nơi; nhiều người dân và khách đến đều lọc nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Chăm sóc y tế công còn hạn chế và không đồng đều, các ca nặng thường cần phòng khám tư hoặc sơ tán ra nước ngoài; CDC khuyến nghị xác nhận trước cơ sở y tế địa phương và mua bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Quy định và công tác quản lý thuế thu nhập cá nhân chưa được xác nhận trong đợt đối soát này do xung đột đang diễn ra và sự gián đoạn các chức năng nhà nước. Không phải tư vấn cá nhân.',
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
  },
  Venezuela: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC khuyến du khách tuân theo các nguyên tắc an toàn về thức ăn và nước uống, và liệt kê tiêm chủng phòng thương hàn cùng viêm gan A trong các lưu ý vắc-xin, phản ánh chất lượng nước không đồng đều; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'Dịch vụ công bị ảnh hưởng nặng nề bởi khủng hoảng kinh tế của quốc gia, và khả năng tiếp cận thuốc cùng chuyên khoa không đáng tin cậy; những ai có điều kiện dùng phòng khám tư, và CDC khuyến nghị xác nhận cơ sở y tế địa phương cùng mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Theo quy định, cá nhân cư trú chịu thuế trên toàn bộ thu nhập toàn cầu với thuế suất bậc thang lên tới 34%, nhưng công tác quản lý thuế thiếu ổn định và thực tế áp dụng khác nhau (taxsummaries.pwc.com/venezuela). Không phải tư vấn cá nhân.',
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
  },
  'Dominican Republic': {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, lũ ven biển, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc tại quốc gia Caribbean này; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Hướng dẫn du lịch của FCDO cho biết nước máy ở Cộng hòa Dominica không thể uống trực tiếp, và CDC khuyến cáo tiêm vắc-xin thương hàn khi đi đến vùng nông thôn có điều kiện vệ sinh kém và nước không an toàn; hãy dùng nước chai niêm phong hoặc nước được xử lý đúng cách.',
    healthcareNote:
      'FCDO cho biết cơ sở y tế công nhìn chung còn hạn chế trong khi các bệnh viện tư mang lại chất lượng chăm sóc tốt với chi phí tương ứng, và CDC khuyên nên mang bảo hiểm sơ tán y tế; khả năng tiếp cận và chất lượng khác nhau theo địa phương.',
    taxProfileNote:
      'Cộng hòa Dominica áp dụng nền thuế thu nhập theo lãnh thổ: thu nhập có nguồn gốc Dominica chịu thuế suất lũy tiến 15% đến 25%, tăng lên 27% từ năm 2027; thu nhập từ nước ngoài của người cư trú nhìn chung không bị đánh thuế, trừ đầu tư nước ngoài và lãi tài chính bị thu sau năm cư trú thứ ba. Không phải tư vấn cá nhân.',
  },
  Haiti: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm thấp về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC ghi nhận dịch tả đang lưu hành rộng rãi tại Haiti và khuyến cáo hầu hết du khách tiêm vắc-xin thương hàn, người chưa tiêm thì tiêm viêm gan A, phản ánh nguồn nước không an toàn; nhiều cư dân và khách lưu trú xử lý nước hoặc mua nước đóng chai.',
    healthcareNote:
      'FCDO cho biết dịch vụ y tế cực kỳ hạn chế và dễ bị quá tải, nhiều người phải dựa vào y tế tư nhân và dịch vụ xe cấp cứu; CDC khuyến nghị xác nhận cơ sở y tế địa phương và mang theo bảo hiểm sơ tán y tế.',
    taxProfileNote:
      'Bộ luật tài chính của Haiti, được thay thế bởi nghị định tháng 9 năm 2026 có hiệu lực từ tháng 10 năm 2026, áp dụng thuế thu nhập cá nhân lũy tiến 12% đến 30% trên thu nhập vượt mức miễn thuế HTG 360,000; công tác quản lý không đồng đều và nền thuế chính thức hẹp. Không phải tư vấn cá nhân.',
  },
  Cuba: {
    englishEaseNote:
      'EF EPI 2026 xếp quốc gia này vào nhóm trung bình về khả năng tiếng Anh của người trưởng thành. Khả năng tiếp cận dịch vụ hằng ngày vẫn khác nhau theo nơi sống, độ tuổi và nghề nghiệp.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard cảnh báo lũ sông, lũ đô thị, lũ ven biển, sạt lở đất, cháy rừng và bão xoáy ở mức cao toàn quốc; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Tuyên bố ở cấp cơ quan cấp nước về độ an toàn của nước máy chưa được xác nhận trong đợt đối soát này; CDC lưu ý tiêu chuẩn về thức ăn và nước uống có thể khác nhau trong nội địa Cuba và khuyến cáo tiêm vắc-xin thương hàn cho vùng nông thôn có nước không an toàn và cho các kỳ lưu trú từ một tháng trở lên.',
    healthcareNote:
      'Hệ thống nhà nước của Cuba cung cấp chăm sóc miễn phí cho người dân Cuba và thường trú nhân, còn người nước ngoài nói chung phải trả phí điều trị; FCDO cho biết thuốc cơ bản thiếu hụt nghiêm trọng và cơ sở y tế ở Havana tốt hơn các nơi khác.',
    taxProfileNote:
      'Khung thuế của Cuba theo luật hệ thống thuế năm 2012 (Ley 113) áp dụng thuế thu nhập chủ yếu cho hoạt động kinh tế tư nhân, còn việc làm trong khu vực nhà nước hầu như nằm ngoài biểu thuế này; thuế suất và công tác quản lý hiện hành chưa được xác nhận đầy đủ trong đợt đối soát này. Không phải tư vấn cá nhân.',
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
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'CDC đưa tả, sốt thương hàn và viêm gan A vào các điểm cân nhắc cho Yemen và duy trì thông báo hiện hành về sốt paratyphoid cho du khách trở về, phản ánh độ an toàn nước biến động nghiêm trọng; nước đóng chai hoặc đã xử lý là cần thiết.',
    healthcareNote:
      'Xung đột khiến dịch vụ y tế công bị thu hẹp nghiêm trọng và phụ thuộc vào viện trợ nhân đạo; CDC lưu ý vắc xin dại thường không dễ có sẵn và khuyến nghị xác nhận các cơ sở y tế địa phương cùng mang bảo hiểm sơ tán.',
    taxProfileNote:
      'Yemen trên danh nghĩa đánh thuế thu nhập cá nhân lũy tiến ở mức thấp, nhưng nhiều năm xung đột đã làm gián đoạn công tác quản thuế và nền kinh tế chính thức, nên thông tin cập nhật đáng tin cậy còn hạn chế. Không phải tư vấn cá nhân.',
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
  },
  Greenland: {
    englishEaseNote:
      'EF EPI 2026 không xếp hạng Greenland. Tiếng Greenland (Kalaallisut) là ngôn ngữ chính thức, tiếng Đan Mạch được dùng rộng rãi trong công việc chính thức, và tiếng Anh còn hạn chế ngoài du lịch, nghiên cứu và các nơi làm việc quốc tế.',
    airQualityNote:
      'Chưa được xác nhận trong đợt đối soát này một giá trị PM2.5 quốc gia năm 2025 tương đương để so sánh; điều kiện khác nhau theo địa phương và theo mùa.',
    hazardNote:
      'ThinkHazard liệt kê mức phân loại tối đa cấp quốc gia; mức độ phơi nhiễm thay đổi theo địa phương, nên hãy kiểm tra bản đồ địa phương cho ngôi nhà hoặc tuyến đường cụ thể.',
    tapWaterNote:
      'Nguồn nước của các thị trấn được xử lý theo một hệ thống an toàn nước uống được ghi chép đầy đủ, nhưng lệnh đun sôi vẫn lặp lại ở các điểm định cư, nên chất lượng và độ tin cậy khác nhau theo nơi và theo mùa.',
    healthcareNote:
      'Hệ thống công lập miễn phí tại điểm sử dụng cho người cư trú, xoay quanh bệnh viện quốc gia ở Nuuk vốn tiếp nhận bệnh nhân chuyển từ các bệnh viện vùng, với một số điều trị chuyên sâu tiếp tục chuyển sang Denmark; khả năng tiếp cận khác biệt rất lớn giữa các thị trấn và điểm định cư.',
    taxProfileNote:
      'Chính quyền tự trị của Greenland đánh thuế người cư trú trên thu nhập toàn cầu qua các mức thuế quốc gia và đô thị cộng lại tổng 42% tới 44%, có các khoản khấu trừ và một chế độ cố định đặc biệt 35% cho một số công việc ngành tài nguyên; cách xử lý khác nhau. Không phải tư vấn cá nhân.',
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
  },
};
