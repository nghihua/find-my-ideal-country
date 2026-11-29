import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/africa-b.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_AFRICA_B: Record<string, CountryDossierProse> = {
  Angola: {
    tagline:
      'Từ những thành phố náo nhiệt bên bờ biển đến cao nguyên trùng điệp và miền hoang dã rộng lớn.',
    realityCheck:
      'Bồ Đào Nha là chìa khóa cho hầu hết các dịch vụ thường ngày; cơ sở hạ tầng tùy từng vùng.',
    culture:
      'Khu nhà gia đình là tâm điểm của cả tuần, và nhà thờ lấp đầy sáng Chủ nhật trước những bữa trưa kéo dài cả chiều. Trong bếp, funge — cháo sắn — và muamba de galinha, món gà hầm dầu cọ, là những đĩa cả nhà quây quần quanh. Mùa Carnival kéo cả Luanda ra đường diễu hành, còn kuduro, thứ nhạc điện tử dữ dội, đặt nhịp cho bất cứ bữa tiệc nào đáng đi.',
    people:
      'Lời chào kéo dài và ấm áp — cái bắt tay thường đi kèm vỗ vai và một vòng hỏi thăm gia đình đầy đủ. Niềm tin được vun đắp qua bữa ăn và ân huệ chứ không phải chuyện xã giao ngắn; một khi bạn được nhận vào vòng trong, lời mời sẽ đến liên tục. Hiếu khách ở đây là niềm tự hào của cả gia đình, không phải nghĩa vụ.',
    costOfLiving:
      'Tiền dầu tạo ra một quốc gia hai mức giá: funge, cá nướng và taxi ghép rẻ bất ngờ, còn bất cứ thứ gì nhập khẩu — từ phô mai đến đồ điện tử — đều mang mức chênh nghiêm trọng. Tiền thuê căn hộ tạm được ở Luanda ăn vào phần nửa trên của dải ngân sách, dù ăn kiểu địa phương vẫn giữ chi phí tuần ở mức thấp.',
    workday:
      'Giờ làm việc bằng tiếng Bồ Đào Nha và bắt đầu sớm — giao thông Luanda nổi tiếng đến mức ra khỏi nhà trước 6:00 sáng để né nó được coi là chuyện bình thường. Ngành dầu mỏ, ngân hàng và các tòa nhà NGO sử dụng phần lớn lực lượng văn phòng; giờ hành chính khoảng 8:00–17:00, và chiều thứ Sáu thường tan sớm.',
    evening:
      'Các musseque — những khu phố đồi trải rộng của Luanda — ồn ã sau khi trời tối, khói nướng cùng tiếng kizomba và semba tràn ra từ các khoảng sân và loa xe hơi. Về phía vịnh, các quán bar ven biển Ilha de Luanda kín chỗ gia đình ăn cá và uống bia Cuca đến quá nửa đêm.',
    upsides: [
      'Đêm kuduro và một hệ thống nhạc sống nghiêm túc cho Luanda động lực văn hóa vượt xa quy mô của thành phố.',
      'Cá Đại Tây Dương tươi về các chợ nội địa mỗi ngày, giữ nguồn protein rẻ trên khắp đất nước.',
      'Bữa trưa gia đình Chủ nhật kéo dài hàng giờ và đón người mới vào mà chẳng cần nghi lễ gì.',
    ],
    downsides: [
      'Bồ Đào Nha là chìa khóa cho hầu hết các dịch vụ thường ngày; cơ sở hạ tầng tùy từng vùng.',
      'Sự biến động của đồng kwanza hiện lên ngay tại siêu thị, khiến giá hàng nhập khẩu nhảy vọt mà không báo trước.',
      'Nhà ở tạm được và y tế tư nhân nằm ở đầu đắt của một cuộc sống thường ngày vốn rẻ mạt.',
    ],
  },
  Botswana: {
    tagline:
      'Xứ sở kim cương, nơi dòng nước Okavango nuôi dưỡng đồng hoang và Kalahari trải dài đến tận chân trời.',
    realityCheck:
      'Quãng đường giữa các thị trấn rất xa, nguồn nước hạn chế, và dịch vụ tập trung ở Gaborone và Maun.',
    culture:
      "Đời sống Setswana vận hành theo 'botho' — một quy tắc ứng xử tôn trọng bắt đầu từ lời chào đong dài, có đi có lại, và chi phối mọi thứ từ cuộc họp đến đám tang. Đồng tiền mang tên 'pula' — mưa — lời khen cao quý nhất mà một đất nước khô hạn có thể dành cho nhau. Dàn hợp xướng nhà thờ cùng những đám tang đông đủ gánh phần lớn lịch trình xã giao; đời sống cộng đồng nghiêng về đám cưới, thi hát và bóng đá trên radio hơn là cuộc vui đêm.",
    people:
      'Batswana vốn chững chạc và lịch thiệp, và sự gần gũi đến qua những lời trêu chọc nhẹ nhàng hơn là sự thân mật ồn ào. Mọi cuộc nói chuyện đều mở màn bằng một lời chào đàng hoàng — bỏ qua lời chào bị coi là bất lịch sự, chứ không phải tiết kiệm thời gian. Người mới dễ được đón vào vòng nhà thờ và láng giềng, dù để vào sâu hơn cần kiên nhẫn.',
    costOfLiving:
      'Trong dải ngân sách, chi phí thường ngày vẫn dịu: thịt và rau củ chợ địa phương hợp lý, một bữa tối nhà hàng tạm được chỉ tốn một phần nhỏ so với châu Âu. Hàng hóa phần lớn đi xe tải từ Nam Phi về, nên đồ nhập khẩu mang mức phụ phí, còn nhà ở tạm được ở Gaborone chiếm phần giữa dải.',
    workday:
      'Chính phủ là ông chủ lớn nhất và giữ nhịp chung: văn phòng chạy 7:30–12:45 rồi 13:45–16:30, khu vực tư nhân theo sau. Trung tâm Gaborone vắng ngay khi các bộ đóng cửa, mọi cuộc họp mở đầu bằng lời chào đàng hoàng, và đúng giờ là điều hiển nhiên.',
    evening:
      'Tối chủ yếu là bữa braai gia đình trong sân và cảnh đi mall — Game City, Riverwalk và Airport Junction đóng vai phòng khách của thành phố với rạp chiếu phim và quán thể thao. Thứ Bảy chốt việc mua sắm trước 1:00 chiều, Chủ nhật giữ đúng nghĩa yên tĩnh.',
    upsides: [
      'Bộ máy hành chính thuộc hàng sạch nhất châu lục, nên giấy tờ thường ngày đỡ cực hơn hẳn.',
      'Cuối tuần chỉ cần một bình xăng để vào thiên nhiên hoang, và thường bạn sẽ có riêng cả điểm ngắm.',
      'Tiếng Anh dùng được trong gần như mọi bối cảnh nghề nghiệp và chính quyền, nên việc ổn định về ngôn ngữ gần như không mất công.',
    ],
    downsides: [
      'Quãng đường giữa các thị trấn rất xa, nguồn nước hạn chế, và dịch vụ tập trung ở Gaborone và Maun.',
      'Hàng nhập khẩu tính cả quãng đường vận chuyển và một thị trường nhỏ, nên những món cơ bản trong bếp đắt hơn qua biên giới Nam Phi.',
      'Ngoài chính quyền, khai thác mỏ và bán lẻ, thị trường việc làm chính thức mỏng và tuyển dụng chậm.',
    ],
  },
  Burundi: {
    tagline:
      'Những ngôi làng nép mình trên triền đồi, tiếng trống hoàng gia vang vọng và nhịp sống bình dị bên hồ Tanganyika.',
    realityCheck:
      'Căng thẳng chính trị, cơ sở hạ tầng khan hiếm, và mức thu nhập thuộc hàng thấp nhất thế giới.',
    culture:
      'Chủ nhật thuộc về nhà thờ — dàn hợp xướng tập suốt tuần, và tôn giáo len lỏi lặng lẽ vào lời chào cùng bổn phận gia đình. Cách nói chuyện giàu tục ngữ: câu nói đúng lúc nặng hơn cả bài diễn văn. Đi xe đạp gần như là đam mê quốc gia, và cuối tuần những ngọn đồi đầy các câu lạc bộ đạp xe đang tập luyện.',
    people:
      'Nói năng nhỏ nhẹ và tinh ý, người Burundi cần thời gian mới nắm được người ngoài, rồi lại đối xử rộng lượng thật lòng. Lời chào dài và hỏi han gia đình rất kỹ, và sự vội vàng sẽ bị để ý. Lời mời về nhà chỉ đến khi sự thân thuộc đã vững; hiếu khách ở đó nghĩa là cho bạn ăn vượt cả mức no.',
    costOfLiving:
      'Cuộc sống thường ngày nằm ở đầu rẻ nhất trong khu vực: đậu, gạo, trái cây chợ và vé xe buýt giá rất mềm, một bữa thịt nướng ven đường còn rẻ hơn cả mức trung bình của vùng. Mọi thứ nhập khẩu — xăng, đồ điện tử, nội thất tạm được — đều mang mức chênh, và sự đứt gãy nguồn cung hiện lên là kệ hàng trống chứ không phải giá cao.',
    workday:
      'Việc làm chính thức hiếm và chủ yếu là các ghế nhà nước hay NGO ở Gitega và Bujumbura, nên ngày trôi qua với giờ bắt đầu khiêm tốn 8:00, những vòng trà chậm rãi và bữa trưa đậu với gạo kéo dài. Nhiều năm căng thẳng chính trị nằm lặng lẽ sau những sinh hoạt bình thường, dù không khí văn phòng vẫn bình thản và đúng phép tắc.',
    evening:
      'Quầy brochette nướng dê và bò trên than gần như ở mọi góc phố — bữa tối cùng chai Primus bên hồ Tanganyika, nơi thuyền đánh cá nhấp nháy dưới ánh đèn dầu, là cách kết thúc ngày chuẩn mực. Những ngày lễ hội vẫn đưa các tay trống hoàng gia Gishora và trống karyenda ra trình diễn.',
    upsides: [
      'Cà phê trồng trong nước đã hình thành một dòng specialty riêng, nên một ly cappuccino ngon ở Bujumbura hay Gitega rẻ hơn nhiều so với Nairobi.',
      'Văn hóa xe đạp có thật, với các chuyến đi cùng câu lạc bộ và cung đường đồi chào đón người mới.',
      'Chi phí sinh hoạt đủ thấp để một khoản thu nhập từ xa khiêm tốn mang lại sự thoải mái thật sự.',
    ],
    downsides: [
      'Căng thẳng chính trị, cơ sở hạ tầng khan hiếm, và mức thu nhập thuộc hàng thấp nhất thế giới.',
      'Xếp hàng xăng tái diễn, và tình trạng thiếu đồ thiết yếu đến mà chẳng báo trước.',
      'Y tế chuyên sâu nghĩa là phải ra Nairobi hay Kampala với bất cứ chuyện gì nghiêm trọng.',
    ],
  },
  Cameroon: {
    tagline:
      'Những đô thị song ngữ, cảnh sắc trải dài từ rừng nhiệt đới đến thảo nguyên và muôn sắc văn hóa vùng miền.',
    realityCheck:
      'Tiếng Pháp và tiếng Anh là ngôn ngữ chính thức, nhưng khả năng sử dụng thực tế tùy từng vùng.',
    culture:
      'Pétanque dưới gốc xoài là một thể thức đường phố thật sự, được chơi với sự nghiêm túc mà người Pháp sẽ nhận ra ngay. Bếp nhà xoay quanh ndolé, món hầm lá đắng với đậu phộng được coi như quốc hồn quốc túy, và những bữa tiệc gia đình kéo dài hàng giờ. Chủ nhật chia giữa nhà thờ và bóng đá, còn ở Douala, nhạc nền buổi tối thường là tiếng guitar dồn dập của bikutsi.',
    people:
      "Ồn ào, hài hước và rộng lượng một khi các thủ tục xã giao đã qua, người Cameroon chuộng lời chào công phu và biệt danh hay. Khả năng xoay xở — 'la débrouille' — là một tài được tôn vinh, và hỏi một người láng giềng cách giải quyết việc gì đó đủ để khởi đầu cả một dự án. Người ngoài dễ bị kéo vào trò chuyện; đứng ngoài phép lịch sự bị coi là lạnh nhạt.",
    costOfLiving:
      'Taxi ghép giăng kín Douala và Yaoundé với giá tiền lẻ, và bữa sáng ở quầy ven đường gần như không tốn bao nhiêu. Hàng nhập khẩu và tiền thuê căn hộ tạm được ở những khu phố yên tĩnh nằm ở nửa trên của dải ngân sách, trong khi mọi thứ địa phương — rau củ, thợ may, sửa chữa — vẫn rẻ.',
    workday:
      'Song ngữ cả trong thực tế lẫn trên giấy tờ: công chức chấm công 7:30–15:30 và các cuộc họp lướt giữa tiếng Pháp với tiếng Anh ngay giữa câu. Các công ty tư nhân Douala chạy khoảng 8:00–17:00, thứ bậc là chuyện thật, và khoảng nghỉ trưa dài được tôn trọng chứ không phải xin lỗi.',
    evening:
      "Soya — xiên bò nướng than chấm tương ớt cay gắt — là 'đồng tiền' sau giờ làm, ăn tại các quầy nướng ven đường cùng chai Castel lạnh. Rồi thì đến các buvette trong khu phố và nhịp makossa ở quận Akwa của Douala, hoặc bóng đá trên màn hình quán bar ở Yaoundé.",
    upsides: [
      'Núi lửa Cameroon cao 4.000 mét nhìn ra bờ biển, và đó là chuyến leo cuối tuần có thật với hướng dẫn viên ngay trong thị trấn.',
      'Ẩm thực đa dạng thật sự — bếp ven biển, bếp rừng và bếp sa mạc trong cùng một nước — khiến việc tự nấu không bao giờ chán.',
      'May vá, sửa chữa và dịch vụ cá nhân rẻ đến mức những rắc rối thường ngày cũng dễ chịu.',
    ],
    downsides: [
      'Tiếng Pháp và tiếng Anh là ngôn ngữ chính thức, nhưng khả năng sử dụng thực tế tùy từng vùng.',
      'Bất ổn ở hai vùng Tây Bắc và Tây Nam khiến việc đến đó đòi hỏi lên kế hoạch thay vì tùy hứng.',
      'Mưa dữ dội mùa mưa làm ngập những con phố trũng của Douala và thử thách sự kiên nhẫn của mọi người.',
    ],
  },
  'Central African Republic': {
    tagline:
      'Rừng mưa và thảo nguyên hoang dã, những truyền thống bản địa lâu đời giữa một đất nước nhiều biến động.',
    realityCheck:
      'Xung đột vũ trang, lệnh giới nghiêm và dịch vụ tối thiểu ngoài Bangui; hãy tham khảo hướng dẫn chính thức hiện hành.',
    culture:
      'Tiếng Sango — thứ tiếng chung của cả nước — nối kết một đất nước nhiều thứ tiếng, và cả ngày chạy theo nhịp chợ: còi xe máy, khói than, loa nhà thờ. Lớp hợp xướng tập là buổi hẹn lớn trong tuần của nhiều gia đình, và dọc sông Ubangi, những chiếc pirogue của ngư dân vẫn làm việc mà nơi khác xe tải đảm nhận. Hiếu khách ở đây kín đáo mà thật: khách được cho ăn trước, hỏi chuyện sau.',
    people:
      'Bình thản, lịch sự và nhanh cười trước mọi hoàn cảnh, người dân thể hiện sự rộng lượng vượt lên trên những dòng tin tức tiêu cực của đất nước. Lời chào đi qua nhiều lượt hỏi đáp trước khi vào việc. Người ngoài đủ hiếm đến mức một gương mặt ngoại quốc nhận được sự tò mò thân thiện ở chợ thay vì sự thờ ơ.',
    costOfLiving:
      'Chi phí thường ngày ở Bangui thuộc hàng thấp nhất mọi nơi: đồ chợ, taxi ghép và thợ may gần như không tốn bao nhiêu. Khó khăn nằm ở lựa chọn — hàng nhập khẩu đi qua chuỗi cung ứng khó khăn nên được định giá theo đó, còn điện ổn định nghĩa là phải tính chi phí máy phát hay bộ pin mặt trời cho bất cứ chỗ ở nào thoải mái.',
    workday:
      'Ở Bangui, văn phòng chính phủ và NGO mở cửa khoảng 8:00, nhưng tầm với của nhà nước phai nhanh ngoài thủ đô, nên đa số mưu sinh bằng chợ, taxi xe máy và các dự án của nhà thờ hay viện trợ. Lệnh giới nghiêm từ nửa đêm đến 5:00 trên toàn quốc vẫn quyết định ai dám ở ngoài đến bao giờ.',
    evening:
      'Chốt kiểm soát khiến ai cũng nhìn đồng hồ, nên buổi tối thường khép sớm — nhưng khi an ninh cho phép, Bangui mở ra: quán bar ngoài trời dọc Ubangi rót bia lạnh theo nhịp coupé-décalé, và cá capitaine nướng vẫn là món chuẩn.',
    upsides: [
      'Các bãi đất rừng Dzanga-Sangha hút voi rừng và gorilla quen người, trong một chuyến đi từ Bangui khó khăn nhưng khó quên.',
      'Cuộc sống ven sông Ubangi — cá, pirogue, quán ven bờ — tạo nên một văn hóa buổi tối gần như không tốn đồng nào.',
      'Người giúp việc trong nhà, rau củ tươi và đồ thủ công chợ được định giá theo túi tiền địa phương chứ không phải của người nước ngoài.',
    ],
    downsides: [
      'Xung đột vũ trang, lệnh giới nghiêm và dịch vụ tối thiểu ngoài Bangui; hãy tham khảo hướng dẫn chính thức hiện hành.',
      'Thiếu xăng và thiếu tiền mặt tái diễn, nên các gia đình luôn để dành cả hai.',
      'Đường ngoài các trục chính biến thành bùn mỗi mùa mưa và nuốt chửng mọi lịch trình.',
    ],
  },
  Chad: {
    tagline:
      'Biển cát Sahara mênh mông, muôn sắc văn hóa bản địa và những miền đất Sahel xa xôi.',
    realityCheck:
      'Hạ tầng, cái nắng và tình hình an ninh đều khác nhau tùy nơi; hãy tham khảo hướng dẫn chính thức hiện hành.',
    culture:
      "Trên đường phố, tiếng Ả Rập và tiếng Pháp song hành — một cuộc mặc cả ở chợ có thể trượt giữa hai thứ tiếng trong cùng câu, với một ngôn ngữ địa phương ở dưới đáy. Lịch thiệp kiểu Sahel chi phối mọi thứ: những lời chào dài và quan hệ đùa cợt giữa các nhóm dân tộc — một thể chế của vùng, hóa giải căng thẳng bằng sự trêu chọc có chủ ý. Ở N'Djamena, buổi đi bộ chiều tối là một nếp sống thật, cả nhà dạo bờ sông khi nắng dịu lại.",
    people:
      'Kín đáo trong lần đầu gặp, người Chad mở lòng thành những người bạn thích đùa một khi lời giới thiệu được làm đúng phép tắc. Hiếu khách là bổn phận mà ai cũng tự hào khi làm hơn cả bổn phận. Người ngoài không phổ biến, và sự lịch thiệp dành cho họ mang hơi hướng xưa cũ và thành thật.',
    costOfLiving:
      "Đồ ăn thiết yếu địa phương — kê, gạo, chà là, thịt nướng — giá thấp, còn quần áo may đo mềm đủ để thành mặc định. Gần như mọi hàng công nghiệp đều vào đất liền qua đường bộ, nên nhập khẩu đắt theo tiêu chuẩn khu vực, còn nhà ở tạm được theo chuẩn người nước ngoài ở N'Djamena chiếm nửa trên của dải.",
    workday:
      "Văn phòng chạy thứ Hai đến thứ Năm 7:00–15:30 và chỉ mở sáng thứ Sáu, nghỉ giữa trưa để khớp với giờ cầu nguyện trong ngày. Thương mại bám theo cái nắng Sahel — khoảng 8:00–12:30 rồi 16:00–20:00 — nên N'Djamena làm việc thật vào sáng sớm và một lần nữa khi mặt trời dịu xuống.",
    evening:
      'Chạng vạng là giờ của những quầy trà: ghế nhựa, trà bạc hà ngọt rót từ trên cao xuống, và nghi thức ba ly không vội — đắng, rồi ngọt, rồi ngọt hơn — trong khi xiên thịt lạc đà bốc khói trên than keo acacia. Những quán shisha gần Grand Mosque thức muộn nhất.',
    upsides: [
      'Bầy voi ở Vườn quốc gia Zakouma đã hồi phục thành một trong những thành công bảo tồn thật của châu lục, gần đủ cho một chuyến cuối tuần từ thủ đô.',
      'Làm việc song ngữ Pháp–Ả Rập là hiện thực thường ngày mà rất ít quốc gia có thể cho bạn.',
      'Thợ may, thợ kim loại và dịch vụ chợ đều rẻ và tay nghề thật sự.',
    ],
    downsides: [
      'Hạ tầng, cái nắng và tình hình an ninh đều khác nhau tùy nơi; hãy tham khảo hướng dẫn chính thức hiện hành.',
      'Bụi harmattan tràn qua suốt nhiều tháng, nhuộm màu bầu trời và lắng trên mọi thứ.',
      'Máy ATM, điện ổn định và y tế chuẩn bệnh viện đều dồn về thủ đô.',
    ],
  },
  Comoros: {
    tagline:
      'Quần đảo núi lửa giữa Ấn Độ Dương, nơi hương ngọc lan tây, vani và đinh hương lan tỏa trong gió biển.',
    realityCheck:
      'Thay đổi chính quyền liên tục, giao thông giữa các đảo hạn chế, và dịch vụ cơ bản chỉ có ở Moroni.',
    culture:
      "'Grand mariage' là nghi lễ cả đời — đàn ông dành hàng chục năm gây dựng địa vị hướng tới đám cưới công khai xa hoa mang lại một tước hiệu, và cả làng cùng ra mặt. Trang phục thường ngày kín đáo mà thanh lịch, phụ nữ quấn tấm vải thêu gợi về quá khứ Swahili-Ả Rập của đảo. Đời sống làng vừa cộng đồng vừa nghi lễ — một ca sinh, một đám cưới hay một grand mariage khiến mọi bếp nhà vắng chủ cả tuần.",
    people:
      'Sự lịch sự ở đây lặng lẽ và thể hiện qua cử chỉ — một cái bắt tay nhẹ, bàn tay chạm ngực, lời nói không gấp gáp. Sự rụt rè với người ngoài tan biến thành hiếu khách thật sự một khi cả gia đình đã thuộc tên bạn. Xã hội bảo thủ, và mặc đúng cách cùng chào đúng cách quan trọng hơn tài ăn nói.',
    costOfLiving:
      'Cá, trái cây và gia vị trồng trên đảo gần như không tốn bao nhiêu, và đời sống làng rất rẻ. Đường biển không đều, nên đồ cơ bản nhập khẩu mang giá đảo và thỉnh thoảng biến mất hàng tuần; nhà ở tạm được ở Moroni mộc mạc nhưng dùng được trong dải ngân sách.',
    workday:
      'Ngày được cắt đôi để né nắng: văn phòng mở sớm, nghỉ giữa trưa và mở lại giữa chiều, còn thứ Sáu thuộc về nhà thờ Hồi giáo và hầu như không có gì khác. Đa số mưu sinh vẫn đến từ vani, đinh hương và ylang-ylang (các đảo chiếm phần lớn nguồn cung hương liệu thế giới), nên công việc bàn giấy là ngoại lệ và giấy tờ hoặc được xử lý buổi sáng hoặc không.',
    evening:
      'Trà ngọt, bóng đá trên bất cứ mảng đất trống nào, và chuyện trò ở bức tường bến cảng nơi những con thuyền gỗ neo khi trời sập tối — buổi tối lặng lẽ và xoay quanh gia đình. Moroni vắng người sớm, và tiếng kêu cầu nguyện tối quyết định giờ giấc hơn bất cứ chiếc đồng hồ nào.',
    upsides: [
      'Vành miệng núi lửa Karthala đang hoạt động cho phép leo qua đêm từ thủ đô xuyên rừng mây.',
      'Các đảo đón rất ít khách, đến nỗi một tuần bình thường vẫn có cảm giác vừa mới đặt chân đến.',
      'Giá sinh hoạt nằm ở đáy dải Ấn Độ Dương, và hải sản là món hàng ngày chứ không phải xu tiêu.',
    ],
    downsides: [
      'Thay đổi chính quyền liên tục, giao thông giữa các đảo hạn chế, và dịch vụ cơ bản chỉ có ở Moroni.',
      'Xăng, gas nấu ăn và điện đều dễ thiếu, và các gia đình lên kế hoạch quanh điều đó.',
      'Ngân hàng mỏng — tiền mặt là vua, và thẻ ngoài vài khách sạn Moroni gần như vô dụng.',
    ],
  },
  'Democratic Republic of the Congo': {
    tagline:
      'Miền đất rộng lớn và đa sắc văn hóa, nơi rừng mưa bạt ngàn ôm lấy những dòng sông hùng vĩ.',
    realityCheck:
      'An ninh, y tế và giao thông thay đổi mạnh theo từng tỉnh; hãy kiểm tra hướng dẫn chính thức.',
    culture:
      "Kinshasa thuộc hàng những thành phố nói tiếng Pháp lớn nhất thế giới, và nó sống đúng như vậy — nhà thờ phúc âm cỡ khổng lồ, phong trào thời trang đường phố và dàn nhạc đường phố ở tầm cỡ ít thủ đô sánh nổi. Tiếng Lingala là tiếng của đường phố và sàn nhảy, còn 'la Sape', hội những người ăn mặc lịch lãm, coi một bộ đồ đẹp như một thành tựu đạo đức. Lên nội địa, nhịp sống mang tính địa phương hơn và kiên nhẫn hơn, và dòng sông vẫn là con đường huyết mạch.",
    people:
      'Ấm áp kiểu sân khấu là mặc định — lời chào có nghi thức thật sự, và trò chuyện trôi theo hướng opera. Sự hài hước giúp mọi người vượt qua những điên rồ của ngày dài, và khách phương ngoài được đón với sự tò mò cùng hiếu khách mau lẹ. Niềm tin được xây trực tiếp; quan hệ qua điện thoại luôn nông.',
    costOfLiving:
      'Thức ăn vỉa hè và taxi ghép thì rẻ, và rau củ chợ đủ nuôi cả nhà với số tiền nhỏ. Mọi thứ dán nhãn nhập khẩu — đồ điện tử, mỹ phẩm tốt, nội thất tạm được — đắt hơn các thủ đô láng giềng, còn nhà ở thoải mái trong những khu an ninh của Kinshasa chiếm đỉnh của dải ngân sách.',
    workday:
      'Kinshasa giữ giờ văn phòng khoảng 8:00–17:00 với nghỉ trưa rộng rãi, nhưng nền kinh tế chính thức mỏng — các quán ăn đường phố malewa nuôi thành phố bằng than và hầm cá, tuyển nhiều người hơn nhiều bộ. Ở phía đông, hàng chục năm xung đột khiến ngày dài theo nhịp chợ, taxi xe máy và hậu cần cứu trợ thay vì đồng hồ văn phòng.',
    evening:
      'Bờ sông với các quầy nướng làm cá rô phi và pondu (hầm lá sắn) cùng chai Primus hay Skol, và đêm chạy trên nhịp rumba Congo — Kinshasa chẳng bao giờ nhìn đồng hồ. Bar ở Matonge thức khuya; phía đông giữ giờ sớm hơn và luôn để ý an ninh.',
    upsides: [
      'Mạng lưới sông Congo có tàu chở khách biến những chuyến đi thành làng nổi lênh đênh ngày này qua ngày khác.',
      'Nghệ thuật đương đại và thời trang của Kinshasa vươn xa hơn nhiều so với mức thu nhập của đất nước.',
      'Tấm lòng xã hội ấm áp nghĩa là một chuyện vặt buổi chiều dễ dàng hóa thành một lời mời.',
    ],
    downsides: [
      'An ninh, y tế và giao thông thay đổi mạnh theo từng tỉnh; hãy kiểm tra hướng dẫn chính thức.',
      'Tiền mặt là vua gần như mọi nơi — nơi nhận thẻ thưa thớt, và việc giữ tờ tiền nhỏ quan trọng.',
      'Điện và nước ngay cả ở khu khá giả cũng đến theo lịch của riêng chúng, nên các gia đình có bồn dự trữ và bộ lưu điện.',
    ],
  },
  Djibouti: {
    tagline:
      'Cảng biển giữa miền sa mạc, hồ muối kỳ vĩ, cá nhám voi ngoài khơi và vị thế chiến lược quốc tế.',
    realityCheck:
      'Nắng nóng khắc nghiệt, giá hàng nhập khẩu cao, và ít giải trí ngoài lặn cuối tuần và trại biển.',
    culture:
      'Luật hiếu khách du mục còn sống trong một lớp vỏ đô thị: giờ trà không bao giờ bị từ chối, và khách được cho ăn trước bất cứ việc gì khác. Di sản Afar và Issa-Somali cùng chia sẻ thủ đô với biển hiệu tiếng Pháp và tiếng Ả Rập, và nhịp cước của cảng xác lập mạch đập của cả thị trấn. Lahoh, chiếc bánh xèo bọt biển, neo bàn ăn sáng hầu như mỗi sáng.',
    people:
      'Thành thạo nhiều thứ tiếng và giữ bình tĩnh, người Djibouti lịch lãm với người lạ và thẳng thắn với bạn bè. Cuộc chuyện trò bên ly trà có thể trôi từ tiếng Somali sang Afar rồi tiếng Pháp mà chẳng ai nhận ra đường nối. Khách đến đủ hiếm để thành một sự kiện nhỏ, nhưng sự đón nhận là thật chứ không diễn.',
    costOfLiving:
      'Dải giá cao so với khu vực và trung thực về điều đó: hàng tạp hóa nhập khẩu được định giá theo quỹ lương người nước ngoài, và tiền thuê nhà hưởng lợi từ nhu cầu đều đặn của khách cảng, căn cứ quân sự và NGO. Cá từ vịnh và nông sản địa phương là điểm giá nhẹ, và bữa ăn đường phố ít tiền.',
    workday:
      'Buổi sáng mới là ngày làm thật sự: văn phòng và ngân hàng chạy khoảng 7:30–13:30, vì buổi chiều tan ra khi đoàn xe khat từ Ethiopia về đến và phần lớn thành phố ngồi lại nhai. Cuối tuần rơi vào thứ Sáu–thứ Bảy, nên giấy tờ khởi sự sau bữa trưa coi như bỏ dở.',
    evening:
      'Những buổi trà khat trên ghế nhựa thấp gánh cả buổi tối — bóng đá và chính trị được tranh luận thâu đêm. Các gia đình dạo bờ kè ven biển khi mặt trời lặn, rồi bữa tối đến muộn: cá nướng từ vịnh Tadjoura hay skudahkharis, món cơm thịt cừu gia vị trung tâm của bếp nhà.',
    upsides: [
      'Lặn ngắm biển nước ấm quanh năm nằm ngay trong tầm nhìn qua làn nắng chiều của thủ đô.',
      'Thủ đô gọn nhẹ nghĩa là đi làm tính bằng phút chứ không phải giờ, và sân bay gần theo mọi tiêu chuẩn.',
      'Bốn thứ tiếng Pháp, Ả Rập, Somali và Afar cùng sống trong đời thường, tạo nên một thành phố nhỏ đa ngôn ngữ thật sự.',
    ],
    downsides: [
      'Nắng nóng khắc nghiệt, giá hàng nhập khẩu cao, và ít giải trí ngoài lặn cuối tuần và trại biển.',
      'Nước máy được lọc từ nước mặn, tính theo đồng hồ và đắt đỏ — một chi phí hàng tháng mà người mới thường không ngờ tới.',
      'Giấy tờ cư trú trôi theo nhịp của riêng nó, và giấy phép đòi hỏi theo đuổi kiên nhẫn.',
    ],
  },
  'Equatorial Guinea': {
    tagline:
      'Phố thị hình thành từ nguồn dầu mỏ, dấu ấn Tây Ban Nha trong đời sống và những cánh rừng mưa xanh thẳm trên đảo Bioko.',
    realityCheck:
      'Của cải phân phối không đồng đều, giấy phép quan liêu, và tiếng Tây Ban Nha lẫn tiếng Pháp đan xen trong công việc hành chính hằng ngày.',
    culture:
      'Truyền thống Fang neo phần lớn văn hóa thường ngày, trong khi người Bubi — dân đầu tiên của Bioko — giữ nhảy balélé trong các lễ hội làng. Những ngày lễ Công giáo là sự kiện công cộng thật sự, và khá nhiều gia đình chia năm giữa căn hộ Malabo và nhà ở quê. Ở vùng nội địa, cuối tuần chạy theo một lịch lễ nghi chậm rãi mà dân thành phố rút về.',
    people:
      'Đầy phép tắc, cẩn trọng và kín đáo hơn hầu hết láng giềng, người Guinea Xích đạo cần thời gian để nắm người mới đến. Hiếu khách lặng lẽ và xoay quanh gia đình chứ không phô trương. Công sức bỏ vào tiếng Tây Ban Nha được đền bằng sự ấm áp ở mọi sạp chợ, bất kể giấy tờ nói gì.',
    costOfLiving:
      'Nền kinh tế dầu thô định giá nửa nhập khẩu của cuộc sống ở đỉnh dải ngân sách: tạp hóa, xăng và nhà ở tạm được ở Malabo đều đắt hơn Cameroon hay Gabon bên cạnh. Giao thông địa phương và đồ ăn chợ là đối trọng rẻ, và nền kinh tế hai tầng hiện rõ ở mọi quầy tính tiền.',
    workday:
      'Công việc diễn ra bằng tiếng Tây Ban Nha, trong nền kinh tế được nhà nước và các công ty dầu dẫn dắt: giờ chính thức bắt đầu sớm, bữa trưa kéo dài, và quan hệ đẩy giấy tờ nhanh hơn quy định. Tiền mặt vẫn thắng thẻ ở hầu khắp nơi, và giấy phép thử thách sự kiên nhẫn của mọi người.',
    evening:
      'Khu Centro của Malabo đông sau khi trời tối với một sự pha trộn hiếm thấy — dân địa phương, thương nhân Cameroon và Nigeria, và người nước ngoài ngành dầu — tại các quán bar và câu lạc bộ ngoài trời. Màn hình vỉa hè kéo đông xem bóng đá, người bán plantain làm việc trên phố buổi tối, và đêm khép lại với cá nướng và chuyện trò thư thả.',
    upsides: [
      'Công vụ ba thứ tiếng — Tây Ban Nha, Pháp và Bồ Đào Nha — làm quốc gia nhỏ này hữu dụng khác thường cho người theo đuổi đa ngôn ngữ trong sự nghiệp.',
      'Bãi biển núi lửa cách thủ đô vài phút gần như vắng khách những ngày trong tuần.',
      'Quãng đường ngắn nghĩa là trọn đảo Bioko đủ sức thành chuyến đi trong ngày từ đầu này đến đầu kia.',
    ],
    downsides: [
      'Của cải phân phối không đồng đều, giấy phép quan liêu, và tiếng Tây Ban Nha lẫn tiếng Pháp đan xen trong công việc hành chính hằng ngày.',
      'Nghề chính thức ngoài ngành dầu và chính quyền hiếm, và lương khiêm tốn.',
      'Độ ẩm thường trực, và cơn mưa dội ngang tường xuất hiện hầu như mỗi buổi chiều mùa mưa.',
    ],
  },
  Eritrea: {
    tagline:
      'Những đại lộ Art Deco của Asmara, bờ Biển Đỏ xanh thẳm và sắc màu văn hóa cao nguyên qua chín ngôn ngữ.',
    realityCheck:
      'Nghĩa vụ quân sự không thời hạn, yêu cầu visa xuất cảnh, và giới hạn di chuyển ảnh hưởng cả cư dân lẫn khách đến.',
    culture:
      'Đám cưới và ngày lễ thánh đảm nhận vai trò mà nơi khác thuộc về cuộc vui đêm — cả khu phố ra đông, và những chiếc váy zuria truyền thống được lấy ra khỏi hòm. Người theo Chính Thống giáo và người Hồi giáo cùng chia sẻ lịch lễ hội một cách tôn trọng, mùa chay và ngày lễ đan xen. Quan hệ cộng đồng chặt và nhớ dai; người ta biết ba thế hệ hàng xóm của mình.',
    people:
      'Lịch sự dịu dàng là mặt bằng — giọng nhỏ, lời chào không gấp, sự tôn trọng thật với người lớn tuổi. Tục ngữ và thơ vẫn mang sức nặng trong tranh luận theo cách ít xã hội đô thị còn giữ được. Người ngoài hiếm và được đối xử theo kiểu hiếu khách xưa cũ, dù sự kín đáo quanh chính trị là mặc định của mọi người.',
    costOfLiving:
      'Sống qua ngày thật sự rẻ — bánh mì, đậu lăng, vé xe buýt và rau củ chợ tốn rất ít. Cái giá phải trả là lựa chọn: kệ hàng thưa, đồ nhập khẩu khan hiếm, và xếp hàng xăng xuất hiện theo chu kỳ, nên các gia đình mua theo cơ hội chứ không theo danh sách.',
    workday:
      'Nhà nước đặt lịch: nghĩa vụ lao động quốc gia không thời hạn hấp thụ phần lớn dân trong tuổi lao động, và văn phòng chạy ngày cắt đôi với nghỉ trưa dài. Xen giữa đó, những quán cà phê thời Ý của Asmara buôn bán cappuccino và bánh ngọt rất đông — món thừa kế thập niên 1930 mà thành phố mặc rất nhẹ và không chịu từ bỏ.',
    evening:
      'Passeggiata còn sống ở đây: gia đình và bạn bè dạo đại lộ Harnet khi ánh nắng dịu, các quán espresso rót ly macchiato cuối cùng khoảng 8:00, và các quán rượu khu phố rót suwa (bia lúa mạch tự nấu) và mies, thứ rượu mật ong. Đêm hiền hòa và kết thúc sớm, chủ yếu là do chủ ý.',
    upsides: [
      'Chuyến cuối tuần chỉ cần vài giờ đường đèo quanh co kịch tính để từ cái mát cao nguyên của thủ đô rơi xuống cái nóng mực nước biển của Massawa.',
      'Tội phạm đường phố hiếm, và buổi tối ra ngoài vẫn bình yên và không đề phòng theo chuẩn khu vực.',
      'Sống trên cao nguyên nghĩa là ngày như mùa xuân và đêm mát quanh năm, nên sưởi và điều hòa gần như không có mặt trong hóa đơn.',
    ],
    downsides: [
      'Nghĩa vụ quân sự không thời hạn, yêu cầu visa xuất cảnh, và giới hạn di chuyển ảnh hưởng cả cư dân lẫn khách đến.',
      'Truy cập internet thuộc hàng hạn chế nhất thế giới — chậm, bị kiểm soát chặt, và phần lớn gói trong quán cà phê thành phố.',
      'Nhiên liệu, gas nấu ăn và hàng nhập khẩu thiết yếu bị phân phối hoặc phải xếp hàng theo chu kỳ, nên các gia đình để dành sẵn.',
    ],
  },
  Eswatini: {
    tagline:
      'Vương quốc giữa núi non trùng điệp, nơi những nghi lễ Swazi truyền đời hòa cùng thiên nhiên hoang dã.”',
    realityCheck:
      'Kinh tế nhỏ bé, cơ hội việc làm hạn chế, và y tế chỉ đạt chuẩn cơ bản ngoài Mbabane và Manzini.',
    culture:
      'Đời sống tổ đình vẫn là trụ cột xã hội — đất đai được phân bổ qua tù trưởng, và đến những gia đình ở phố cũng giữ một mái nhà quê để về dự lễ và mùa gieo trồng. Chủ nhật là ngày nhà thờ với đông đảo tín đồ thực thụ, dàn hợp xướng tập luyện giữa tuần như một công việc thứ hai. Vùng lowveld sống nhờ mía đường, mùa thu hoạch hiện rõ trên dòng xe tải và các đợt tuyển lao động mùa vụ.',
    people:
      'Lịch thiệp và không vội vã, người ta mở đầu câu chuyện bằng một chuỗi chào hỏi đầy đủ và chấp nhận cả những khoảng lặng dài. Người lớn tuổi được tôn trọng trong lời ăn tiếng nói lẫn chỗ ngồi, còn khách đến chơi nhanh chóng được lồng vào cuộc sống xóm giềng. Một lời giới thiệu khiêm tốn nhưng đàng hoàng qua đồng nghiệp hay nhà thờ mở được gần như mọi cánh cửa.',
    costOfLiving:
      'Chuỗi cung ứng Nam Phi khiến khung hàng tạp hóa vẫn quen thuộc và giá phải chăng, còn đi lại nội địa thì rẻ dù đôi khi không nhanh. Nhà ở tạm ổn tại Mbabane và Manzini nằm giữa dải giá, còn sống ở quê thì gần như không tốn bao nhiêu theo mọi chuẩn mực.',
    workday:
      'Ngày làm việc chia làm hai cực — Mbabane hành chính và Manzini thương mại — các văn phòng mở cửa quanh 8:00, còn những chuyến khombi chật cẹp nối đuôi nhau dọc cao tốc giữa hai nơi. Trang phục vẫn nghiêm túc, thứ bậc được tôn trọng, và nhiều người Swazi thành thị vẫn về nhà tổ đình trong tháng 12 cho lễ Incwala và lễ reed dance Umhlanga vào cuối tháng 8 hoặc tháng 9.',
    evening:
      'Ngủ sớm là chuyện thường vì đường liên tỉnh vắng bóng sau khi trời tối — bữa tối cùng gia đình, bóng đá trên TV, và những buổi nướng thịt cuối tuần. Nhưng khi các nghi lễ của vương quốc cất tiếng gọi, cả họ hàng làng xóm lại dọn về vùng quê và lịch nghi thức lên ngôi.',
    upsides: [
      'Tại Mlilwane Nature Sanctuary, bạn có thể đi bộ hay đạp xe không cần hướng dẫn giữa linh dương và ngựa vằn — điều hiếm có trên đất nhiều thú lớn.',
      'Địa lý gọn gàng cho phép sống ở quê mà mỗi sáng vẫn đến được nội thành, chẳng tốn nguyên một ngày.',
      'Tiếng Anh dùng phổ biến trong chính quyền, nhà trường và kinh doanh, nên rào cản ngôn ngữ thực tế khá thấp.',
    ],
    downsides: [
      'Kinh tế nhỏ bé, cơ hội việc làm hạn chế, và y tế chỉ đạt chuẩn cơ bản ngoài Mbabane và Manzini.',
      'Phương tiện công cộng thưa thớt chỉ vừa rời hành lang Mbabane–Manzini, và các buổi chơi tối phải kết thúc sớm vì lẽ đó.',
      'Cá năm hạn hán bóp nghẹt nguồn nước và mùa màng, kéo theo giá lương thực thực phẩm lên xuống theo.',
    ],
  },
  Ethiopia: {
    tagline:
      'Miền đất của những cao nguyên mây phủ, lịch sử nghìn năm và những bữa ăn quây quần bên bánh injera.',
    realityCheck:
      'Điều kiện sinh hoạt khác nhau theo từng vùng; nên kiểm tra hướng dẫn an ninh và y tế mới nhất trước khi đi.',
    culture:
      'Lịch chay của Giáo hội Chính thống chi phối cả thực đơn nhà hàng đời thường — vào các thứ Tư, thứ Sáu chay và suốt Mùa Chay dài, các món chay lặng lẽ chiếm lĩnh bàn ăn. Đám rước Timkat trải đầy phố mỗi tháng 1 với áo trắng và tiếng trống, một ngày lễ quốc gia mang không khí cộng đồng chân thật chứ không màu mè. Là quê hương của cây cà phê, đất nước này coi hạt cà phê như di sản chứ không chỉ là mặt hàng.',
    people:
      'Nói năng nhẹ nhàng nhưng dứt khoát, người Ethiopia chào hỏi bằng cả hai tay kèm cái chạm vai khẽ, và bỏ qua chào hỏi là bị để ý ngay. Niềm tự hào về lịch sử sâu đậm lắm, chỉ cần hỏi về chuyện xưa là câu chuyện thật bắt đầu. Khách được tiếp đón với sự trang trọng mà dần tan ra thành hậu hĩnh khi sự tôn trọng đã được thể hiện.',
    costOfLiving:
      'Đi ăn nổi tiếng là rẻ — một bữa tiệc cộng đồng no nê chỉ tốn vài đô tại các quán xá đầu phố, và quầy nước ép là thú vui rẻ tiền mỗi ngày. Tiền thuê nhà ở Addis là điểm căng: căn hộ tiện nghi tại các khu tiện đi bộ ngốn nửa trên của dải giá, còn hàng nhập khẩu thì đội giá theo tỷ giá.',
    workday:
      'Thứ Bảy vẫn là buổi sáng làm việc của ngân hàng và nhiều văn phòng — Chủ nhật mới là ngày nghỉ thật — còn bữa trưa thứ Sáu giãn dài từ 11:30 đến 1:30 cho việc cầu nguyện. Giờ hành chính chạy 8:30–5:30, lịch pháp giữ riêng mười ba tháng của mình, ngày bắt đầu từ sớm, và nghi thức buna văn phòng — rang hạt và rót ba lượt chậm rãi — được cho phép ăn trọn một chiều một cách chủ đích.',
    evening:
      'Buổi tối thuộc về văn hóa cà phê của Addis — quầy macchiato và những hang jazz Kazanchis như Fendika giữ nhịp Ethio-jazz — khi những bàn injera với wot quanh bữa trưa đã được dọn từ lâu. Tella (rượu nấu nhà) và tej, rượu mật ong, đỡ cả canh khuya.',
    upsides: [
      'Quy trình e-visa thuộc hàng suôn sẻ nhất châu Phi, nên các chuyến thăm và công tác bắt đầu mà không phải dồn đến đại sứ quán.',
      'Khí hậu của thủ đô trên cao nguyên giữ chiều dịu và đêm mát mẻ quanh năm, chẳng cần máy sưởi trung tâm hay điều hòa.',
      'Nơi cội nguồn cà phê nghĩa là một tách ngon là niềm vui hằng ngày gần như phổ cập và gần như miễn phí.',
    ],
    downsides: [
      'Điều kiện sinh hoạt khác nhau theo từng vùng; nên kiểm tra hướng dẫn an ninh và y tế mới nhất trước khi đi.',
      'Khan hiếm ngoại tệ làm rắc rối chuyện nhập khẩu, nên một số mặt hàng thỉnh thoảng biến mất khỏi kệ và giá bước lên.',
      'Đi đến một số vùng đòi hỏi chuẩn bị thật sự: soát tuyến, hỏi thăm người địa phương, thay vì cứ thế lên đường.',
    ],
  },
  Gabon: {
    tagline:
      'Rừng mưa xích đạo xanh thẳm, bờ biển Đại Tây Dương lộng gió và nhịp sống yên bình giữa miền đất giàu dầu mỏ.',
    realityCheck:
      'Chi phí sinh hoạt cao so với khu vực, tiếng Pháp là bắt buộc, và các giai đoạn chuyển giao chính trị từng gây rối loạn.',
    culture:
      'Gần chín trên mười người Gabon sống ở thành thị — thuộc hàng đô thị hóa nhất châu Phi — nhưng phần lớn gia đình vẫn giữ những làng trong rừng để về dự lễ nghi. Bwiti, truyền thống tâm linh có gốc từ rừng, vẫn giữ vai trò neo trong các nghi thức lớn đánh dấu bước ngoặt đời người. Văn hóa xuất bản, điện ảnh và cà phê bằng tiếng Pháp phủ lên Libreville một lớp nền dịu, thoáng chút Paris.',
    people:
      'Thoải mái nhưng lịch thiệp kiểu Pháp, lời chào hỏi đi qua chuyện sức khỏe và gia đình rồi mới đến công việc. Khiếu hài hước khô khan, còn những buổi tối kéo dài một khi tình bạn đã vững. Người mới đến dễ dàng được lồng vào đời sống xã hội đô thị, miễn là lời giới thiệu đúng phép tắc.',
    costOfLiving:
      'Dải giá ở mức cao hơn phần lớn khu vực, và giá từng ngày tán thành điều đó: nhà hàng Libreville và tạp hóa nhập khẩu gần bằng kiểu châu Âu, trong khi taxi chung và rau củ chợ vẫn giữ giá châu Phi. Nhà ở tiện nghi ven biển ngốn đỉnh của dải giá.',
    workday:
      'Nhịp ngày đến từ nhà nước và các ông lớn ngành dầu: khoảng 8:00–17:00 với một quãng nghỉ trưa nghiêm túc, và giờ cà phê hay trà được coi là thời gian kết nối đích thực — bỏ qua nó tốn thiện cảm hơn là tốn vài phút. Tiếng Pháp gánh vác mọi chuyện.',
    evening:
      'Libreville thả lỏng dọc lối đi bộ ven biển — cá nướng, chai Régab lạnh, Đại Tây Dương chìm vào bóng tối — còn cuối tuần thuộc về mặt nước, khi các gia đình bắt đò qua cửa sông ra bãi biển Pointe Denis để nướng đủ thứ trên cát.',
    upsides: [
      'Mạng lưới vườn quốc gia phủ khoảng một phần mười lãnh thổ, đưa voi rừng vào tầm một chuyến đi trong ngày từ thủ đô.',
      'Hạ tầng đô thị vận hành theo chuẩn khu vực — trục đường nhựa, sân bay dùng được, và tiện ích khá đáng tin ở hai thành phố lớn.',
      'Cuộc phiêu lưu rừng bắt đầu ngay mép thành phố — một cuối tuần có thể nghĩa là vùng sống của khỉ đột hay voi rừng mà không cần đặt vé nội địa.',
    ],
    downsides: [
      'Chi phí sinh hoạt cao so với khu vực, tiếng Pháp là bắt buộc, và các giai đoạn chuyển giao chính trị từng gây rối loạn.',
      'Ngoài nhà nước và ngành dầu, thị trường việc làm chính thức hẹp, và tuyển dụng đi qua các mối quan hệ.',
      'Mưa xích đạo bất chợt và dữ dội suốt phần lớn năm, còn nấm mốc thì ở hẳn lại thành bạn cùng phòng.',
    ],
  },
  Kenya: {
    tagline:
      'Thú hoang tung vó trên thảo nguyên Maasai Mara, công nghệ bứt phá tại Silicon Savannah và nét duyên Swahili bên bờ biển.',
    realityCheck:
      'Kẹt xe nghiêm trọng tại Nairobi và những đạo luật bảo thủ về các mối quan hệ LGBTQ+.',
    culture:
      'M-Pesa, hệ thống tiền di động sinh ra ngay tại đây, không chỉ là ứng dụng thanh toán mà gần như một thiết chế công dân — tiền nhà, học phí và cà chua chợ đều chuyển qua điện thoại. Nairobi là một trong số ít thủ đô trên thế giới có vườn quốc gia ngay trong địa giới, và dân địa phương coi nó như sân sau nhà mình. Chạy đường trường là một nền văn hóa đại chúng đúng nghĩa, và sáng Chủ nhật các buổi chạy dài kéo cả câu lạc bộ ra những con đường mòn trong rừng.',
    people:
      'Cởi mở và dí dỏm nhanh, người Kenya chuyển giữa tiếng Anh và tiếng Swahili ngay giữa câu và trông chờ bạn theo kịp. Nói chuyện thẳng thắn nhưng bọc trong lịch sự — chào hỏi luôn đến trước. Khách nhanh chóng được hòa vào văn phòng, câu lạc bộ chạy bộ và cộng đồng tín ngưỡng.',
    costOfLiving:
      'Ăn ngoài rẻ có tiếng — một bữa tối nhà hàng chỉ bằng một phần nhỏ so với bản châu Âu, và rau củ tươi giá bèo ở chợ. Tiền thuê nhà tại các khu dân cư tiện nghi của Nairobi nằm giữa dải giá, còn điện tử và ô tô nhập khẩu chịu thuế nặng nề. Vé vào công viên safari định giá cho khách du lịch, không phải cho dân cư.',
    workday:
      'Các văn phòng Nairobi chạy kỷ luật 8:00–17:00 (mảng công nghệ và NGO thường dài hơn), nhưng chính việc đi lại mới là kịch mỗi ngày: những chuyến matatu sặc sỡ màu sắc, ồn ào, len qua các trận kẹt xe biến mười cây số thành một giờ. Buổi sáng mở màn bằng chai và mandazi từ xe đẩy đầu phố, và bữa trưa giữ cho nhanh để kịp vượt khỏi kẹt xe buổi tối.',
    evening:
      'Nyama choma là thiết chế buổi tối — dê nướng than, ăn bằng tay, kề bên chai Tusker, cùng những cuộc trò chuyện khăng khít không chịu kết thúc. Thứ Sáu kéo dài sang những đêm câu lạc bộ Westlands; phần còn lại các buổi tối kết thúc sớm đủ để tránh cơn kẹt xe ngày mai.',
    upsides: [
      'Trả tiền cho mọi thứ bằng điện thoại — từ trái cây đầu ngõ đến tiền nhà — xóa sổ hẳn một lớp ma chay đời thường.',
      'Nền văn hóa chạy bộ với các câu lạc bộ tập ở độ cao khiến đây thuộc hàng nơi tốt nhất thế giới để bắt đầu bộ môn sức bền.',
      'Vườn quốc gia ngay mép Nairobi đưa sư tử và hươu cao cổ vào tầm một chuyến lái xe sau giờ làm.',
    ],
    downsides: [
      'Kẹt xe nghiêm trọng tại Nairobi và những đạo luật bảo thủ về các mối quan hệ LGBTQ+.',
      'Những thói quen an ninh — mã cổng, để ý lối vào nhà, cách cầm điện thoại giữa dòng xe — trở thành phản xạ dù bạn thích hay không.',
      'Mưa lớn theo mùa làm ngập các trục đường thấp và biến chuyến đi ngắn thành dài.',
    ],
  },
  Lesotho: {
    tagline:
      'Vương quốc trên mây, nơi núi non vươn tới tầng mây, vách đá bazan sừng sững và vó ngựa rong ruổi qua miền cao nguyên.',
    realityCheck:
      'Mùa đông khắc nghiệt, đường núi khó đi, và phụ thuộc sâu vào Nam Phi cả về hàng hóa lẫn việc làm.',
    culture:
      "Mùa đông biến cả nước thành một nền kinh tế len với những chiếc chăn dày — chiếc chăn Basotho là trang phục hằng ngày, khoác lên cả vest lẫn đồ Chủ nhật với niềm tự hào thật. Famo, nhạc accordion giọng khàn khàn, là âm thanh đêm của vùng này, còn các 'khotla' làng vẫn phân xử những vụ việc thật dưới bóng cây của tù trưởng. Nhà thờ Chủ nhật neo giữ bản đồ xã hội của tuần.",
    people:
      'Đàng hoàng và dí dỏm kín đáo, người Basotho mở đầu bằng lời chào nghiêm túc dù mới gặp nhau một tiếng trước. Sự hiếu khách không vòng vo — khách đến được cho ăn và cho ở chẳng cần nghi lễ. Tiếng Anh là ngôn ngữ nhà trường, nên chuyện trò với người ngoài chạy êm bằng cả hai thứ tiếng.',
    costOfLiving:
      'Bánh mì, bột ngô và rau củ làng xóm giá rất bèo, còn nhà ở Maseru nằm giữa dải giá của khu vực. Sống ở huyện núi gần như về mức sinh tồn — càng ít xa xỉ, càng ít tốn kém. Hàng nhập đi qua Nam Phi nên dao động theo tỷ giá bên kia biên giới, còn tiền lương tại chỗ ăn nhập với mức giá đó: ví không cần dày, chỉ cần biết chợ nào rẻ.',
    workday:
      'Nền kinh tế chính thức là một sàn xưởng: từ 7:00 sáng, phụ nữ chen chúc ngoài các nhà máy dệt Maseru, may vải jeans cho các thương hiệu Mỹ trong những ca kéo dài khi đơn hàng dồn vào. Bàn giấy chính quyền, ngân hàng và buôn bán với Nam Phi gánh phần còn lại của các công việc chính thức.',
    evening:
      'Nhà là nơi tụ họp — papa (cháo ngô) với rau morogo, nhà thờ Chủ nhật, bóng đá cuối tuần. Các trung tâm thương mại và quán rượu của Maseru gánh phần chơi đêm còn lại, và không ít hộ gia đình vẫn sống nhờ tiền lương gửi về từ việc làm bên kia biên giới Nam Phi.',
    upsides: [
      'Thác Maletsunyane gần Semonkong đổ gần 200 mét xuống hẻm núi basalt mà bạn có thể đi bộ đến tận nơi.',
      'Tuyết rơi vào hầu hết mùa đông — một trong rất ít nơi của lục địa có được điều đó — và dân địa phương coi như chuyện thường.',
      'Trường học và chính quyền dùng tiếng Anh, nên an cư về mặt ngôn ngữ không hề đau đớn.',
    ],
    downsides: [
      'Mùa đông khắc nghiệt, đường núi khó đi, và phụ thuộc sâu vào Nam Phi cả về hàng hóa lẫn việc làm.',
      'Trộm gia súc vẫn là cơn nhức đầu nông thôn dai dẳng và chủ đề thường trực của các cuộc họp làng.',
      'Đất nước mang một trong những gánh nặng HIV nặng nề nhất thế giới, và cả phòng khám lẫn đám tang đều phản chiếu điều đó mỗi ngày.',
    ],
  },
  Madagascar: {
    tagline:
      'Thiên nhiên độc nhất vô nhị, cảnh quan muôn hình vạn trạng và những truyền thống đảo được gìn giữ qua bao thế hệ.',
    realityCheck:
      'Hạ tầng và khả năng tiếp cận y tế còn hạn chế ở nhiều nơi; mùa bão ảnh hưởng việc đi lại.',
    culture:
      "Cơm neo giữ cả ngày — thuộc hàng những nền văn hóa gắn bó với lúa gạo nhất thế giới, các gia đình Malagasy ăn cơm trong mọi bữa, và bữa thiếu cơm gần như không được tính. 'Fady' (những điều kiêng kỵ) vẫn lặng lẽ chi phối hành vi — rừng nào được vào, ngày nào làm gì — và khách tử tế sẽ học lấy những kiêng kỵ tại chỗ. Valiha, nhạc cụ dây làm từ ống tre, mang theo một trong những âm thanh riêng biệt nhất của đảo.",
    people:
      "Nói khẽ và hay vòng vo, sự nhã nhặn của người Malagasy là không bao giờ nói không thẳng thừng; người nghe học cách đọc cái 'có lẽ' dịu dàng. Nụ cười đến nhanh, và sự tò mò về người ngoài rất ấm ở vùng cao nguyên. Dành thời gian cho chào hỏi và cảm ơn người lớn tuổi đúng phép tắc mở được nhiều cánh cửa.",
    costOfLiving:
      'Cơm, rau củ chợ và quà vỉa hè giá rất bèo, còn taxi xe kéo ở thủ đô định giá theo túi tiền người bản địa. Hàng nhập khẩu mới là chỗ dải giá đau — cước vận tải đảo khiến mọi thứ từ điện tử đến dầu gội đắt hơn đất liền, và nhà ở tạm ổn trên các đồi trung tâm ngốn phần giữa của dải.',
    workday:
      "Tana vận hành theo vật lý riêng: văn phòng quanh 8:00–17:00, nhưng đồi thì dốc, xe cộ thì ròng rò, và mọi thứ đóng cửa đúng 18:00. Bữa trưa là cơm với laoka (món mặn thịt hay rau) tại quầy hotely dọn dẹp ngay đầu chiều — nhịp sống toàn thành phố là 'mora mora', từ từ từ từ, cho đến khi không còn từ từ.",
    evening:
      "Khi trời sập tối, đại lộ de l'Indépendance đổi vai từ dòng người đi làm sang các xe đẩy thức ăn: bánh mofo gasy xèo xèo cạnh xiên thịt zebu và chén trà đen ngọt. Phần lớn mọi người về nhà nhanh sau khi trời tối, và buổi tối tiếp diễn trong nhà, với nhạc từ các loa thi nhau vọng qua cửa sổ.",
    upsides: [
      'Lemur, bao báp và tắc kè hoa không sống ở đâu ngoài đây, và các chuyến cuối tuần có thể chạm tới vài hệ sinh thái hoàn toàn khác nhau.',
      'Tiếng Pháp xoay xở được công việc, giấy tờ và đời thường, nắn lại đường cho người đến từ thế giới francophone.',
      'Một hòn đảo khổng lồ với lượng khách mỏng, nên cả những điểm nổi tiếng vẫn vắng người vào cuối tuần thường lệ.',
    ],
    downsides: [
      'Hạ tầng và khả năng tiếp cận y tế còn hạn chế ở nhiều nơi; mùa bão ảnh hưởng việc đi lại.',
      'Trộm cắp vặt trên phố ở thủ đô đòi hỏi những thói quen đô thị thường lệ — túi hướng trước, cất điện thoại, chọn tuyến.',
      'Cắt điện ngoài thủ đô đủ thường xuyên để các cửa hàng và hộ gia đình lên kế hoạch xoay quanh.',
    ],
  },
  Malawi: {
    tagline:
      'Hồ Malawi xanh biếc, những cao nguyên phủ sắc xanh và nhịp sống cộng đồng bình dị, thong dong.',
    realityCheck:
      'Y tế và phương tiện đi lại hạn chế hơn ngoài các trung tâm đô thị.',
    culture:
      "Danh tiếng 'trái tim ấm của châu Phi' được chứng minh bằng những việc cụ thể: người lạ dẫn bạn đến tận nơi, chào hỏi trên minibus lôi kéo cả xe, và khách làng được cho ăn trước khi bàn bất cứ chuyện gì. Tù trưởng vẫn quản chuyện thường ngày ở phần lớn nông thôn, song song với lịch nhà thờ. Các trận derby bóng đá và hội thi hợp xướng là những sự kiện cộng đồng lớn của một tháng bình thường.",
    people:
      'Hiền hòa đến mức quá đà, người Malawian nhanh chóng kéo người ngoài vào đời sống làng và nhà thờ. Nói vòng vo là lịch sự — bất đồng đến trong lớp vá víu những chữ giữ phép. Lời mời ăn cơm tại nhà rất hay gặp và thật lòng; từ chối lịch sự hai lần là điều được chờ đợi, lần thứ ba thì không.',
    costOfLiving:
      'Rau củ chợ, vé xe buýt và cá hồ giá rất bèo, còn một căn nhà cho thuê tạm ổn tại Lilongwe hay Blantyre nằm giữa dải giá. Hàng nhập khẩu mang mức giá của vùng đất bị phong tỏa — xăng và đồ điện tử đắt hơn các nước ven biển — và bất cứ thứ gì nhập khẩu dễ vỡ đều đáng được mua bảo hiểm hai lần.',
    workday:
      'Lilongwe trải thấp và thong thả qua các khu dân cư đánh số, việc làm chính thức neo vào các bộ ngành và NGO. Bữa trưa là nsima với đậu hay cá, ăn bằng tay, và ngày làm khép lại vào giữa đến cuối chiều — mặt trời, hơn là đồng hồ, đặt nhịp cho mọi thứ.',
    evening:
      'Những quán xóm quanh co với Chibuku và bóng đá trên TV gánh các đêm trong tuần, thêm cá chambo nướng (cá tilapia của hồ Malawi) ở bất cứ đâu có than hồng. Cuối tuần hướng về hồ — Senga Bay và Cape Maclear chật ních khách một ngày, thùng đá lạnh và khói nướng.',
    upsides: [
      'Khối granite cao 3.000 mét của núi Mulanje mọc thẳng từ đồng bằng, một chuyến trek cuối tuần nghiêm túc, rẻ tiền, có lều trọ dọc đường.',
      'Chính quyền, tòa án và nhà trường dùng tiếng Anh, nên công việc giấy tờ thông suốt ngay từ ngày đầu.',
      'Sự ấm áp xã hội thật lòng, ít trục trặc, giúp hòa nhập nhanh hơn phần lớn khu vực.',
    ],
    downsides: [
      'Y tế và phương tiện đi lại hạn chế hơn ngoài các trung tâm đô thị.',
      'Nhập xăng nghĩa là hàng xếp hàng tái diễn mỗi khi tiền tệ hay nguồn cung lung lay.',
      'Mùa mưa cuốn trôi đường quê và biến cả chuyến đi ngắn thành một cuộc phiêu lưu.',
    ],
  },
  Mauritius: {
    tagline:
      'Đầm phá xanh ngọc, đồi mía ngút ngàn, bản sắc Á – Phi – Âu giao hòa và chính sách thuế ưu đãi.',
    realityCheck:
      'Sự cô lập của đảo khiến hàng nhập khẩu đắt đỏ, và muốn khám phá ngoài các khu nghỉ dưỡng thì cần ô tô hay xe máy.',
    culture:
      'Diwali, Eid, Giáng sinh, Tết Trung Hoa và Thaipoosam Cavadee đều là ngày lễ chính thức — lịch đa tôn giáo là thiết chế mà đảo tự hào nhất, và hàng xóm trao nhau bánh kẹo vượt qua ranh giới tín ngưỡng chẳng phải nghĩ ngợi. Tính đa số tương đối của đạo Hindu cho nước này một nhịp tôn giáo hiếm có ở châu Phi. Tiếng Creole Mauritius cầm cán chợ và bếp, với tiếng Pháp và tiếng Anh vào thế trong công việc và giấy tờ.',
    people:
      'Chải chuốt, đa sắc tộc và dễ làm quen, người Mauritius kéo người mới vào các bữa tiệc và kế hoạch ra biển với tốc độ hiếm thấy. Lịch sự hơi trang trọng — lời chào kiểu Pháp làm việc thật sự. Ai cũng nói ít nhất hai trong ba thứ Creole, Pháp, Anh, nên cuộc trò chuyện hiếm khi bị chặn.',
    costOfLiving:
      'Chợ nông sản và các xe đẩy thức ăn đường phố giữ chi phí ăn uống thấp, trong khi tạp hóa nhập khẩu mang phần tăng giá thành thật của đảo. Tiền thuê một ngôi nhà tiện nghi ở miền bắc được ưa chuộng nằm ở đỉnh dải giá; điện nước và internet ở mức vừa phải và đáng tin.',
    workday:
      'Hai ngành viết ra lịch làm việc — các ngân hàng Port Louis và các khu nghỉ ven biển — khởi đầu sớm quanh 8:00, quãng nghỉ trưa thật sự, và những văn phòng nơi tiếng Pháp, Creole, Anh đổi chỗ nhau giữa câu. Việc nhà nước giữ giờ ổn định nhất; du lịch giữ những buổi sớm nhất.',
    evening:
      'Các xe bánh dholl puri buôn đều tay buổi tối, còn cuối tuần mang tới tiệc nướng biển và sega — truyền thống hát múa Creole gốc châu Phi với nhịp lượn tròn trịa. Các thị trấn nghỉ dưỡng sôi động quá bữa tối; những khu dân cư khép sớm vì buổi đi làm ngày mai.',
    upsides: [
      'Ngày lễ từ bốn tôn giáo khiến năm được đan xen bằng lễ hội của mọi người, và ai cũng hưởng thụ.',
      'Thuộc hàng những nước an toàn nhất châu Phi trong đời thường — đi bộ buổi tối và chạy bộ trên bãi biển chẳng ai băn khoăn.',
      'Kích thước hòn đảo làm bất cứ đâu cũng đến được để đi làm, nên nhà, văn phòng và bờ biển hiếm khi xung đột.',
    ],
    downsides: [
      'Sự cô lập của đảo khiến hàng nhập khẩu đắt đỏ, và muốn khám phá ngoài các khu nghỉ dưỡng thì cần ô tô hay xe máy.',
      'Mùa bão (khoảng tháng 11 đến tháng 4) mang lại vài tuần bão táp thật sự mỗi năm cùng những ngày ru rú trong nhà.',
      'Sự nghiệp ngoài tài chính, du lịch và khu vực công thì hạn chế — thị trường nhỏ chặn trên cả chuyện chuyên sâu.',
    ],
  },
  Mozambique: {
    tagline:
      'Bờ biển Ấn Độ Dương, những quần đảo nhiệt đới và nhịp trống âm nhạc Mozambique.',
    realityCheck:
      'Tiếng Bồ Đào Nha là ngôn ngữ chính thức; giao thông và khả năng tiếp cận y tế khác nhau theo nơi.',
    culture:
      'Marrabenta, phong cách guitar điện thô ráp sinh ra từ thập niên 1950, vẫn cung cấp năng lượng cho các buổi nhạc trực tiếp, và khiêu vũ được coi là hoạt động đêm thường nhật chứ không phải dịp đặc biệt. Những người bán hạt điều là cố định của phố — rang trong chảo nóng bằng cát — và vải capulana bọc các khu chợ trong sắc màu. Các ngày lễ Công giáo và kỷ niệm gia đình lấp lịch xã hội nhiều hơn cả ngày lễ nhà nước.',
    people:
      'Cởi mở, nhiều giai điệu và cười nhanh, người Mozambique chào hỏi với sự quan tâm thật và coi khách như khách của cả khu phố. Chỗ trang trọng chạy bằng tiếng Bồ, còn sự ấm áp vỉa hè hoạt động bằng bất cứ thứ tiếng nào. Lời mời đến lễ rửa tội của đứa cháu họ hay bếp nhà hàng xóm xuất hiện trong vài tuần làm quen.',
    costOfLiving:
      'Đồ chợ, sản vật ven biển và vé chapa minibus giá rất bèo. Nhà ở tiện nghi tại Maputo nằm ở nửa trên của dải giá, hàng nhập khẩu mang phần phụ phí đường bộ và đường biển quen thuộc, trong khi nền kinh tế bữa tối tôm nướng kịp biển vẫn rẻ đến kinh ngạc.',
    workday:
      'Cơ quan nhà nước vẫn chấm công 7:30–15:30, và cảng biển, NGO lẫn buôn bán phi chính thức tự xếp mình quanh khung giờ đó. Tiếng Bồ gánh giấy tờ, buổi sáng dành cho việc thật, còn cái chùng xuống của chiều ấm là nghi thức hằng ngày chứ không phải ngoại lệ.',
    evening:
      'Các barracas dọc Marginal nướng gà piri-piri trên than, cốp xe đổ mở ra giữa phố làm luôn quán ăn, và chợ trời FEIMA kéo khách cuối tuần đến với đồ thủ công và đồ ăn. Chủ nhật là ngày braai, mượn một cách tự hào từ người hàng xóm Nam Phi.',
    upsides: [
      'Hơn hai nghìn cây số bờ Ấn Độ Dương đặt những bãi biển vắng và đảo ngoài khơi trong tầm cuối tuần thường lệ.',
      'Marrabenta trực tiếp và văn hóa đi xem nhảy thật sự khiến các đêm trong tuần không im ắng như chuẩn mực khu vực.',
      'Phố cổ UNESCO Ilha de Moçambique là một chuyến cuối tuần khả thi với hàng thế kỷ lịch sử xếp lớp để dạo bước.',
    ],
    downsides: [
      'Tiếng Bồ Đào Nha là ngôn ngữ chính thức; giao thông và khả năng tiếp cận y tế khác nhau theo nơi.',
      'Mùa bão mang những cơn bão tàn phá trong một số năm, và các khu phố thấp lấy phần xấu nhất.',
      'Hàng xăng và thiếu hụt hàng hóa tái diễn mỗi khi nguồn cung hay tiền tệ lung lay, nên các gia đình giữ dự trữ.',
    ],
  },
  Namibia: {
    tagline:
      'Biển cát Namib cổ xưa, muông thú hoang dã Etosha và những cung đường hun hút giữa miền đất rộng lớn.',
    realityCheck:
      'Khoảng cách khổng lồ, thiếu nước, và dịch vụ tụ về Windhoek và các thị trấn ven biển.',
    culture:
      'Hàng chờ bữa trưa của Windhoek xếp ngay tại các quầy kapana — thịt bò cắt hạt lựu nướng than và chấm chút gia vị cay nồng, món đường phố đích thực của thành phố. Thời thuộc địa Đức để lại nhiều hơn kiến trúc: bánh mì, bánh ngọt và nhà thờ Lutheran vẫn còn, chồng lên số đông nói Oshiwambo và tiếng chung Afrikaans. Chiếc váy phong cách Victorian đặc trưng của phụ nữ Herero tôn vinh một lịch sử mà đất nước này bàn cãi cởi mở.',
    people:
      'Kín đáo cho đến khi được giới thiệu, rồi khô khan mà vui và trung thành, người Namibia sống bằng sự tiết chế. Lời chào ngắn hơn ở phía bắc lục địa, nhưng bỏ qua vẫn bị coi là thất lễ. Người mới được kéo vào qua các kế hoạch ngoài trời — leo núi, câu cá, chạy xe cuối tuần — nhiều hơn các buổi xã giao trang trọng.',
    costOfLiving:
      'Thịt ngon và giá phải chăng — đây là xứ bò và thú rừng — trong khi gần như mọi thứ khác vào cả nước bằng đường bộ hay đường biển từ Nam Phi và trả tiền cước cho chuyện đó. Nhà ở Windhoek nằm giữa đến cao của dải giá; tạp hóa đắt hơn đáng kể so với bên kia biên giới.',
    workday:
      'Windhoek giữ đúng giờ thừa kế từ người Đức: họp bắt đầu đúng hẹn, văn phòng chạy 8:00–17:00 với một tiếng nghỉ trưa thật, và dân văn phòng đổ ra Zoo Park giữa trưa. Nhà nước và khai khoáng gánh phần lớn việc làm chính thức, và thành phố đóng cửa sớm vào chiều thứ Bảy.',
    evening:
      'Braai là thú vui quốc gia — các bếp nướng phố thơm phức trung tâm thành phố vào bữa trưa và sân sau đầy người cuối tuần — thường ghép với một chuyến chạy xe ngắm hoàng hôn hướng ra những quả đồi khi ánh sáng ngả vàng. Chủ nhật giữ yên tính theo thiết kế; cửa hàng khép lúc 1:00 chiều và tuần mới bắt đầu sớm.',
    upsides: [
      'Swakopmund cho cuối tuần một hỗn hợp kỳ lạ tuyệt vời: khí lạnh Đại Tây Dương, tiệm bánh Đức, và cồn cát sa mạc cách một giờ lái xe.',
      'Thịt thú rừng và bò chất lượng nghiêm túc bán giá vừa phải tại các cửa hàng thịt trong thành phố.',
      'Những công viên vắng khách như Waterberg Plateau cho leo núi và ngắm thú mà không cần chen chúc ngày đặt vé.',
    ],
    downsides: [
      'Khoảng cách khổng lồ, thiếu nước, và dịch vụ tụ về Windhoek và các thị trấn ven biển.',
      'Đêm mùa đông trong nội địa chạm gần mức đóng băng, và phần lớn nhà cửa được xây cho nóng chứ không cho lạnh.',
      'Thị trường việc làm chính thức hẹp — khai khoáng, chính quyền, du lịch, nông nghiệp — và các vị trí chuyên môn dồn về thủ đô.',
    ],
  },
  'Republic of the Congo': {
    tagline:
      'Rừng mưa lưu vực Congo, phố thị soi bóng bên dòng sông và miền hoang dã phía bắc.',
    realityCheck:
      'Hạ tầng mỏng ngoài Brazzaville và Pointe-Noire, và tiếng Pháp là bắt buộc cho các dịch vụ.',
    culture:
      "Brazzaville và Kinshasa nhìn nhau qua sông Congo như hai thủ đô gần nhau nhất thế giới, và dân địa phương coi chuyến qua sông như một việc vặt kèm giấy tờ. 'La Sape', hội những người ăn mặc thanh lịch, có rễ sâu tại đây — Chủ nhật nghĩa là bộ suit là phẳng phiu và những lời phê bình sắc như dao về cắt may của đối thủ. Tiếng Lingala cầm cán chợ và sàn nhảy.",
    people:
      'Trang trọng kiểu Pháp, phép lịch sự chạy qua lời chào đầy đủ và một sự quan tâm thật đến tin tức. Hiếu khách hào phóng và nhanh — một ghế, một ly, và một phát biểu ý kiến đến cùng lúc. Người ngoài còn hiếm quá ngoài hai thành phố chính, đến nỗi chuyến lên tỉnh cảm giác như một sự kiện.',
    costOfLiving:
      'Giá chợ và taxi chung rất bèo, một bữa tối vỉa hè thịt nướng với chuối luộc cũng rẻ. Hàng nhập trả giá của hậu cần mỏng — điện tử tạm dùng được và đồ vệ sinh cá nhân đắt hơn đất liền, còn nhà ở tại các khu yên tĩnh của thủ đô ngốn nửa trên của dải. Xăng và hàng dự trữ chịu thêm phần thiếu hụt, nên các hộ gia đình quen mua trước khi cần.',
    workday:
      'Brazzaville và Pointe-Noire chạy một tuần thứ hai đến thứ sáu thẳng thẳm khoảng tám tiếng, với công ty dầu nhà nước và các bộ ngành là những nơi làm thuê ổn định, và tiếng Pháp là ngôn ngữ làm việc. Phe buôn chợ, như ở khắp nơi, làm nhiều giờ hơn bất cứ ai có cửa văn phòng.',
    evening:
      'Sau khi trời tối, thành phố thuộc về những xe xiên nướng — bò, dê, gà trên than cạnh dãy quán bar — và vào tối thứ Sáu thuộc về Corniche, nơi các gia đình cắm trại bên sông Congo với cần câu. Các quầy gà với sắn của Moungali kéo dài đến khuya.',
    upsides: [
      'Các công viên rừng của Odzala-Kokoua đặt việc bám theo dấu khỉ đột trong tầm một ngày lái xe dài từ Brazzaville.',
      'Phà qua sông sang Kinshasa biến một trong những cuộc băng đô đô thị vĩ đại nhất châu Phi thành khả dĩ cho một cuối tuần.',
      'Đời sống sông nước — trại câu, buổi tối dọc corniche, những việc vặt bằng thuyền — cho thủ đô một chất liệu công dân hiếm thấy.',
    ],
    downsides: [
      'Hạ tầng mỏng ngoài Brazzaville và Pointe-Noire, và tiếng Pháp là bắt buộc cho các dịch vụ.',
      'Mưa xích đạo ghé hầu như mỗi chiều trong mùa mưa, và các trục phố thấp thoát nước chậm.',
      'Thanh toán bằng thẻ gần như không tồn tại — tiền mặt và tiền di động gánh tất cả, nên lên kế hoạch rút tiền là chuyện cần.',
    ],
  },
  Rwanda: {
    tagline:
      'Đồi xanh trập trùng, phố phường tinh tươm và nhịp chuyển mình của thủ đô Kigali.',
    realityCheck:
      'Dịch vụ tập trung chủ yếu ở Kigali; ra ngoài thành phố, biết chút tiếng Kinyarwanda sẽ dễ dàng hơn nhiều.',
    culture:
      'Khu cà phê ở Kigali đã lặng lẽ trở thành một trong những nơi ngon nhất Đông Phi, dựa trên chính hạt cà phê specialty của đất nước. Trong đám cưới, khách dự lễ trong bộ umushanana khoác lụa, trang phục trang trọng biến mỗi đám cưới thành một sân khấu đồng màu. Ra khỏi thủ đô, đời sống đồi núi xoay quanh canh tác hợp tác xã và lịch lễ hội của nhà thờ — sáng Chủ nhật nhận ra ngay từ bất kỳ con đường nào.',
    people:
      'Thoạt nhìn lạnh lùng và ít nói, người Rwanda lại ấm áp, chân thành một cách chắc chắn khi đã quen — lời chào quan trọng, và sự lắng nghe được coi trọng hơn sự ồn ào. Đời sống xã hội xoay quanh gia đình và xóm giềng chứ không phải quán bar. Ai biết vài câu Kinyarwanda cũng được đón nhận với niềm vui bất ngờ.',
    costOfLiving:
      'Chi phí cao hơn đa số nước láng giềng, và giá thuê nhà ở Kigali là lời giải thích — nhà ở thoải mái trên các ngọn đồi trung tâm thuộc hàng đắt đỏ nhất Đông Phi. Rau quả chợ, xe ôm và đồ ăn địa phương vẫn phải chăng, nên cách chi tiêu là trả tiền nhà một lần rồi sống tiết kiệm xung quanh nó.',
    workday:
      'Kigali vận hành nhờ trật tự: văn phòng làm việc khoảng 8:00–17:00, xe ôm bắt buộc đội mũ bảo hiểm cho cả tài xế lẫn khách, và đường phố luôn sạch bong nhờ lệnh cấm túi nhựa có thật sự được thi hành. Thứ Bảy cuối mỗi tháng dành cho umuganda — lao động cộng đồng bắt buộc từ 8:00 đến 11:00, khi các cửa hàng đóng cửa, giao thông nhường đường cho cả khu phố cùng quét dọn, đào đất và trồng cây.',
    evening:
      'Buồn êm và sớm theo chuẩn thủ đô: xiên nướng và một lon Mutzig lạnh ở quán xóm, đi bộ về nhà không vội, xem bóng đá trên TV quán bar. Sự trật tự nổi tiếng của Kigali lan cả đến buổi tối — phố vẫn đi bộ được, taxi an tâm, và giờ chốt cửa đến sớm.',
    upsides: [
      'Trek khỉ đột ở Vườn quốc gia Núi lửa và bãi biển hồ Kivu đều là những lựa chọn cuối tuần thực sự từ thủ đô.',
      'Cà phê specialty với giá tại nguồn, kèm những quán cà phê nghiêm túc và tour nhà máy rửa hạt đáng học hỏi.',
      'Hệ thống hành chính — e-visa, đăng ký, thanh toán — vận hành tốt bất thường so với khu vực.',
    ],
    downsides: [
      'Dịch vụ tập trung chủ yếu ở Kigali; ra ngoài thành phố, biết chút tiếng Kinyarwanda sẽ dễ dàng hơn nhiều.',
      'Giá nhà đứng đầu khu vực, nên hãy tính toán chi phí thuê một cách thực tế trước khi đến.',
      'Sự nghiêm ngặt giữ cho thành phố sạch cũng lan sang mọi quy định từ rác thải đến giấy tờ, và luôn được thi hành.',
    ],
  },
  'Sao Tome and Principe': {
    tagline:
      'Đảo xanh ngát hương ca cao, núi rừng vươn giữa tầng mây và vịnh biển cát đen tĩnh lặng.',
    realityCheck:
      'Chuyến bay hạn chế, hàng hóa nhập khẩu và dịch vụ chậm; tiếng Bồ Đào Nha là ngôn ngữ làm việc.',
    culture:
      'Những đồn điền roça — đồn ca cao thời cũ — vẫn định hình đời sống nông thôn, khi các dinh thự nay thành làng mạc và bóng mát của cây che phủ cho sự hồi sinh của ca cao thượng hạng. Tchiloli, sân khấu nghi lễ của đảo, dựng lại một bi kịch trung đại Bồ Đào Nha trong trang phục đầy đủ suốt nhiều giờ liền, và cả khu phố đổ về xem. Ngày lễ nhà thờ cũng là ngày hội làng với ban nhạc và vỉ nướng kéo dài đến đêm.',
    people:
      'Không vội vàng và ấm áp, người Santomean chào cả phòng khi mới đến và coi khách như khách của nhà. Tiếng creole địa phương và tiếng Bồ Đào Nha chảy vào nhau trong trò chuyện. Thời gian kiểu đảo là có thật nhưng thân thiện — chuyện chậm trễ luôn đi kèm lời xin lỗi, một câu đùa, và cuối cùng là chính công việc đó.',
    costOfLiving:
      'Cá, trái cây, bánh mì và ca cao địa phương giá rất rẻ, và chợ buổi sáng luôn dễ chịu về giá. Hàng nhập khẩu phải trả cả cước vận chuyển lẫn sự chậm trễ, nên một lọ đồ ăn châu Âu có thể đắt gấp ba so với ở lục địa — đa số gia đình mua đồ địa phương và nhập khẩu ít thôi.',
    workday:
      "Mọi thứ chuyển động 'leve-leve' — chậm mà chắc — trong một thủ đô nơi các cuộc họp bắt đầu trễ, cửa hàng đóng cửa không báo trước, và giờ hành chính kết thúc trước cơn mưa buổi chiều. Tuần làm việc chính thức từ thứ Hai đến thứ Sáu; ca cao, cà phê và mẻ cá buổi sáng chi phối phần còn lại.",
    evening:
      'Hoàng hôn kéo người dân ra đại lộ Marginal ven biển để ăn cá nướng và uống bia khi các thuyền chài cập bến. Thứ Sáu và Thứ Bảy mang năng lượng của tuần với nhạc sống và bữa tối dài hơn; các tối trong tuần giữ chất Creole thư thả và kết thúc sớm.',
    upsides: [
      'Pico Cão Grande, một mỏm núi lửa như cây kim, uy nghi trên các đường trek rừng rậm ở phía nam São Tomé.',
      'Hai đảo và vài hòn đảo nhỏ với bãi cát đen gần như vắng người, không nơi nào có đông đúc.',
      'Thủ phủ nhỏ đi hết từ đầu đến cuối trong một buổi chiều, và gần như đi đường nào cũng thấy biển.',
    ],
    downsides: [
      'Chuyến bay hạn chế, hàng hóa nhập khẩu và dịch vụ chậm; tiếng Bồ Đào Nha là ngôn ngữ làm việc.',
      'Đường nông thôn biến thành bùn đỏ mùa mưa, và thời gian di chuyển tăng gấp đôi suốt nhiều tháng.',
      'Ngân hàng thưa thớt và chỗ nhận thẻ lộn xộn, nên quản lý tiền mặt vẫn là việc hằng tuần.',
    ],
  },
  Seychelles: {
    tagline:
      'Đảo granite giữa biển xanh, rùa khổng lồ trên bờ cát và di sản ẩm thực Creole đậm đà.',
    realityCheck:
      "Xa xôi và đắt đỏ: gần như mọi thứ đều nhập khẩu, và 'giờ đảo' áp cả vào bộ máy hành chính.",
    culture:
      "Moutya, truyền thống trống và múa sau hoàng hôn có cội nguồn từ thời nô lệ trên đảo, được gìn giữ và trình diễn với niềm tự hào. Lễ hội Creole tháng Mười lấp đầy Victoria bằng các quầy ẩm thực và sân khấu nhạc sống suốt một tuần. Tiếng Creole Seychellois — 'seselwa' — là một trong ba ngôn ngữ chính thức, mang theo đài phát thanh, những câu đùa và cả gian bếp.",
    people:
      'Thoải mái kiểu đảo và lịch sự, người Seychellois chào bất kỳ ai đi ngang tầm mắt, và khách đến nhanh chóng bị kéo vào các kế hoạch ra biển. Mỗi Chủ nhật là cá nướng tại nhà người họ hàng, và chỉ ba câu chuyện thôi mọi người đã hóa ra thân thích. Ở đảo nhỏ, tin đồn lan nhanh hơn mọi ứng dụng.',
    costOfLiving:
      'Quốc gia này đứng đầu dải chi phí là có lý do: gần như mọi thứ — xăng, thực phẩm, vật liệu xây dựng — đều đi đường biển và được định giá theo đó. Cá và trái cây từ chợ địa phương là đối trọng phải chăng, còn ăn Creole tại nhà chỉ tốn một phần nhỏ so với nhà hàng.',
    workday:
      'Du lịch chi phối phần lớn nhịp làm việc — khách sạn, nghề biển, và bộ máy công vụ phục vụ chúng — văn phòng mở cửa khoảng 8:00, tuần làm việc từ thứ Hai đến thứ Sáu. Nhịp độ dịu dàng một cách có chủ ý, và một tờ giấy tờ hay cuộc họp bị trễ chỉ nhận được cái nhún vai chứ không phải lời xin lỗi.',
    evening:
      'Tắm hoàng hôn và tiệc nướng trên bãi biển chiếm trọn buổi tối, với ẩm thực Creole — cà ri bạch tuộc (cari ourite), cá nướng, bánh mì cây — làm điểm tựa bữa tối và rum Takamaka được rót hào phóng. Victoria vắng bóng sau khi trời tối, và đời sống xã hội dời về các bếp nhà và quán bar ven biển.',
    upsides: [
      'Phần lớn đất đai được bảo tồn bằng luật, nên các lối mòn và vịnh vắng người chỉ cách phố vài phút.',
      'Tội phạm nhỏ thấp đến mức đi dạo bãi biển buổi tối vẫn là thói quen bình thường.',
      'Bãi biển granite và lối mòn rừng của các đảo trong cùng khiến cuối tuần như đến một quốc gia khác, chẳng cần bay đi đâu.',
    ],
    downsides: [
      "Xa xôi và đắt đỏ: gần như mọi thứ đều nhập khẩu, và 'giờ đảo' áp cả vào bộ máy hành chính.",
      'Mưa giông nhiệt đới và độ ẩm là chuyện quanh năm: nấm mốc, không khí mặn và muỗi trở thành việc nhà vĩnh viễn.',
      "Vòng xã hội nhỏ — ai cũng biết chuyện của ai, và người mới đến là 'tin tức' trong một thời gian dài.",
    ],
  },
  Somalia: {
    tagline:
      'Bờ biển Ấn Độ Dương bất tận, những đoàn lữ hành du mục và di sản văn hóa Somalia lâu đời.',
    realityCheck:
      'An ninh và khả năng tiếp cận dịch vụ chênh lệch rất lớn giữa các nơi; nên tham khảo hướng dẫn đi lại chính thức.',
    culture:
      'Lời nói cai quản đất nước này: một xứ sở của thi ca, nơi thơ truyền khẩu vẫn mở đầu các cuộc họp, chúc phúc đám cưới và dàn xếp mâu thuẫn rất duyên dáng. Đàn lạc đà — thuộc nhóm đông nhất thế giới — vẫn là tài khoản ngân hàng của nông thôn, và niềm tự hào về gia súc len lỏi trong lời ăn tiếng nói hằng ngày. Mùa hè diaspora về quê, và các thành phố ngập trong chi tiêu, đám cưới và tiệc tùng của người trở về.',
    people:
      'Hiếu khách thật lòng theo quy tắc du mục xưa, người Somalia mời khách ngồi, cho ăn, và nói chuyện bằng tục ngữ — một câu nói hay mang lại uy tín xã hội thật sự. Mạng lưới thị tộc và gia đình là hạ tầng xã hội hữu dụng nhất, nên lời giới thiệu quan trọng ở khắp nơi. Người ngoài hiếm gặp và được đối xử lịch sự, tò mò.',
    costOfLiving:
      'Bữa ăn ở quán trà và đồ chợ giá rất rẻ, và ví tiền di động được chấp nhận ở gần như mọi sạp, nên chi tiêu hằng ngày khá trơn tru. Nhà ở tạm ổn tại các khu an toàn hơn của thành phố lớn mang phụ phí an ninh — tường rào, bảo vệ, máy phát — đẩy giá lên đầu dải chi phí.',
    workday:
      'Các bộ ở Mogadishu giữ lịch Chủ nhật–thứ Năm khoảng 8:00–16:00, thứ Sáu là ngày nghỉ cố định, và Ramadan rút ngắn ngày còn 9:00–15:00. An ninh vẫn chi phối việc di chuyển và địa điểm gặp gỡ, nhưng nền kinh tế quán trà vẫn nhộn nhịp: việc làm ăn mở đầu bằng shaah — trà sữa ngọt có gia vị — và không bao giờ vội.',
    evening:
      'Khoảng 16:00 các quán trà lấp đầy bởi shaah, khat và chuyện chính trị, và một nền cà phê đang lớn nhanh — với các barista ngày càng nhiều phụ nữ — giữ cửa mở đến gần 23:00. Nhà hàng ở bãi biển Lido duy trì muộn nhất vào cuối tuần, cá nướng và gió biển lo phần giải trí.',
    upsides: [
      'Tiền di động gần như phổ cập trong thành phố, khiến giao dịch hằng ngày không cần tiền mặt và suôn sẻ lạ thường.',
      'Truyền thống thi ca truyền khẩu còn sống giúp các đám cưới và buổi gặp gỡ mang theo nghệ thuật trình diễn trăm năm tuổi.',
      'Grouper và tôm hùm tươi tới đĩa với giá rẻ ở các thành phố ven biển coi trọng hải sản.',
    ],
    downsides: [
      'An ninh và khả năng tiếp cận dịch vụ chênh lệch rất lớn giữa các nơi; nên tham khảo hướng dẫn đi lại chính thức.',
      'Tiền kiều hối từ diaspora — chừng một phần năm nền kinh tế, đến tay khoảng một trong năm hộ gia đình — là tuyến sống, và mọi gián đoạn dòng tiền đều đánh thẳng vào từng hộ ngay lập tức.',
      'Chuỗi cung ứng mong manh nên hàng nhập khẩu đắt hơn, xuất hiện không đều, và ai có sẵn dự trữ là được lợi.',
    ],
  },
  'South Africa': {
    tagline:
      'Núi Table hùng vĩ, thung lũng rượu vang trứ danh và muôn sắc văn hóa của quốc gia cầu vồng.',
    realityCheck:
      'Cắt điện luân phiên theo lịch và sự cảnh giác về an ninh ở đô thị đòi hỏi phải thích nghi.',
    culture:
      'Mười hai ngôn ngữ chính thức, kể cả ngôn ngữ ký hiệu từ 2023, khiến đa ngôn ngữ hằng ngày trở thành chuyện bình thường — đa số người dân chuyển ngữ qua lại mà không để ý. Thứ Bảy bóng bầu dục làm cả nước dừng lại, và một chiến thắng của Springboks mua cả tuần tâm trạng tốt. Đời sống khu phố chạy trên các nhóm WhatsApp: đón trẻ đi học, số thợ sửa ống nước, và cảnh báo an ninh — một dạng keo dán cộng đồng rất đời.',
    people:
      'Thẳng thắn, hài hước, và nhanh thu hẹp khoảng cách xã hội trong hội thoại, người Nam Phi tranh luận nồng nhiệt qua mọi quầy quẹt. Tiếng Anh đủ dùng cho gần như mọi môi trường chuyên môn và thương mại. Lời mời cuối tuần từ đồng nghiệp thường đến trong tháng đầu, và đó là mời thật.',
    costOfLiving:
      'Trong dải chi phí, danh tiếng giá tốt là có thật: bữa ăn nhà hàng, rượu vang ngon, rau củ tươi và người giúp việc chỉ tốn một phần so với giá phương Tây. Đối trọng là bảo hiểm y tế tư và dịch vụ báo động vũ trang, cùng giá xăng và điện tăng — các khoản mà hộ trung lưu ghi vào ngân sách cố định hằng tháng.',
    workday:
      'Chuẩn chung là 8:30 hoặc 9:00–17:00 với giờ nghỉ trưa thật sự, các cuộc họp bắt đầu đúng giờ, và tan đúng giờ được xem là bình thường chứ không có gì lạ. Joburg doanh nghiệp, Pretoria hành chính và Cape Town với hỗn hợp tài chính–sáng tạo chi phối tuần làm việc, còn kỳ chậm rãi dài tháng Mười Hai là một thể chế quốc gia.',
    evening:
      'Boerewors và sườn cừu nướng trên than — braai là thể chế buổi tối, kèm theo cuộc tranh luận bất tận về lúc thịt chín. Nhiều năm cắt điện dạy mọi người nấu bằng đèn gas và tính toán theo lưới điện; tình hình cúp điện nhẹ hẳn sau giữa 2025, nhưng thói quen tụ tập nướng nướng vẫn ở lại.',
    upsides: [
      'Bệnh viện tư cho chất lượng chăm sóc đẳng cấp với giá thấp hơn hẳn so với Mỹ hay châu Âu.',
      'Hai đại dương cung cấp quầy hải sản, còn chợ nông sản tươi vừa rẻ vừa thực sự tuyệt.',
      'Tiếng Anh dùng được khắp nơi ở một quốc gia nơi gần như ai cũng biết ít nhất hai ngôn ngữ.',
    ],
    downsides: [
      'Cắt điện luân phiên theo lịch và sự cảnh giác về an ninh ở đô thị đòi hỏi phải thích nghi.',
      'Phí bảo an tư nhân và bảo hiểm y tế đóng vai như một khoản tiền nhà thứ hai của các hộ khá giả.',
      'Đô thị lan rộng và giao thông công cộng mỏng khiến ô tô gần như bắt buộc ngoài vài hành lang của mỗi thành phố.',
    ],
  },
  'South Sudan': {
    tagline:
      'Sông ngòi uốn lượn, thảo nguyên mênh mông và muôn sắc văn hóa bản địa.',
    realityCheck:
      'Tình hình an ninh, dịch vụ y tế và hạ tầng bị hạn chế nghiêm trọng ở nhiều khu vực.',
    culture:
      'Gia súc là trung tâm của vũ trụ xã hội — của cải, địa vị, âm nhạc và chuyện cưới hỏi đều xoay quanh đàn bò, và những bài ca ca ngợi cả gia súc lẫn chủ nhân. Các trận đấu vật của tuổi trẻ gom cả làng vào cuối tuần ở những nơi hòa bình cho phép. Nhạc nhà thờ là trụ cột kia, với thánh lễ Chủ nhật dài, ồn ào và được yêu mến.',
    people:
      'Rộng rãi theo kiểu chăn nuôi cổ điển, chủ nhà Nam Sudan cho khách ăn trước rồi mới hỏi đến công việc hay đàn gia súc. Lời chào dài và chân thành. Nhiều năm xung đột khiến người ta dè chừng người lạ, nhưng lịch sự và hiếu khách vẫn giữ nguyên là giá trị cốt lõi.',
    costOfLiving:
      'Đồ ăn đường phố Juba và hàng chợ giá rẻ, còn sống ở làng chạy trên mức sinh tồn. Bất kỳ thứ nhập khẩu nào cũng phải trả giá của chuỗi logistics nội địa, giáp xung đột — nhà tạm ổn trong khu compound an toàn nằm ở đỉnh dải chi phí, thường kèm sẵn máy phát và bồn nước.',
    workday:
      'Nền kinh tế chính thức của Juba xoay quanh NGO, chính phủ và dầu mỏ — ngày làm 8 giờ trên giấy, nhưng thực tế bị định hình bởi các buổi họp an ninh trong compound, kiểm tra radio và giờ giới nghiêm đưa người vào nhà trước 19:00–20:00. Phần lớn sinh kế nằm ngoài tất cả những điều đó, ở chợ, ruộng đồng và mậu dịch ven đường.',
    evening:
      'Theo lệ an ninh, đêm đến sớm và ở trong nhà — trà và dê nướng trong tường compound, bóng đá trên TV khi điện cho phép. Các quầy trà ven đường bán tốt nhất lúc ranh giới ánh chiều, rồi cả thành phố lặng đi đến sáng.',
    upsides: [
      'The Sudd, một trong những vùng đất ngập nước lớn nhất thế giới, trải rộng trong nội địa với đàn chim hiếm nơi nào sánh được.',
      'Buổi tối bên bờ Nile — cá, bóng đá, hơi sông — không tốn đồng nào và là trung tâm xã hội của những tuần êm ả.',
      'Một quốc gia non trẻ với nền kinh tế chính thức tí hon khiến óc sáng kiến được chú ý rất nhanh.',
    ],
    downsides: [
      'Tình hình an ninh, dịch vụ y tế và hạ tầng bị hạn chế nghiêm trọng ở nhiều khu vực.',
      'Lũ theo mùa trong những năm ẩm cắt đứt đường suốt nhiều tháng và xáo trộn cả lịch đi lại.',
      'Nền kinh tế chạy bằng tiền mặt, và dịch vụ ngân hàng thưa thớt đến cả thủ đô.',
    ],
  },
  Sudan: {
    tagline:
      'Những làng mạc ven sông Nile, dấu tích vương quốc Kush cổ đại và di sản văn hóa lâu đời.',
    realityCheck:
      'Xung đột và tình trạng nhân đạo tạo ra rủi ro lớn; nên tham khảo hướng dẫn chính thức hiện hành.',
    culture:
      'Hiếu khách là nghệ thuật quốc gia: khách được đãi no và đưa đi tiếp với nghi thức thật lòng. Bếp Sudan chạy trên ful — món hầm đậu fava chống đỡ bữa sáng — và kisra, chiếc bánh sorghum mỏng dùng để xứng thức ăn. Nhạc thiêng Sufi và lễ hội thánh đường gánh phần lớn không khí lễ hội còn lại, và tục ngữ vẫn gánh một phần chuyện trò hằng ngày.',
    people:
      'Nổi tiếng rộng rãi một khi niềm tin đã có, chủ nhà Sudan coi sự thoải mái của khách là dự án cá nhân. Cách nói chuyện trang trọng và lịch sự với người lớn tuổi, mà với bạn bè thì thoải mái và đùa nghịch. Mạng lưới gia đình trải qua các thành phố và biên giới, và chặt chẽ ở bất cứ đâu có người định cư.',
    costOfLiving:
      'Hàng thiết yếu vẫn rẻ ở những nơi chợ còn hoạt động, và bữa sáng ful gần như không tốn gì. Khó khăn của nền kinh tế chính thức hiện ra dưới dạng khan tiền mặt, ngân hàng mỏng, và giá nhập khẩu dao động theo nguồn cung — đa số hộ giữ hàng hóa thay vì của để dành.',
    workday:
      'Tuần chính thức chạy Chủ nhật–thứ Năm, khoảng 8:00–16:00 với nghỉ trưa, và thứ Sáu–thứ Bảy để nghỉ — nhưng kể từ khi nội chiến bùng phát năm 2023, với hàng triệu người Sudan nhịp sống hằng ngày đã thành việc di dời và sinh tồn thay vì giờ hành chính. Ở những nơi việc làm còn tiếp diễn, buổi sáng gánh cả ngày, và mọi thứ dừng lại cho lễ cầu nguyện thứ Sáu.',
    evening:
      'Nơi còn bình yên, buổi tối quây quanh các bà bán trà — lò than, cốc thủy tinh jabana (cà phê gừng), ghế thấp, bàn backgammon, và những câu chuyện dài dễ chịu. Chiếc khay góc phố vẫn là mốc địa phương của khu, một truyền thống có trước chiến tranh và có vẻ sẽ sống dai hơn nó.',
    upsides: [
      'Bát ful với bánh tươi vẫn là một trong những bữa sáng rẻ tuyệt vời nhất, ở bất cứ nơi nào buổi sáng còn buôn bán.',
      'Các kim tự tháp Meroe, ở những nơi còn đi lại được, dọc trải ven sông Nile với kiến trúc cổ ở quy mô hiếm quốc gia nào sánh được.',
      'Văn hóa hiếu khách ở đây sâu và thật — làm khách của một ai đó là một bài học về sự hào phóng.',
    ],
    downsides: [
      'Xung đột và tình trạng nhân đạo tạo ra rủi ro lớn; nên tham khảo hướng dẫn chính thức hiện hành.',
      'Ngân hàng và tiền mặt bị gián đoạn nặng, nên giao dịch hằng ngày cần cả kế hoạch lẫn kiên nhẫn.',
      'Đi lại và liên lạc giữa các vùng còn mong manh, nên mọi di chuyển đòi hỏi kiểm tra từng tuyến đường.',
    ],
  },
  Tanzania: {
    tagline:
      'Phố biển đậm sắc Swahili, đô thị nhộn nhịp và những miền hoang dã dưới bóng Kilimanjaro.',
    realityCheck: 'Y tế và khả năng di chuyển chênh lệch ngoài các đô thị lớn.',
    culture:
      "Shikamoo — lời chào tôn trọng dành cho người lớn tuổi, được đáp lại bằng 'marahaba' — được dạy cho trẻ em gần như trước bất cứ điều gì khác. Khăn vải kanga ôm cả chợ lẫn thánh đường, in trên đó những câu tục ngữ được chọn để nói lên một ý. Lịch Swahili hòa trộn lễ Hồi giáo và lễ Kitô giáo ở vùng ven biển một cách tự nhiên khiến người mới ngạc nhiên, và loa thánh đường cùng hợp xướng nhà thờ chung một bức tranh âm thanh.",
    people:
      "Dịu dàng và vòng vo, người Tanzania để khoảng lặng tồn tại và coi sự thẳng thừng hơi bất lịch sự. 'Pole pole' (chậm thôi) vừa là lời khuyên, vừa là lời xin lỗi, vừa là triết lý sống. Khách nào học được vài câu chào Swahili đều được thưởng bằng nụ cười rạng rỡ.",
    costOfLiving:
      'Cơm đậu với cơm, rau chợ và xe buýt địa phương giá rất rẻ. Đỉnh dải chi phí thuộc về giải trí kiểu safari — phí vào vườn quốc gia và lodge được định cho túi tiền du khách — và nhà ở tạm ổn trên những con đường bán đảo mát mẻ của Dar es Salaam, cái cũng đòi một khoản thật sự.',
    workday:
      'Văn hóa chai cấu trúc cả ngày: nghỉ giữa sáng cho trà sữa ngọt gần như bắt buộc, văn phòng giữ khoảng 8:00–17:00, và bữa trưa dài thong thả. Lịch sự nhịp Swahili cai trị các cuộc họp, và những chiếc dalla-dalla (xe buýt nhỏ) chở công nhân — cùng sự kiên nhẫn của họ — qua thị trấn.',
    evening:
      'Buổi tối Dar es Salaam trôi về phía vỉ nướng — xiên bò mishkaki chấm pili-pili, một chipsi mayai (trứng chiên khoai tây) cho đoạn đường về — và về phía biển, nơi các ki-ốt ven biển đón gió. Đi chơi bắt đầu muộn và kết thúc bằng chuyến dalla-dalla cuối cùng về nhà.',
    upsides: [
      'Học tiếng Swahili ở đây đặc biệt đáng công — nó mở lối tới nửa Đông Phi, và dân địa phương tích cực thích dạy nó.',
      'Phà nhanh ra Zanzibar biến một khu phố cổ di sản thế giới thành chuyến đi cuối tuần.',
      'Các vườn quốc gia đường phía nam như Ruaha và Nyerere đón một phần rất nhỏ lượng khách phía bắc với giá thấp hơn.',
    ],
    downsides: [
      'Y tế và khả năng di chuyển chênh lệch ngoài các đô thị lớn.',
      'Mùa mưa lớn làm ngập một phần Dar es Salaam hằng năm, và thời gian đi làm tăng gấp đôi suốt nhiều tuần.',
      'Điện không ổn định ngoài các thành phố lớn nhất, thử thách cả sự kiên nhẫn lẫn ngân sách máy phát.',
    ],
  },
  Uganda: {
    tagline:
      'Cao nguyên xanh ngút ngàn, những hồ nước mênh mông và phố thị rộn ràng sức sống.',
    realityCheck:
      'Mùa mưa và khả năng tiếp cận y tế chênh lệch theo từng vùng.',
    culture:
      'Các thiết chế vương quốc Buganda sống giữa đời thật rõ nét — kabaka (vua) nắm giữ lòng trung thành văn hóa thực sự ở vùng trung tâm, và mạng lưới thị tộc định hình từ đám cưới đến đất đai. Tiệc tùng có luwombo — thịt hoặc đậu phụng hầm trong lá chuối — món ăn dịp lễ với nghi thức đầy đủ. Nhà thờ và thánh đường chia nhau đường chân trời, và các dàn hợp xướng tập đủ ồn để chứng minh điều đó.',
    people:
      'Nhiệt tình rực rỡ và cười dễ, người Uganda hỏi thăm gia đình bạn trong phút đầu gặp mặt và thật lòng muốn biết. Lời chào là bắt buộc — một đề nghị mà thiếu nó sẽ bị xem là xúc phạm. Khách được mời về nhà rất nhanh, và lời mời là để ăn một bữa, không phải thăm quan.',
    costOfLiving:
      'Cao nguyên xanh giữ rau củ rẻ và chợ tuyệt vời — một hộ gia đình ăn ngon với số tiền rất ít. Các ngoại ô thoải mái của Kampala nằm giữa dải, trong khi bất kỳ thứ nhập khẩu nào cũng trả cước nội địa, và đồ điện tử cùng ô tô mang thêm mức phụ phí quen thuộc của khu vực.',
    workday:
      'Kampala bắt đầu sớm và chạy khoảng 8:00–17:00, với boda boda (taxi xe máy) đưa mọi người di chuyển nhanh hơn — và rùng rợn hơn — bất kỳ kẹt xe nào. Bữa trưa là một đĩa matooke (chuối hấp) xốt đậu phụng nhanh gần văn phòng.',
    evening:
      'Rolex thống trị con đường về nhà: bánh chapati cuộn quanh trứng và rau, gấp nóng tại các sạp ven đường. Các quán bar và điểm nhạc sống của Kabalagala giữ cho cuối tuần ồn ào, nhưng các tối trong tuần thuộc về sạp rolex và chuyến boda về sớm.',
    upsides: [
      'Jinja đặt thác cuộn trên sông Nile, các câu lạc bộ chèo kayak và cuối tuần ven sông trong tầm lái ngắn từ thủ đô.',
      'Trek khỉ đột núi ở tây nam là một trong những trải nghiệm động vật hoang dã phi thường nhất thế giới — và đó là chuyến đi trong nước, không phải đi du lịch nước ngoài.',
      'Tiếng Anh dùng trong học đường, tòa án và kinh doanh, nên hòa nhập không cần vượt rào cản ngôn ngữ.',
    ],
    downsides: [
      'Mùa mưa và khả năng tiếp cận y tế chênh lệch theo từng vùng.',
      'Giao thông Kampala và khói xe máy giờ cao điểm là một thử thách sức bền — người ta chọn khu nhà dựa theo đường đi làm.',
      'Nguồn điện và nước không ổn định ngoài thủ đô khiến máy phát và bồn nước nằm trong ngân sách hộ gia đình.',
    ],
  },
  Zambia: {
    tagline:
      'Thác Victoria cuộn trắng, những lối safari xuyên Nam Luangwa và phố thị sôi động vùng Copperbelt.',
    realityCheck:
      'Khoảng cách xa, cắt điện theo mùa, và tình trạng đường sá mùa mưa ngoài các trục chính.',
    culture:
      'Giá đồng quyết định tâm trạng quốc gia — thời giá tăng là xe mới và cần cẩu xây dựng ở Lusaka, thời giá giảm là phố vắng và tranh cãi về chi tiêu công. Các tù trưởng truyền thống vẫn quản lý phần lớn đất nông thôn, và việc chuyển về quê chính thức qua thủ lĩnh không kém gì qua thị trường. Nhà thờ hiện diện rõ và nhiều âm nhạc, còn đám tang nằm trong số những cuộc tụ họp xã hội lớn nhất năm của bất kỳ ai.',
    people:
      'Bình tĩnh, lịch sự, và thong thả đến mức đặt lại kỳ vọng của khách, người Zambia coi lời nói đo đạc là một đức tính. Lời chào đi qua sức khỏe và gia đình với sự kiên nhẫn thật. Hài hước trầm lắng và thường trực, và người ngoài được rước vào đời sống compound chẳng cần nghi lễ gì.',
    costOfLiving:
      'Giá đồ chợ, xe buýt nhỏ và dịch vụ trong nhà rất rẻ. Rủi ro của dải chi phí nằm ở hàng nhập khẩu — những cú lắc của đồng kwacha hiện ra trong đồ điện tử, xăng dầu và mọi thứ đi bằng tàu — còn nhà ở tạm ổn tại Lusaka lấy mức giữa dải.',
    workday:
      'Ở Lusaka, văn phòng và các bàn làm việc ngành mỏ giữ khoảng 8:00–17:00, nhưng cả ngày xoay quanh bữa trưa: nshima, cháo ngô dẻo ăn bằng tay phải cùng ndiwo (thịt, cá hoặc rau), chia chung từ mâm sau nghi lễ rửa tay. Không ai đặt lịch họp lúc 13:00.',
    evening:
      'Bữa tối thường lại là nshima, ở nhà và bằng tay — một bữa thiếu nó hầu như không tính là ăn. Buổi tối nghiêng về bóng đá trong quán thể thao, chuyện trò trong compound, và những buổi braai cuối tuần khiến khách Nam Phi cứ ngỡ đang ở nhà.',
    upsides: [
      'Các khu cắm trại ven sông ở Hạ Zambezi đưa những cuối tuần chèo thuyền ngang đàn voi vào tầm lái dễ dàng từ thủ đô.',
      'Tiếng Anh gánh chính phủ, trường học và kinh doanh, nên thủ tục hằng ngày suôn sẻ theo chuẩn khu vực.',
      'Phố yên tĩnh và nhịp sống thật dịu dàng khiến việc ổn định cuộc sống nhẹ nhàng hơn gần như mọi nơi lân cận.',
    ],
    downsides: [
      'Khoảng cách xa, cắt điện theo mùa, và tình trạng đường sá mùa mưa ngoài các trục chính.',
      'Hàng nhập khẩu lắc lư theo đồng kwacha, nên tính toán cho bất kỳ thứ gì đi tàu cần sự linh hoạt.',
      'Y tế chuyên khoa thưa thớt — ca nghiêm trọng phải về các cơ sở tốt nhất của Lusaka hoặc sang Nam Phi.',
    ],
  },
  Zimbabwe: {
    tagline:
      'Nắng vàng trên cao nguyên, những cộng đồng hiếu khách và kỳ quan thiên nhiên hùng vĩ.',
    realityCheck: 'Điều kiện kinh tế và dịch vụ công có thể không đồng đều.',
    culture:
      "Kỹ năng quốc gia là 'kukiya-kiya' — tiếng Shona chỉ cách xoay xở, nghệ thuật sinh kế từ những gì hôm nay mang lại — và người ta đeo nó như đeo nụ cười lẫn niềm tự hào. Điêu khắc Shona tạc từ đá serpentine có trọng lượng trong các phòng tranh quốc tế, và những phím kim loại ngân vang của mbira làm nền cho các nghi lễ. Những bức tường đá Great Zimbabwe neo một bản sắc lịch sử mà người dân sẵn sàng nhắc tới.",
    people:
      'Tài ăn nói và hay đùa, người Zimbabwe thuộc hàng những người trò chuyện được đào luyện bậc nhất châu Phi — ý kiến của một người lạ về sách hay bóng đá sẽ được hỏi tới và tranh cãi. Hiếu khách ấm áp và tức thì. Niềm tự hào sâu xa, bộc lộ bằng sự hóm hỉnh chứ không phải dáng ngạo nghễ.',
    costOfLiving:
      'Câu đố song tệ nổi tiếng: đô-la Mỹ neo các mức giá lớn — tiền nhà, học phí, ô tô — trong khi ZiG lo tiền lẻ hằng ngày, và các hộ theo dõi cả hai cẩn thận. Ăn ngoài, rau củ tươi và người giúp việc nằm thấp dễ chịu trong dải; hàng nhập khẩu khan hơn và đắt hơn những gì bản đồ gợi ý.',
    workday:
      'Đa số người phải xoay xở hai việc: một công ty sở hoặc công chức đến khoảng 16:30, rồi một sạp chợ, một deal ngoại tệ hay một tuyến kombi, với thương mại chạy bằng đô-la và ngày làm chỉ kết thúc khi tiền thu về kết thúc. Khu vực phi chính thức tuyển nhiều hơn khu chính thức nhiều lần, và công chức công khai bán hàng thêm sau giờ hành chính.',
    evening:
      'Nền kinh tế buổi tối của Harare mới là nền thật — hàng rong lúc chạng vạng, khói braai trên những sân nhà cuối tuần, quán thể thao với bia Zambezi và bóng đá trên TV. Nó xã giao và dai sức hơn là hào nhoáng: nhạc ồn, đùa nhọn, và bữa tối là bất cứ thứ gì chợ còn lại.',
    upsides: [
      'Khí hậu cao nguyên của Harare — tối dài tay, mùa xuân hoa jacaranda — là một trong những khung cảnh thủ đô dễ chịu nhất châu Phi.',
      'Vùng Eastern Highlands sương mù trồng cà phê và trà cho những cuối tuần mát mẻ xanh mướt trong vài giờ lái xe.',
      'Tỷ lệ biết chữ và tiếng Anh lưu loát cao, khiến đây là một trong những nước dễ dàng làm ăn bằng hội thoại nhất khu vực.',
    ],
    downsides: [
      'Điều kiện kinh tế và dịch vụ công có thể không đồng đều.',
      'Quản tiền qua hai đồng tệ là một kỹ năng hằng ngày thực thụ — tiền tiết kiệm để đâu và nhận gì làm tiền lẻ đều quan trọng.',
      'Độ tin cậy của điện nước tùy khu phố và mùa, nên giếng khoan, bình gas và pin năng lượng mặt trời là đồ gia dụng phổ biến của tầng lớp trung lưu.',
    ],
  },
};
