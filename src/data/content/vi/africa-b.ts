import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/africa-b.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_AFRICA_B: Record<string, CountryDossierProse> = {
  Angola: {
    tagline:
      'Bờ biển Đại Tây Dương, những đô thị sôi động và cảnh quan thiên nhiên đa dạng.',
    realityCheck:
      'Tiếng Bồ Đào Nha gần như không thể thiếu khi sử dụng các dịch vụ thường ngày; chất lượng cơ sở hạ tầng khác nhau tùy vùng.',
    culture:
      'Khuôn viên nhà ở của các gia đình là trung tâm sinh hoạt suốt tuần. Sáng Chủ nhật thường dành cho nhà thờ, sau đó là những bữa trưa gia đình kéo dài đến tận buổi chiều. Trong căn bếp, funge — món bột sắn nấu đặc — và muamba de galinha, món gà hầm dầu cọ, là những món ăn cả nhà quây quần thưởng thức. Mùa Carnival kéo cả thành phố Luanda vào những cuộc diễu hành đường phố, còn kuduro — dòng nhạc dance điện tử mạnh mẽ và phóng khoáng — gần như là âm thanh không thể thiếu trong những bữa tiệc đúng nghĩa.',
    people:
      'Lời chào thường kéo dài và thân tình — một cái bắt tay có thể đi kèm động tác nắm vai và cả loạt câu hỏi thăm về gia đình. Niềm tin được xây dựng qua những bữa ăn và sự giúp đỡ lẫn nhau hơn là vài câu chuyện xã giao. Một khi đã được đón nhận vào một nhóm thân quen, bạn sẽ liên tục nhận được lời mời gặp gỡ. Ở đây, lòng hiếu khách là niềm tự hào của gia đình chứ không đơn thuần là phép lịch sự.',
    costOfLiving:
      'Nguồn thu từ dầu mỏ khiến Angola trở thành một đất nước có hai mặt bằng giá rất khác nhau: funge, cá nướng và taxi đi chung đều rẻ, trong khi hầu hết hàng nhập khẩu — từ phô mai đến đồ điện tử — đều có giá cao hơn đáng kể. Tiền thuê một căn hộ có chất lượng khá ở Luanda có thể ngốn phần lớn ngân sách của người có thu nhập trung bình khá trở lên. Dù vậy, nếu ăn uống theo cách của người địa phương, chi phí sinh hoạt hằng tuần vẫn có thể giữ ở mức thấp.',
    workday:
      'Tiếng Bồ Đào Nha chi phối môi trường làm việc, và ngày mới thường bắt đầu khá sớm. Giao thông Luanda nổi tiếng ùn tắc đến mức rời nhà trước 6 giờ sáng để tránh kẹt xe được xem là chuyện bình thường. Ngành dầu khí, ngân hàng và các tổ chức phi chính phủ là những nơi tuyển dụng phần lớn lao động văn phòng. Giờ hành chính thường kéo dài khoảng 8 giờ đến 17 giờ, nhưng chiều thứ Sáu thường kết thúc sớm hơn.',
    evening:
      'Sau khi trời tối, các musseques — những khu dân cư đông đúc trải rộng trên các sườn đồi ở Luanda — trở nên náo nhiệt. Khói từ các quầy nướng cùng tiếng nhạc kizomba và semba tràn ra từ sân nhà và loa ô tô. Gần vịnh hơn, các quán bar ven biển trên bán đảo Ilha de Luanda đông kín những gia đình đến ăn cá, uống bia Cuca và tận hưởng buổi tối đến tận sau nửa đêm.',
    upsides: [
      'Những đêm nhạc kuduro và sân khấu nhạc sống sôi động mang đến cho Luanda sức sống văn hóa vượt xa quy mô của thành phố.',
      'Cá Đại Tây Dương tươi được đưa đến các chợ trong đất liền mỗi ngày, giúp nguồn thực phẩm giàu đạm có giá phải chăng trên khắp đất nước.',
      'Những bữa trưa gia đình Chủ nhật thường kéo dài hàng giờ, và người mới cũng dễ dàng được mời tham gia mà không cần nghi thức cầu kỳ.',
    ],
    downsides: [
      'Tiếng Bồ Đào Nha gần như không thể thiếu khi sử dụng các dịch vụ thường ngày; chất lượng cơ sở hạ tầng khác nhau tùy vùng.',
      'Tỷ giá đồng kwanza biến động ảnh hưởng trực tiếp đến giá cả trong siêu thị, khiến hàng nhập khẩu có thể tăng giá bất ngờ.',
      'Nhà ở đạt tiêu chuẩn tốt và dịch vụ y tế tư nhân thuộc nhóm chi phí đắt đỏ, trái ngược với nhiều khoản chi tiêu thường ngày vốn khá rẻ.',
    ],
  },
  Botswana: {
    tagline:
      'Sự ổn định nhờ nguồn thu kim cương, đồng bằng châu thổ Okavango và vẻ tĩnh lặng bao la của sa mạc Kalahari.',
    realityCheck:
      'Khoảng cách giữa các thị trấn rất xa, nguồn nước hạn chế và nhiều dịch vụ tập trung ở Gaborone cùng Maun.',
    culture:
      "Đời sống của người Setswana được định hình bởi 'botho' — chuẩn mực ứng xử đề cao sự tôn trọng, mở đầu bằng những lời chào thong thả và có đáp lời, rồi lan tới mọi thứ, từ cuộc họp đến đám tang. Đồng tiền nước này mang tên 'pula', nghĩa là mưa — điều quý giá nhất một quốc gia khô hạn có thể mong. Dàn hợp xướng nhà thờ cùng những đám tang đông người chiếm vị trí quan trọng trong lịch sinh hoạt. Đời sống xã hội xoay quanh đám cưới, thi hợp xướng và bóng đá trên radio hơn là giải trí về đêm.",
    people:
      'Người Batswana thường điềm đạm và lịch thiệp. Sự thân tình được xây dựng qua những lời trêu đùa nhẹ nhàng hơn là kiểu bỗ bã, ồn ào. Mọi cuộc trò chuyện đều nên mở đầu bằng một lời chào tử tế; bỏ qua bước này bị xem là thiếu tôn trọng chứ không phải nhanh gọn. Người mới thường dễ được đón nhận vào các nhóm sinh hoạt nhà thờ và khu dân cư, dù để xây dựng những mối quan hệ sâu sắc hơn cần có thời gian.',
    costOfLiving:
      'Chi phí sinh hoạt hằng ngày nhìn chung khá dễ chịu: thịt ở các cửa hàng bán thịt địa phương và nông sản có giá hợp lý, còn một bữa tối tại nhà hàng tươm tất chỉ tốn một phần nhỏ so với mức giá tương đương ở châu Âu. Phần lớn hàng hóa được vận chuyển bằng xe tải từ Nam Phi, vì vậy hàng nhập khẩu thường có giá cao hơn. Nhà ở đạt tiêu chuẩn khá tại Gaborone có giá thuộc phân khúc trung bình.',
    workday:
      'Chính phủ là đơn vị tuyển dụng lớn nhất và cũng định hình nhịp làm việc chung: các văn phòng thường hoạt động từ 7:30 đến 12:45, nghỉ trưa rồi làm tiếp từ 13:45 đến 16:30; khu vực tư nhân thường theo lịch tương tự. Trung tâm thương mại của Gaborone nhanh chóng vắng vẻ khi các bộ ngành đóng cửa. Các cuộc họp thường bắt đầu bằng lời chào hỏi đúng phép, còn việc đến đúng giờ đơn giản là điều được mặc định.',
    evening:
      'Buổi tối thường xoay quanh những bữa braai — tiệc nướng ngoài trời — cùng gia đình trong sân nhà, hoặc các khu mua sắm kết hợp ăn uống. Game City, Riverwalk và Airport Junction đóng vai trò như những không gian sinh hoạt chung của thành phố, với rạp chiếu phim và quán bar thể thao. Các cửa hàng thường kết thúc hoạt động mua sắm vào khoảng 13 giờ thứ Bảy, còn Chủ nhật thực sự yên tĩnh.',
    upsides: [
      'Nền hành chính công thuộc nhóm minh bạch và ít tham nhũng nhất châu Phi, nhờ đó các thủ tục giấy tờ thường ngày tương đối suôn sẻ.',
      'Chỉ cần một bình xăng đầy là bạn đã có thể dành cuối tuần giữa thiên nhiên hoang dã; nhiều khi cả điểm ngắm cảnh rộng lớn sẽ chỉ có riêng bạn.',
      'Tiếng Anh được sử dụng trong hầu hết môi trường công sở và cơ quan nhà nước, nên việc hòa nhập về mặt ngôn ngữ khá dễ dàng.',
    ],
    downsides: [
      'Khoảng cách giữa các thị trấn rất xa, nguồn nước hạn chế và nhiều dịch vụ tập trung ở Gaborone cùng Maun.',
      'Giá hàng nhập khẩu phản ánh chi phí vận chuyển đường bộ và quy mô thị trường nhỏ, khiến những mặt hàng thiết yếu trong gia đình thường đắt hơn so với bên kia biên giới ở Nam Phi.',
      'Ngoài các lĩnh vực chính phủ, khai khoáng và bán lẻ, thị trường việc làm chính thức khá hạn chế và quy trình tuyển dụng thường chậm.',
    ],
  },
  Burundi: {
    tagline:
      'Những ngôi làng trên triền đồi, truyền thống trống hoàng gia và nhịp sống bên hồ Tanganyika.',
    realityCheck:
      'Căng thẳng chính trị, cơ sở hạ tầng còn thiếu thốn và mức thu nhập thuộc hàng thấp nhất thế giới.',
    culture:
      'Chủ nhật thường dành cho nhà thờ — các dàn hợp xướng tập luyện suốt tuần, còn tôn giáo âm thầm hiện diện trong lời chào hỏi và trách nhiệm giữa các thành viên gia đình. Những cuộc trò chuyện thường đan xen nhiều câu tục ngữ; một câu nói đúng lúc đôi khi có sức nặng hơn cả một bài diễn văn dài. Đạp xe gần như là niềm đam mê chung của cả nước, và vào cuối tuần, những con đường đồi núi đông kín các nhóm đạp xe thuộc câu lạc bộ đang tập luyện.',
    people:
      'Người Burundi thường nói năng nhỏ nhẹ và quan sát kỹ trước khi mở lòng với người lạ, nhưng một khi đã thân quen, họ đối đãi rất chân thành và rộng lượng. Lời chào thường kéo dài, đi kèm những câu hỏi thăm cặn kẽ về gia đình; nếu vội vàng bỏ qua, bạn sẽ dễ bị xem là thiếu lịch sự. Lời mời về nhà thường chỉ đến khi hai bên đã đủ thân thiết. Một khi được đón tiếp, bạn có thể sẽ được chủ nhà mời ăn đến no căng bụng.',
    costOfLiving:
      'Chi phí sinh hoạt hằng ngày thuộc hàng thấp nhất ở khu vực châu Phi lục địa: đậu, gạo, trái cây ở chợ và vé xe buýt đều rất rẻ; ngay cả một bữa thịt nướng ven đường cũng có giá thấp nếu so với mặt bằng khu vực. Ngược lại, hàng nhập khẩu như nhiên liệu, đồ điện tử và nội thất chất lượng khá thường đắt hơn đáng kể. Khi nguồn cung bị gián đoạn, người dân thường thấy kệ hàng trống trơn thay vì chỉ đơn giản là giá tăng.',
    workday:
      'Việc làm chính thức khá khan hiếm, chủ yếu tập trung ở các cơ quan nhà nước và tổ chức phi chính phủ tại Gitega cùng Bujumbura. Nhịp làm việc thường bắt đầu vào khoảng 8 giờ, xen kẽ những lượt uống trà thong thả và bữa trưa kéo dài với đậu cùng cơm. Những căng thẳng chính trị kéo dài nhiều năm vẫn âm thầm phủ bóng lên sinh hoạt thường ngày, dù môi trường công sở nhìn chung vẫn bình lặng và nghiêm túc.',
    evening:
      'Các quầy brochette nướng thịt dê và thịt bò trên than xuất hiện ở gần như mọi góc phố. Một bữa tối với thịt nướng và chai bia Primus bên hồ Tanganyika, nơi những chiếc thuyền đánh cá lập lòe ánh đèn dầu, là cách kết thúc ngày quen thuộc. Trong những dịp lễ hội, các nghệ nhân trống hoàng gia Gishora vẫn biểu diễn cùng những chiếc trống karyenda truyền thống.',
    upsides: [
      'Cà phê trồng trong nước đã tạo nên một thị trường cà phê đặc sản quy mô nhỏ, nhờ đó một ly cappuccino ngon ở Bujumbura hoặc Gitega có giá thấp hơn nhiều so với ở Nairobi.',
      'Văn hóa đạp xe phát triển thực sự, với các chuyến đi theo câu lạc bộ và những cung đường đồi núi luôn chào đón người mới.',
      'Chi phí sinh hoạt thấp đến mức một khoản thu nhập từ xa khiêm tốn cũng đủ mang lại cuộc sống khá thoải mái.',
    ],
    downsides: [
      'Căng thẳng chính trị, cơ sở hạ tầng còn thiếu thốn và mức thu nhập thuộc hàng thấp nhất thế giới.',
      'Tình trạng xếp hàng mua nhiên liệu thường xuyên tái diễn, còn các mặt hàng thiết yếu có thể khan hiếm mà không được báo trước.',
      'Muốn tiếp cận dịch vụ y tế chuyên sâu, người dân thường phải đến Nairobi hoặc Kampala nếu gặp vấn đề sức khỏe nghiêm trọng.',
    ],
  },
  Cameroon: {
    tagline:
      'Những đô thị song ngữ, cảnh quan đa dạng và đời sống văn hóa phong phú giữa các vùng miền.',
    realityCheck:
      'Tiếng Pháp và tiếng Anh là ngôn ngữ chính thức, nhưng mức độ phổ biến và khả năng sử dụng mỗi thứ tiếng khác nhau tùy vùng.',
    culture:
      'Chơi pétanque dưới những tán xoài là một nét sinh hoạt đường phố quen thuộc, với sự nghiêm túc chẳng kém gì người Pháp. Bữa cơm thường có ndolé — món hầm từ lá đắng và đậu phộng, được xem như món ăn tiêu biểu của đất nước — còn những buổi sum họp gia đình có thể kéo dài hàng giờ. Chủ nhật thường dành cho nhà thờ và bóng đá. Ở Douala, âm thanh của những buổi tối thường là tiếng guitar dồn dập của nhạc bikutsi.',
    people:
      "Ồn ào, hài hước và hào sảng khi đã qua những lời chào hỏi ban đầu, người Cameroon coi trọng nghi thức chào hỏi và những biệt danh dí dỏm. Khả năng xoay xở trong mọi hoàn cảnh — 'la débrouille' — được xem là một tài lẻ đáng quý. Chỉ cần hỏi hàng xóm cách giải quyết một việc gì đó, bạn có thể được cuốn vào cả một kế hoạch chung. Người ngoài thường dễ dàng được bắt chuyện; quá khách sáo và giữ kẽ đôi khi lại bị xem là lạnh lùng.",
    costOfLiving:
      'Taxi ghép chạy khắp Douala và Yaoundé với giá rất rẻ, còn bữa sáng ở các quầy hàng ven đường gần như chẳng đáng bao nhiêu. Hàng nhập khẩu và căn hộ tử tế tại những khu dân cư yên tĩnh có thể khá đắt, nhưng các dịch vụ và sản phẩm trong nước — từ rau củ, may đo đến sửa chữa — vẫn có giá phải chăng.',
    workday:
      'Tính song ngữ thể hiện cả trong thực tế công việc: công chức thường làm từ 7:30 đến 15:30, còn các cuộc họp có thể chuyển qua lại giữa tiếng Pháp và tiếng Anh ngay giữa câu. Doanh nghiệp tư nhân ở Douala thường làm việc khoảng 8:00–17:00. Thứ bậc trong công sở được coi trọng, và giờ nghỉ trưa dài là điều bình thường chứ không cần phải giải thích.',
    evening:
      'Soya — những xiên thịt bò nướng than ăn kèm nước chấm ớt cay nồng — là món quen thuộc sau giờ làm, thường được thưởng thức tại các quầy nướng ven đường cùng một chai bia Castel ướp lạnh. Sau đó, người ta có thể ghé các quán buvette trong khu phố để nghe nhạc makossa ở khu Akwa của Douala, hoặc xem bóng đá trên màn hình TV tại các quán bar ở Yaoundé.',
    upsides: [
      'Núi Cameroon, ngọn núi lửa cao gần 4.000 mét nhìn ra bờ biển, là điểm trekking cuối tuần hấp dẫn; bạn có thể tìm hướng dẫn viên ngay tại thị trấn.',
      'Ẩm thực vô cùng phong phú, kết hợp hương vị vùng duyên hải, rừng nhiệt đới và Sahel trong cùng một đất nước, khiến những bữa ăn tại nhà luôn có nhiều điều để khám phá.',
      'May đo, sửa chữa và các dịch vụ cá nhân có giá rất thấp, giúp những phiền toái thường ngày không trở thành gánh nặng tài chính.',
    ],
    downsides: [
      'Tiếng Pháp và tiếng Anh là ngôn ngữ chính thức, nhưng mức độ phổ biến và khả năng sử dụng mỗi thứ tiếng khác nhau tùy vùng.',
      'Bất ổn tại hai vùng Tây Bắc và Tây Nam khiến việc đi lại ở đó cần được cân nhắc và lên kế hoạch kỹ lưỡng.',
      'Những trận mưa lớn trong mùa mưa thường gây ngập các tuyến phố thấp trũng ở Douala, gây không ít bất tiện cho việc đi lại.',
    ],
  },
  'Central African Republic': {
    tagline:
      'Những cánh rừng mưa và thảo nguyên hoang dã, cùng các truyền thống bản địa lâu đời giữa một đất nước nhiều bất ổn.',
    realityCheck:
      'Xung đột vũ trang, lệnh giới nghiêm và dịch vụ công hạn chế bên ngoài Bangui; hãy tham khảo khuyến cáo du lịch chính thức mới nhất.',
    culture:
      'Tiếng Sango, ngôn ngữ chung của cả nước, kết nối cộng đồng sử dụng nhiều thứ tiếng khác nhau. Nhịp sống thường ngày hòa cùng âm thanh của những khu chợ: tiếng còi xe máy, khói than và loa phóng thanh từ nhà thờ. Với nhiều gia đình, buổi tập hát hợp xướng ở nhà thờ là một cuộc hẹn quan trọng trong tuần. Dọc sông Ubangi, những chiếc xuồng độc mộc của ngư dân vẫn đảm nhiệm việc vận chuyển mà ở nhiều nơi khác phải nhờ đến xe tải. Lòng hiếu khách ở đây không phô trương nhưng chân thành: khách được mời ăn trước, rồi mới đến chuyện trò hỏi han.',
    people:
      'Điềm đạm, lịch thiệp và dễ bật cười trước những tình huống trớ trêu, người dân vẫn giữ được sự hào sảng bất chấp những khó khăn mà đất nước phải trải qua. Việc chào hỏi thường kéo dài qua nhiều lượt thăm hỏi trước khi mọi người bắt đầu bàn chuyện chính. Người nước ngoài không thường xuyên xuất hiện, nên một gương mặt lạ ở chợ thường khơi gợi sự tò mò thân thiện hơn là thái độ thờ ơ.',
    costOfLiving:
      'Chi phí sinh hoạt hằng ngày ở Bangui thuộc hàng thấp: thực phẩm ngoài chợ, taxi ghép và dịch vụ may đo đều rất rẻ. Tuy nhiên, hàng hóa không đa dạng vì nguồn cung nhập khẩu gặp nhiều trở ngại, khiến giá cả tăng cao. Muốn có điện ổn định và một nơi ở tiện nghi, các gia đình thường phải tính thêm chi phí mua máy phát điện hoặc hệ thống điện mặt trời.',
    workday:
      'Tại Bangui, các văn phòng chính phủ và tổ chức phi chính phủ thường bắt đầu làm việc vào khoảng 8:00. Tuy nhiên, sự hiện diện của bộ máy nhà nước suy giảm nhanh khi ra khỏi thủ đô, nơi phần lớn người dân mưu sinh qua việc buôn bán ở chợ, chạy xe ôm hoặc tham gia các hoạt động của nhà thờ và tổ chức cứu trợ. Lệnh giới nghiêm toàn quốc từ nửa đêm đến 5:00 cũng ảnh hưởng đáng kể đến giờ giấc sinh hoạt buổi tối.',
    evening:
      'Các chốt kiểm soát khiến mọi người phải để ý giờ giấc, vì vậy buổi tối thường kết thúc sớm. Tuy nhiên, khi tình hình an ninh cho phép, Bangui vẫn có những buổi tối sôi động: các quán bar ngoài trời dọc sông Ubangi phục vụ bia lạnh trong tiếng nhạc coupé-décalé, còn cá capitaine nướng là món ăn quen thuộc trên bàn.',
    upsides: [
      'Những khoảng rừng thưa ở Dzanga-Sangha là nơi voi rừng và khỉ đột đã quen với sự hiện diện của con người thường xuất hiện. Chuyến đi từ Bangui khá gian nan nhưng có thể trở thành trải nghiệm khó quên.',
      'Cuộc sống dọc sông Ubangi — từ đánh cá, đi xuồng đến những quán ven sông — tạo nên nét sinh hoạt buổi tối bình dị với chi phí gần như không đáng kể.',
      'Giúp việc gia đình, thực phẩm tươi và đồ thủ công ở chợ đều có giá phù hợp với túi tiền người dân địa phương.',
    ],
    downsides: [
      'Xung đột vũ trang, lệnh giới nghiêm và dịch vụ công hạn chế bên ngoài Bangui; hãy tham khảo khuyến cáo du lịch chính thức mới nhất.',
      'Tình trạng thiếu nhiên liệu và tiền mặt thường xuyên tái diễn, buộc các gia đình phải dự trữ cả hai.',
      'Đường sá bên ngoài những tuyến giao thông chính thường lầy lội vào mùa mưa, khiến lịch trình đi lại dễ bị đảo lộn.',
    ],
  },
  Chad: {
    tagline:
      'Đất nước Sahel không giáp biển, với những miền sa mạc rộng lớn và nền văn hóa bản địa đa dạng.',
    realityCheck:
      'Nắng nóng, cơ sở hạ tầng và tình hình an ninh khác biệt đáng kể giữa các khu vực; hãy tham khảo khuyến cáo chính thức hiện hành.',
    culture:
      'Tiếng Ả Rập và tiếng Pháp cùng hiện diện trên đường phố: một cuộc mặc cả ở chợ có thể chuyển qua lại giữa hai thứ tiếng chỉ trong vài câu, bên cạnh những ngôn ngữ địa phương. Phép lịch thiệp của vùng Sahel chi phối nhiều tương tác thường ngày, từ những lời chào hỏi dài đến tục đùa vui giữa các nhóm dân tộc — một cách giao tiếp quen thuộc giúp hóa giải căng thẳng bằng những lời trêu chọc có chừng mực. Ở N’Djamena, tản bộ ven sông vào buổi chiều tối là một nếp sinh hoạt quen thuộc, khi các gia đình ra ngoài dạo chơi lúc cái nóng dịu đi.',
    people:
      'Ban đầu có vẻ kín đáo, nhưng người Chad thường trở nên cởi mở và hài hước khi đôi bên đã làm quen đúng phép. Hiếu khách không chỉ là phép lịch sự mà còn là điều người ta tự hào và sẵn lòng làm hơn cả mong đợi. Người nước ngoài không xuất hiện thường xuyên, nên họ thường được đón tiếp bằng sự lịch thiệp chân thành, có phần cổ điển.',
    costOfLiving:
      'Các thực phẩm thiết yếu trong nước — kê, gạo, chà là và thịt nướng — có giá thấp, còn quần áo may đo cũng rẻ đến mức đây là lựa chọn phổ biến. Hầu hết hàng hóa công nghiệp phải được vận chuyển bằng đường bộ từ nước ngoài, nên giá hàng nhập khẩu khá cao so với các nước trong khu vực. Nhà ở đạt tiêu chuẩn tiện nghi dành cho người nước ngoài tại N’Djamena cũng nằm ở nhóm đắt đỏ hơn.',
    workday:
      'Các văn phòng thường làm việc từ thứ Hai đến thứ Năm, 7:00–15:30, và chỉ mở cửa vào sáng thứ Sáu; giờ nghỉ giữa ngày dành chỗ cho các buổi cầu nguyện. Hoạt động buôn bán cũng điều chỉnh theo cái nóng vùng Sahel: thường từ 8:00 đến 12:30, rồi tiếp tục từ 16:00 đến 20:00. Vì thế, N’Djamena nhộn nhịp nhất vào buổi sáng và khi nắng chiều đã dịu.',
    evening:
      'Khi trời chạng vạng, những quầy trà bắt đầu đông khách: ghế nhựa, trà bạc hà ngọt được rót từ trên cao xuống và nghi thức thưởng trà thong thả qua ba lượt — ban đầu đắng, sau đó ngọt, rồi ngọt hơn nữa. Bên cạnh đó, những xiên thịt lạc đà nướng trên than cây keo tỏa khói thơm. Các quán shisha gần Đại Thánh đường Hồi giáo thường mở cửa đến khuya hơn những nơi khác.',
    upsides: [
      'Đàn voi tại Vườn quốc gia Zakouma đã phục hồi mạnh mẽ, trở thành một trong những câu chuyện thành công đáng chú ý về bảo tồn động vật hoang dã ở châu Phi. Công viên có thể đến được từ thủ đô trong một chuyến đi cuối tuần dài ngày.',
      'Việc sử dụng song song tiếng Pháp và tiếng Ả Rập trong công việc lẫn đời sống thường nhật là lợi thế mà không nhiều quốc gia có được.',
      'Thợ may, thợ kim hoàn kim loại và các dịch vụ tại chợ có giá phải chăng nhưng sở hữu tay nghề đáng nể.',
    ],
    downsides: [
      'Nắng nóng, cơ sở hạ tầng và tình hình an ninh khác biệt đáng kể giữa các khu vực; hãy tham khảo khuyến cáo chính thức hiện hành.',
      'Bụi harmattan từ sa mạc thổi đến trong nhiều tháng, phủ mờ bầu trời và bám lên khắp mọi bề mặt.',
      'Máy ATM, nguồn điện ổn định và dịch vụ y tế chuyên sâu đều tập trung chủ yếu tại thủ đô.',
    ],
  },
  Comoros: {
    tagline:
      'Quần đảo núi lửa giữa Ấn Độ Dương, ngập trong hương ngọc lan tây, vani và đinh hương.',
    realityCheck:
      'Chính trường thường xuyên biến động, giao thông giữa các đảo còn hạn chế và dịch vụ thiết yếu chủ yếu tập trung tại Moroni.',
    culture:
      "'Grand mariage' là một sự kiện trọng đại trong đời người Comoros. Đàn ông có thể dành hàng chục năm tích lũy và gây dựng địa vị để tổ chức đám cưới công khai xa hoa, qua đó đạt được danh xưng xã hội đáng kính. Sự kiện này thường có sự tham gia của cả làng. Trang phục thường ngày kín đáo mà thanh lịch; phụ nữ thường quấn những tấm khăn choàng thêu, gợi nhắc di sản văn hóa Swahili và Ả Rập của quần đảo. Đời sống làng xã vừa gắn kết vừa đậm tính nghi lễ: một ca sinh, đám cưới hay grand mariage có thể khiến cả làng chung tay chuẩn bị nhiều ngày.",
    people:
      'Sự lịch thiệp ở đây thể hiện qua những cử chỉ nhẹ nhàng — cái bắt tay khẽ, bàn tay đặt lên ngực và những cuộc trò chuyện không vội vã. Sự dè dặt ban đầu với người ngoài thường nhường chỗ cho lòng hiếu khách chân thành khi gia đình đã biết rõ bạn là ai. Xã hội khá bảo thủ, nên cách ăn mặc và chào hỏi đúng mực thường được coi trọng hơn tài ăn nói.',
    costOfLiving:
      'Cá, trái cây và các loại gia vị trồng tại đảo có giá rất rẻ, khiến cuộc sống ở các làng quê tương đối ít tốn kém. Tuy nhiên, hàng hóa vận chuyển bằng đường biển không đến đều đặn, nên thực phẩm và nhu yếu phẩm nhập khẩu thường đắt hơn, thậm chí có thể biến mất khỏi cửa hàng trong nhiều tuần. Nhà ở tiện nghi tại Moroni có giá tương đối phải chăng, dù lựa chọn không quá đa dạng.',
    workday:
      'Lịch làm việc thường được chia thành hai buổi để tránh cái nóng: văn phòng mở cửa từ sớm, nghỉ vào giữa trưa rồi hoạt động trở lại vào giữa buổi chiều. Thứ Sáu chủ yếu dành cho việc đến nhà thờ Hồi giáo, nên nhiều hoạt động khác gần như ngưng lại. Phần lớn sinh kế vẫn gắn với vani, đinh hương và ngọc lan tây — quần đảo là một trong những nguồn cung lớn nhất thế giới về tinh dầu ngọc lan tây dùng trong ngành nước hoa. Vì vậy, công việc văn phòng không phổ biến; giấy tờ hành chính thường phải tranh thủ giải quyết vào buổi sáng.',
    evening:
      'Trà ngọt, những trận bóng đá trên bất kỳ khoảng đất trống nào và các cuộc trò chuyện bên bức tường cảng, nơi thuyền dhow gỗ neo đậu lúc hoàng hôn — buổi tối ở đây thường yên ả và xoay quanh gia đình. Moroni vắng dần từ sớm, còn tiếng gọi cầu nguyện từ nhà thờ Hồi giáo thường định hình nhịp sinh hoạt buổi tối rõ hơn cả đồng hồ.',
    upsides: [
      'Vành miệng núi lửa Karthala vẫn còn hoạt động, là điểm đến cho chuyến trekking qua đêm từ thủ đô, băng qua những khu rừng mây trên sườn núi.',
      'Quần đảo đón rất ít khách du lịch, nên ngay cả một tuần sinh hoạt bình thường cũng có thể mang lại cảm giác như vừa đặt chân đến một vùng đất mới.',
      'Chi phí sinh hoạt thuộc hàng thấp nhất trong khu vực Ấn Độ Dương, còn hải sản là món ăn thường ngày chứ không phải một khoản chi xa xỉ.',
    ],
    downsides: [
      'Chính trường thường xuyên biến động, giao thông giữa các đảo còn hạn chế và dịch vụ thiết yếu chủ yếu tập trung tại Moroni.',
      'Xăng dầu, gas nấu ăn và điện đều thường xuyên thiếu hụt, khiến các gia đình phải chủ động tính toán và dự trữ.',
      'Hệ thống ngân hàng còn kém phát triển: tiền mặt gần như là phương thức thanh toán duy nhất, còn thẻ ngân hàng hầu như không được chấp nhận ngoài một số khách sạn ở Moroni.',
    ],
  },
  'Democratic Republic of the Congo': {
    tagline:
      'Đất nước rộng lớn với nền văn hóa đa dạng, những cánh rừng mưa bạt ngàn và hệ thống sông ngòi hùng vĩ.',
    realityCheck:
      'Tình hình an ninh, dịch vụ y tế và giao thông khác biệt đáng kể giữa các tỉnh; hãy tham khảo khuyến cáo chính thức hiện hành.',
    culture:
      "Kinshasa là một trong những thành phố nói tiếng Pháp đông dân nhất thế giới, và nhịp sống nơi đây sôi động tương xứng: từ đại giáo đoàn phúc âm, trào lưu thời trang đến ban nhạc đường phố với quy mô hiếm thủ đô nào sánh kịp. Tiếng Lingala là ngôn ngữ quen thuộc trên đường phố và sàn nhảy. Còn 'la Sape' — phong trào tôn vinh nghệ thuật ăn mặc thanh lịch — xem việc diện bộ vest chỉn chu như một thành tựu về phẩm giá. Ở các vùng xa thủ đô, nhịp sống chậm hơn và mang đậm bản sắc địa phương, còn sông ngòi vẫn là tuyến giao thông huyết mạch.",
    people:
      'Sự nồng hậu có phần phóng khoáng và đầy tính biểu cảm là nét dễ nhận thấy: lời chào hỏi thường có nhiều nghi thức, còn những cuộc trò chuyện luôn sôi nổi và giàu cảm xúc. Khiếu hài hước giúp mọi người vượt qua những tình huống trớ trêu trong cuộc sống. Người ngoài thường được đón tiếp bằng sự tò mò và lòng hiếu khách nhanh chóng. Niềm tin được xây dựng qua những cuộc gặp trực tiếp; các mối quan hệ chỉ duy trì qua điện thoại thường khó trở nên sâu sắc.',
    costOfLiving:
      'Đồ ăn đường phố và taxi ghép có giá rẻ, còn thực phẩm ở chợ đủ để nuôi sống một gia đình với chi phí thấp. Ngược lại, bất cứ thứ gì phải nhập khẩu — từ đồ điện tử, sản phẩm chăm sóc cá nhân chất lượng tốt đến nội thất tử tế — đều đắt hơn so với các thủ đô lân cận. Nhà ở tiện nghi tại những khu vực an ninh tốt của Kinshasa cũng thuộc nhóm đắt đỏ nhất.',
    workday:
      'Các văn phòng ở Kinshasa thường làm việc khoảng 8:00–17:00, với giờ nghỉ trưa khá dài. Tuy nhiên, khu vực kinh tế chính thức còn hạn chế: những quán ăn bình dân ven đường gọi là malewa, phục vụ các món hầm cá nấu trên bếp than, tạo việc làm cho nhiều người hơn cả một số bộ ngành. Ở miền Đông, hàng chục năm xung đột đã khiến nhịp sống thường ngày phụ thuộc vào hoạt động ở chợ, xe ôm và công tác hậu cần cứu trợ hơn là giờ giấc công sở.',
    evening:
      'Các quán nướng ven sông phục vụ cá rô phi và pondu — món hầm từ lá sắn — ăn kèm bia Primus hoặc Skol. Đêm ở Kinshasa thường kéo dài theo nhịp rumba Congo, đến mức dường như chẳng ai bận tâm nhìn đồng hồ. Các quán bar ở Matonge mở cửa đến khuya, trong khi ở miền Đông, mọi người thường kết thúc buổi tối sớm hơn và luôn phải lưu tâm đến tình hình an ninh.',
    upsides: [
      'Mạng lưới sông Congo có những tuyến tàu chở khách mà hành trình kéo dài nhiều ngày, với cuộc sống trên thuyền chẳng khác nào một ngôi làng nổi.',
      'Nghệ thuật đương đại và thời trang ở Kinshasa phát triển sôi động, vượt xa những gì người ta có thể hình dung từ mức thu nhập chung của đất nước.',
      'Đời sống cộng đồng gắn kết và lòng hiếu khách khiến một chuyến ra ngoài giải quyết việc vặt buổi chiều rất dễ kết thúc bằng một lời mời ghé thăm.',
    ],
    downsides: [
      'Tình hình an ninh, dịch vụ y tế và giao thông khác biệt đáng kể giữa các tỉnh; hãy tham khảo khuyến cáo chính thức hiện hành.',
      'Tiền mặt vẫn là phương thức thanh toán chủ yếu ở hầu hết mọi nơi; điểm chấp nhận thẻ rất ít, nên việc mang theo các mệnh giá tiền nhỏ khá quan trọng.',
      'Ngay cả những khu dân cư khá giả cũng không có điện và nước ổn định theo lịch cố định, buộc các hộ gia đình phải dự trữ nước và trang bị bộ lưu điện.',
    ],
  },
  Djibouti: {
    tagline:
      'Quốc gia cảng biển giữa miền sa mạc, nổi tiếng với những hồ muối kỳ vĩ, vùng biển có cá nhám voi và sự hiện diện quân sự quốc tế.',
    realityCheck:
      'Nắng nóng khắc nghiệt, hàng nhập khẩu đắt đỏ và ít hoạt động giải trí ngoài những chuyến lặn biển cuối tuần hay cắm trại ven bờ.',
    culture:
      'Những quy tắc hiếu khách của đời sống du mục vẫn được gìn giữ giữa lòng đô thị: lời mời uống trà hiếm khi bị từ chối, và khách luôn được mời dùng bữa trước khi bắt đầu bất cứ việc gì khác. Di sản văn hóa Afar và Issa-Somali cùng hiện diện ở thủ đô, bên cạnh những biển hiệu đường phố bằng tiếng Pháp và tiếng Ả Rập. Hoạt động của cảng biển cũng chi phối nhịp sống toàn thành phố. Lahoh — loại bánh dẹt mềm, xốp và có nhiều lỗ nhỏ — là món ăn sáng quen thuộc của nhiều gia đình.',
    people:
      'Người Djibouti sử dụng nhiều ngôn ngữ, điềm đạm và lịch thiệp với người lạ, nhưng lại thẳng thắn khi trò chuyện cùng bạn bè. Những cuộc chuyện trò bên ấm trà có thể chuyển từ tiếng Somali sang Afar rồi tiếng Pháp một cách tự nhiên, chẳng cần ai phải để ý. Khách phương xa không thường xuyên xuất hiện, nên mỗi vị khách có thể trở thành một sự kiện nho nhỏ; tuy vậy, lòng hiếu khách ở đây là chân thành chứ không phải phép xã giao.',
    costOfLiving:
      'Chi phí sinh hoạt cao so với mặt bằng khu vực, đúng với thực tế ở một thành phố phụ thuộc nhiều vào hàng nhập khẩu. Thực phẩm nhập khẩu thường có giá hướng đến nhóm khách hàng hưởng lương nước ngoài, còn tiền thuê nhà được đẩy lên bởi nhu cầu ổn định từ nhân viên cảng biển, căn cứ quân sự và các tổ chức phi chính phủ. Bù lại, cá đánh bắt trong vịnh và nông sản địa phương có giá dễ chịu hơn, còn những bữa ăn đường phố khá rẻ.',
    workday:
      'Buổi sáng mới là khoảng thời gian làm việc chính: văn phòng và ngân hàng thường hoạt động từ 7:30 đến 13:30. Buổi chiều, nhịp sống chậm hẳn khi những chuyến xe chở khat từ Ethiopia đến nơi và nhiều người dành thời gian nhai lá khat. Cuối tuần rơi vào thứ Sáu và thứ Bảy, vì vậy những thủ tục bắt đầu sau giờ ăn trưa thường khó mà giải quyết xong.',
    evening:
      'Những buổi tụ tập uống trà và nhai khat trên ghế nhựa thấp là một phần quen thuộc của đời sống buổi tối, với những cuộc tranh luận về bóng đá và chính trị kéo dài đến khuya. Khi hoàng hôn buông xuống, các gia đình tản bộ dọc đường ven biển. Bữa tối thường diễn ra muộn, với cá nướng từ vịnh Tadjoura hoặc skudahkharis — món cơm nấu cùng thịt cừu và gia vị quen thuộc trong các bữa ăn gia đình.',
    upsides: [
      'Có thể lặn ngắm san hô và sinh vật biển trong làn nước ấm quanh năm, ngay gần thủ đô.',
      'Thủ đô có quy mô nhỏ gọn, giúp việc đi lại hằng ngày chỉ mất vài phút thay vì hàng giờ; sân bay cũng nằm khá gần trung tâm.',
      'Tiếng Pháp, Ả Rập, Somali và Afar cùng hiện diện trong đời sống thường nhật, tạo nên một đô thị nhỏ nhưng thực sự đa ngôn ngữ.',
    ],
    downsides: [
      'Nắng nóng khắc nghiệt, hàng nhập khẩu đắt đỏ và ít hoạt động giải trí ngoài những chuyến lặn biển cuối tuần hay cắm trại ven bờ.',
      'Nước sinh hoạt chủ yếu được tạo ra bằng công nghệ khử mặn, có đồng hồ đo lượng tiêu thụ và giá khá cao — một khoản chi phí hằng tháng mà người mới đến thường không lường trước.',
      'Thủ tục cư trú thường kéo dài và tiến triển chậm, còn việc xin giấy phép đòi hỏi phải kiên nhẫn theo sát.',
    ],
  },
  'Equatorial Guinea': {
    tagline:
      'Những đô thị được xây dựng nhờ nguồn thu dầu mỏ, bộ máy hành chính sử dụng tiếng Tây Ban Nha và những cánh rừng mưa trên đảo Bioko.',
    realityCheck:
      'Của cải phân bổ không đồng đều, thủ tục cấp phép rườm rà, còn tiếng Tây Ban Nha và tiếng Pháp cùng xuất hiện trong hoạt động hành chính.',
    culture:
      'Truyền thống của người Fang định hình phần lớn đời sống văn hóa, trong khi người Bubi — cư dân bản địa của đảo Bioko — vẫn gìn giữ điệu múa balélé trong các lễ hội làng. Những ngày lễ Công giáo thực sự là dịp sinh hoạt cộng đồng lớn, và nhiều gia đình chia thời gian trong năm giữa căn hộ ở Malabo với nhà cửa tại quê. Ở vùng nội địa, cuối tuần thường diễn ra theo nhịp sinh hoạt chậm rãi, gắn với các nghi lễ truyền thống; đó cũng là nơi người thành phố tìm về để tạm rời xa nhịp sống đô thị.',
    people:
      'Người Guinea Xích đạo thường khá nghiêm túc, cẩn trọng và kín đáo hơn so với cư dân nhiều nước láng giềng. Họ cần thời gian để làm quen và tin tưởng người mới đến. Lòng hiếu khách thường thể hiện trong phạm vi gia đình, lặng lẽ hơn là phô trương trước đám đông. Dù giấy tờ hành chính có thể phức tạp, việc cố gắng giao tiếp bằng tiếng Tây Ban Nha thường giúp bạn nhận được thiện cảm ở mọi sạp hàng ngoài chợ.',
    costOfLiving:
      'Nguồn thu từ dầu mỏ khiến những mặt hàng nhập khẩu và dịch vụ tiện nghi có giá khá cao: thực phẩm, nhiên liệu và nhà ở tử tế tại Malabo đều đắt hơn ở Cameroon hay Gabon lân cận. Ngược lại, phương tiện đi lại trong nước và thực phẩm tại chợ có giá phải chăng hơn. Sự chênh lệch giữa hai mặt bằng chi tiêu này thể hiện rõ trong đời sống thường ngày.',
    workday:
      'Tiếng Tây Ban Nha là ngôn ngữ chính trong công việc, còn nền kinh tế chủ yếu chịu ảnh hưởng của nhà nước và các công ty dầu khí. Các cơ quan thường bắt đầu làm việc sớm, nghỉ trưa dài, và những mối quan hệ cá nhân đôi khi giúp thủ tục được giải quyết nhanh hơn các quy định chính thức. Tiền mặt vẫn phổ biến hơn thẻ ngân hàng ở hầu hết mọi nơi, còn việc xin giấy phép thường đòi hỏi rất nhiều kiên nhẫn.',
    evening:
      'Sau khi trời tối, khu Centro ở Malabo trở nên nhộn nhịp với sự góp mặt của người dân địa phương, thương nhân Cameroon và Nigeria, cùng những người nước ngoài làm việc trong ngành dầu khí. Các quán bar và câu lạc bộ ngoài trời bắt đầu đông khách. Màn hình đặt bên vỉa hè thu hút đám đông xem bóng đá, người bán chuối plantain vẫn tất bật trên phố, và buổi tối thường khép lại bên những món cá nướng cùng các cuộc trò chuyện thư thả.',
    upsides: [
      'Bộ máy hành chính sử dụng ba ngôn ngữ chính thức — tiếng Tây Ban Nha, Pháp và Bồ Đào Nha — tạo lợi thế đáng kể cho những người làm việc trong môi trường đa ngôn ngữ.',
      'Những bãi biển hình thành từ địa hình núi lửa chỉ cách thủ đô vài phút di chuyển và thường vắng khách vào các ngày trong tuần.',
      'Đảo Bioko có diện tích tương đối nhỏ, đủ để khám phá từ đầu này sang đầu kia trong một chuyến đi trong ngày.',
    ],
    downsides: [
      'Của cải phân bổ không đồng đều, thủ tục cấp phép rườm rà, còn tiếng Tây Ban Nha và tiếng Pháp cùng xuất hiện trong hoạt động hành chính.',
      'Việc làm chính thức ngoài khu vực dầu khí và cơ quan nhà nước khá khan hiếm, trong khi mức lương thường không cao.',
      'Độ ẩm luôn ở mức cao, còn trong mùa mưa, những trận mưa lớn thường trút xuống gần như mỗi buổi chiều.',
    ],
  },
  Eritrea: {
    tagline:
      'Những đại lộ Art Deco được bảo tồn ở Asmara, bờ Biển Đỏ và nền văn hóa cao nguyên đa dạng với chín ngôn ngữ.',
    realityCheck:
      'Nghĩa vụ quân sự không thời hạn, yêu cầu xin phép xuất cảnh và các hạn chế đi lại ảnh hưởng đến cả người dân lẫn du khách.',
    culture:
      'Đám cưới và các ngày lễ thánh đảm nhiệm vai trò gắn kết cộng đồng mà ở nhiều nơi khác thuộc về đời sống giải trí ban đêm. Cả khu phố cùng tham gia, và những bộ váy zuria truyền thống được lấy ra để mặc trong dịp lễ. Người theo Chính thống giáo và người Hồi giáo cùng tôn trọng lịch sinh hoạt tôn giáo của nhau, với các mùa chay và ngày lễ đan xen trong năm. Quan hệ cộng đồng rất khăng khít, ký ức về những người xung quanh cũng được gìn giữ lâu dài: nhiều người biết rõ cả ba thế hệ trong một gia đình hàng xóm.',
    people:
      'Sự lịch thiệp kín đáo là chuẩn mực trong giao tiếp: giọng nói nhẹ nhàng, lời chào thong thả và sự tôn trọng chân thành dành cho người lớn tuổi. Tục ngữ và thơ ca vẫn đóng vai trò quan trọng trong tranh luận và truyền đạt quan điểm, điều không còn phổ biến ở nhiều xã hội đô thị hiện đại. Người nước ngoài không nhiều và thường được tiếp đón bằng lòng hiếu khách theo lối truyền thống, dù mọi người nhìn chung đều giữ kín quan điểm chính trị của mình.',
    costOfLiving:
      'Chi phí sinh hoạt hằng ngày thực sự thấp: bánh mì, đậu lăng, vé xe buýt và rau củ ngoài chợ đều rất rẻ. Đổi lại, hàng hóa không có nhiều lựa chọn; kệ hàng thường thưa thớt, đồ nhập khẩu khan hiếm và tình trạng xếp hàng mua nhiên liệu thỉnh thoảng lại xảy ra. Vì vậy, các gia đình thường tranh thủ mua những gì có sẵn thay vì luôn mua sắm theo danh sách định trước.',
    workday:
      'Lịch làm việc chịu sự chi phối lớn của nhà nước: chương trình nghĩa vụ quốc gia không xác định thời hạn kết thúc khiến phần lớn người trong độ tuổi lao động phải dành một phần đáng kể cuộc đời cho công việc phục vụ nhà nước. Các văn phòng thường chia ngày làm việc thành hai buổi với giờ nghỉ trưa dài. Trong khoảng thời gian ấy, những quán cà phê mang phong cách Ý từ thời thuộc địa ở Asmara vẫn đông khách với cappuccino và bánh ngọt — một di sản từ thập niên 1930 mà thành phố vẫn trân trọng gìn giữ.',
    evening:
      'Nếp passeggiata — thói quen đi dạo thư thả vào buổi chiều tối — vẫn được duy trì ở đây. Gia đình và bạn bè tản bộ dọc đại lộ Harnet khi nắng dịu, các quán espresso phục vụ những ly macchiato cuối cùng vào khoảng 20:00, còn các quán rượu trong khu phố rót suwa (bia lúa mạch nấu tại nhà) và mies (rượu mật ong). Buổi tối thường yên ả và kết thúc sớm, phần lớn là do nếp sinh hoạt đã thành thói quen.',
    upsides: [
      'Chỉ mất vài giờ đi qua những con đường đèo quanh co để rời thủ đô cao nguyên mát mẻ và đến Massawa, thành phố cảng nóng bức ngang mực nước biển.',
      'Tội phạm đường phố tương đối hiếm, nên việc ra ngoài buổi tối nhìn chung khá yên bình và ít phải đề phòng hơn so với nhiều nơi trong khu vực.',
      'Khí hậu cao nguyên mang đến những ngày mát mẻ như mùa xuân và đêm se lạnh quanh năm, gần như không cần chi tiền cho hệ thống sưởi hay điều hòa.',
    ],
    downsides: [
      'Nghĩa vụ quân sự không thời hạn, yêu cầu xin phép xuất cảnh và các hạn chế đi lại ảnh hưởng đến cả người dân lẫn du khách.',
      'Internet thuộc hàng hạn chế nhất thế giới: tốc độ chậm, bị kiểm soát chặt chẽ và phần lớn chỉ có thể truy cập tại các quán cà phê trong thành phố.',
      'Nhiên liệu, gas nấu ăn và các mặt hàng nhập khẩu thiết yếu thường bị phân phối hạn chế hoặc phải xếp hàng chờ mua, nên các gia đình luôn phải tính chuyện dự trữ.',
    ],
  },
  Eswatini: {
    tagline:
      'Vương quốc miền núi với những nghi lễ Swazi truyền thống, các khu bảo tồn thiên nhiên và vị trí thuận tiện để sang Nam Phi.',
    realityCheck:
      'Nền kinh tế nhỏ với ít cơ hội việc làm; dịch vụ y tế còn cơ bản bên ngoài Mbabane và Manzini.',
    culture:
      'Nhà tổ truyền thống vẫn là trung tâm của đời sống cộng đồng: đất đai được phân bổ thông qua các tù trưởng, và ngay cả những gia đình sống ở thành phố cũng thường giữ một ngôi nhà tại quê để trở về dự lễ và tham gia mùa gieo trồng. Chủ nhật là ngày đi nhà thờ, với đông đảo tín đồ tham dự; các dàn hợp xướng cũng tập luyện giữa tuần đều đặn như một công việc thứ hai. Vùng Lowveld sống chủ yếu nhờ ngành mía đường, điều thể hiện rõ qua dòng xe tải chở mía và nhu cầu tuyển lao động theo mùa vụ.',
    people:
      'Người dân lịch thiệp và không thích vội vàng. Cuộc trò chuyện thường bắt đầu bằng những lượt chào hỏi đầy đủ, và những khoảng lặng dài cũng không khiến ai thấy khó xử. Người lớn tuổi được tôn trọng cả trong cách xưng hô lẫn thứ tự chỗ ngồi, còn khách mới đến thường nhanh chóng được chào đón vào sinh hoạt của khu phố. Một lời giới thiệu chân thành qua đồng nghiệp hoặc người quen ở nhà thờ có thể giúp mở ra nhiều cánh cửa.',
    costOfLiving:
      'Nguồn hàng từ Nam Phi giúp các cửa hàng tạp hóa có nhiều mặt hàng quen thuộc với mức giá tương đối phải chăng. Phương tiện công cộng trong nước cũng rẻ, dù đôi khi không nhanh chóng và thuận tiện. Nhà ở tử tế tại Mbabane và Manzini có giá ở mức trung bình, trong khi chi phí sinh hoạt ở vùng nông thôn thấp hơn đáng kể.',
    workday:
      'Hai trung tâm chính chia sẻ nhịp sống kinh tế của đất nước: Mbabane là nơi tập trung các cơ quan hành chính, còn Manzini là đầu mối thương mại. Văn phòng thường mở cửa vào khoảng 8:00, trong khi những chiếc xe buýt nhỏ khombi liên tục chạy trên tuyến đường nối hai thành phố. Trang phục công sở vẫn khá trang trọng và thứ bậc được coi trọng. Nhiều người Swazi sống ở thành thị vẫn trở về nhà tổ vào tháng 12 để dự lễ Incwala, cũng như lễ hội múa sậy Umhlanga thường diễn ra vào cuối tháng 8 hoặc tháng 9.',
    evening:
      'Mọi người thường về nhà sớm vì đường sá giữa các thị trấn vắng vẻ sau khi trời tối. Buổi tối thường dành cho bữa cơm gia đình, xem bóng đá trên TV hoặc những buổi nướng thịt cuối tuần. Tuy nhiên, khi đến mùa lễ hội truyền thống của vương quốc, cả gia đình lại trở về quê và lịch sinh hoạt thường ngày nhường chỗ cho các nghi lễ cộng đồng.',
    upsides: [
      'Tại Khu bảo tồn thiên nhiên Mlilwane, bạn có thể tự đi bộ hoặc đạp xe giữa những đàn linh dương và ngựa vằn mà không cần hướng dẫn viên — một trải nghiệm hiếm có ở những vùng đất nổi tiếng với động vật hoang dã lớn.',
      'Đất nước có diện tích nhỏ, nên bạn có thể sống ở vùng nông thôn và đi làm tại thành phố mà không phải dành cả ngày cho việc di chuyển.',
      'Tiếng Anh được sử dụng rộng rãi trong chính quyền, giáo dục và kinh doanh, giúp giảm đáng kể rào cản ngôn ngữ trong công việc và sinh hoạt.',
    ],
    downsides: [
      'Nền kinh tế nhỏ với ít cơ hội việc làm; dịch vụ y tế còn cơ bản bên ngoài Mbabane và Manzini.',
      'Phương tiện công cộng giảm nhanh về số lượng và tần suất khi rời khỏi tuyến Mbabane–Manzini, còn các hoạt động buổi tối thường phải kết thúc sớm vì thiếu phương tiện đi lại.',
      'Những đợt hạn hán định kỳ có thể làm suy giảm nguồn nước và mùa màng, kéo theo biến động giá các mặt hàng thiết yếu.',
    ],
  },
  Ethiopia: {
    tagline:
      'Những cao nguyên hùng vĩ, lịch sử lâu đời và nền ẩm thực mang bản sắc riêng.',
    realityCheck:
      'Điều kiện an ninh và sinh hoạt khác nhau đáng kể giữa các vùng; hãy kiểm tra khuyến cáo an ninh và y tế mới nhất trước khi đi.',
    culture:
      'Lịch ăn chay của Giáo hội Chính thống Ethiopia ảnh hưởng cả đến thực đơn của những nhà hàng bình dân. Vào các ngày thứ Tư, thứ Sáu và những giai đoạn dài của Mùa Chay, các món không có thịt và sản phẩm động vật thường chiếm phần lớn thực đơn. Những đoàn rước Timkat vào tháng 1 phủ kín đường phố với trang phục trắng và tiếng trống, tạo nên một ngày lễ quốc gia đậm tính cộng đồng chứ không đơn thuần là một màn trình diễn. Là quê hương của cây cà phê, Ethiopia xem hạt cà phê như một phần di sản văn hóa hơn là một mặt hàng thương mại.',
    people:
      'Người Ethiopia thường nói năng nhẹ nhàng nhưng thể hiện quan điểm khá kiên định. Khi chào hỏi, họ có thể dùng cả hai tay và khẽ chạm vai nhau; bỏ qua những lời chào hỏi ban đầu dễ bị xem là thiếu lịch sự. Niềm tự hào về lịch sử dân tộc rất sâu sắc, và những câu hỏi chân thành về quá khứ thường mở ra các cuộc trò chuyện thú vị. Khách được tiếp đón khá trang trọng lúc đầu, nhưng sự dè dặt nhanh chóng nhường chỗ cho lòng hiếu khách khi đôi bên đã thể hiện sự tôn trọng.',
    costOfLiving:
      'Ăn uống ở Ethiopia nổi tiếng là rẻ: một bữa ăn thịnh soạn để nhiều người cùng chia sẻ tại quán địa phương có thể chỉ tốn vài chục nghìn ₫, còn nước ép trái cây là món giải khát hằng ngày với giá rất dễ chịu. Điểm tốn kém nhất là tiền thuê nhà ở Addis Ababa: căn hộ tiện nghi tại những khu vực thuận tiện đi bộ thường nằm ở nhóm giá cao, trong khi hàng nhập khẩu có giá bị đẩy lên bởi tỷ giá ngoại tệ.',
    workday:
      'Thứ Bảy vẫn là buổi sáng làm việc của ngân hàng và nhiều văn phòng; Chủ nhật mới là ngày nghỉ chính. Vào thứ Sáu, giờ nghỉ trưa thường kéo dài từ 11:30 đến 13:30 để dành cho việc cầu nguyện. Giờ làm việc của cơ quan nhà nước thường là 8:30–17:30. Ethiopia sử dụng lịch riêng gồm 13 tháng, ngày mới bắt đầu từ sớm, và nghi thức buna tại văn phòng — rang cà phê rồi chậm rãi rót thành ba lượt — có thể kéo dài cả buổi chiều. Đây không phải khoảng nghỉ bị xem là lãng phí, mà là một phần được trân trọng trong sinh hoạt cộng đồng.',
    evening:
      'Buổi tối thuộc về văn hóa cà phê của Addis Ababa: từ những quầy phục vụ macchiato đến các tụ điểm nhạc jazz ở khu Kazanchis, như Fendika, nơi góp phần duy trì dòng nhạc Ethio-jazz. Những cuộc vui này thường bắt đầu sau khi các bữa trưa quây quần bên injera và wot đã kết thúc từ lâu. Về khuya, tella (rượu nấu thủ công) và tej (rượu mật ong) là những thức uống quen thuộc.',
    upsides: [
      'Quy trình xin thị thực điện tử (e-visa) tương đối thuận tiện so với nhiều nước châu Phi, giúp các chuyến thăm và công tác bớt phụ thuộc vào việc đến đại sứ quán.',
      'Khí hậu cao nguyên của thủ đô mang đến những buổi chiều ôn hòa và đêm mát mẻ quanh năm, hầu như không cần hệ thống sưởi hay điều hòa trung tâm.',
      'Ở quê hương của cà phê, bạn có thể thưởng thức một tách cà phê ngon gần như mỗi ngày với chi phí rất thấp.',
    ],
    downsides: [
      'Điều kiện an ninh và sinh hoạt khác nhau đáng kể giữa các vùng; hãy kiểm tra khuyến cáo an ninh và y tế mới nhất trước khi đi.',
      'Tình trạng khan hiếm ngoại tệ gây khó khăn cho hoạt động nhập khẩu, khiến một số mặt hàng thỉnh thoảng biến mất khỏi cửa hàng và giá cả tăng lên.',
      'Việc đến một số khu vực trong nước đòi hỏi phải chuẩn bị kỹ, kiểm tra tuyến đường và tham khảo ý kiến người địa phương thay vì tùy hứng lên đường.',
    ],
  },
  Gabon: {
    tagline:
      'Rừng mưa xích đạo bạt ngàn, những bãi biển lướt sóng bên Đại Tây Dương và nhịp sống tương đối yên bình nhờ nguồn thu từ dầu mỏ.',
    realityCheck:
      'Chi phí sinh hoạt cao so với mặt bằng khu vực, tiếng Pháp gần như không thể thiếu, và những đợt chuyển giao chính trị đã gây ra không ít xáo trộn.',
    culture:
      'Gần chín trên mười người Gabon sống ở thành thị, đưa nước này vào nhóm đô thị hóa cao nhất châu Phi. Dù vậy, phần lớn gia đình vẫn duy trì những ngôi làng trong rừng để trở về mỗi khi có lễ nghi. Bwiti, một truyền thống tâm linh bắt nguồn từ rừng, vẫn giữ vai trò quan trọng trong các nghi lễ đánh dấu những bước ngoặt lớn của đời người. Hoạt động xuất bản, điện ảnh và văn hóa quán cà phê bằng tiếng Pháp tạo cho Libreville một sắc thái nhẹ nhàng, phảng phất Paris.',
    people:
      'Người Gabon khá thoải mái nhưng vẫn giữ phép lịch thiệp kiểu Pháp. Những lời chào hỏi thường xoay quanh sức khỏe và gia đình trước khi chuyển sang công việc. Khiếu hài hước có phần khô khan, còn những buổi tối có thể kéo dài khi tình bạn đã trở nên thân thiết. Người mới đến thường dễ hòa nhập vào đời sống xã hội thành thị sau khi được giới thiệu đúng cách.',
    costOfLiving:
      'Mặt bằng giá thuộc nhóm cao trong khu vực, và chi phí sinh hoạt hằng ngày cũng phản ánh điều đó: nhà hàng ở Libreville và thực phẩm nhập khẩu có giá gần ngang châu Âu, trong khi taxi đi chung và nông sản ngoài chợ vẫn có mức giá đặc trưng châu Phi. Nhà ở tiện nghi ven biển nằm ở nhóm đắt đỏ nhất.',
    workday:
      'Nhịp làm việc chủ yếu xoay quanh khu vực nhà nước và các tập đoàn dầu khí: thường từ 8:00 đến 17:00, với giờ nghỉ trưa khá dài. Những buổi uống cà phê hay trà được xem là dịp kết nối công việc thực sự — bỏ qua chúng có thể khiến bạn mất thiện cảm nhiều hơn là tiết kiệm được vài phút. Tiếng Pháp là ngôn ngữ chủ đạo trong công việc.',
    evening:
      'Chiều xuống, Libreville thư thả dọc lối đi bộ ven biển: cá nướng, một chai Régab ướp lạnh và mặt biển Đại Tây Dương dần chìm vào bóng tối. Cuối tuần là dịp ra khơi: các gia đình đi thuyền qua cửa sông đến những bãi biển ở Pointe Denis, nơi đồ nướng và cát biển là tâm điểm của cả ngày.',
    upsides: [
      'Hệ thống vườn quốc gia chiếm khoảng một phần mười diện tích cả nước, đưa bạn đến môi trường sống của voi rừng chỉ trong một chuyến đi trong ngày từ thủ đô.',
      'Hạ tầng đô thị khá tốt so với mặt bằng khu vực: đường trục được trải nhựa, sân bay có thể sử dụng thuận tiện và các dịch vụ thiết yếu tương đối ổn định tại hai thành phố lớn.',
      'Những chuyến khám phá rừng có thể bắt đầu ngay bên ngoài thành phố — một cuối tuần đủ để đến các khu vực sinh sống của khỉ đột hoặc voi rừng mà không cần bay nội địa.',
    ],
    downsides: [
      'Chi phí sinh hoạt cao so với mặt bằng khu vực, tiếng Pháp gần như không thể thiếu, và những đợt chuyển giao chính trị đã gây ra không ít xáo trộn.',
      'Ngoài khu vực nhà nước và ngành dầu khí, thị trường việc làm chính thức khá hạn hẹp; tuyển dụng thường dựa nhiều vào các mối quan hệ.',
      'Mưa xối xả đặc trưng vùng xích đạo có thể đổ xuống bất ngờ trong phần lớn thời gian trong năm, còn nấm mốc gần như là vị khách trọ thường trực.',
    ],
  },
  Kenya: {
    tagline:
      'Những màn trình diễn ngoạn mục của thiên nhiên tại Maasai Mara, đổi mới công nghệ ở Silicon Savannah và nét duyên Swahili dọc bờ biển.',
    realityCheck:
      'Nairobi thường xuyên ùn tắc nghiêm trọng, trong khi pháp luật vẫn có những quy định bảo thủ đối với các mối quan hệ LGBTQ+.',
    culture:
      'M-Pesa, hệ thống tiền di động ra đời tại Kenya, không đơn thuần là một ứng dụng thanh toán mà gần như đã trở thành một phần thiết yếu của đời sống: từ tiền thuê nhà, học phí đến vài quả cà chua ngoài chợ đều thanh toán qua điện thoại. Nairobi là một trong số ít thủ đô trên thế giới có vườn quốc gia nằm ngay trong địa giới thành phố, và người dân xem nơi này như một khoảng thiên nhiên ngay sau nhà. Chạy đường dài cũng là phong trào cộng đồng thực thụ; sáng Chủ nhật, các cung đường mòn trong rừng đông nghịt nhóm chạy bộ và câu lạc bộ.',
    people:
      'Người Kenya cởi mở, nhanh trí và có khiếu hài hước. Họ thường chuyển qua lại giữa tiếng Anh và tiếng Swahili ngay trong một câu chuyện, và đôi khi mong người đối diện cũng theo kịp. Cách trò chuyện khá thẳng thắn nhưng luôn giữ phép lịch sự — lời chào hỏi bao giờ cũng đi trước. Khách mới đến thường nhanh chóng được đón nhận trong môi trường công sở, các câu lạc bộ chạy bộ và cộng đồng tôn giáo.',
    costOfLiving:
      'Ăn ngoài khá rẻ — một bữa tối ở nhà hàng chỉ tốn một phần nhỏ so với mức giá tương đương tại châu Âu, còn rau củ tươi ngoài chợ có giá rất phải chăng. Tiền thuê nhà tại các khu dân cư tiện nghi của Nairobi nằm ở khoảng giữa thang chi phí, trong khi đồ điện tử và ô tô nhập khẩu phải chịu thuế rất cao. Vé vào các công viên safari thường được định giá cho khách du lịch, chứ không phải cư dân địa phương.',
    workday:
      'Văn phòng ở Nairobi thường làm việc theo khung giờ khá nghiêm túc, từ 8:00 đến 17:00; riêng ngành công nghệ và các tổ chức phi chính phủ có thể kéo dài hơn. Nhưng thử thách hằng ngày thực sự là đường đi làm: những chiếc minibus matatu sặc sỡ, ồn ào len lỏi giữa dòng xe đông nghẹt, khiến quãng đường mười cây số có thể mất cả tiếng đồng hồ. Buổi sáng thường bắt đầu với trà chai và bánh mandazi mua từ xe đẩy ven đường. Bữa trưa được tranh thủ ăn nhanh để còn kịp về trước giờ cao điểm buổi tối.',
    evening:
      'Nyama choma là món ăn gắn liền với những buổi tối ở Kenya: thịt dê nướng than, ăn bằng tay, bên cạnh một chai bia Tusker và những câu chuyện mãi chưa dứt. Tối thứ Sáu thường kéo dài với các cuộc vui ở những câu lạc bộ tại Westlands; những ngày còn lại, nhiều người về nhà sớm để tránh cảnh tắc đường vào sáng hôm sau.',
    upsides: [
      'Thanh toán gần như mọi thứ bằng điện thoại — từ trái cây mua ven đường đến tiền thuê nhà — giúp loại bỏ vô số phiền toái trong các giao dịch thường ngày.',
      'Văn hóa chạy bộ phát triển mạnh, cùng các câu lạc bộ luyện tập ở độ cao lớn, biến Kenya thành một trong những nơi lý tưởng nhất thế giới để bắt đầu các môn thể thao sức bền.',
      'Vườn quốc gia nằm ngay rìa Nairobi giúp bạn có thể bắt gặp sư tử và hươu cao cổ chỉ sau một chuyến lái xe ngắn vào buổi chiều.',
    ],
    downsides: [
      'Nairobi thường xuyên ùn tắc nghiêm trọng, trong khi pháp luật vẫn có những quy định bảo thủ đối với các mối quan hệ LGBTQ+.',
      'Bạn phải hình thành những thói quen đề phòng an ninh — nhớ mã cổng, chú ý lối ra vào nhà và hạn chế sử dụng điện thoại giữa dòng xe — dù có muốn hay không.',
      'Mưa lớn theo mùa gây ngập những tuyến đường thấp trũng, biến cả những chuyến đi ngắn thành hành trình dài.',
    ],
  },
  Lesotho: {
    tagline:
      'Vương quốc trên trời, nơi những vách đá bazan sừng sững giữa miền núi cao và văn hóa cưỡi ngựa vẫn hiện diện trong đời sống thường ngày.',
    realityCheck:
      'Mùa đông khắc nghiệt, giao thông đường núi khó khăn và sự phụ thuộc lớn vào Nam Phi về cả hàng hóa lẫn việc làm.',
    culture:
      'Mùa đông đưa cả nước vào nhịp sống gắn với len và những chiếc chăn dày. Chăn Basotho là vật dụng quen thuộc hằng ngày, được người dân tự hào khoác ngoài cả vest lẫn bộ trang phục đẹp nhất khi đi lễ Chủ nhật. Famo, dòng nhạc với tiếng accordion và giọng hát khàn đặc trưng, là âm thanh quen thuộc trong đời sống giải trí ban đêm. Ở nhiều ngôi làng, các phiên xử tại khotla — nơi cộng đồng tụ họp dưới sự chủ trì của tù trưởng — vẫn giải quyết những tranh chấp thực tế. Nhà thờ Chủ nhật cũng là điểm hẹn quan trọng của cộng đồng mỗi tuần.',
    people:
      'Người Basotho có phong thái đĩnh đạc và khiếu hài hước kín đáo. Họ vẫn dành cho nhau những lời chào trang trọng, ngay cả khi mới gặp lại người quen cách đó một giờ. Lòng hiếu khách rất chân thành và không cầu kỳ: khách đến nhà thường được mời ăn uống và nghỉ lại mà chẳng cần nghi thức rườm rà. Tiếng Anh được sử dụng trong giáo dục, nên việc trò chuyện với người nước ngoài thường khá thuận lợi bằng cả tiếng Anh lẫn tiếng địa phương.',
    costOfLiving:
      'Bánh mì, bột ngô và nông sản địa phương có giá rất rẻ, còn tiền thuê nhà ở Maseru nằm khoảng giữa mặt bằng chi phí của khu vực. Tại các huyện miền núi, chi phí sinh hoạt có thể thấp đến mức gần như chỉ đủ đáp ứng những nhu cầu thiết yếu — càng ít tiện nghi, càng ít tốn kém.',
    workday:
      'Nền kinh tế chính thức tập trung đáng kể vào các nhà máy. Từ 7:00 sáng, nhiều phụ nữ đã tập trung bên ngoài các nhà máy may mặc ở Maseru, nơi họ may quần jeans cho các thương hiệu Mỹ theo những ca làm có thể kéo dài khi đơn hàng tăng cao. Phần lớn việc làm chính thức còn lại nằm trong các cơ quan chính phủ, ngân hàng và hoạt động thương mại với Nam Phi.',
    evening:
      'Đời sống buổi tối chủ yếu diễn ra tại nhà: ăn papa (bột ngô nấu thành món đặc sệt) với rau morogo, đi nhà thờ vào Chủ nhật và xem bóng đá cuối tuần. Các trung tâm thương mại và cửa hàng bán rượu ở Maseru là nơi tập trung phần lớn hoạt động giải trí về đêm. Nhiều gia đình vẫn sống dựa vào khoản tiền người thân gửi về từ công việc ở bên kia biên giới, tại Nam Phi.',
    upsides: [
      'Thác Maletsunyane gần Semonkong đổ xuống gần 200 mét, tạo thành một hẻm núi bazan mà bạn có thể đi bộ đường dài để khám phá.',
      'Tuyết rơi vào hầu hết các mùa đông — điều hiếm thấy ở châu Phi — và người dân địa phương đã xem đó là chuyện thường niên.',
      'Tiếng Anh được sử dụng trong trường học và các cơ quan chính phủ, giúp người mới đến dễ dàng thích nghi với môi trường ngôn ngữ.',
    ],
    downsides: [
      'Mùa đông khắc nghiệt, giao thông đường núi khó khăn và sự phụ thuộc lớn vào Nam Phi về cả hàng hóa lẫn việc làm.',
      'Trộm gia súc vẫn là vấn đề dai dẳng ở nông thôn và thường xuyên được đưa ra bàn luận trong các cuộc họp cộng đồng.',
      'Lesotho phải đối mặt với một trong những tỷ lệ nhiễm HIV cao nhất thế giới; tác động của dịch bệnh hiện diện rõ trong hoạt động của các phòng khám cũng như đời sống tang lễ.',
    ],
  },
  Madagascar: {
    tagline:
      'Thế giới động vật hoang dã độc đáo, cảnh quan khác biệt và bản sắc hải đảo đậm nét.',
    realityCheck:
      'Hạ tầng và dịch vụ y tế còn hạn chế ở nhiều khu vực; mùa bão có thể ảnh hưởng đáng kể đến việc đi lại.',
    culture:
      'Cơm là trung tâm của mọi bữa ăn. Madagascar thuộc nhóm những nền văn hóa gắn bó với lúa gạo nhất thế giới: các gia đình Malagasy ăn cơm trong cả ba bữa, và một bữa ăn thiếu cơm gần như không được xem là trọn vẹn. Fady, những điều kiêng kỵ theo tập quán địa phương, vẫn âm thầm chi phối nhiều hành vi thường ngày — từ khu rừng nào được vào đến ngày nào nên làm một việc nhất định. Du khách tôn trọng văn hóa bản địa thường chủ động tìm hiểu những điều này. Valiha, nhạc cụ dây từ ống tre, tạo nên một trong những âm thanh đặc trưng nhất của hòn đảo.',
    people:
      'Người Malagasy thường nói năng nhẹ nhàng và có xu hướng diễn đạt gián tiếp. Trong phép lịch sự của họ, lời từ chối thẳng thừng thường được tránh; người nghe cần tinh ý nhận ra ý nghĩa đằng sau một câu trả lời kiểu ‘có lẽ’. Nụ cười thường đến rất nhanh, và người dân vùng cao nguyên nhìn chung khá cởi mở, tò mò về khách phương xa. Dành thời gian chào hỏi và thể hiện sự kính trọng với người lớn tuổi sẽ giúp bạn dễ tạo thiện cảm hơn.',
    costOfLiving:
      'Gạo, rau củ ngoài chợ và đồ ăn vặt đường phố đều có giá rất rẻ; những chiếc xe kéo chở khách trong thủ đô cũng có mức giá phù hợp với túi tiền người dân địa phương. Hàng nhập khẩu mới là khoản khiến chi phí tăng mạnh: cước vận chuyển đường biển khiến mọi thứ từ đồ điện tử đến dầu gội đều đắt hơn so với đất liền. Nhà ở có chất lượng khá tại các khu đồi trung tâm nằm khoảng giữa thang chi phí.',
    workday:
      'Antananarivo, thường được gọi là Tana, vận hành theo nhịp riêng: văn phòng thường làm việc từ khoảng 8:00 đến 17:00, nhưng đường phố dốc, giao thông di chuyển chậm chạp và hầu hết cửa hàng đóng cửa đúng 18:00. Bữa trưa thường là cơm với laoka — món ăn kèm từ thịt hoặc rau — tại một quán hotely bình dân, nơi thường dọn hàng từ đầu giờ chiều. Nhịp sống cả thành phố gói gọn trong câu ‘mora mora’, nghĩa là cứ từ từ, chậm rãi — cho đến khi mọi thứ đột ngột trở nên vội vã.',
    evening:
      'Khi hoàng hôn buông xuống, đại lộ de l’Indépendance chuyển mình từ tuyến phố đông nghịt người đi làm thành dãy hàng ăn ven đường. Bánh gạo mofo gasy được nướng xèo xèo bên cạnh những xiên thịt bò u zebu và những ly trà đen pha ngọt. Phần lớn người dân nhanh chóng trở về nhà sau khi trời tối; cuộc sống buổi tối tiếp tục bên trong những ngôi nhà, nơi tiếng nhạc từ các loa khác nhau vang vọng qua cửa sổ.',
    upsides: [
      'Vượn cáo, bao báp và tắc kè hoa là những loài gắn liền với Madagascar, trong đó nhiều loài chỉ có thể tìm thấy trên hòn đảo này. Những chuyến đi cuối tuần có thể đưa bạn qua nhiều hệ sinh thái hoàn toàn khác biệt.',
      'Tiếng Pháp được sử dụng trong công việc, thủ tục hành chính và nhiều tình huống thường ngày, giúp người nói tiếng Pháp dễ thích nghi hơn khi mới đến.',
      'Hòn đảo có diện tích rất lớn nhưng lượng khách du lịch còn tương đối thưa, nên ngay cả những địa điểm nổi tiếng cũng thường không quá đông vào những ngày cuối tuần bình thường.',
    ],
    downsides: [
      'Hạ tầng và dịch vụ y tế còn hạn chế ở nhiều khu vực; mùa bão có thể ảnh hưởng đáng kể đến việc đi lại.',
      'Trộm cắp vặt trên đường phố ở thủ đô đòi hỏi bạn phải duy trì những thói quen đề phòng cơ bản: đeo túi phía trước, cất điện thoại và lựa chọn tuyến đường cẩn thận.',
      'Tình trạng mất điện ngoài thủ đô xảy ra thường xuyên đến mức các cửa hàng và hộ gia đình phải chủ động sắp xếp sinh hoạt để ứng phó.',
    ],
  },
  Malawi: {
    tagline:
      'Hồ Malawi mênh mông, những cao nguyên xanh mướt và nhịp sống thong thả lấy cộng đồng làm trung tâm.',
    realityCheck:
      'Dịch vụ y tế và các lựa chọn đi lại hạn chế hơn đáng kể khi ra khỏi những trung tâm đô thị.',
    culture:
      'Danh xưng ‘trái tim ấm áp của châu Phi’ được thể hiện qua những hành động rất đời thường: người lạ sẵn lòng dẫn bạn đến tận nơi cần đến, lời chào trên xe minibus thường kéo cả hành khách cùng tham gia, và khách ghé thăm làng thường được mời ăn trước khi bàn đến chuyện khác. Ở phần lớn vùng nông thôn, các tù trưởng vẫn tham gia quản lý đời sống cộng đồng song song với vai trò của nhà thờ. Những trận derby bóng đá và cuộc thi hợp xướng là các sự kiện cộng đồng lớn trong một tháng bình thường.',
    people:
      'Người Malawian hiền hòa và thường nhanh chóng đón người ngoài vào sinh hoạt của làng cũng như cộng đồng nhà thờ. Cách nói chuyện gián tiếp được xem là biểu hiện của sự lịch thiệp — bất đồng thường được diễn đạt bằng những lời lẽ mềm mỏng, có chừng mực. Lời mời dùng bữa tại nhà rất phổ biến và thường xuất phát từ thiện ý thật lòng. Nếu muốn từ chối, bạn có thể khéo léo từ chối hai lần; đến lần thứ ba, chủ nhà có thể hiểu rằng bạn thực sự không muốn nhận lời.',
    costOfLiving:
      'Nông sản ngoài chợ, vé xe buýt và cá hồ đều có giá rất rẻ; tiền thuê một căn nhà tiện nghi ở Lilongwe hoặc Blantyre nằm khoảng giữa mặt bằng chi phí khu vực. Hàng nhập khẩu đắt hơn do Malawi không giáp biển: nhiên liệu và đồ điện tử có giá cao hơn các nước láng giềng ven biển. Những món hàng vừa nhập khẩu vừa dễ vỡ thường tốn thêm chi phí vận chuyển và bảo quản.',
    workday:
      'Lilongwe trải rộng với những khu dân cư thấp tầng được đánh số, mang nhịp sống khá thong thả. Việc làm chính thức tập trung chủ yếu ở các bộ ngành và tổ chức phi chính phủ. Bữa trưa thường là nsima ăn cùng đậu hoặc cá, dùng tay để ăn. Ngày làm việc thường kết thúc vào giữa hoặc cuối buổi chiều — nhịp sinh hoạt ở đây dường như được quyết định bởi mặt trời nhiều hơn là đồng hồ.',
    evening:
      'Những quán bar trong khu dân cư, nơi có bia Chibuku và bóng đá trên TV, là điểm hẹn quen thuộc vào các tối trong tuần. Cá chambo — một loại cá rô phi đặc trưng của hồ Malawi — cũng thường được nướng ở bất cứ nơi nào có bếp than. Cuối tuần, mọi người đổ về hồ: Senga Bay và Cape Maclear đông khách đi chơi trong ngày, những thùng giữ lạnh và làn khói từ các bữa tiệc nướng.',
    upsides: [
      'Khối núi đá granite Mulanje cao tới 3.000 mét vươn lên ngay giữa đồng bằng. Đây là điểm trekking cuối tuần đầy thử thách nhưng không quá tốn kém, với các tuyến đường có nhà nghỉ dọc đường.',
      'Tiếng Anh được sử dụng trong chính quyền, tòa án và trường học, giúp người mới đến có thể xử lý các thủ tục hành chính ngay từ đầu.',
      'Sự thân thiện chân thành và cách giao tiếp cởi mở giúp người mới đến hòa nhập dễ dàng hơn so với nhiều nơi khác trong khu vực.',
    ],
    downsides: [
      'Dịch vụ y tế và các lựa chọn đi lại hạn chế hơn đáng kể khi ra khỏi những trung tâm đô thị.',
      'Do phụ thuộc vào nhiên liệu nhập khẩu, tình trạng xếp hàng mua xăng thường tái diễn mỗi khi tỷ giá hoặc nguồn cung biến động.',
      'Mưa mùa làm đường sá nông thôn bị xói lở hoặc cuốn trôi, khiến ngay cả những chuyến đi ngắn cũng có thể trở nên khó khăn.',
    ],
  },
  Mauritius: {
    tagline:
      'Đầm phá xanh ngọc, những đồi mía xanh mướt, xã hội đa văn hóa hài hòa và môi trường thuế ưu đãi.',
    realityCheck:
      'Vị trí biệt lập giữa đại dương khiến hàng nhập khẩu đắt đỏ; muốn khám phá những nơi ngoài khu nghỉ dưỡng, bạn thường cần ô tô hoặc xe máy.',
    culture:
      'Diwali, Eid, Giáng sinh, Tết Nguyên đán và Thaipoosam Cavadee đều là ngày nghỉ lễ chính thức. Lịch lễ đa tôn giáo là một trong những niềm tự hào lớn nhất của hòn đảo; hàng xóm trao nhau bánh kẹo nhân dịp lễ của các tín ngưỡng khác nhau như một điều hết sức tự nhiên. Cộng đồng Hindu chiếm đa số, tạo nên nhịp điệu tôn giáo đặc trưng hiếm thấy ở châu Phi. Tiếng Creole Mauritius là ngôn ngữ của đường phố và gian bếp, còn tiếng Pháp và tiếng Anh được sử dụng trong công việc và giấy tờ.',
    people:
      'Người Mauritius lịch thiệp, đa sắc tộc và khá dễ gần. Người mới đến thường nhanh chóng được mời tham gia những bữa tối thân mật hay chuyến đi biển. Phép lịch sự có phần trang trọng — lời chào kiểu Pháp không chỉ là hình thức mà thực sự có ý nghĩa. Hầu hết mọi người đều nói được ít nhất hai trong ba thứ tiếng Creole, Pháp và Anh, nên giao tiếp hiếm khi gặp trở ngại.',
    costOfLiving:
      'Các chợ nông sản và xe bán đồ ăn đường phố giúp giữ chi phí ăn uống ở mức thấp, trong khi thực phẩm nhập khẩu chịu phần chênh giá quen thuộc của một hòn đảo. Nhà ở tiện nghi tại những khu vực được ưa chuộng ở phía bắc nằm ở nhóm đắt nhất trong thang chi phí; điện nước và internet có giá vừa phải, đồng thời khá ổn định.',
    workday:
      'Lịch làm việc chủ yếu xoay quanh hai ngành: ngân hàng tại Port Louis và các khu nghỉ dưỡng ven biển. Ngày làm thường bắt đầu khoảng 8:00, có giờ nghỉ trưa thực sự, và trong văn phòng, tiếng Pháp, Creole cùng tiếng Anh thường xuyên đan xen ngay giữa câu. Công việc nhà nước có giờ giấc ổn định nhất, còn ngành du lịch bắt đầu ngày mới sớm nhất.',
    evening:
      'Các xe bán dholl puri vẫn đều đặn phục vụ khách vào buổi tối, còn cuối tuần là dịp tiệc nướng trên bãi biển và những điệu sega — truyền thống ca múa Creole có nguồn gốc châu Phi, với nhịp điệu đong đưa đặc trưng. Các thị trấn nghỉ dưỡng vẫn nhộn nhịp sau bữa tối; khu dân cư thường yên ắng sớm hơn để mọi người chuẩn bị cho ngày đi làm tiếp theo.',
    upsides: [
      'Ngày lễ của bốn tôn giáo khiến cả năm được điểm xuyết bằng những dịp lễ hội của nhiều cộng đồng, và mọi người đều có thể cùng tận hưởng.',
      'Đây là một trong những quốc gia an toàn nhất châu Phi trong sinh hoạt thường ngày — đi bộ buổi tối hay chạy bộ trên bãi biển là chuyện bình thường.',
      'Hòn đảo đủ nhỏ để việc đi lại giữa nhà, văn phòng và bờ biển tương đối thuận tiện, hiếm khi phải lựa chọn giữa các nơi ấy.',
    ],
    downsides: [
      'Vị trí biệt lập giữa đại dương khiến hàng nhập khẩu đắt đỏ; muốn khám phá những nơi ngoài khu nghỉ dưỡng, bạn thường cần ô tô hoặc xe máy.',
      'Mùa bão, thường từ tháng 11 đến tháng 4, có thể mang đến vài tuần thời tiết thực sự dữ dội mỗi năm và những ngày phải ở trong nhà.',
      'Cơ hội nghề nghiệp ngoài lĩnh vực tài chính, du lịch và khu vực công khá hạn chế; quy mô thị trường nhỏ khiến việc theo đuổi chuyên môn hẹp khó khăn hơn.',
    ],
  },
  Mozambique: {
    tagline:
      'Bờ biển Ấn Độ Dương dài rộng, những cộng đồng hải đảo và truyền thống âm nhạc phong phú.',
    realityCheck:
      'Tiếng Bồ Đào Nha là ngôn ngữ chính thức; giao thông và khả năng tiếp cận y tế khác nhau đáng kể tùy khu vực.',
    culture:
      'Marrabenta, dòng nhạc guitar điện mộc mạc ra đời từ thập niên 1950, vẫn khuấy động các buổi biểu diễn trực tiếp. Khiêu vũ là một phần bình thường của những tối trong tuần, chứ không cần chờ đến dịp đặc biệt. Người bán hạt điều rang là hình ảnh quen thuộc trên đường phố; hạt được rang trong những chiếc chảo làm nóng bằng cát. Vải capulana rực rỡ sắc màu phủ khắp các khu chợ. Những ngày lễ Công giáo và dịp kỷ niệm của gia đình thường chiếm vị trí quan trọng trong lịch sinh hoạt cộng đồng hơn cả ngày lễ chính thức.',
    people:
      'Người Mozambique cởi mở, giàu cảm xúc và dễ bật cười. Họ chào hỏi với sự quan tâm chân thành, đồng thời xem khách như người được cả khu phố đón tiếp. Trong những hoàn cảnh trang trọng, tiếng Bồ Đào Nha chiếm ưu thế; còn sự thân thiện ngoài đường phố có thể vượt qua mọi rào cản ngôn ngữ. Chỉ sau vài tuần quen biết, bạn có thể đã được mời đến lễ rửa tội của một người em họ hoặc dùng bữa trong căn bếp nhà hàng xóm.',
    costOfLiving:
      'Thực phẩm ngoài chợ, hải sản và vé chapa — loại minibus chở khách phổ biến — đều có giá rất rẻ. Nhà ở tiện nghi tại Maputo nằm ở nhóm cao trong thang chi phí, còn hàng nhập khẩu phải chịu thêm phí vận chuyển đường bộ và đường biển. Dù vậy, những bữa tối với tôm nướng và khung cảnh biển vẫn có giá dễ chịu đến bất ngờ.',
    workday:
      'Các cơ quan nhà nước vẫn giữ giờ làm khoảng 7:30–15:30, và cảng biển, các tổ chức phi chính phủ lẫn hoạt động buôn bán phi chính thức đều xoay quanh khung giờ ấy. Tiếng Bồ Đào Nha là ngôn ngữ của giấy tờ và công việc hành chính. Buổi sáng dành cho công việc tập trung, còn nhịp độ chậm lại vào buổi chiều nóng là một phần thường nhật, không phải ngoại lệ.',
    evening:
      'Các quán barraca dọc đại lộ Marginal nướng gà piri-piri trên than hồng. Những chiếc cốp xe mở ở khu trung tâm đôi khi được biến thành quầy bán đồ ăn, còn khu chợ ngoài trời FEIMA thu hút đông khách vào cuối tuần với hàng thủ công và món ăn địa phương. Chủ nhật là ngày braai — văn hóa tiệc nướng được tiếp nhận đầy tự hào từ nước láng giềng Nam Phi.',
    upsides: [
      'Hơn 2.000 km bờ biển Ấn Độ Dương đưa những bãi biển vắng người và các đảo ngoài khơi vào tầm những chuyến đi cuối tuần thông thường.',
      'Những buổi biểu diễn marrabenta trực tiếp và văn hóa khiêu vũ sôi động khiến các tối trong tuần ít tẻ nhạt hơn so với mặt bằng khu vực.',
      'Phố cổ Ilha de Moçambique, được UNESCO công nhận là Di sản Thế giới, là điểm đến cuối tuần khả thi, với nhiều lớp lịch sử hàng thế kỷ để khám phá bằng cách đi bộ.',
    ],
    downsides: [
      'Tiếng Bồ Đào Nha là ngôn ngữ chính thức; giao thông và khả năng tiếp cận y tế khác nhau đáng kể tùy khu vực.',
      'Mùa bão có thể mang đến những cơn bão tàn phá trong một số năm, và các khu dân cư thấp trũng thường chịu ảnh hưởng nặng nhất.',
      'Tình trạng thiếu nhiên liệu và hàng hóa có thể tái diễn khi nguồn cung hoặc tỷ giá biến động, khiến các hộ gia đình phải duy trì lượng dự trữ.',
    ],
  },
  Namibia: {
    tagline:
      'Sa mạc cổ xưa nhất thế giới, muông thú hoang dã tại Etosha và những cung đường rộng dài, vắng vẻ nhưng được tổ chức tốt.',
    realityCheck:
      'Khoảng cách giữa các địa điểm rất lớn, nguồn nước khan hiếm, và dịch vụ chủ yếu tập trung tại Windhoek cùng các thị trấn ven biển.',
    culture:
      'Đến giờ ăn trưa, người Windhoek thường xếp hàng tại các quầy kapana — thịt bò thái miếng, nướng trên than rồi chấm với nước sốt cay nồng, món ăn đường phố đặc trưng của thành phố. Di sản thuộc địa Đức không chỉ hiện diện trong kiến trúc: bánh mì, bánh ngọt và nhà thờ Lutheran vẫn còn đó, bên cạnh cộng đồng nói tiếng Oshiwambo chiếm đa số và tiếng Afrikaans dùng rộng rãi như ngôn ngữ chung. Những chiếc váy kiểu Victoria đặc trưng của phụ nữ Herero thể hiện niềm tự hào về một lịch sử mà đất nước vẫn thẳng thắn nhìn nhận và thảo luận.',
    people:
      'Người Namibia thường kín đáo cho đến khi được giới thiệu, sau đó bộc lộ khiếu hài hước khô khan và sự trung thành đáng tin cậy. Họ coi trọng cách nói năng chừng mực. Lời chào thường ngắn gọn hơn ở nhiều nơi phía bắc châu Phi, nhưng bỏ qua lời chào vẫn bị xem là bất lịch sự. Người mới đến thường hòa nhập qua những hoạt động ngoài trời như đi bộ đường dài, câu cá hay lái xe cuối tuần, hơn là qua các buổi giao thiệp trang trọng.',
    costOfLiving:
      'Thịt bò và thịt thú rừng có chất lượng tốt với giá khá phải chăng — đây vốn là vùng chăn nuôi và săn bắt nổi tiếng — trong khi phần lớn hàng hóa khác được vận chuyển bằng đường bộ hoặc đường biển từ Nam Phi, kéo theo chi phí vận tải. Tiền thuê nhà tại Windhoek nằm ở mức trung bình đến cao trong thang giá; thực phẩm trong siêu thị đắt hơn đáng kể so với bên kia biên giới.',
    workday:
      'Windhoek duy trì phong cách đúng giờ chịu ảnh hưởng từ di sản Đức: các cuộc họp bắt đầu đúng hẹn, văn phòng thường làm việc từ 8:00 đến 17:00 với một giờ nghỉ trưa thực sự, và nhân viên văn phòng đổ ra Zoo Park vào giữa ngày. Nhà nước và ngành khai khoáng chiếm phần lớn việc làm chính thức. Thành phố thường trở nên yên ắng từ chiều thứ Bảy.',
    evening:
      'Braai — tiệc nướng — là thú vui quốc dân. Các quầy nướng ven đường tỏa mùi thơm khắp trung tâm vào giờ ăn trưa, còn sân sau nhà thường đông vui vào cuối tuần. Nhiều người kết hợp bữa nướng với chuyến lái xe ngắm hoàng hôn hướng về những ngọn đồi, khi ánh sáng chuyển sang sắc vàng. Chủ nhật thường yên tĩnh có chủ ý; cửa hàng đóng cửa từ 13:00 và nhịp sinh hoạt chuẩn bị bước sang tuần mới.',
    upsides: [
      'Swakopmund mang đến những ngày cuối tuần thú vị với sự pha trộn kỳ lạ giữa gió lạnh Đại Tây Dương, tiệm bánh kiểu Đức và những cồn cát sa mạc chỉ cách khoảng một giờ lái xe vào đất liền.',
      'Thịt thú rừng và thịt bò chất lượng cao có giá tương đối dễ chịu tại các cửa hàng thịt trong thành phố.',
      'Những công viên ít đông như Waterberg Plateau cho phép đi bộ đường dài và quan sát động vật hoang dã mà không phải chen chúc hay đặt chỗ từ quá sớm.',
    ],
    downsides: [
      'Khoảng cách giữa các địa điểm rất lớn, nguồn nước khan hiếm, và dịch vụ chủ yếu tập trung tại Windhoek cùng các thị trấn ven biển.',
      'Đêm mùa đông ở vùng nội địa có thể lạnh gần mức đóng băng, trong khi phần lớn nhà cửa được thiết kế để chống nóng hơn là giữ ấm.',
      'Thị trường việc làm chính thức khá hẹp, chủ yếu xoay quanh khai khoáng, chính quyền, du lịch và nông nghiệp; các vị trí chuyên môn thường tập trung tại thủ đô.',
    ],
  },
  'Republic of the Congo': {
    tagline:
      'Những hành lang rừng mưa dọc sông Congo, từ bờ sông Brazzaville đến miền hoang dã phía bắc.',
    realityCheck:
      'Hạ tầng còn hạn chế bên ngoài Brazzaville và Pointe-Noire; tiếng Pháp gần như không thể thiếu khi sử dụng dịch vụ.',
    culture:
      'Brazzaville và Kinshasa nằm đối diện nhau qua sông Congo, tạo thành cặp thủ đô gần nhau nhất thế giới. Người dân xem việc qua sông như một chuyến đi thường ngày, dù vẫn phải lo giấy tờ và thủ tục. La Sape, văn hóa ăn mặc thanh lịch, có gốc rễ sâu tại đây: Chủ nhật là dịp diện những bộ suit được là phẳng phiu và đưa ra những lời nhận xét sắc sảo về cách ăn mặc của đối thủ. Tiếng Lingala là ngôn ngữ quen thuộc ở chợ và trên sàn nhảy.',
    people:
      'Người dân giữ phép lịch thiệp theo phong cách Pháp, với những lời chào hỏi đầy đủ và sự quan tâm thực sự đến tin tức của người đối diện. Lòng hiếu khách vừa hào phóng vừa nhanh chóng: bạn có thể được mời ngồi, mời uống và nghe một ý kiến ngay trong cùng khoảnh khắc. Ở ngoài hai thành phố lớn, người nước ngoài khá hiếm, nên một chuyến ghé thăm vùng quê thường được xem như sự kiện đáng chú ý.',
    costOfLiving:
      'Nông sản ngoài chợ và taxi đi chung có giá thấp; một bữa ăn đường phố với thịt nướng và chuối cũng khá rẻ. Hàng nhập khẩu chịu chi phí vận chuyển cao do hệ thống hậu cần còn hạn chế. Đồ điện tử có chất lượng khá, đồ vệ sinh cá nhân và nhà ở tại những khu yên tĩnh của thủ đô thường nằm ở nửa trên thang giá.',
    workday:
      'Brazzaville và Pointe-Noire có tuần làm việc khá đơn giản, từ thứ Hai đến thứ Sáu, với khoảng tám giờ mỗi ngày. Công ty dầu khí nhà nước và các bộ ngành là những nơi tuyển dụng ổn định, còn tiếng Pháp là ngôn ngữ làm việc chính. Những người buôn bán ngoài chợ, như ở nhiều nơi khác, thường làm việc lâu hơn bất kỳ ai có văn phòng riêng.',
    evening:
      'Khi trời tối, thành phố thuộc về những người bán xiên nướng — thịt bò, dê và gà nướng than dọc các dãy quán bar. Tối thứ Sáu, nhiều gia đình tụ tập tại Corniche bên sông Congo, ngồi câu cá và tận hưởng không khí ven sông. Các quầy gà và sắn ở Moungali thường phục vụ đến khuya.',
    upsides: [
      'Các khu rừng thuộc Vườn quốc gia Odzala-Kokoua mang đến cơ hội theo dấu khỉ đột trong một chuyến lái xe dài từ Brazzaville.',
      'Chuyến phà sang Kinshasa biến hành trình qua lại giữa hai thủ đô thành một trải nghiệm cuối tuần đặc biệt.',
      'Đời sống gắn với dòng sông — từ những trại câu cá, buổi tối bên bờ sông đến các chuyến đi thuyền phục vụ việc thường ngày — tạo nên nét sinh hoạt đô thị độc đáo cho thủ đô.',
    ],
    downsides: [
      'Hạ tầng còn hạn chế bên ngoài Brazzaville và Pointe-Noire; tiếng Pháp gần như không thể thiếu khi sử dụng dịch vụ.',
      'Trong mùa mưa, những trận mưa xối xả vùng xích đạo thường xuất hiện vào buổi chiều, còn các tuyến phố thấp trũng thoát nước chậm.',
      'Thanh toán bằng thẻ gần như chưa phổ biến — tiền mặt và tiền di động vẫn được dùng cho hầu hết giao dịch, nên cần tính toán trước việc rút tiền.',
    ],
  },
  Rwanda: {
    tagline:
      'Những ngọn đồi xanh mướt, đường phố sạch sẽ và thủ đô phát triển nhanh chóng.',
    realityCheck:
      'Dịch vụ tập trung chủ yếu tại Kigali; biết tiếng địa phương sẽ hữu ích khi sống bên ngoài thành phố.',
    culture:
      'Văn hóa quán cà phê ở Kigali đã âm thầm vươn lên thành một trong những điểm nổi bật của Đông Phi, nhờ chính những hạt cà phê specialty chất lượng cao được trồng trong nước. Trong các đám cưới, khách dự lễ khoác umushanana — trang phục trang trọng bằng vải phủ mềm, điểm viền lụa — khiến buổi lễ trở thành một màn trình diễn màu sắc hài hòa. Ra ngoài thủ đô, đời sống trên những triền đồi xoay quanh canh tác hợp tác và lịch sinh hoạt của nhà thờ; không khí sáng Chủ nhật có thể nhận ra ngay từ bất kỳ con đường nào.',
    people:
      'Thoạt đầu, người Rwanda có vẻ điềm tĩnh và kín đáo. Nhưng sau khi được giới thiệu, họ thường thể hiện sự ấm áp chân thành, không phô trương. Lời chào rất quan trọng, và khả năng lắng nghe được coi trọng hơn việc nói lớn hay nói nhiều. Đời sống xã hội chủ yếu xoay quanh gia đình và hàng xóm, thay vì các quán bar. Chỉ cần biết vài câu Kinyarwanda cũng đủ khiến người dân vui vẻ và bất ngờ.',
    costOfLiving:
      'Chi phí sinh hoạt cao hơn phần lớn các nước láng giềng, đặc biệt do tiền thuê nhà tại Kigali. Những căn nhà tiện nghi ở các khu đồi trung tâm thuộc nhóm đắt đỏ nhất Đông Phi. Tuy nhiên, nông sản ngoài chợ, xe ôm moto và đồ ăn địa phương vẫn có giá phải chăng. Bí quyết là cân đối khoản thuê nhà lớn rồi tiết kiệm trong những chi tiêu hằng ngày.',
    workday:
      'Kigali vận hành dựa trên trật tự: văn phòng thường làm việc khoảng 8:00–17:00, xe moto-taxi yêu cầu cả tài xế lẫn hành khách đội mũ bảo hiểm, và đường phố được giữ sạch nhờ lệnh cấm túi nhựa được thực thi nghiêm túc. Thứ Bảy cuối cùng mỗi tháng dành cho umuganda — hoạt động lao động cộng đồng bắt buộc từ 8:00 đến 11:00. Các cửa hàng đóng cửa, giao thông giảm hẳn, và cả khu phố cùng quét dọn, đào đất hoặc trồng cây.',
    evening:
      'Buổi tối ở Kigali nhẹ nhàng và kết thúc sớm hơn so với nhiều thủ đô khác: vài xiên nướng và một chai Mutzig lạnh tại quán trong khu phố, một chuyến đi bộ thong thả về nhà, rồi xem bóng đá trên TV quán bar. Trật tự nổi tiếng của thành phố cũng hiện diện trong đời sống ban đêm — đường phố vẫn thuận tiện cho người đi bộ, taxi tạo cảm giác an toàn và các quán thường đóng cửa sớm.',
    upsides: [
      'Những chuyến trekking ngắm khỉ đột tại Vườn quốc gia Núi lửa và các bãi biển bên hồ Kivu đều là lựa chọn thực tế cho kỳ nghỉ cuối tuần từ thủ đô.',
      'Cà phê specialty có giá gần với giá tại nguồn, cùng những quán cà phê chất lượng và các chuyến tham quan trạm sơ chế, rửa hạt để tìm hiểu quy trình.',
      'Các hệ thống hành chính như thị thực điện tử (e-visa), đăng ký và thanh toán hoạt động hiệu quả đáng ngạc nhiên so với mặt bằng khu vực.',
    ],
    downsides: [
      'Dịch vụ tập trung chủ yếu tại Kigali; biết tiếng địa phương sẽ hữu ích khi sống bên ngoài thành phố.',
      'Giá nhà thuộc nhóm cao nhất khu vực, nên cần tính toán thực tế khoản thuê nhà trước khi chuyển đến.',
      'Sự nghiêm ngặt giúp thành phố sạch sẽ cũng áp dụng cho nhiều quy định khác, từ xử lý rác đến giấy tờ hành chính, và các quy định này được thực thi chặt chẽ.',
    ],
  },
  'Sao Tome and Principe': {
    tagline:
      'Quốc đảo xích đạo gồm hai hòn đảo, thơm mùi ca cao, với đỉnh núi phủ rừng và những vịnh cát đen yên bình.',
    realityCheck:
      'Chuyến bay hạn chế, hàng nhập khẩu đắt đỏ và dịch vụ chậm; tiếng Bồ Đào Nha là ngôn ngữ làm việc chính.',
    culture:
      'Những đồn điền roça — các trang trại ca cao thời thuộc địa — vẫn định hình đời sống nông thôn. Dinh thự của chủ đồn điền nay trở thành làng mạc, còn những hàng cây rợp bóng góp phần vào sự hồi sinh của ngành ca cao thượng hạng. Tchiloli, loại hình sân khấu nghi lễ của đảo, tái hiện một bi kịch thời Trung cổ của Bồ Đào Nha bằng trang phục cầu kỳ, kéo dài hàng giờ và thu hút cả khu phố đến xem. Ngày lễ nhà thờ cũng trở thành hội làng, với ban nhạc và những bếp nướng đỏ lửa đến tận đêm.',
    people:
      'Người dân thong thả và thân thiện; khi đến nơi, người Santomean thường chào hỏi tất cả mọi người trong phòng và đón khách như người nhà. Tiếng Creole địa phương hòa quyện với tiếng Bồ Đào Nha trong các cuộc trò chuyện. Nhịp sống đảo chậm rãi nhưng dễ chịu — nếu có trễ hẹn, người ta sẽ xin lỗi, pha một câu đùa, rồi cuối cùng vẫn làm xong việc.',
    costOfLiving:
      'Cá, trái cây, bánh mì và ca cao địa phương có giá rất phải chăng; chợ hằng ngày cũng khá rẻ. Hàng nhập khẩu phải chịu cả phí vận chuyển lẫn thời gian chờ đợi, nên một lọ thực phẩm từ châu Âu có thể đắt gấp ba lần giá ở lục địa. Vì vậy, phần lớn gia đình ưu tiên hàng địa phương và chỉ nhập những thứ thật cần thiết.',
    workday:
      "Mọi việc đều diễn ra theo nhịp 'leve-leve' — cứ từ từ, nhẹ nhàng — tại thủ đô, nơi các cuộc họp thường bắt đầu muộn, cửa hàng có thể đóng cửa bất chợt và giờ hành chính kết thúc trước khi cơn mưa chiều kéo đến. Tuần làm việc chính thức từ thứ Hai đến thứ Sáu; mùa ca cao, cà phê và mẻ cá buổi sáng mới thực sự quyết định nhịp sống còn lại.",
    evening:
      'Khi chiều buông, người dân tụ tập dọc Marginal, đại lộ ven biển, ăn cá nướng và uống bia trong lúc những chiếc xuồng đánh cá cập bờ. Thứ Sáu và thứ Bảy là lúc tuần lễ sôi động nhất, với nhạc sống và những bữa tối kéo dài. Các tối trong tuần vẫn mang không khí Creole thân mật, thư thả và thường kết thúc sớm.',
    upsides: [
      'Pico Cão Grande, khối đá núi lửa nhọn như cây kim, sừng sững trên những tuyến đường trekking xuyên rừng ở phía nam đảo São Tomé.',
      'Hai hòn đảo chính cùng vài đảo nhỏ sở hữu những bãi cát đen gần như vắng bóng người, hầu như không có đám đông.',
      'Có thể đi bộ khám phá thủ đô từ đầu này đến đầu kia trong một buổi chiều, và gần như con phố nào cũng thấp thoáng biển.',
    ],
    downsides: [
      'Chuyến bay hạn chế, hàng nhập khẩu đắt đỏ và dịch vụ chậm; tiếng Bồ Đào Nha là ngôn ngữ làm việc chính.',
      'Đường nông thôn biến thành bùn đỏ trong mùa mưa, khiến thời gian di chuyển có thể tăng gấp đôi suốt nhiều tháng.',
      'Dịch vụ ngân hàng còn hạn chế, việc thanh toán bằng thẻ không phổ biến; quản lý tiền mặt vẫn là việc phải tính toán hằng tuần.',
    ],
  },
  Seychelles: {
    tagline:
      'Thiên đường giữa những đảo đá granite, với rùa khổng lồ, ẩm thực Creole và tinh thần bảo tồn thiên nhiên nghiêm túc.',
    realityCheck:
      "Xa xôi và đắt đỏ: gần như mọi thứ đều phải nhập khẩu, còn 'giờ đảo' cũng ảnh hưởng đến công việc hành chính.",
    culture:
      "Moutya, điệu trống và múa thường diễn ra sau khi trời tối, bắt nguồn từ quá khứ nô lệ trên đảo, nay được gìn giữ và trình diễn đầy tự hào. Lễ hội Creole vào tháng Mười biến Victoria thành một không gian sôi động với quầy ẩm thực và sân khấu biểu diễn suốt một tuần. Tiếng Creole Seychelles — 'seselwa' — là một trong ba ngôn ngữ chính thức, hiện diện trên sóng phát thanh, trong những câu đùa và cả gian bếp gia đình.",
    people:
      'Người Seychelles thân thiện, lịch thiệp và có nhịp sống thư thả. Họ thường chào hỏi những người gặp trên đường, còn khách mới đến dễ dàng được rủ tham gia các chuyến đi biển. Chủ nhật thường là dịp tụ họp tại nhà họ hàng, với cá nướng và những câu chuyện gia đình — chỉ vài câu trò chuyện là có thể phát hiện mọi người quen biết nhau qua nhiều mối quan hệ. Ở đảo nhỏ, tin tức lan nhanh hơn bất kỳ ứng dụng nào.',
    costOfLiving:
      'Chi phí sinh hoạt thuộc nhóm cao nhất là có lý do: gần như mọi thứ — từ nhiên liệu, thực phẩm đến vật liệu xây dựng — đều được vận chuyển bằng đường biển và định giá tương ứng. Cá và trái cây mua ở chợ địa phương là lựa chọn tiết kiệm hơn; tự nấu các món Creole tại nhà chỉ tốn một phần nhỏ so với ăn ở nhà hàng.',
    workday:
      'Du lịch định hình phần lớn lịch làm việc — từ khách sạn, các ngành nghề hàng hải đến dịch vụ công hỗ trợ chúng. Văn phòng thường mở cửa khoảng 8:00, tuần làm việc từ thứ Hai đến thứ Sáu. Nhịp độ chậm rãi là điều được chấp nhận; một hồ sơ hay cuộc họp trễ thường chỉ nhận lại cái nhún vai thay vì lời xin lỗi.',
    evening:
      'Bơi lúc hoàng hôn và tiệc nướng trên bãi biển là những hoạt động quen thuộc buổi tối. Bữa ăn thường có các món Creole như cà ri bạch tuộc (cari ourite), cá nướng và bánh mì từ quả sa kê, cùng rượu rum Takamaka được rót khá hào phóng. Sau khi trời tối, Victoria dần vắng người; các cuộc gặp gỡ chuyển về bếp nhà và quán bar ven biển.',
    upsides: [
      'Phần lớn diện tích đất được bảo vệ theo quy định pháp luật, nên các điểm bắt đầu đường mòn và vịnh biển vắng người thường chỉ cách thị trấn vài phút.',
      'Tội phạm vặt tương đối thấp, đến mức đi dạo trên bãi biển vào buổi tối vẫn là thói quen bình thường.',
      'Những bãi biển đá granite và đường mòn xuyên rừng trên các đảo gần nhau khiến chuyến đi cuối tuần có cảm giác như đến một đất nước khác, mà không cần lên máy bay.',
    ],
    downsides: [
      "Xa xôi và đắt đỏ: gần như mọi thứ đều phải nhập khẩu, còn 'giờ đảo' cũng ảnh hưởng đến công việc hành chính.",
      'Mưa nhiệt đới và độ ẩm hiện diện quanh năm; nấm mốc, hơi muối biển và muỗi là những vấn đề thường trực trong việc chăm sóc nhà cửa.',
      'Vòng quan hệ xã hội nhỏ — ai cũng biết chuyện của ai, và người mới đến có thể trở thành đề tài được chú ý trong thời gian dài.',
    ],
  },
  Somalia: {
    tagline:
      'Bờ biển Ấn Độ Dương trải dài cùng những truyền thống văn hóa Somalia sâu đậm.',
    realityCheck:
      'Tình hình an ninh và khả năng tiếp cận dịch vụ khác biệt rất lớn giữa các khu vực; hãy tham khảo hướng dẫn đi lại chính thức.',
    culture:
      'Lời nói có sức nặng đặc biệt ở đất nước này: Somalia là xứ sở của những thi sĩ, nơi thơ truyền khẩu vẫn mở đầu các cuộc họp, chúc phúc cho đám cưới và giúp dàn xếp bất đồng bằng những câu từ tài tình. Đàn lạc đà — thuộc hàng đông nhất thế giới — vẫn là tài sản tích lũy của nhiều gia đình nông thôn, và niềm tự hào về gia súc thấm vào lời ăn tiếng nói hằng ngày. Mùa hè, cộng đồng người Somalia ở nước ngoài trở về quê, mang theo chi tiêu, đám cưới và những cuộc vui khiến thành phố nhộn nhịp hơn.',
    people:
      'Người Somalia hiếu khách theo truyền thống du mục lâu đời: họ mời khách ngồi, dọn thức ăn và trò chuyện bằng những câu tục ngữ. Một lời nói được trau chuốt khéo léo có thể đem lại uy tín xã hội thực sự. Mạng lưới thị tộc và gia đình là nền tảng quan trọng của đời sống cộng đồng, vì thế lời giới thiệu từ người quen có giá trị ở khắp nơi. Người ngoài không thường xuyên xuất hiện, nên thường được đón tiếp với sự lịch thiệp và tò mò.',
    costOfLiving:
      'Bữa ăn tại quán trà và các mặt hàng thiết yếu ở chợ có giá rất thấp. Ví tiền điện tử trên điện thoại được chấp nhận tại gần như mọi quầy hàng, giúp chi tiêu hằng ngày thuận tiện. Tuy nhiên, nhà ở khá tốt tại những khu an toàn hơn của các thành phố lớn phải chịu phụ phí an ninh — từ tường rào, bảo vệ đến máy phát điện — khiến chi phí vọt lên nhóm cao nhất.',
    workday:
      'Các bộ ngành ở Mogadishu thường làm việc từ Chủ nhật đến thứ Năm, khoảng 8:00–16:00; thứ Sáu là ngày nghỉ cố định, còn trong tháng Ramadan, giờ làm thường rút xuống 9:00–15:00. An ninh vẫn ảnh hưởng đến việc đi lại và địa điểm họp, nhưng hoạt động kinh doanh quanh các quán trà vẫn nhộn nhịp: ngày làm việc thường bắt đầu bằng shaah — trà sữa ngọt pha gia vị — và chẳng ai thúc ép nó phải diễn ra vội vàng.',
    evening:
      'Khoảng 16:00, các quán trà bắt đầu đông người uống shaah, nhai khat và bàn chuyện chính trị. Cùng lúc, văn hóa quán cà phê đang phát triển nhanh, với ngày càng nhiều nữ nhân viên pha chế, và một số nơi mở cửa đến gần 23:00. Cuối tuần, các nhà hàng ở bãi biển Lido thường hoạt động muộn nhất; cá nướng và gió biển đã đủ tạo nên buổi tối đáng nhớ.',
    upsides: [
      'Tiền di động gần như phổ cập tại các thành phố, giúp giao dịch hằng ngày không cần tiền mặt và diễn ra rất thuận tiện.',
      'Truyền thống thơ ca truyền khẩu vẫn sống động, khiến đám cưới và các buổi tụ họp trở thành dịp tiếp nối những hình thức biểu diễn lâu đời.',
      'Ở các thành phố ven biển, cá mú và tôm hùm tươi có giá phải chăng, trong một nền ẩm thực thực sự coi trọng hải sản.',
    ],
    downsides: [
      'Tình hình an ninh và khả năng tiếp cận dịch vụ khác biệt rất lớn giữa các khu vực; hãy tham khảo hướng dẫn đi lại chính thức.',
      'Kiều hối từ cộng đồng người Somalia ở nước ngoài — ước tính tương đương khoảng một phần năm nền kinh tế và đến với khoảng một trong năm hộ gia đình — là nguồn sống thiết yếu. Bất kỳ gián đoạn nào cũng tác động trực tiếp đến các gia đình nhận tiền.',
      'Chuỗi cung ứng mong manh khiến hàng nhập khẩu đắt đỏ và xuất hiện không đều; những hộ gia đình có sẵn hàng dự trữ thường xoay xở tốt hơn.',
    ],
  },
  'South Africa': {
    tagline:
      'Núi Table hùng vĩ, những thung lũng rượu vang danh tiếng, quốc gia cầu vồng đa sắc và hệ động vật hoang dã phong phú.',
    realityCheck:
      'Cắt điện luân phiên theo lịch và yêu cầu cảnh giác về an ninh tại các đô thị đòi hỏi người dân phải thích nghi.',
    culture:
      'Mười hai ngôn ngữ chính thức, trong đó có ngôn ngữ ký hiệu được công nhận từ năm 2023, khiến việc sử dụng nhiều ngôn ngữ hằng ngày trở thành chuyện bình thường — phần lớn người dân chuyển đổi ngôn ngữ trong lúc trò chuyện mà không cần suy nghĩ. Thứ Bảy có bóng bầu dục, cả nước gần như dừng lại; chiến thắng của Springboks đem lại tâm trạng vui vẻ suốt tuần. Đời sống khu phố kết nối qua các nhóm WhatsApp: đưa đón con đi học, số thợ sửa ống nước và cảnh báo an ninh — một dạng gắn kết cộng đồng rất thực tế.',
    people:
      'Người Nam Phi thường thẳng thắn, hài hước và nhanh chóng xóa nhòa khoảng cách xã hội trong trò chuyện; họ có thể tranh luận sôi nổi nhưng vẫn thân tình ở bất kỳ quầy hàng nào. Tiếng Anh được sử dụng trong hầu hết môi trường chuyên môn và thương mại. Lời mời đồng nghiệp đến chơi cuối tuần thường xuất hiện ngay trong tháng đầu tiên, và thường là lời mời chân thành.',
    costOfLiving:
      'Trong nhóm chi phí này, danh tiếng về giá trị xứng đáng với số tiền bỏ ra là có cơ sở: ăn nhà hàng, thưởng thức rượu vang ngon, mua nông sản tươi và thuê người giúp việc đều rẻ hơn nhiều so với ở phương Tây. Những khoản bù trừ là bảo hiểm y tế tư nhân, dịch vụ phản ứng an ninh có vũ trang, cùng giá nhiên liệu và điện tăng — các chi phí mà hộ gia đình trung lưu thường phải tính vào ngân sách cố định hằng tháng.',
    workday:
      'Giờ làm việc phổ biến là 8:30 hoặc 9:00 đến 17:00, có giờ nghỉ trưa thực sự; các cuộc họp thường bắt đầu đúng giờ, và tan làm đúng giờ được xem là bình thường chứ không phải điều đáng ngạc nhiên. Johannesburg với khối doanh nghiệp, Pretoria với bộ máy hành chính và Cape Town với sự pha trộn giữa tài chính và sáng tạo định hình nhịp tuần. Kỳ nghỉ dài và nhịp làm việc chậm lại trong tháng Mười Hai đã trở thành một nét đặc trưng của cả nước.',
    evening:
      'Boerewors và sườn cừu nướng trên than — braai là nghi thức buổi tối quen thuộc, luôn đi kèm cuộc tranh luận dai dẳng về thời điểm thịt vừa chín tới. Nhiều năm cắt điện luân phiên đã khiến mọi người quen nấu ăn dưới ánh đèn gas và lên kế hoạch theo tình trạng lưới điện. Tình hình mất điện đã cải thiện đáng kể từ giữa năm 2025, nhưng thói quen tụ tập và tiếp khách vẫn còn nguyên.',
    upsides: [
      'Bệnh viện tư cung cấp dịch vụ chăm sóc y tế chất lượng hàng đầu thế giới với mức giá thấp hơn đáng kể so với Mỹ hoặc châu Âu.',
      'Cả hai đại dương đều mang đến nguồn hải sản phong phú, trong khi các chợ nông sản tươi vừa rẻ vừa có chất lượng thực sự tốt.',
      'Tiếng Anh có thể sử dụng rộng rãi tại một quốc gia mà gần như mọi người đều nói ít nhất hai ngôn ngữ.',
    ],
    downsides: [
      'Cắt điện luân phiên theo lịch và yêu cầu cảnh giác về an ninh tại các đô thị đòi hỏi người dân phải thích nghi.',
      'Phí an ninh tư nhân và bảo hiểm y tế có thể trở thành khoản chi cố định lớn, gần như một lần trả tiền nhà thứ hai đối với các hộ gia đình khá giả.',
      'Đô thị trải rộng và giao thông công cộng hạn chế khiến ô tô gần như không thể thiếu, ngoại trừ một vài tuyến thuận tiện tại mỗi thành phố.',
    ],
  },
  'South Sudan': {
    tagline:
      'Những dòng sông uốn lượn, thảo nguyên rộng lớn và nhiều cộng đồng văn hóa bản địa đa dạng.',
    realityCheck:
      'An ninh, dịch vụ y tế và cơ sở hạ tầng bị hạn chế nghiêm trọng tại nhiều khu vực.',
    culture:
      'Gia súc là trung tâm của đời sống xã hội — của cải, địa vị, âm nhạc và các cuộc thương lượng hôn nhân đều gắn với đàn bò; những bài ca ca ngợi cả gia súc lẫn chủ nhân của chúng. Khi tình hình cho phép, các trận đấu vật của thanh niên vào cuối tuần có thể thu hút cả làng đến xem. Âm nhạc nhà thờ là trụ cột văn hóa khác, với những buổi lễ Chủ nhật kéo dài, sôi nổi và được cộng đồng yêu mến.',
    people:
      'Người Nam Sudan rộng rãi theo truyền thống của các cộng đồng chăn nuôi: chủ nhà thường mời khách ăn trước, rồi mới hỏi về công việc hay đàn gia súc. Những lời chào hỏi kéo dài và chân thành. Nhiều năm xung đột khiến người dân thận trọng hơn với người lạ, nhưng sự lịch thiệp và lòng hiếu khách vẫn là những giá trị cốt lõi.',
    costOfLiving:
      'Đồ ăn đường phố và các mặt hàng thiết yếu ở chợ Juba có giá thấp, còn đời sống nông thôn chủ yếu dựa vào tự cung tự cấp. Hàng nhập khẩu phải chịu chi phí vận chuyển cao do quốc gia không giáp biển và nằm gần các vùng xung đột. Nhà ở khá tốt trong những khu compound an ninh thuộc nhóm đắt nhất, thường đã bao gồm máy phát điện và bồn chứa nước.',
    workday:
      'Nền kinh tế chính thức ở Juba chủ yếu dựa vào các tổ chức phi chính phủ, chính phủ và ngành dầu mỏ. Trên giấy tờ, ngày làm việc kéo dài tám giờ; trên thực tế, lịch trình còn bị chi phối bởi các buổi họp an ninh trong khu compound, kiểm tra liên lạc vô tuyến và giờ giới nghiêm, khiến mọi người thường phải về nhà trước 19:00 hoặc 20:00. Phần lớn sinh kế nằm ngoài khu vực chính thức, tại chợ, trang trại và hoạt động buôn bán ven đường.',
    evening:
      'Theo thông lệ an ninh, buổi tối thường bắt đầu sớm và mọi người ở trong nhà — uống trà, ăn dê nướng trong khu compound, hoặc xem bóng đá trên truyền hình khi có điện. Các quầy trà ven đường đông khách nhất vào lúc ánh sáng ban ngày sắp tắt; sau đó, thành phố dần yên ắng cho đến sáng.',
    upsides: [
      'Sudd, một trong những vùng đất ngập nước lớn nhất thế giới, trải rộng khắp nội địa và sở hữu hệ chim nước phong phú hiếm nơi nào sánh được.',
      'Những buổi chiều bên bờ Nile — với cá, bóng đá và làn gió từ sông — không tốn tiền mà trở thành tâm điểm giao lưu trong những tuần yên bình.',
      'Một quốc gia còn trẻ với nền kinh tế chính thức rất nhỏ khiến những người chủ động và có sáng kiến dễ được chú ý.',
    ],
    downsides: [
      'An ninh, dịch vụ y tế và cơ sở hạ tầng bị hạn chế nghiêm trọng tại nhiều khu vực.',
      'Lũ lụt theo mùa trong những năm mưa nhiều có thể cắt đứt đường sá suốt nhiều tháng và làm đảo lộn lịch trình đi lại trên diện rộng.',
      'Nền kinh tế chủ yếu sử dụng tiền mặt, trong khi dịch vụ ngân hàng còn hạn chế ngay cả tại thủ đô.',
    ],
  },
  Sudan: {
    tagline:
      'Những cộng đồng ven sông Nile, di sản văn hóa lâu đời và dấu tích các vương quốc cổ trên vùng đất rộng lớn.',
    realityCheck:
      'Xung đột và khủng hoảng nhân đạo tạo ra những rủi ro nghiêm trọng; cần tham khảo hướng dẫn chính thức mới nhất.',
    culture:
      'Hiếu khách là một nghệ thuật ở Sudan: khách được thiết đãi thịnh soạn và tiễn lên đường chu đáo như một nghi thức trang trọng. Bữa sáng thường xoay quanh ful, món hầm đậu fava, ăn cùng kisra — loại bánh mỏng làm từ bột cao lương, dùng để xúc thức ăn. Nhạc hành lễ Sufi và các lễ hội tại nhà thờ Hồi giáo duy trì phần lớn sinh hoạt lễ hội còn lại; tục ngữ cũng góp phần quan trọng trong những cuộc trò chuyện thường ngày.',
    people:
      'Khi đã có được lòng tin, người Sudan nổi tiếng hào phóng và hiếu khách; chủ nhà xem việc chăm lo cho khách được thoải mái là trách nhiệm của chính mình. Cách nói chuyện với người lớn tuổi thường trang trọng, nhã nhặn, còn giữa bạn bè thì thoải mái và đùa vui. Mạng lưới gia đình trải rộng qua nhiều thành phố và biên giới, vẫn gắn bó chặt chẽ dù các thành viên định cư ở đâu.',
    costOfLiving:
      'Các mặt hàng thiết yếu vẫn rẻ ở những nơi chợ còn hoạt động, và một bữa sáng với ful gần như không tốn kém. Khó khăn của nền kinh tế chính thức thể hiện qua tình trạng khan hiếm tiền mặt, dịch vụ ngân hàng hạn chế và giá hàng nhập khẩu biến động theo nguồn cung. Vì vậy, nhiều gia đình có xu hướng tích trữ hàng hóa thiết yếu thay vì giữ tiền tiết kiệm.',
    workday:
      'Tuần làm việc chính thức kéo dài từ Chủ nhật đến thứ Năm, khoảng 8:00–16:00, có nghỉ giữa ngày; thứ Sáu và thứ Bảy là ngày nghỉ. Tuy nhiên, kể từ khi nội chiến bùng phát năm 2023, với hàng triệu người Sudan, nhịp sống hằng ngày đã chuyển thành cảnh di dời và tìm cách sinh tồn thay vì giờ giấc công sở. Ở những nơi hoạt động công việc vẫn tiếp diễn, buổi sáng là khoảng thời gian làm việc chính, và mọi thứ tạm dừng để nhường chỗ cho lễ cầu nguyện thứ Sáu.',
    evening:
      'Ở những nơi vẫn còn yên bình, buổi tối thường xoay quanh các bà bán trà bên lò than: những chiếc cốc thủy tinh đựng jabana — cà phê pha gừng và gia vị — những chiếc ghế thấp, bàn cờ backgammon và những cuộc trò chuyện dài thong thả. Khay trà ở góc phố vẫn là điểm hẹn quen thuộc của khu phố, một truyền thống có từ trước chiến tranh và vẫn tiếp tục tồn tại qua những năm tháng xung đột.',
    upsides: [
      'Một bữa sáng với ful và bánh mì tươi vẫn là một trong những lựa chọn ngon, no và rẻ nhất ở bất cứ nơi nào chợ buổi sáng còn hoạt động.',
      'Tại những khu vực còn có thể đi lại, các kim tự tháp Meroe nằm dọc sông Nile, tạo nên quần thể kiến trúc cổ đại có quy mô hiếm nơi nào sánh được.',
      'Văn hóa hiếu khách ở đây sâu đậm và chân thành — được một gia đình Sudan đón làm khách là cơ hội để hiểu thế nào là sự hào phóng.',
    ],
    downsides: [
      'Xung đột và khủng hoảng nhân đạo tạo ra những rủi ro nghiêm trọng; cần tham khảo hướng dẫn chính thức mới nhất.',
      'Hoạt động ngân hàng và khả năng tiếp cận tiền mặt bị gián đoạn nghiêm trọng, khiến các giao dịch hằng ngày đòi hỏi phải lên kế hoạch và kiên nhẫn.',
      'Việc đi lại và liên lạc giữa các vùng vẫn thiếu ổn định, nên cần kiểm tra kỹ từng tuyến đường trước mỗi chuyến đi.',
    ],
  },
  Tanzania: {
    tagline:
      'Đời sống ven biển đậm sắc Swahili, những đô thị sôi động và cơ hội khám phá các vùng hoang dã cùng núi non hùng vĩ.',
    realityCheck:
      'Khả năng tiếp cận dịch vụ y tế và giao thông khác biệt đáng kể giữa các khu vực, đặc biệt bên ngoài những đô thị lớn.',
    culture:
      "Shikamoo — lời chào kính trọng dành cho người lớn tuổi, thường được đáp lại bằng 'marahaba' — là một trong những điều đầu tiên trẻ em được dạy. Vải kanga xuất hiện khắp các khu chợ và nhà thờ Hồi giáo, thường in những câu tục ngữ được lựa chọn để gửi gắm thông điệp. Lịch sinh hoạt ở vùng ven biển đan xen các ngày lễ Hồi giáo và Kitô giáo một cách tự nhiên, đôi khi khiến người mới đến ngạc nhiên; tiếng loa từ nhà thờ Hồi giáo và tiếng hợp xướng nhà thờ cùng tạo nên âm thanh đặc trưng của cộng đồng.",
    people:
      "Người Tanzania nhẹ nhàng và thường diễn đạt ý tứ một cách gián tiếp; họ sẵn lòng để những khoảng lặng kéo dài và có thể xem sự thẳng thừng là thiếu lịch sự. 'Pole pole' (từ từ thôi) vừa là lời khuyên, lời xin lỗi, vừa là triết lý sống. Những vị khách học được vài câu chào hỏi cơ bản bằng tiếng Swahili thường nhận lại sự vui mừng rõ rệt từ người dân địa phương.",
    costOfLiving:
      'Những bữa trưa với cơm và đậu, nông sản ở chợ cùng xe buýt địa phương đều có giá rất phải chăng. Chi phí cao nhất thường thuộc về các hoạt động giải trí kiểu safari — phí vào vườn quốc gia và giá lưu trú tại các lodge thường được thiết kế cho ngân sách của du khách nước ngoài — cũng như nhà ở chất lượng tốt trên những con phố thoáng mát thuộc bán đảo Dar es Salaam, nơi giá thuê thường cao hơn đáng kể.',
    workday:
      'Văn hóa uống chai — trà sữa ngọt — định hình nhịp sinh hoạt trong ngày: giờ nghỉ giữa buổi sáng để uống trà gần như là thông lệ không thể thiếu. Văn phòng thường làm việc khoảng 8:00–17:00, còn bữa trưa kéo dài và thong thả. Sự lịch thiệp theo phong cách Swahili chi phối cách các cuộc họp diễn ra, trong khi những chiếc dalla-dalla (xe buýt nhỏ) chở người lao động — cùng cả sự kiên nhẫn của họ — băng qua thành phố.',
    evening:
      'Buổi tối ở Dar es Salaam thường hướng về những quầy nướng ven đường: xiên bò mishkaki chấm sốt pili-pili cay, hoặc một phần chipsi mayai (trứng chiên cùng khoai tây) mua ăn trên đường về. Nhiều người cũng tìm đến các quán nhỏ ven biển để tận hưởng gió mát. Những cuộc vui thường bắt đầu muộn và kết thúc khi chuyến dalla-dalla cuối cùng về nhà chuẩn bị rời bến.',
    upsides: [
      'Học tiếng Swahili ở Tanzania đặc biệt đáng công: ngôn ngữ này mở ra cánh cửa giao tiếp với phần lớn Đông Phi, và người dân địa phương cũng rất thích dạy tiếng mẹ đẻ của mình.',
      'Phà cao tốc đến Zanzibar biến chuyến khám phá khu phố cổ được UNESCO công nhận là Di sản Thế giới thành một chuyến đi cuối tuần thuận tiện.',
      'Các vườn quốc gia thuộc tuyến safari phía nam như Ruaha và Nyerere đón lượng khách chỉ bằng một phần nhỏ so với các điểm đến phía bắc, trong khi phí tham quan cũng thấp hơn.',
    ],
    downsides: [
      'Khả năng tiếp cận dịch vụ y tế và giao thông khác biệt đáng kể giữa các khu vực, đặc biệt bên ngoài những đô thị lớn.',
      'Mùa mưa dài hằng năm khiến một số khu vực ở Dar es Salaam ngập lụt, làm thời gian đi lại có thể tăng gấp đôi suốt nhiều tuần.',
      'Nguồn điện thiếu ổn định bên ngoài những thành phố lớn nhất, gây áp lực lên cả sự kiên nhẫn lẫn ngân sách dành cho máy phát điện.',
    ],
  },
  Uganda: {
    tagline:
      'Những cao nguyên xanh mướt, cộng đồng ven hồ và các đô thị sôi động.',
    realityCheck:
      'Mùa mưa và khả năng tiếp cận dịch vụ y tế khác biệt đáng kể giữa các vùng.',
    culture:
      'Các thiết chế của vương quốc Buganda vẫn hiện diện rõ nét trong đời sống hiện đại. Kabaka (nhà vua) vẫn được trung thành sâu sắc về văn hóa ở miền trung, còn mạng lưới thị tộc ảnh hưởng đến mọi thứ, từ hôn nhân đến quyền sử dụng đất. Trong các dịp lễ, người dân thường chuẩn bị luwombo — món thịt hoặc đậu phộng hầm, hấp trong lá chuối — vốn là món ăn của những dịp đặc biệt, thường đi kèm nghi thức trang trọng. Nhà thờ và thánh đường Hồi giáo cùng hiện diện trên đường chân trời, còn tiếng các dàn hợp xướng vang đủ lớn để ai cũng nhận ra.',
    people:
      'Người Uganda thân thiện nồng nhiệt và rất dễ bật cười; chỉ sau vài phút gặp mặt, họ đã hỏi thăm gia đình bạn — và thực sự muốn biết câu trả lời. Chào hỏi là phép lịch sự bắt buộc: đưa ra một lời đề nghị mà không chào trước có thể bị xem là xúc phạm. Khách thường được mời về nhà rất nhanh, và đó thường là lời mời dùng bữa cùng gia đình chứ không chỉ ghé thăm xã giao.',
    costOfLiving:
      'Nhờ những vùng cao nguyên xanh tốt, nông sản có giá rẻ và các khu chợ rất phong phú — một gia đình có thể ăn uống đầy đủ với ngân sách khiêm tốn. Những khu ngoại ô tiện nghi ở Kampala nằm ở mức giữa của dải chi phí, trong khi hàng nhập khẩu phải chịu thêm cước vận chuyển do Uganda không giáp biển; đồ điện tử và ô tô cũng mang mức phụ phí quen thuộc của khu vực.',
    workday:
      'Kampala bắt đầu ngày mới khá sớm, với giờ làm việc thường khoảng 8:00–17:00. Boda boda (xe ôm) giúp mọi người di chuyển nhanh hơn — dù cũng thót tim hơn — so với việc phải ngồi chờ trong dòng xe cộ. Bữa trưa gần văn phòng thường là một đĩa matooke (chuối lá hấp) ăn cùng xốt đậu phộng, được phục vụ nhanh gọn.',
    evening:
      'Trên đường về nhà, món rolex gần như chiếm trọn sự chú ý: bánh chapati cuộn nhân trứng và rau, được gấp lại và phục vụ nóng ngay tại các quầy hàng ven đường. Những quán bar và địa điểm nhạc sống ở Kabalagala khiến các tối cuối tuần trở nên náo nhiệt, nhưng trong tuần, nhiều người chỉ cần ghé quầy rolex quen thuộc rồi bắt boda boda về nhà sớm.',
    upsides: [
      'Jinja đưa những ghềnh thác trên sông Nile, các câu lạc bộ chèo kayak và những chuyến nghỉ cuối tuần bên sông vào tầm một chuyến lái xe ngắn từ thủ đô.',
      'Trải nghiệm đi bộ xuyên rừng để quan sát khỉ đột núi ở phía tây nam Uganda thuộc hàng đáng kinh ngạc nhất thế giới — và bạn có thể thực hiện ngay trong nước, không cần ra nước ngoài.',
      'Tiếng Anh được sử dụng trong giáo dục, tòa án và kinh doanh, giúp người mới đến hòa nhập mà không phải vượt qua rào cản ngôn ngữ lớn.',
    ],
    downsides: [
      'Mùa mưa và khả năng tiếp cận dịch vụ y tế khác biệt đáng kể giữa các vùng.',
      'Ùn tắc giao thông cùng khói thải xe máy ở Kampala khiến giờ cao điểm trở thành một thử thách thực sự; vì vậy, nhiều người cân nhắc quãng đường đi làm khi chọn nơi sinh sống.',
      'Nguồn điện và nước thiếu ổn định bên ngoài thủ đô khiến máy phát điện và bồn chứa nước trở thành những khoản cần tính đến trong ngân sách gia đình.',
    ],
  },
  Zambia: {
    tagline:
      'Thác Victoria hùng vĩ, những chuyến safari đi bộ ở Nam Luangwa và nhịp sống đô thị sôi động tại vùng Copperbelt.',
    realityCheck:
      'Khoảng cách giữa các địa điểm rất xa, tình trạng cắt điện theo mùa và đường sá xuống cấp trong mùa mưa bên ngoài các tuyến giao thông chính.',
    culture:
      'Giá đồng quyết định tâm trạng cả nước: giá tăng thì Lusaka có thêm xe mới và cần cẩu xây dựng; giá giảm thì phố trầm lắng, tranh luận về chi tiêu công lại nóng lên. Các tù trưởng truyền thống vẫn quản lý phần lớn đất đai ở nông thôn, nên việc chuyển về sống ở vùng quê thường cần sự chấp thuận của chính quyền tù trưởng địa phương, chứ không chỉ là chuyện mua hay thuê đất trên thị trường. Nhà thờ nổi bật trong đời sống cộng đồng với những buổi lễ giàu âm nhạc; đám tang cũng là một trong những dịp tụ họp xã hội lớn nhất trong đời mỗi người.',
    people:
      'Người Zambia điềm đạm, lịch thiệp và thong thả đến mức có thể khiến khách phải điều chỉnh lại kỳ vọng về nhịp sống. Họ coi cách nói chuyện chừng mực là một đức tính, và những lời chào hỏi thường dành nhiều thời gian cho sức khỏe cùng gia đình. Khiếu hài hước nhẹ nhàng nhưng luôn hiện diện; người ngoài cũng dễ dàng được đón vào sinh hoạt thường ngày của gia đình mà không cần nghi thức cầu kỳ.',
    costOfLiving:
      'Thực phẩm ở chợ, vé xe buýt nhỏ và dịch vụ gia đình đều có giá rất phải chăng. Những biến động lớn nhất trong chi phí thường đến từ hàng nhập khẩu: tỷ giá đồng kwacha lên xuống ảnh hưởng trực tiếp đến giá đồ điện tử, nhiên liệu và mọi mặt hàng phải vận chuyển từ nước ngoài. Nhà ở chất lượng khá tại Lusaka thường nằm ở khoảng giữa của dải chi phí.',
    workday:
      'Các văn phòng ở Lusaka và nơi làm việc trong ngành khai khoáng thường hoạt động khoảng 8:00–17:00, nhưng nhịp sinh hoạt trong ngày xoay quanh bữa trưa. Món chính là nshima — cháo bột ngô đặc — được dùng bằng tay phải cùng ndiwo (món ăn kèm từ thịt, cá hoặc rau xanh), thường chia sẻ từ một mâm chung sau nghi thức rửa tay. Hầu như không ai lên lịch họp vào lúc 13:00.',
    evening:
      'Bữa tối thường lại có nshima, ăn tại nhà và dùng tay — một bữa ăn thiếu món này gần như không được xem là trọn vẹn. Buổi tối thường dành cho bóng đá tại các quán thể thao, những cuộc tụ họp trong khuôn viên gia đình và các buổi tiệc nướng braai cuối tuần, khiến du khách Nam Phi cảm thấy thân thuộc như đang ở quê nhà.',
    upsides: [
      'Các khu cắm trại ven sông ở vùng hạ lưu Zambezi cho phép bạn tận hưởng những ngày cuối tuần chèo xuồng ngang qua đàn voi, chỉ với một chuyến lái xe thuận tiện từ thủ đô.',
      'Tiếng Anh được sử dụng trong chính phủ, giáo dục và kinh doanh, giúp các thủ tục hằng ngày diễn ra tương đối thuận tiện so với mặt bằng khu vực.',
      'Đường phố yên bình và nhịp sống thực sự nhẹ nhàng khiến việc ổn định cuộc sống ở đây dễ chịu hơn hầu hết những nơi lân cận.',
    ],
    downsides: [
      'Khoảng cách giữa các địa điểm rất xa, tình trạng cắt điện theo mùa và đường sá xuống cấp trong mùa mưa bên ngoài các tuyến giao thông chính.',
      'Giá hàng nhập khẩu biến động theo tỷ giá đồng kwacha, vì vậy ngân sách dành cho những mặt hàng vận chuyển từ nước ngoài cần có độ linh hoạt nhất định.',
      'Dịch vụ y tế chuyên khoa còn hạn chế — những ca bệnh nghiêm trọng thường phải tìm đến các cơ sở tốt nhất ở Lusaka hoặc sang Nam Phi điều trị.',
    ],
  },
  Zimbabwe: {
    tagline:
      'Cảnh sắc cao nguyên thơ mộng, những cộng đồng hiếu khách và khả năng tiếp cận các kỳ quan thiên nhiên nổi tiếng.',
    realityCheck:
      'Điều kiện kinh tế và chất lượng dịch vụ công có thể khác biệt đáng kể giữa các khu vực.',
    culture:
      "Kỹ năng đặc trưng của người Zimbabwe là 'kukiya-kiya' — từ tiếng Shona chỉ cách xoay xở, ứng biến kiếm sống từ bất cứ gì ngày hôm đó mang lại. Họ đón nhận kỹ năng ấy bằng cả hài hước lẫn tự hào. Nghệ thuật điêu khắc Shona, với những tác phẩm chạm khắc từ đá serpentine, được trưng bày tại các phòng tranh danh tiếng quốc tế; còn tiếng ngân rung của những phím kim loại trên đàn mbira vang lên trong các nghi lễ truyền thống. Những bức tường đá của di tích Great Zimbabwe là điểm tựa cho bản sắc lịch sử mà người dân luôn tự hào nhắc đến.",
    people:
      'Người Zimbabwe có tài ăn nói, hóm hỉnh và thích tranh luận. Họ thuộc nhóm những cộng đồng có trình độ học vấn cao ở châu Phi; ngay cả ý kiến của một người mới gặp về sách hay bóng đá cũng có thể được hỏi đến rồi đem ra tranh luận sôi nổi. Lòng hiếu khách thường được thể hiện ngay lập tức và rất chân thành. Niềm tự hào dân tộc sâu sắc, nhưng thường bộc lộ qua sự dí dỏm thay vì thái độ phô trương.',
    costOfLiving:
      'Bài toán hai đồng tiền nổi tiếng: đô-la Mỹ thường được dùng để định giá các khoản lớn như tiền thuê nhà, học phí và ô tô, trong khi đồng ZiG chủ yếu phục vụ những khoản chi nhỏ hằng ngày. Các hộ gia đình phải theo dõi và quản lý cả hai loại tiền. Ăn uống bên ngoài, mua nông sản tươi và thuê người giúp việc đều tương đối rẻ; ngược lại, hàng nhập khẩu thường khan hiếm và đắt hơn nhiều so với những gì vị trí địa lý có thể khiến người ta hình dung.',
    workday:
      'Nhiều người phải xoay xở với nhiều nguồn thu nhập: làm việc tại văn phòng hoặc cơ quan nhà nước đến khoảng 16:30, rồi tiếp tục trông quầy hàng ở chợ, giao dịch ngoại tệ hoặc chạy tuyến xe kombi. Hoạt động thương mại chủ yếu sử dụng đô-la Mỹ, và ngày làm việc chỉ thực sự kết thúc khi việc buôn bán trong ngày chấm dứt. Khu vực kinh tế phi chính thức tạo ra việc làm nhiều hơn khu vực chính thức gấp nhiều lần; không hiếm công chức tranh thủ bán hàng hoặc kinh doanh thêm sau giờ hành chính.',
    evening:
      'Hoạt động kinh tế buổi tối ở Harare mới thực sự phản ánh nhịp sống thành phố: những người bán hàng rong xuất hiện lúc chạng vạng, khói braai bay lên từ các sân nhà vào cuối tuần, còn các quán thể thao phục vụ bia Zambezi và chiếu bóng đá trên truyền hình. Không khí nơi đây thiên về sự giao lưu và khả năng xoay xở hơn là vẻ hào nhoáng: nhạc mở lớn, những câu đùa sắc sảo, và bữa tối thường được quyết định bởi những gì khu chợ vẫn còn bán.',
    upsides: [
      'Khí hậu cao nguyên ở Harare — những buổi tối se lạnh đủ để khoác áo dài tay và mùa xuân rực sắc hoa jacaranda — tạo nên một trong những môi trường sống dễ chịu nhất trong số các thủ đô châu Phi.',
      'Vùng Eastern Highlands với những đồi chè, đồn điền cà phê và sương mù bao phủ là điểm đến xanh mát, dễ chịu cho những chuyến đi cuối tuần chỉ cách thủ đô vài giờ lái xe.',
      'Tỷ lệ biết chữ cao và khả năng sử dụng tiếng Anh phổ biến giúp việc giao tiếp, trao đổi và làm ăn bằng lời nói trở nên dễ dàng hơn so với nhiều quốc gia trong khu vực.',
    ],
    downsides: [
      'Điều kiện kinh tế và chất lượng dịch vụ công có thể khác biệt đáng kể giữa các khu vực.',
      'Quản lý tài chính giữa hai đồng tiền là một kỹ năng cần thiết trong đời sống hằng ngày: cần cân nhắc tiền tiết kiệm nên giữ bằng đồng nào và nên nhận loại tiền nào khi được thối lại.',
      'Độ ổn định của điện và nước thay đổi tùy khu phố và mùa; vì vậy, giếng khoan, bình gas và hệ thống pin mặt trời là những trang bị khá phổ biến trong các hộ gia đình trung lưu.',
    ],
  },
};
