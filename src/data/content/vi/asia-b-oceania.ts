import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/asia-b-oceania.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_ASIA_B_OCEANIA: Record<string, CountryDossierProse> = {
  Brunei: {
    tagline:
      'Xứ sở dầu mỏ thanh bình, nơi những thánh đường vàng son nép mình bên rừng già Borneo.',
    realityCheck:
      'Luật Sharia ảnh hưởng sâu rộng đến đời sống xã hội, rượu bị cấm và các hoạt động giải trí buổi tối khá trầm lắng.',
    culture:
      "Sự thịnh vượng lặng lẽ tạo nên bầu không khí nơi đây: xăng thuộc hàng rẻ nhất khu vực, nhà ở được trợ giá cho công dân, còn triết lý 'MIB' — Melayu Islam Beraja, chế độ quân chủ Hồi giáo Malay — hiện diện trong cả giáo dục lẫn đời sống công cộng. Những thánh đường dát vàng là điểm nhấn của mỗi thị trấn, trong khi rừng nhiệt đới gần như bắt đầu ngay bên rìa đô thị. Nhịp sống bình yên, trật tự và thong thả đến mức khiến người mới đến từ những thủ đô nhộn nhịp phải ngạc nhiên.",
    people:
      'Người dân thường nói năng nhẹ nhàng và lịch thiệp; tiếng Anh được sử dụng rộng rãi nên giao tiếp hằng ngày khá thuận tiện. Các mối quan hệ gia đình là mạng lưới xã hội quan trọng nhất, và bạn có thể được mời về nhà dùng bữa sớm hơn mình nghĩ. Sự thân thiện chân thành nhưng không vồn vã; câu chuyện thường xoay quanh đồ ăn, gia đình và bóng đá hơn là những lời xã giao vu vơ.',
    costOfLiving:
      'Xăng được trợ giá, điện nước rẻ và tiền thuê nhà tương đối thấp, khiến các khoản chi thiết yếu khá dễ chịu — đổ đầy bình xăng có khi còn rẻ hơn một bữa tối ở nhiều nơi trên thế giới. Ăn ngoài không tốn kém, dù lựa chọn chưa phong phú; hàng nhập khẩu và đồ điện tử thường có giá cao hơn. Nhiều người dân sang Miri hoặc Kota Kinabalu bên kia biên giới để mua sắm những món lớn.',
    workday:
      "Brunei có tuần làm việc khá đặc biệt: từ thứ Hai đến thứ Năm, thêm thứ Bảy; thứ Sáu dành cho lễ cầu nguyện Jumu'ah, còn Chủ nhật là ngày nghỉ cho gia đình. Chính phủ là một trong những nguồn tuyển dụng lớn nhất, bên cạnh ngành dầu khí. Ngay cả các công ty tư nhân cũng điều chỉnh lịch làm việc để nhân viên có thể tham dự lễ cầu nguyện thứ Sáu.",
    evening:
      'Đời sống xã hội chủ yếu xoay quanh đồ ăn và không có rượu: thưởng thức satay, kueh tại chợ đêm Gadong, lái xe dọc bờ sông hoặc ghé thăm người thân ở Kampong Ayer, ngôi làng với những ngôi nhà dựng trên cọc giữa mặt nước. Các trung tâm thương mại mở cửa đến khuya và trở thành nơi tụ tập quen thuộc — gần như đó cũng là toàn bộ đời sống về đêm ở đây.',
    upsides: [
      'Rừng nguyên sinh Ulu Temburong chỉ cách một chuyến đi thuyền dài — một vườn quốc gia hoang sơ đủ gần để khám phá vào cuối tuần.',
      'Thuế thu nhập gần như bằng không, cùng với nhiên liệu và dịch vụ được trợ giá, giúp người dân tiết kiệm tiền khá dễ dàng.',
      'Nguồn thu từ dầu khí thể hiện rõ qua đường sá tốt, phòng khám được trang bị đầy đủ và không gian công cộng sạch sẽ.',
    ],
    downsides: [
      'Luật Sharia ảnh hưởng sâu rộng đến đời sống xã hội, rượu bị cấm và các hoạt động giải trí buổi tối khá trầm lắng.',
      'Cơ hội nghề nghiệp chủ yếu tập trung ở khu vực nhà nước và các doanh nghiệp liên quan đến dầu khí, khiến thị trường việc làm tư nhân khá hạn chế.',
      'Không có đường sắt và xe buýt hoạt động chưa thuận tiện, nên ô tô gần như là phương tiện cần thiết cho những việc thường ngày.',
    ],
  },
  Cambodia: {
    tagline:
      'Từ những ngọn tháp Angkor cổ kính đến nhịp sống bình dị bên dòng Mekong..',
    realityCheck:
      'Thời tiết nóng, mùa mưa và khả năng tiếp cận dịch vụ y tế khác nhau đáng kể tùy từng nơi.',
    culture:
      'Phật giáo Nam tông định hình lịch sinh hoạt trong năm: các nhà sư đi khất thực lúc rạng sáng qua những con phố, chùa là điểm tựa của mỗi làng quê, còn lễ Pchum Ben — lễ tưởng nhớ tổ tiên — vào mùa thu khiến người lao động ở thành phố trở về quê. Chiếc khăn krama kẻ caro là vật dụng đa năng: có thể quàng vai, lau người, che đầu hoặc dùng để đựng đồ. Tết Khmer vào tháng Tư kéo dài ba ngày với tục té nước, đồng thời là dịp đoàn tụ gia đình lớn nhất năm.',
    people:
      'Sự thân thiện thường đi cùng tiếng cười: trêu chọc nhau là dấu hiệu của sự quý mến, còn khách đến nhà thường được mời ăn đến no căng. Người Khmer chào nhau bằng sampeah — chắp hai tay trước ngực và hơi cúi đầu — nhưng bắt tay cũng hoàn toàn bình thường. Sự tò mò dành cho người nước ngoài thường chân thành, và lời mời giao lưu có thể đến khá nhanh khi ai đó đã có thiện cảm với bạn.',
    costOfLiving:
      'Chi phí sinh hoạt thuộc hàng dễ chịu nhất khu vực: một bữa ăn đường phố chỉ tốn vài chục nghìn ₫, đi tuk-tuk không đáng bao nhiêu, còn căn hộ tiện nghi ở Phnom Penh hoặc Siem Reap có giá thuê khá phải chăng nếu tránh những khu du lịch đông đúc. Nền kinh tế sử dụng song song đồng riel và đô la Mỹ; giá cả thường được niêm yết bằng cả hai loại tiền, giúp người mới đến không phải mất nhiều thời gian làm quen với tỷ giá.',
    workday:
      'Nhịp làm việc chịu ảnh hưởng của thời tiết và thường bắt đầu sớm: văn phòng đông đủ vào khoảng 8 giờ sáng, nhiều nơi chia ngày làm việc thành ca sáng và chiều. Các nhà máy may mặc — một trong những ngành tuyển dụng chính thức lớn nhất — thường vận hành theo tuần làm việc sáu ngày dài ở vùng ngoại ô Phnom Penh. Bữa trưa thường là cơm với thịt heo hoặc bò nướng mua tại quầy hàng ven đường, được ăn nhanh và ăn cùng đồng nghiệp.',
    evening:
      'Dạo bờ sông là thói quen quen thuộc: các gia đình Phnom Penh đi bộ trên Sisowath Quay lúc hoàng hôn, nhâm nhi cà phê đá và đồ ăn vặt chiên, rồi ghé những quán bia nơi bia tươi giá khoảng 50 xu giúp câu chuyện kéo dài. Ngoài thủ đô, buổi tối thường kết thúc khá sớm.',
    upsides: [
      'Với người sống ở Siem Reap, quần thể đền Angkor trở thành điểm đến cuối tuần quen thuộc thay vì chuyến đi chỉ có một lần trong đời.',
      'Nền kinh tế sử dụng đô la Mỹ rộng rãi giúp người nhận lương bằng USD ít phải bận tâm đến việc đổi tiền.',
      'Dân số trẻ và nhiều người sử dụng tiếng Anh khiến các việc thường ngày, tuyển dụng và tìm gia sư tương đối thuận tiện.',
    ],
    downsides: [
      'Thời tiết nóng, mùa mưa và khả năng tiếp cận dịch vụ y tế khác nhau đáng kể tùy từng nơi.',
      'An toàn giao thông là rủi ro thường trực: việc đội mũ bảo hiểm chưa được tuân thủ nghiêm trong thực tế, và tốt nhất nên tránh lái xe ban đêm bên ngoài đô thị.',
      'Thị thực lưu trú dài hạn tương đối dễ xin ban đầu nhưng phải gia hạn theo từng đợt, nên việc làm thủ tục định kỳ là điều cần tính trước.',
    ],
  },
  China: {
    tagline: 'Một đất nước rộng lớn, muôn sắc văn hóa, vạn dặm kỳ quan.',
    realityCheck:
      'Đời sống thường ngày khác biệt rất lớn giữa các thành phố; khả năng sử dụng tiếng Quan Thoại, những hạn chế về internet và quy định địa phương có thể ảnh hưởng đáng kể đến trải nghiệm.',
    culture:
      'Hoạt động mua bán hằng ngày gần như đều diễn ra trên điện thoại: thanh toán QR được dùng từ các quầy hàng ven đường đến cổng soát vé tàu điện. Tiền mặt vẫn hợp pháp và được pháp luật bảo vệ rõ ràng, nhưng ở các thành phố lớn, việc sử dụng tiền mặt đã trở nên hiếm. Ẩm thực vùng miền là niềm tự hào và bản sắc: vị cay Tứ Xuyên, dim sum Quảng Đông hay mì Tây An không đơn thuần là món ăn trong thực đơn, mà còn gắn với quê hương của mỗi người. Lịch âm vẫn định hình năm tháng, từ lễ Thanh Minh tảo mộ đến chương trình gala mừng Xuân trên truyền hình.',
    people:
      "Dù đời sống ngày càng gắn với ứng dụng, nét hiếu khách truyền thống vẫn được duy trì. Câu chào 'chī le ma' — ăn cơm chưa? — vẫn thường mở đầu cuộc trò chuyện, và hàng xóm chia sẻ món ăn với nhau như một thói quen. Được người quen giới thiệu thường quan trọng hơn việc tự đến bắt chuyện. Sự gắn bó với phương ngữ quê nhà rất sâu sắc: người ta dùng tiếng Quan Thoại trong công việc, rồi chuyển về giọng địa phương khi đùa vui hoặc trò chuyện thân mật.",
    costOfLiving:
      'Chi phí sinh hoạt thường khá phải chăng bên ngoài các đô thị hạng nhất: vé tàu điện và đồ ăn giao tận nơi nổi tiếng rẻ, còn những thành phố hạng hai mang lại trải nghiệm đô thị lớn với tiền thuê nhà thấp hơn nhiều so với Thượng Hải. Tại Bắc Kinh, Thượng Hải và Thâm Quyến, tiền nhà lại chiếm một phần đáng kể thu nhập. Đi tàu cao tốc giữa các thành phố thường có chi phí thấp hơn tự lái xe.',
    workday:
      "Giờ làm việc trên danh nghĩa thường là 9 giờ sáng đến 6 giờ tối, kèm giờ nghỉ trưa dài, nhưng ngành công nghệ có nhịp độ khắc nghiệt hơn. Lịch '996' tai tiếng — từ 9 giờ sáng đến 9 giờ tối, sáu ngày mỗi tuần — vẫn từng tồn tại dù tòa án tối cao Trung Quốc đã tuyên bố việc ép buộc áp dụng lịch này là bất hợp pháp vào năm 2021. Giấc ngủ trưa tại bàn làm việc, gọi là 'xiuxi', được chấp nhận công khai: đèn giảm sáng, mọi người chợp mắt và chẳng ai thấy lạ.",
    evening:
      "Buổi tối thường kéo dài và mang tính giao lưu: những bữa lẩu hàng giờ, ăn vặt ở chợ đêm và các nhóm 'guangchangwu' — khiêu vũ tập thể tại quảng trường — chiếm lĩnh không gian công cộng sau khi trời tối. Hầu hết hoạt động được tổ chức qua các nhóm chat WeChat, từ ăn tối, karaoke đến những chuyến đi bộ đường dài cuối tuần.",
    upsides: [
      'Mạng lưới đường sắt cao tốc lớn nhất thế giới giúp nhiều điểm đến trong nước nằm trong tầm một chuyến đi cuối tuần.',
      'Ẩm thực đường phố và ứng dụng giao đồ ăn mang lại chất lượng rất cao so với giá tiền, gần như vào bất kỳ giờ nào trong ngày.',
      'Công viên công cộng thực sự là không gian sinh hoạt chung: người dân tập thái cực quyền lúc bình minh, viết thư pháp bằng nước trên mặt đất và chơi cờ dưới bóng cây.',
    ],
    downsides: [
      'Đời sống thường ngày khác biệt rất lớn giữa các thành phố; khả năng sử dụng tiếng Quan Thoại, những hạn chế về internet và quy định địa phương có thể ảnh hưởng đáng kể đến trải nghiệm.',
      "Dịp Tết Nguyên đán kéo theo 'chunyun' — làn sóng về quê và đi lại lớn nhất năm — khiến vé tàu nhanh chóng hết và mọi hành trình cần được lên kế hoạch trước.",
      'Những đợt ô nhiễm không khí vào mùa đông ở miền Bắc là vấn đề các gia đình phải thường xuyên quan tâm; máy lọc không khí và khẩu trang trở thành vật dụng quen thuộc.',
    ],
  },
  Laos: {
    tagline:
      'Xứ sở thanh bình của những thị trấn ven sông, núi xanh và di sản Phật giáo.',
    realityCheck:
      'Giao thông và khả năng tiếp cận dịch vụ y tế ở nông thôn còn hạn chế so với thủ đô.',
    culture:
      "Nghi lễ khất thực lúc rạng sáng, gọi là 'tak bat', vẫn diễn ra trên những con phố Luang Prabang. Lịch lễ hội 'boun' theo âm lịch mang đến một nghi thức cho gần như mỗi tháng: lễ hội bắn pháo cầu mưa và các cuộc đua thuyền đánh dấu mùa mưa. Xôi đựng trong giỏ đan là món ăn chủ đạo trong bữa cơm, còn nhịp sống nhìn chung rất thong thả. Một người lạ ghé chùa làng trước hết được xem như một vị khách.",
    people:
      "Người Lào thường dịu dàng và nói năng nhỏ nhẹ, đôi khi khiến người mới đến ngạc nhiên. Nói lớn dễ bị xem là mất lịch sự, còn câu 'bo penh nyang' — không sao đâu, chuyện nhỏ thôi — thường được dùng để xoa dịu những va chạm thường ngày. Lòng hiếu khách diễn ra tự nhiên: khách được dành phần ăn ngon nhất mà không cần nghi thức cầu kỳ. Những cuộc gặp ban đầu còn giữ ý, rồi dần trở nên thân mật và vui vẻ khi đã có lòng tin.",
    costOfLiving:
      'Lào thuộc nhóm quốc gia có chi phí sinh hoạt thấp nhất châu Á: bữa ăn ở chợ và các khoản chi thường ngày rất rẻ, còn căn hộ tiện nghi tại Vientiane có giá thuê tương đối phải chăng. Hàng nhập khẩu, từ phô mai đến đồ điện tử, thường đắt hơn nhiều. Đi lại không tốn kém nhưng chậm chạp — ở đây, khoảng cách thường được tính bằng thời gian hơn là tiền bạc.',
    workday:
      'Nhịp làm việc hành chính thuộc hàng chậm rãi nhất châu Á: văn phòng thường mở cửa khoảng 8 giờ sáng, nghỉ trưa khá dài và kết thúc ngày làm việc vào khoảng 5 giờ chiều. Nền kinh tế dựa nhiều vào khu vực công, hoạt động thương mại nhỏ và thủy điện. Nắng nóng giữa trưa thường khiến mọi hoạt động chậm lại, và điều đó được xem là bình thường.',
    evening:
      'Ở Vientiane, uống Beerlao bên bờ Mekong lúc hoàng hôn gần như là thói quen hằng ngày; chợ đêm ven sông cũng luôn có khách. Tuy nhiên, đây là một trong những thủ đô có đời sống về đêm kết thúc sớm nhất châu Á: phần lớn địa điểm đóng cửa trước 11 giờ, trong bối cảnh quy định giới nghiêm lúc nửa đêm, và đường phố thường vắng từ trước đó.',
    upsides: [
      'Thác nước và núi đá vôi nằm trong tầm khám phá cuối tuần: thác Kuang Si gần Luang Prabang, còn những vách đá Vang Vieng cách thủ đô một chuyến xe khách.',
      'Khu phố mang kiến trúc Pháp thuộc và các quán cà phê ven sông ở Vientiane giữ được sự bình yên mà nhiều thủ đô lớn đã đánh mất từ lâu.',
      'Chi phí thấp đến mức một nguồn thu nhập làm việc từ xa khiêm tốn cũng có thể mang lại cuộc sống thoải mái, với việc ăn ngoài thường xuyên.',
    ],
    downsides: [
      'Giao thông và khả năng tiếp cận dịch vụ y tế ở nông thôn còn hạn chế so với thủ đô.',
      'Thanh toán bằng thẻ rất hiếm bên ngoài các khách sạn lớn, nên thường phải chủ động rút tiền mặt và tính toán nơi có ATM.',
      'Chữ Lào có thể mất khá lâu để làm quen; đọc thực đơn, biểu mẫu và biển hiệu thường đòi hỏi sự kiên nhẫn.',
    ],
  },
  Malaysia: {
    tagline:
      'Thiên đường ẩm thực đường phố, rừng già xanh thẳm, đô thị hiện đại và nhịp sống đa văn hóa thân tình.',
    realityCheck:
      'Ngoài các tuyến đường sắt trung tâm Kuala Lumpur, người dân phụ thuộc nhiều vào ô tô; luật liên bang cũng có những quy định bảo thủ liên quan đến LGBTQ+.',
    culture:
      'Ba truyền thống ẩm thực Malay, Hoa và Ấn cùng hiện diện trên một bàn ăn, trong khi lịch lễ hội nối tiếp nhau: những buổi mở cửa đón khách dịp Hari Raya, đoàn tụ Tết Nguyên đán và tiệc Deepavali. Người dân thuộc các tôn giáo khác thường được mời tham dự những dịp này. Sầu riêng có hẳn một văn hóa thưởng thức riêng, với các giống theo mùa được bàn luận sôi nổi như bảng xếp hạng bóng đá. Các bang ven biển phía đông giữ nhịp sống Malay-Hồi giáo đậm nét hơn những thành phố đa văn hóa ở bờ biển phía tây.',
    people:
      'Khả năng hòa nhập giữa nhiều nền văn hóa là một thế mạnh của người Malaysia: tiếng Anh đóng vai trò ngôn ngữ chung thứ hai, việc chuyển đổi ngôn ngữ trong cùng cuộc trò chuyện diễn ra thường xuyên, và một bữa ăn luôn là lời mời kết nối. Phép lịch sự đề cao sự nhẹ nhàng — dùng tay phải khi trao nhận đồ vật và giữ bình tĩnh thay vì đối đầu. Người nước ngoài dễ hòa nhập; một gương mặt ngoại quốc không có gì lạ ở Kuala Lumpur hay Penang.',
    costOfLiving:
      'Giá trị nhận được so với số tiền bỏ ra rất tốt: bữa ăn tại các quầy hàng bình dân rẻ, tiền thuê nhà ở Kuala Lumpur ngoài khu trung tâm đắt đỏ vẫn tương đối vừa phải, và các chuyến xe công nghệ có giá thấp. Ô tô là ngoại lệ đáng kể — thuế nhập khẩu khiến việc sở hữu và sử dụng xe khá tốn kém. Chuyến bay nội địa và các chợ nông sản giúp chi phí đi lại, mua thực phẩm vẫn dễ chịu với nhiều mức ngân sách.',
    workday:
      'Phần lớn nơi làm việc hoạt động từ 9 giờ sáng đến 5 giờ chiều, thứ Hai đến thứ Sáu. Tuy nhiên, Kelantan, Terengganu và Kedah áp dụng cuối tuần thứ Sáu–thứ Bảy để phù hợp với lịch cầu nguyện. Bữa trưa thứ Sáu thường kéo dài đến giữa buổi chiều để đồng nghiệp Hồi giáo có thời gian đến nhà thờ Hồi giáo. Ghé quán mamak ăn roti canai và uống teh tarik buổi sáng gần như đã trở thành một nghi thức văn phòng.',
    evening:
      'Các quán mamak — quán ăn do cộng đồng người Ấn theo đạo Hồi vận hành, thường mở cửa suốt ngày đêm — là trung tâm của đời sống buổi tối: teh tarik được rót thêm, roti canai được tráng mỏng trên chảo, và đám đông đứng kín quán xem Ngoại hạng Anh. Những chợ đêm pasar malam luân phiên tổ chức tại các khu phố, bán satay, char kway teow cùng đủ loại đồ dùng gia đình.',
    upsides: [
      'George Town ở Penang thuộc nhóm thành phố di sản đáng sống nhất châu Á — nhà phố cổ, đồ ăn đường phố và trung tâm đủ nhỏ để đi bộ.',
      'Khắp nơi đều dùng được tiếng Anh, từ phòng khám đến giao tiếp với chủ nhà, giúp việc ổn định cuộc sống ban đầu khá thuận tiện.',
      'Rừng nhiệt đới, cao nguyên chè và các hòn đảo đều có thể đến bằng chuyến lái xe trong nước hoặc một chuyến bay ngắn.',
    ],
    downsides: [
      'Ngoài các tuyến đường sắt trung tâm Kuala Lumpur, người dân phụ thuộc nhiều vào ô tô; luật liên bang cũng có những quy định bảo thủ liên quan đến LGBTQ+.',
      'Mùa gió mùa ở bờ biển phía đông thường gây ngập đường hằng năm, chủ yếu từ tháng Mười Một đến tháng Ba.',
      'Quy định về thị thực lưu trú dài hạn đã thay đổi nhiều lần trong những năm gần đây, nên cần kiểm tra chính sách hiện hành trước khi lập kế hoạch.',
    ],
  },
  Mongolia: {
    tagline:
      'Thảo nguyên trải dài bất tận, di sản du mục lâu đời và thủ đô không ngừng chuyển mình.',
    realityCheck:
      'Không khí mùa đông ở Ulaanbaatar thuộc hàng ô nhiễm nhất thế giới, còn khoảng cách giữa các dịch vụ rất lớn.',
    culture:
      "Trên thảo nguyên, lòng hiếu khách là một quy tắc không cần cảnh sát thực thi: người lạ đứng trước cửa lều ger sẽ được mời trà sữa, thịt cừu và chỗ nghỉ mà không bị hỏi han. Mùa hè là mùa 'airag' — sữa ngựa lên men — khi các gia đình chăn nuôi cưỡi ngựa hàng giờ để thăm những người hàng xóm ở xa; khoảng cách ở đây khiến khái niệm 'gần nhà' mang một ý nghĩa khác. Ngay cả người Mongolia sinh ra ở thành phố cũng duy trì truyền thống này, dựng trại hè bên ngoài đô thị.",
    people:
      'Người Mongolia thẳng thắn đến mức ban đầu có thể bị hiểu là cộc cằn, nhưng dần dần bạn sẽ nhận ra đó là sự chân thành: hỏi về tuổi tác, công việc hay gia đình là cách mở đầu câu chuyện, không phải xâm phạm riêng tư. Giới trẻ thành thị thường có tư duy quốc tế và biết nhiều ngôn ngữ, trong khi người lớn tuổi ở nông thôn có thể chỉ nói tiếng Mongolia. Lòng hiếu khách còn mang tính cạnh tranh — làm chủ nhà chu đáo là điều đem lại địa vị thực sự.',
    costOfLiving:
      'Chi phí sinh hoạt rẻ theo tiêu chuẩn khu vực: thịt và sản phẩm sữa dồi dào, bữa ăn nhà hàng ở Ulaanbaatar có giá vừa phải, còn tiền thuê nhà trong thành phố vẫn tương đối hợp lý. Hàng nhập khẩu và rau trái mùa thường đắt hơn. Chi phí sưởi ấm mùa đông là khoản mà mọi gia đình đều phải tính đến trong ngân sách.',
    workday:
      'Ulaanbaatar thường vận hành theo giờ làm việc 9 giờ sáng đến 6 giờ tối, xoay quanh các ngành chính phủ, ngân hàng và khai khoáng, với một bữa trưa nóng hổi được ăn ngoài bàn làm việc. Trên thảo nguyên, ngày làm việc thuộc về đàn gia súc: việc chăn nuôi phụ thuộc vào thời tiết và mùa, chứ không theo giờ hành chính.',
    evening:
      'Mùa đông, khói than phủ lên các khu ger ngoại ô khiến mọi người ở trong nhà từ sớm — tại trung tâm thương mại, quán cà phê hoặc trong những căn hộ. Mùa hè lại hoàn toàn khác: công viên đông người đến khuya, lễ hội Naadam tháng Bảy thu hút đám đông, và giới trẻ Ulaanbaatar tạo nên một đời sống quán bar sôi động hơn nhiều người tưởng.',
    upsides: [
      'Một trong những vùng đất hiếm hoi còn lại nơi chuyến lái xe cả ngày có thể kết thúc tại một căn ger, bên những người bạn mới gặp chỉ một giờ trước đó.',
      'Cashmere là ngành sản xuất trong nước; áo len và áo khoác chất lượng cao có thể mua tại cửa hàng xuất xưởng với giá tốt.',
      "'Tsagaan Sar' — Tết âm lịch, nghĩa là 'Trăng Trắng' — biến cả đất nước thành chuỗi những bữa tiệc gia đình, và người ngoài cũng thường được mời tham gia.",
    ],
    downsides: [
      'Không khí mùa đông ở Ulaanbaatar thuộc hàng ô nhiễm nhất thế giới, còn khoảng cách giữa các dịch vụ rất lớn.',
      'Cái lạnh khắc nghiệt của khí hậu lục địa đòi hỏi chuẩn bị kỹ: mặc nhiều lớp khi ra ngoài và dùng thiết bị sưởi động cơ trong những đợt rét sâu.',
      'Việc thanh toán bằng thẻ giảm nhanh khi ra khỏi thủ đô, nên chuẩn bị tiền mặt là điều cần thiết cho những chuyến đi đường dài.',
    ],
  },
  Myanmar: {
    tagline:
      'Miền đất của những ngôi chùa vàng, đồng bằng ven sông và bản sắc văn hóa đa dạng.',
    realityCheck:
      'Tình hình an ninh và khả năng tiếp cận dịch vụ biến động; nên tra cứu hướng dẫn chính thức hiện tại.',
    culture:
      'Những ngôi chùa dát vàng là nơi sinh hoạt cộng đồng chứ không chỉ là di tích: các bậc thềm Shwedagon đông kín gia đình vào lúc chạng vạng, còn lễ hội chùa theo âm lịch mới là những ngày hội lớn trong năm. Hầu như ai cũng mặc longyi — một tấm vải quấn quanh người — và thoa thanaka, loại bột làm từ vỏ cây nghiền, lên má để chống nắng. Thingyan, lễ hội té nước vào tháng Tư, đánh dấu năm mới bằng những ngày vui náo nhiệt và ướt sũng.',
    people:
      'Người dân thường lịch thiệp, hài hước nhẹ nhàng và hào phóng với đồ ăn đến mức khiến người khác ngạc nhiên: đĩa của khách được thêm thức ăn trước khi kịp cạn. Sự tò mò dành cho người nước ngoài thường cởi mở và chân thành. Các gia đình vừa giữ lòng kiên nhẫn sâu sắc gắn với Phật giáo, vừa có khiếu hài hước châm biếm về hoàn cảnh; những cuộc trò chuyện thường ấm áp hơn những gì tiêu đề báo chí gợi ra.',
    costOfLiving:
      'Chi phí sinh hoạt hằng ngày thuộc hàng thấp nhất châu Á: bữa ăn ở chợ, dịch vụ may đo và những chuyến xe xích lô đều rất rẻ. Tuy nhiên, nền kinh tế phần lớn hoạt động phi chính thức và dựa vào tiền mặt; hàng nhập khẩu vừa đắt vừa khan hiếm. Giá cả biến động theo giá nhiên liệu và tỷ giá, vì vậy việc cân đối ngân sách cần được thực hiện thường xuyên thay vì chỉ lập kế hoạch một lần.',
    workday:
      "Kể từ cuộc đảo chính năm 2021, nhiều việc làm đã biến mất hoặc chuyển sang khu vực phi chính thức; tình trạng cắt điện theo lịch kéo dài nhiều giờ trong ngày, và không ít người vẫn làm việc phải chuyển sang làm tại nhà hoặc ở nước ngoài. Dù vậy, chợ và văn phòng vẫn tiếp tục hoạt động. Quán trà vẫn là trung tâm thực sự của đời sống hằng ngày: trà sữa ngọt 'lahpet yay' và salad lá trà 'lahpet thohk' góp mặt trong hầu hết các cuộc gặp gỡ, thương lượng và trò chuyện.",
    evening:
      'Lịch sinh hoạt buổi tối thường bị chi phối bởi tình trạng mất điện: máy phát điện chạy bên ngoài nhà hàng, còn các quán trà thắp nến vẫn mở cửa. Đời sống xã hội thường diễn ra trong những không gian gần gũi và yên tĩnh — bữa cơm gia đình, ghé thăm tu viện hoặc gọi điện cho người thân đang sống rải rác sau những biến động.',
    upsides: [
      'Một quốc gia nhưng có sự đa dạng vùng miền rất lớn: làng nổi trên hồ Inle, các thị trấn vùng đồi Shan và đồng bằng châu thổ đều có ẩm thực cùng phương ngữ riêng.',
      'Tiếng Anh vẫn được sử dụng nhờ nền giáo dục từ những thời kỳ trước, và nhiều người làm nghề chuyên môn có thể giao tiếp khá thoải mái.',
      'Chợ sáng có nguồn nông sản phong phú — cá sông, rau thơm và rau xanh — với giá rất thấp.',
    ],
    downsides: [
      'Tình hình an ninh và khả năng tiếp cận dịch vụ biến động; nên tra cứu hướng dẫn chính thức hiện tại.',
      'Việc làm chính thức còn khan hiếm, khiến nhiều người phải xoay xở giữa công việc phi chính thức và buôn bán nhỏ.',
      'Việc duy trì kết nối có thể đòi hỏi các giải pháp thay thế: hạn chế dữ liệu di động thay đổi theo thời điểm, và liên lạc với bên ngoài thường phụ thuộc vào tình trạng này.',
    ],
  },
  'North Korea': {
    tagline:
      'Một đất nước khép kín, với thủ đô Bình Nhưỡng hoành tráng và bộ máy nhà nước kiểm soát nghiêm ngặt.',
    realityCheck:
      'Không thể tự do chuyển đến sinh sống độc lập; người nước ngoài chỉ có thể đến theo các chuyến tham quan được phê duyệt hoặc nhiệm vụ công tác được cấp phép, dưới sự giám sát nghiêm ngặt.',
    culture:
      "Ngay cả lịch cũng mang màu sắc chính trị: báo chí ghi cả năm theo Dương lịch lẫn lịch 'Juche' — hệ thống tính năm riêng của nhà nước, lấy năm sinh Kim Il-sung làm mốc — và những ngày lễ lớn nhất thường là sinh nhật lãnh đạo chứ không phải lễ hội âm lịch. Khi các màn đồng diễn quy mô lớn được tổ chức, hàng chục nghìn người phối hợp tạo thành một hình ảnh khổng lồ trên sân vận động — một loại hình trình diễn quy mô hiếm nơi nào khác có. Đời sống hằng ngày được tổ chức quanh các đơn vị công tác và khu dân cư, thay vì xoay quanh từng cá nhân.",
    people:
      'Các mối quan hệ xã hội chủ yếu hình thành trong những nhóm được phân công — đồng nghiệp, nhóm học tập và tổ dân phố — nên tình bạn có vẻ được sắp đặt hơn là tự do lựa chọn, nhưng vẫn có thể rất ấm áp trong phạm vi ấy. Những cuộc tiếp xúc với người nước ngoài được giám sát chứ không hoàn toàn bị cấm; sự tò mò chân thành có thể xuất hiện từ cả hai phía, nhưng thường được thể hiện thận trọng. Khiếu hài hước vẫn tồn tại, dù người ta phải cân nhắc kỹ cách thể hiện.',
    costOfLiving:
      'Tiền bạc vận hành khác biệt đáng kể: phần lớn công dân được nhà nước phân bổ nhà ở và cung cấp các nhu yếu phẩm theo định mức, nên những khoản chi tiền mặt thường khá hạn chế. Người nước ngoài được phép cư trú sống trong một nền kinh tế gần như tách biệt — nhà ở được chỉ định, một số cửa hàng bán hàng nhập khẩu và mức giá không phản ánh tiền lương của người dân địa phương. Trên thực tế, chi phí phụ thuộc gần như hoàn toàn vào người chi trả và điều kiện của từng thỏa thuận.',
    workday:
      'Việc làm thường do nhà nước phân công và tuần làm việc kéo dài sáu ngày. Thứ Bảy là ngày làm việc bình thường tại nhà máy, nông trường hợp tác xã và cơ quan nhà nước; sau giờ làm, người lao động có thể tham gia các buổi học tập tập thể. Cuộc sống vận hành theo lịch trình của nhà nước, trong khi ngay cả Bình Nhưỡng cũng thỉnh thoảng bị mất điện.',
    evening:
      'Buổi tối thường được tổ chức theo lịch thay vì diễn ra tự phát: các cuộc họp nhóm công nhân, chương trình truyền hình được phép phát sóng và những buổi múa tập thể định kỳ tại quảng trường. Đời sống giải trí riêng tư theo kiểu phương Tây hầu như không tồn tại; các gia đình sinh hoạt tùy theo nguồn điện có được trong đêm.',
    upsides: [
      'Tàu điện ngầm Bình Nhưỡng giống như một cung điện dưới lòng đất, với đèn chùm và tranh bích họa tại những nhà ga sâu thuộc hàng nhất thế giới.',
      'Khi các màn đồng diễn được tổ chức, người dân có cơ hội tận mắt xem một loại hình trình diễn quy mô lớn hiếm thấy ở nơi khác.',
      'Những vùng núi như Myohyang và Kumgang vẫn gần như nguyên sơ, với rừng thông, chùa chiền và rất ít khách tham quan.',
    ],
    downsides: [
      'Không thể tự do chuyển đến sinh sống độc lập; người nước ngoài chỉ có thể đến theo các chuyến tham quan được phê duyệt hoặc nhiệm vụ công tác được cấp phép, dưới sự giám sát nghiêm ngặt.',
      'Việc đi lại trong nước cần giấy phép và người hướng dẫn hoặc hộ tống; ngay cả người dân địa phương cũng phải làm giấy tờ khi muốn sang tỉnh khác.',
      'Thông tin liên lạc bị kiểm soát chặt chẽ: mạng nội bộ trong nước thay thế internet toàn cầu, còn các cuộc gọi quốc tế rất hiếm và chịu sự giám sát.',
    ],
  },
  Philippines: {
    tagline:
      '7000 hòn đảo nhiệt đới, tiếng hát karaoke rộn ràng và lòng hiếu khách nồng hậu.',
    realityCheck:
      'Metro Manila thường xuyên ùn tắc nghiêm trọng; mùa bão kéo theo những trận mưa lớn, còn chất lượng internet giữa các khu vực có sự chênh lệch đáng kể.',
    culture:
      'Gia đình luôn là trung tâm của mọi thứ: nhiều thế hệ cùng chung sống dưới một mái nhà, người Philippines xa quê trở về (balikbayan) thường mang theo cả thùng quà, và không khí Giáng sinh đã bắt đầu từ tháng Chín. Jeepney — những chiếc xe có nguồn gốc từ xe jeep quân sự Mỹ, được kéo dài và trang trí sặc sỡ — vẫn là phương tiện đi lại quen thuộc của người dân. Mỗi barangay (đơn vị hành chính cấp cơ sở) đều có lễ hội riêng và sân bóng rổ, hai thứ gần như không thể thiếu trong đời sống cộng đồng.',
    people:
      'Người dân thường cởi mở, thân thiện ngay lần đầu gặp mặt. Họ hay dùng sự hài hước để vượt qua khó khăn; lời trêu chọc thân tình là dấu hiệu bạn đã được xem như người quen. Người lạ được mời đến họp mặt gia đình có thể nhanh chóng thành nhân vật trong ảnh chụp chung. Tiếng Anh phổ biến giúp việc giao tiếp và kết bạn dễ dàng hơn nhiều. Tinh thần bayanihan — hàng xóm cùng chung tay giúp đỡ nhau — vẫn hiện diện trong đời sống đô thị: đôi khi cả con phố sẽ xúm lại giúp bạn chuyển một chiếc sofa.',
    costOfLiving:
      'Chi phí sinh hoạt khá dễ chịu nếu sống ngoài những khu căn hộ cao cấp ở Makati. Bữa ăn ở chợ và vé jeepney rất rẻ, còn tiền thuê nhà tại các tỉnh thường thấp hơn nhiều so với Metro Manila. Ngược lại, hàng nhập khẩu, đồ điện tử và máy điều hòa chất lượng tốt thường có giá cao. Với ngân sách vừa phải, bạn vẫn có thể đi máy bay giữa các đảo để khám phá nhiều vùng khác nhau của đất nước.',
    workday:
      'Có thể nói Philippines vận hành theo hai nhịp làm việc song song. Văn phòng và cơ quan nhà nước thường làm từ 8 giờ sáng đến 5 giờ chiều, với một bữa ăn nhẹ khoảng 3 giờ chiều gọi là merienda — có thể là bánh chuối turon, bánh puto hoặc mì mua từ những quầy hàng trong tòa nhà. Trong khi đó, ngành BPO (dịch vụ thuê ngoài quy trình kinh doanh) với hơn một triệu lao động thường làm ca đêm theo giờ Mỹ, rồi ngủ vào ban ngày để nghỉ ngơi.',
    evening:
      'Các trung tâm thương mại gần như trở thành điểm sinh hoạt buổi tối của người dân. Những khu phức hợp SM và Ayala có máy lạnh, mở cửa đến muộn và vừa là nơi tập gym, gặp gỡ bạn bè, vừa là điểm ăn tối. Sau đó, nhiều gia đình quây quần hát videoke, hoặc ghé các quán ven đường ăn đồ nướng inihaw và uống bia San Miguel.',
    upsides: [
      'Tiếng Anh được sử dụng rộng rãi trong hầu hết mọi lĩnh vực, từ hợp đồng, khám chữa bệnh đến giao tiếp hằng ngày, giúp người nước ngoài dễ thích nghi khi mới chuyển đến.',
      'Nguồn kiều hối từ cộng đồng người Philippines ở nước ngoài rất lớn, góp phần duy trì kinh tế gia đình và tạo nên văn hóa hiếu khách, coi trọng giáo dục.',
      'Với hàng nghìn hòn đảo và đường bờ biển dài, những chuyến đi biển cuối tuần là lựa chọn quen thuộc, không nhất thiết phải chờ đến kỳ nghỉ dài.',
    ],
    downsides: [
      'Metro Manila thường xuyên ùn tắc nghiêm trọng; mùa bão kéo theo những trận mưa lớn, còn chất lượng internet giữa các khu vực có sự chênh lệch đáng kể.',
      'Ở các tỉnh, tình trạng mất điện vẫn xảy ra, nên nhiều gia đình phải chuẩn bị máy phát điện hoặc pin dự phòng.',
      'Dịch vụ y tế chuyên sâu chủ yếu tập trung tại Manila và Cebu. Nếu gặp vấn đề sức khỏe phức tạp, bạn có thể phải đi xa và chờ đợi lâu để được điều trị.',
    ],
  },
  Singapore: {
    tagline:
      'Đảo quốc xanh giữa lòng đô thị tương lai, ẩm thực đường phố trứ danh và nhịp sống hiện đại.',
    realityCheck:
      'Tiền thuê nhà tư nhân và chi phí sở hữu ô tô thuộc hàng đắt đỏ nhất thế giới. Khí hậu nóng ẩm quanh năm, trong khi môi trường làm việc có tính cạnh tranh cao.',
    culture:
      'Trật tự và kỷ luật thuộc về nếp sống nơi đây. Quy định nghiêm khắc và mức phạt cao đã rèn thói quen tuân thủ luật lệ; ngay tàu điện cũng có biển cấm mang sầu riêng, lời lẽ lịch sự nhưng dứt khoát. Không gian công cộng thường sạch sẽ, giữ gìn cẩn thận. Phần lớn người dân sống trong các khu nhà ở công cộng HDB, nơi khoảng không gian chung ở tầng trệt (void deck) thành nơi tổ chức đám cưới, tang lễ hay ván cờ của người lớn tuổi. Tâm lý kiasu — sợ thua thiệt, sợ bỏ lỡ cơ hội — hiện rõ từ chuyện xếp hàng học thêm đến các bữa tiệc buffet.',
    people:
      'Người Singapore thường thực tế, nhanh nhẹn, sử dụng nhiều ngôn ngữ và thân thiện hơn vẻ ngoài có phần lạnh lùng. Đồng nghiệp có thể chưa thân thiết với bạn nhưng đã sẵn lòng rủ đi ăn. Văn hóa xếp hàng được coi trọng, còn những cuộc trò chuyện xã giao thường ngắn gọn. Người dân khá thẳng thắn trong giao tiếp, nhưng điều đó không đồng nghĩa với thiếu lịch sự. Mọi người thường gặp nhau ở quán ăn và trung tâm thương mại hơn là nhà riêng, nhất là khi mối quan hệ còn mới.',
    costOfLiving:
      'Nơi đây có một nghịch lý thú vị: tiền thuê nhà tư nhân và chi phí sở hữu ô tô thuộc hàng đắt đỏ nhất thế giới, nhưng một bữa ăn ở trung tâm ẩm thực bình dân chỉ khoảng 4–6 đô Singapore (S$), còn vé MRT khá rẻ. Rượu bia và căn hộ cao cấp có thể khiến ngân sách đội lên đáng kể, nhưng ăn uống bên ngoài không nhất thiết phải tốn kém. Các dịch vụ công như thư viện, hồ bơi và giao thông công cộng có chất lượng tốt so với chi phí người dân phải bỏ ra.',
    workday:
      'Ngành ngân hàng và công nghệ góp phần định hình nhịp làm việc tại Singapore. Giờ hành chính thường là 9 giờ sáng đến 6 giờ tối, nhưng ở một số công ty, nhân viên vẫn làm việc đến muộn; ra về đúng giờ đôi khi có thể bị nhìn nhận là chưa đủ nhiệt tình. Bữa trưa thường là khoảng nghỉ được mong đợi nhất trong ngày: mọi người xếp hàng tại các trung tâm ẩm thực để mua cơm gà hoặc laksa kiểu Katong, với mức giá đôi khi còn thấp hơn một ly latte ở nhiều nơi khác.',
    evening:
      'Buổi tối thường xoay quanh những bữa ăn tại trung tâm ẩm thực, chạy bộ dọc bờ vịnh Marina Bay hoặc gặp bạn bè uống nước ở Clarke Quay và các quán kopitiam (quán cà phê kiểu địa phương). Cuối tuần, nhiều người tranh thủ săn vé máy bay giá rẻ để đi nước ngoài, hoặc bắt xe buýt qua đường nối sang Johor Bahru của Malaysia để mua sắm và ăn uống với giá mềm hơn.',
    upsides: [
      'Văn hóa ẩm thực tại các trung tâm ăn uống bình dân đã được UNESCO ghi danh là di sản văn hóa phi vật thể. Những món ăn ngon, giá phải chăng luôn có sẵn ngay gần nhà.',
      'Mạng lưới MRT kết hợp với việc đi bộ có thể đáp ứng gần như mọi nhu cầu đi lại, khiến ô tô trở thành phương tiện không thực sự cần thiết.',
      'Thủ tục hành chính bằng tiếng Anh, quy trình làm việc rõ ràng và dịch vụ công trực tuyến phát triển giúp người mới chuyển đến nhanh chóng ổn định cuộc sống.',
    ],
    downsides: [
      'Tiền thuê nhà tư nhân và chi phí sở hữu ô tô thuộc hàng đắt đỏ nhất thế giới. Khí hậu nóng ẩm quanh năm, trong khi môi trường làm việc có tính cạnh tranh cao.',
      'Áp lực học hành ảnh hưởng sâu sắc đến đời sống gia đình. Lịch thi cử dày đặc và chi phí học thêm là những khoản phải tính đến khi nuôi dạy con tại đây.',
      'Việc xin thường trú nhân phụ thuộc vào quyết định của cơ quan chức năng và có thể kéo dài. Để có được sự ổn định lâu dài, nhiều người phải trải qua nhiều năm gia hạn giấy phép cư trú.',
    ],
  },
  'Timor-Leste': {
    tagline:
      'Quốc gia trẻ nhất Đông Nam Á, với biển ngọc san hô, núi rừng cà phê và sức sống kiên cường.',
    realityCheck:
      'Ngoài thủ đô Dili, cơ sở hạ tầng và dịch vụ y tế còn hạn chế. Muốn sử dụng nhiều dịch vụ thiết yếu, bạn cần biết tiếng Tetum hoặc tiếng Bồ Đào Nha.',
    culture:
      'Đất nước mới giành độc lập vào năm 2002, nên bản sắc quốc gia vẫn mang dấu ấn của nhiều lớp lịch sử: kiến trúc thuộc địa Bồ Đào Nha, đời sống làng quê nói tiếng Tetum, truyền thống Công giáo và ký ức về cuộc đấu tranh giành độc lập mà hầu như gia đình nào cũng có liên hệ. Vải dệt thủ công tais thường được mặc hoặc trao tặng trong các dịp lễ nghi. Những ngày kỷ niệm độc lập và sự kiện quốc gia có vai trò quan trọng trong đời sống cộng đồng, đôi khi còn nổi bật hơn các hoạt động thương mại.',
    people:
      'Người dân thường điềm đạm, chân thành và không thích vội vàng. Việc chào hỏi rất quan trọng; người lớn tuổi thường được chào trước, còn những cuộc trò chuyện có thể kéo dài một cách thoải mái. Lòng tin được xây dựng qua những hành động giúp đỡ nhỏ lặp đi lặp lại, chứ không phải qua vài lời xã giao ban đầu. Các buổi lễ thường mở rộng cho cộng đồng tham gia: nếu bạn kiên nhẫn và biết chào hỏi lễ phép, người lạ cũng có thể được mời ngồi cùng.',
    costOfLiving:
      'Những nhu yếu phẩm địa phương như rau củ ngoài chợ, gạo và cá tươi thường có giá rẻ; tiền thuê nhà bình dân ở Dili cũng tương đối dễ chịu. Tuy nhiên, thực phẩm đóng gói và hàng nhập khẩu, cũng như các bữa ăn tại nhà hàng, thường đắt hơn phía bên kia biên giới Indonesia do thị trường nhỏ và chi phí vận chuyển cao. Thợ sửa chữa có tay nghề không nhiều, nên việc sửa nhà hay thiết bị có thể mất cả thời gian lẫn tiền bạc.',
    workday:
      'Nền kinh tế chính thức còn nhỏ và tập trung chủ yếu vào khu vực công. Phần lớn cơ quan chính phủ, tổ chức phi chính phủ (NGO) và các văn phòng sử dụng nguồn vốn từ dầu mỏ đều đặt tại Dili. Ở những nơi khác, người dân chủ yếu làm nông, đánh cá hoặc trồng cà phê — một trong những mặt hàng xuất khẩu quan trọng của đất nước. Nhiều người bắt đầu ngày mới từ sớm để tránh cái nóng ban ngày.',
    evening:
      'Khi mặt trời lặn, người dân Dili thường tìm đến khu vực ven biển. Những quầy cá nướng và đồ uống lạnh ở bãi Areia Branca, các trận bóng chuyền trên cát và những cuộc trò chuyện kéo dài bên mặt nước tạo nên không khí buổi tối thư thả. Ở ngoài thủ đô, mọi người thường trở về khu nhà của gia đình và dành thời gian cho sinh hoạt cộng đồng, nhà thờ.',
    upsides: [
      'Dân số Timor-Leste thuộc nhóm trẻ nhất thế giới, tạo nên bầu không khí năng động với nhiều người trẻ trong đời sống thường ngày.',
      'Bạn có thể đi từ những vùng biển nhiều rạn san hô ở bờ bắc đến các ngọn đồi mát mẻ của Maubisse trong một chuyến đi cuối tuần.',
      'Tiếng Tetum tương đối dễ học và có thể sử dụng được sau vài tháng, giúp bạn hòa nhập với đời sống địa phương và giao tiếp ở các vùng nông thôn.',
    ],
    downsides: [
      'Ngoài thủ đô Dili, cơ sở hạ tầng và dịch vụ y tế còn hạn chế. Muốn sử dụng nhiều dịch vụ thiết yếu, bạn cần biết tiếng Tetum hoặc tiếng Bồ Đào Nha.',
      'Việc làm hưởng lương chủ yếu tập trung ở cơ quan nhà nước, các tổ chức phi chính phủ và một số dự án được tài trợ. Khu vực kinh tế tư nhân còn rất nhỏ.',
      'Đường núi vào mùa mưa dễ biến thành đường bùn lầy, nhiều đoạn phải đi qua sông suối. Vì vậy, việc đi lại cần được tính toán kỹ theo mùa và tình hình thời tiết.',
    ],
  },
  Fiji: {
    tagline:
      "Ba trăm ba mươi hòn đảo nhiệt đới, đầm phá xanh ngọc và lời chào 'Bula' nồng hậu.",
    realityCheck:
      'Mùa bão thường kéo dài từ tháng 11 đến tháng 4; việc đi lại giữa các đảo không đơn giản, còn người nước ngoài phải tuân theo những quy định riêng khi thuê đất thuộc sở hữu cộng đồng.',
    culture:
      'Hai di sản văn hóa lớn cùng hiện diện trên quần đảo này. Đời sống người iTaukei xoay quanh khái niệm vanua — đất đai, cộng đồng và hệ thống tù trưởng gắn chặt với nhau. Khi vào làng, khách thường phải làm nghi thức sevusevu, dâng rễ kava như lời chào và sự tôn trọng. Cộng đồng Indo-Fiji, hậu duệ lao động từng đến các đồn điền mía, mang theo đền Hindu, lễ Diwali và ẩm thực đậm chất Ấn Độ. Bóng bầu dục là niềm đam mê chung, và ngày thi đấu thành dịp tụ họp của cả cộng đồng.',
    people:
      "Người Fiji thường chào hỏi nhiệt tình, dễ mỉm cười và rất thích đùa vui. Khách đến thăm thường được mời tham gia sinh hoạt trong làng thay vì chỉ đứng ngoài quan sát. Trong những tình huống bất đồng, người dân có xu hướng tránh đối đầu trực tiếp; một câu trả lời nhẹ nhàng như 'để xem đã' đôi khi thực chất là lời từ chối. Người lớn tuổi và các tù trưởng được dành sự kính trọng đặc biệt, vì vậy người ngoài cũng nên chú ý giữ phép tắc khi giao tiếp.",
    costOfLiving:
      'Chi phí sinh hoạt có sự khác biệt rõ giữa hàng hóa địa phương và hàng nhập khẩu. Rau củ ngoài chợ, cá tươi và xe buýt thường khá rẻ, trong khi thực phẩm nhập khẩu, nhiên liệu và vật liệu xây dựng đắt hơn do chi phí vận chuyển đến các đảo. Tiền thuê nhà ở Suva và Nadi tương đối hợp lý so với nhiều nơi khác trong khu vực. Tuy nhiên, mức lương tại địa phương cũng không cao, nên cần cân nhắc thu nhập cùng với chi phí sinh hoạt thay vì chỉ nhìn vào giá cả.',
    workday:
      'Việc làm trong khu vực nhà nước chiếm vai trò quan trọng. Giờ bắt đầu làm việc buổi sáng khá linh hoạt, thường từ 7 đến 9 giờ. Kava bị cấm sử dụng trong các văn phòng chính phủ, nhưng điều đó không có nghĩa nó vắng mặt trong đời sống công sở — những buổi tụ họp uống kava thường diễn ra sau giờ làm. Các hoạt động của làng và nhà thờ cũng thường xuyên được ưu tiên, khiến lịch sinh hoạt trong tuần có thể thay đổi.',
    evening:
      'Những buổi tụ họp uống kava, thường được gọi là grog session, là một phần quen thuộc của đời sống buổi tối. Mọi người ngồi thành vòng tại nhà sinh hoạt cộng đồng, gara hoặc nhà riêng, cùng uống kava (yaqona) từ lúc chập tối đến tận khuya. Giữa các lượt uống thường có tiếng đàn guitar và những ván bài. Riêng Chủ nhật gần như dành trọn cho nhà thờ và các hoạt động tôn giáo.',
    upsides: [
      'Bóng bầu dục là niềm đam mê chung của cả nước. Trẻ em lớn lên cùng trái bóng, còn những dịp đội tuyển thi đấu quốc tế thường trở thành sự kiện được cả cộng đồng quan tâm.',
      'Diwali, Eid và Giáng sinh đều là những dịp lễ lớn trong năm, phản ánh sự đa dạng tôn giáo và văn hóa của Fiji.',
      'Khu vực nội địa của đảo Viti Levu có nhiều sông, rừng mưa nhiệt đới và đường làng, rất thích hợp cho những chuyến khám phá thiên nhiên cuối tuần.',
    ],
    downsides: [
      'Mùa bão thường kéo dài từ tháng 11 đến tháng 4; việc đi lại giữa các đảo không đơn giản, còn người nước ngoài phải tuân theo những quy định riêng khi thuê đất thuộc sở hữu cộng đồng.',
      'Ngoài Suva và Nadi, số lượng cửa hàng, ngân hàng và dịch vụ chuyên môn giảm đi nhanh chóng. Những nhu cầu đặc biệt có thể buộc bạn phải đến các thành phố lớn.',
      'Khí hậu nóng ẩm khiến nhà cửa dễ bị nấm mốc. Việc phơi nệm, giữ nhà thông thoáng và sơn sửa định kỳ là những công việc gần như phải làm theo mùa.',
    ],
  },
  Kiribati: {
    tagline:
      'Những đảo san hô ngay giữa đường xích đạo, trải rộng khắp Thái Bình Dương và chênh vênh trước biến đổi khí hậu.',
    realityCheck:
      'Nguồn nước ngọt và hàng hóa tiếp tế phụ thuộc nhiều vào các chuyến tàu vận tải, còn triều cường ngày càng gây ngập lụt tại một số khu vực của Tarawa.',
    culture:
      'Hát hợp xướng gần như là nét nghệ thuật đặc trưng của Kiribati. Tiếng hát nhiều bè vang trong các nhà thờ khắp những đảo san hô, còn các lễ hội tôn giáo góp phần định hình lịch sinh hoạt cả năm. Đất đai thường được truyền qua nhiều thế hệ trong gia đình và hiếm khi được đem bán. Vì vậy, muốn gắn bó lâu dài với một nơi, bạn cần có mối liên hệ với cộng đồng chứ không đơn thuần là khả năng mua đất. Người dân hài hước khô khan, thường tự trào về cuộc sống xa xôi, biệt lập của mình; người mới đến cũng dần học cách bắt nhịp với kiểu đùa ấy.',
    people:
      'Người dân thường hiền hòa, vui tính và gắn bó chặt chẽ với cộng đồng. Người mới đến có thể được mời ăn uống và tham gia sinh hoạt chung chỉ sau một ngày. Việc ăn một mình đôi khi còn bị xem là khá lạ. Trong trò chuyện, lắng nghe được coi trọng hơn việc cố gắng thể hiện quan điểm. Người dân thường ngại nhận lời khen, nhưng những đóng góp thiết thực cho tập thể luôn được ghi nhớ.',
    costOfLiving:
      'Nếu dựa vào nguồn thực phẩm địa phương, chi phí sinh hoạt có thể rất thấp: cá, dừa và đất canh tác của gia đình đáp ứng được nhiều nhu cầu cơ bản. Ngược lại, hàng hóa phải vận chuyển bằng tàu từ nơi khác đến thường có giá cao do cước vận tải. Nam Tarawa, nơi phần lớn dân số sinh sống tập trung dọc theo một tuyến đường chính, có chi phí cao hơn các đảo xa nhưng cũng là nơi tập trung gần như toàn bộ cửa hàng và dịch vụ thiết yếu.',
    workday:
      'Nếu muốn làm công ăn lương, phần lớn cơ hội tập trung ở các cơ quan chính phủ tại Nam Tarawa. Trên những đảo xa, sinh kế chủ yếu đến từ việc chế biến cùi dừa khô (copra), thu hoạch dừa và đánh bắt cá ở các rạn san hô khi thủy triều rút. Nhà maneaba — công trình sinh hoạt cộng đồng có mái che và các mặt bên thông thoáng, thường nằm ở trung tâm mỗi làng — vẫn giữ vai trò quan trọng, là nơi họp bàn, tổ chức lễ hội và giải quyết tranh chấp.',
    evening:
      'Nhà maneaba cũng là trung tâm sinh hoạt vào buổi tối. Người dân tụ tập trò chuyện, hát hò và họp cộng đồng dưới mái nhà, trong khi tiếng đài Radio Kiribati vang lên từ chiếc loa của một gia đình gần đó. Khi thủy triều xuống, nhiều người tranh thủ ra rạn san hô đánh bắt cá. Chủ nhật gần như dành trọn cho các hoạt động tại nhà thờ.',
    upsides: [
      'Vùng biển rộng hàng triệu kilômét vuông bao quanh những đảo san hô nhỏ. Ở đây, biển không chỉ là cảnh quan mà còn là một phần thiết yếu của cuộc sống và bản sắc quốc gia.',
      'Quần đảo Line nằm rất xa về phía đông, đến mức đảo Kiritimati đón ngày mới sớm hơn hầu hết mọi nơi trên Trái Đất.',
      'Nhịp sống tương đối giản dị và ít áp lực: công việc, nhà thờ và thủy triều định hình sinh hoạt hằng ngày, không có cảnh chen chúc đi làm hay áp lực phải thể hiện bản thân.',
    ],
    downsides: [
      'Nguồn nước ngọt và hàng hóa tiếp tế phụ thuộc nhiều vào các chuyến tàu vận tải, còn triều cường ngày càng gây ngập lụt tại một số khu vực của Tarawa.',
      'Ngoài các công việc trong bộ máy nhà nước, cơ hội việc làm hưởng lương rất hạn chế. Người nước ngoài thường cần có công việc từ xa hoặc được tổ chức cử đến làm việc.',
      'Nếu cần điều trị y tế chuyên sâu, bệnh nhân thường phải được chuyển bằng máy bay sang Fiji. Đây là vấn đề mà các gia đình cần tính đến khi sinh sống lâu dài.',
    ],
  },
  'Marshall Islands': {
    tagline:
      'Quần đảo san hô của những người con biển cả, nơi nghệ thuật hàng hải truyền đời hòa cùng dấu ấn Hoa Kỳ.',
    realityCheck:
      'Người muốn sinh sống tại đây cần đáp ứng các điều kiện cư trú theo Hiệp ước Liên kết Tự do với Hoa Kỳ (Compact of Free Association). Quốc gia này cũng thường xuyên chịu ảnh hưởng của bão và có nguồn nước ngọt tự nhiên rất hạn chế.',
    culture:
      'Truyền thống hàng hải ăn sâu vào bản sắc người Marshall. Ngày trước, thủy thủ dùng bản đồ làm từ nan lá cọ và vỏ sò để ghi hướng đi cùng quy luật sóng biển, thay vì vị trí các hòn đảo. Nghề đóng thuyền truyền thống nay được đưa trở lại trường học. Nhà thờ giữ vai trò quan trọng hằng tuần; tiếng Marshall và tiếng Anh cùng xuất hiện trên biển hiệu, giấy tờ và bảng thánh ca. Nhiều gia đình có người thân sống ở Springdale, bang Arkansas, và vẫn duy trì mối gắn bó gần gũi với họ như với người thân ở thủ đô Majuro.',
    people:
      'Nghĩa vụ với gia đình được đặt lên hàng đầu. Khi người thân đến thăm, gia đình chủ nhà thường lo chỗ ở, thức ăn và cả tiền bạc mà không cần phải bàn bạc nhiều. Người dân có khiếu hài hước khô khan, còn nhà thờ là trung tâm kết nối cộng đồng. Người ngoài thường được đón tiếp thân thiện, nhưng vẫn chủ yếu được nhìn nhận là khách của một gia đình hay một người quen trong cộng đồng.',
    costOfLiving:
      'Chi phí sinh hoạt cao hơn vẻ ngoài của một quốc đảo nhỏ có thể khiến bạn nghĩ đến. Hầu hết hàng hóa đều phải vận chuyển qua Majuro, nên thực phẩm và đồ dùng nhập khẩu thường có giá cao. Trong khi đó, cá đánh bắt trong đầm phá và quả sa kê vẫn khá rẻ. Lương từ các cơ quan nhà nước là nguồn thu nhập chính của nhiều gia đình, còn đánh cá và buôn bán nhỏ giúp trang trải thêm. Rau củ tươi khá khan hiếm, đến mức đôi khi trở thành chủ đề được mọi người nhắc đến.',
    workday:
      'Ở Majuro, phần lớn việc làm tập trung trong khu vực nhà nước. Gần đây, tình trạng thiếu nhiên liệu còn khiến một số cơ quan chính phủ phải đóng cửa từ đầu giờ chiều, dù nhân viên vẫn được trả đủ lương. Ngoài công việc hưởng lương, nhiều người dành thời gian đánh cá, chế biến copra (cùi dừa khô) và thực hiện các nghĩa vụ với đại gia đình.',
    evening:
      'Buổi tối thường xoay quanh gia đình và các hoạt động cộng đồng: chơi bóng chuyền, tham gia sinh hoạt nhà thờ hoặc đánh bài dưới ánh đèn máy phát điện. Các quán bar dọc tuyến đường chính duy nhất ở Majuro thường đông hơn vào những dịp cuối tuần sau ngày phát lương. Trên các đảo xa, người dân thường tranh thủ đánh cá lúc chạng vạng rồi đi ngủ sớm.',
    upsides: [
      'Các công việc tại căn cứ quân sự Mỹ trên đảo Kwajalein có thể mang lại mức lương tương đương Mỹ cho lao động người Marshall, tạo ra cơ hội thu nhập hiếm có ngay tại địa phương.',
      'Cuộc sống gắn liền với đầm phá và biển cả: đánh cá, lặn biển hay ngồi dệt thủ công cùng gia đình đều là những hoạt động quen thuộc, không tốn nhiều tiền.',
      'Nền kinh tế sử dụng đô-la Mỹ và tiếng Anh được dùng trong các cơ quan, văn phòng giúp người mới đến dễ làm quen với nhiều hoạt động thực tế.',
    ],
    downsides: [
      'Người muốn sinh sống tại đây cần đáp ứng các điều kiện cư trú theo Hiệp ước Liên kết Tự do với Hoa Kỳ (Compact of Free Association). Quốc gia này cũng thường xuyên chịu ảnh hưởng của bão và có nguồn nước ngọt tự nhiên rất hạn chế.',
      'Ngoài các cơ quan nhà nước và căn cứ quân sự, cơ hội việc làm chính thức rất ít. Muốn phát triển sự nghiệp lâu dài, nhiều người phải chuyển đến Hawaii hoặc các bang khác của Mỹ.',
      'Việc đi lại giữa các đảo phụ thuộc vào lịch tàu tiếp tế và điều kiện thời tiết. Ngay cả những chuyến đi trong nước cũng cần lên kế hoạch trước và chuẩn bị tinh thần chờ đợi.',
    ],
  },
  Micronesia: {
    tagline:
      'Bốn bang giữa Thái Bình Dương bao la, những xác tàu ngủ yên dưới làn nước và nhịp sống làng đảo bình dị.',
    realityCheck:
      'Các chuyến bay giữa các đảo vừa ít vừa đắt. Bốn bang trong liên bang có sự khác biệt rất lớn về văn hóa và đời sống, gần như bốn quốc gia riêng biệt.',
    culture:
      'Những tàn tích đá Nan Madol nằm giữa vùng đầm phá của đảo Pohnpei; tại Yap, những đồng tiền đá rai khổng lồ vẫn được trao đổi trong các nghi lễ truyền thống. Mỗi bang có ngôn ngữ, món ăn và phép tắc riêng. Trong chuyện đất đai và nghi lễ, tập quán của các dòng họ và thị tộc thường có vai trò quan trọng hơn giấy tờ hành chính. Chính quyền liên bang kết nối cả bốn bang, nhưng ảnh hưởng của nó không quá sâu vào sinh hoạt thường ngày tại các làng.',
    people:
      'Lòng hiếu khách là điều dễ nhận thấy trong đời sống làng đảo. Người mới đến có thể được mời ăn uống, cho ở nhờ và dần trở thành một phần trong mạng lưới quan hệ của gia đình địa phương chỉ sau vài ngày. Phép tắc vẫn rất quan trọng: trẻ em được dạy phải kính trọng tù trưởng và người lớn tuổi, và khách đến thăm cũng được mong đợi cư xử tương tự. Người dân ở Pohnpei, Yap, Chuuk và Kosrae có bản sắc riêng rất rõ rệt, và họ thường sẵn lòng giải thích sự khác biệt ấy cho người ngoài.',
    costOfLiving:
      'Giá cả chịu ảnh hưởng lớn từ hàng nhập khẩu. Phần lớn thực phẩm và hàng hóa phải vận chuyển bằng tàu, nên giá bán thường khá cao; các thủ phủ bang cũng đắt đỏ hơn những ngôi làng xung quanh. Đô-la Mỹ và những công việc có liên hệ với Mỹ là nền tảng kinh tế của cả liên bang. Những món đồ vượt ngoài nhu cầu cơ bản như thiết bị điện tử, ô tô hay rượu vang thường phải mua từ Guam hoặc Hawaii.',
    workday:
      'Việc làm trong khu vực công là lựa chọn phổ biến và được nhiều người mong muốn ở cả bốn bang. Tuần làm việc 40 giờ là tiêu chuẩn, ngoại trừ bang Kosrae, nơi 32 giờ đã được tính là toàn thời gian. Mất điện xảy ra khá thường xuyên, vì vậy nhiều gia đình vẫn duy trì vườn rau và đánh cá để có nguồn thực phẩm ổn định.',
    evening:
      'Ở Pohnpei, buổi tối thường xoay quanh sakau — thức uống làm từ rễ cây kava bản địa. Rễ cây được giã tươi sau khi trời tối, rồi mọi người cùng uống trong không khí yên tĩnh tại các quán địa phương. Yap có lối sống bảo thủ hơn, Chuuk coi trọng sinh hoạt gia đình, còn ở Kosrae, nhà thờ giữ vai trò trung tâm trong đời sống cộng đồng. Nhìn chung, các ngôi làng đều khá yên ắng khi đêm xuống.',
    upsides: [
      'Bạn có thể khám phá tàn tích Nan Madol ở Pohnpei và những đồng tiền đá nổi tiếng của Yap mà không phải chen chúc giữa dòng khách du lịch đông đúc.',
      'Tiếng Anh là ngôn ngữ chính thức bên cạnh các ngôn ngữ bản địa, giúp việc xử lý giấy tờ và giao tiếp cơ bản thuận tiện hơn.',
      'Những cung đường đi bộ đến thác nước và xuyên rừng ở Kosrae, Pohnpei rất thích hợp cho các chuyến khám phá thiên nhiên cuối tuần mà không cần đặt tour phức tạp.',
    ],
    downsides: [
      'Các chuyến bay giữa các đảo vừa ít vừa đắt. Bốn bang trong liên bang có sự khác biệt rất lớn về văn hóa và đời sống, gần như bốn quốc gia riêng biệt.',
      'Người nước ngoài không được phép mua đất. Việc thuê nhà thường phải thông qua các gia đình hoặc thị tộc sở hữu đất, nên tìm được chỗ ở phù hợp có thể mất nhiều thời gian.',
      'Những ca bệnh nghiêm trọng thường phải chuyển đến Guam hoặc Philippines để điều trị. Vì vậy, việc sinh sống lâu dài cần tính đến khả năng tiếp cận dịch vụ y tế bên ngoài đất nước.',
    ],
  },
  Nauru: {
    tagline:
      'Đảo san hô đơn độc giữa đại dương, nơi cuộc sống cộng đồng đan xen cùng di sản khai thác phosphate.',
    realityCheck:
      'Diện tích đất rất nhỏ; nước và điện phụ thuộc nhiều vào nguồn cung bên ngoài, còn số lượng khách được cấp thị thực bị giới hạn nghiêm ngặt.',
    culture:
      'Một con đường vòng quanh đảo nối gần như toàn bộ khu dân cư, và phần lớn sinh hoạt diễn ra dọc tuyến đường này. Khai thác phosphate từng bùng nổ đã khiến phần lớn nội đảo bị đào xới, để lại vùng cao nguyên đá san hô lởm chởm được gọi là topside. Vì thế, gần như toàn bộ nhà cửa tập trung ở dải đất ven biển, ngoại trừ một vùng xanh hiếm hoi quanh hồ Buada ở phía trong đảo. Với diện tích nhỏ như vậy, cộng đồng chính là trung tâm của đời sống xã hội: mọi người gần như đều biết nhau và gọi nhau bằng tên, kể cả các chính trị gia.',
    people:
      'Mối quan hệ cộng đồng ở Nauru vô cùng gắn bó. Đất đai thuộc về các gia đình và dòng họ, nên quyền gắn bó với một vùng đất thường được truyền qua nhiều thế hệ chứ không phải mua bán trên thị trường. Khách nước ngoài hiếm khi xuất hiện, vì vậy mỗi lần có người mới đến đều khơi gợi sự tò mò và quan tâm. Người dân thường hiếu khách một cách tự nhiên: bạn ăn những gì gia đình chủ nhà ăn và được nghe mọi người thoải mái chia sẻ suy nghĩ của họ.',
    costOfLiving:
      'Hầu như không có nhiều hàng hóa được sản xuất hoặc trồng trọt tại chỗ, nên phần lớn đồ dùng và thực phẩm đều phải nhập khẩu, khiến giá cả đã bao gồm chi phí vận chuyển. Cá đánh bắt ở rạn san hô và rau quả từ vườn gia đình giúp giảm bớt gánh nặng này. Lương từ bộ máy nhà nước là nguồn thu chính của nhiều hộ gia đình. Trên đảo cũng không có nhiều dịch vụ hay hoạt động để tiêu tiền, phần nào phù hợp với nhịp sống chậm rãi nơi đây.',
    workday:
      'Việc làm trong khu vực công là nguồn thu nhập chủ yếu của phần lớn gia đình. Ngoài ra còn có một số công việc trong ngành khai thác phosphate đang được khôi phục và các cửa hàng nhỏ do gia đình tự kinh doanh. Vì hòn đảo rất nhỏ, hầu hết mọi chuyến đi làm chỉ mất vài phút. Nhịp làm việc nhìn chung cũng không quá vội vã.',
    evening:
      'Buổi tối thường dành cho nhà thờ, những buổi tụ họp tại nhà và niềm đam mê thể thao lớn nhất của người dân: bóng bầu dục theo luật Úc. Các trận đấu diễn ra dưới ánh đèn và thường trở thành chủ đề tranh luận sôi nổi trong mọi buổi gặp gỡ. Đời sống xã hội chủ yếu diễn ra ngay tại sân trước nhà hoặc khuôn viên của các gia đình, nơi hầu như ai cũng quen biết nhau.',
    upsides: [
      'Hạ tầng viễn thông đã phát triển đáng kể: mạng 5G phủ khắp cả nước cùng kết nối vệ tinh giúp Nauru có tốc độ kết nối tốt hơn nhiều hòn đảo lớn hơn.',
      'Rạn san hô vừa là nơi vui chơi, tập thể dục vừa cung cấp thực phẩm. Đánh cá từ bờ là kỹ năng thiết thực trong đời sống hằng ngày, không chỉ là một thú vui.',
      'Đây là một quốc gia độc lập có diện tích nhỏ đến mức không cần đèn giao thông. Con đường vòng quanh đảo gần như quyết định toàn bộ nhịp điệu sinh hoạt.',
    ],
    downsides: [
      'Diện tích đất rất nhỏ; nước và điện phụ thuộc nhiều vào nguồn cung bên ngoài, còn số lượng khách được cấp thị thực bị giới hạn nghiêm ngặt.',
      'Không có thị trường mua bán đất tự do vì toàn bộ đất đai thuộc các gia đình Nauru. Người nước ngoài muốn sinh sống tại đây thường phải tìm chỗ ở thông qua đơn vị tuyển dụng.',
      'Rau củ quả tươi thường nhanh chóng bán hết trước khi chuyến tàu hàng tiếp theo cập bến. Vì vậy, một đĩa salad rau xanh đôi khi cũng trở thành món khá xa xỉ.',
    ],
  },
  Palau: {
    tagline:
      'Quần đảo Đá xanh ngọc, hồ Sứa kỳ ảo và vùng biển được gìn giữ như báu vật.',
    realityCheck:
      'Các chuyến bay đến đây còn hạn chế, hàng nhập khẩu có giá cao và những quy định bảo vệ môi trường nghiêm ngặt ảnh hưởng đến cả sinh hoạt thường ngày.',
    culture:
      'Ý thức bảo vệ thiên nhiên là một phần quan trọng trong bản sắc của Palau. Mọi du khách khi nhập cảnh đều phải ký Palau Pledge — lời cam kết bảo vệ môi trường được đóng dấu ngay trên hộ chiếu — và học sinh cũng được học, đọc lại lời cam kết này ở trường. Xã hội Palau có truyền thống mẫu hệ: đất đai của dòng họ và các chức vị tù trưởng thường được truyền qua dòng nữ. Biển hiện diện trong hầu hết mọi khía cạnh của cuộc sống, từ nguồn thực phẩm, sinh kế đến những câu chuyện thường ngày; sớm muộn gì các cuộc trò chuyện cũng sẽ nhắc đến đại dương.',
    people:
      'Người Palau thường thân thiện, thẳng thắn và tự hào về những nỗ lực bảo vệ môi trường của đất nước, nhưng không áp đặt quan điểm lên người khác. Nghĩa vụ gia đình ảnh hưởng nhiều đến lịch sinh hoạt trong tuần, còn người mới đến thường nhanh chóng được làm quen với các hoạt động trong làng. Tiếng Anh được sử dụng rộng rãi bên cạnh tiếng Palau, một phần nhờ mối quan hệ lâu dài với Mỹ.',
    costOfLiving:
      'Cá, khoai môn và nông sản địa phương có giá tương đối phải chăng, nhưng thực phẩm và hàng hóa nhập khẩu thì đắt hơn nhiều. Tạp hóa, nhiên liệu và vật liệu xây dựng đều phải vận chuyển bằng tàu nên giá bán thường bao gồm chi phí vận tải. Tiền thuê nhà ở Koror vẫn nằm trong khả năng chi trả của nhiều người đi làm. Lương từ các cơ quan nhà nước và ngành du lịch, chủ yếu được tính bằng đô-la Mỹ, là nguồn thu nhập quan trọng của nhiều gia đình.',
    workday:
      'Nền kinh tế Palau chủ yếu dựa vào hai lĩnh vực: du lịch và khu vực nhà nước. Du lịch, đặc biệt là hoạt động lặn biển, mang lại nguồn thu lớn nhất; trong khi chính phủ là đơn vị tuyển dụng nhiều lao động nhất. Một ngày làm việc có thể bắt đầu bằng buổi hướng dẫn khách trước chuyến tàu lặn đến quần đảo Rock Islands, hoặc bằng công việc văn phòng tại Koror — đô thị lớn và cũng là trung tâm sinh hoạt chính của đất nước.',
    evening:
      'Koror thường trở nên yên tĩnh khá sớm. Người dân dành buổi tối cho bữa cơm gia đình, các hoạt động gây quỹ của nhà thờ hoặc những trận bóng rổ tự phát. Phần lớn quán ăn và bếp nhà hàng đóng cửa trước 9 giờ tối. Cuối tuần thường là dịp lên thuyền, đi dã ngoại hoặc lặn biển quanh quần đảo Rock Islands — cách người địa phương tận hưởng kỳ nghỉ ngắn ngày.',
    upsides: [
      'Truyền thống bul cho phép các tù trưởng tạm thời cấm đánh bắt hoặc khai thác tại một khu vực biển để hệ sinh thái có thời gian phục hồi. Nhờ đó, việc bảo tồn trở thành một phần của luật lệ và tập quán địa phương.',
      'Mối quan hệ lâu dài với Mỹ giúp nhiều mặt của đời sống thuận tiện hơn: sử dụng đô-la Mỹ, hệ thống ngân hàng quen thuộc và có các tuyến kết nối tương đối thuận lợi đến Guam, Hawaii.',
      'Koror và Babeldaob nằm khá gần nhau, nên việc đi lại hằng ngày thường không mất nhiều thời gian. Cuộc sống ít bị chi phối bởi những chuyến đi làm dài và tắc đường.',
    ],
    downsides: [
      'Các chuyến bay đến đây còn hạn chế, hàng nhập khẩu có giá cao và những quy định bảo vệ môi trường nghiêm ngặt ảnh hưởng đến cả sinh hoạt thường ngày.',
      'Ngoài các dịch vụ y tế cơ bản, người bệnh có thể phải ra nước ngoài để điều trị. Những người mắc bệnh mạn tính cần tính trước phương án chăm sóc sức khỏe lâu dài.',
      'Người nước ngoài không được phép mua đất. Muốn sinh sống tại Palau, bạn thường phải thương lượng hợp đồng thuê với các gia đình hoặc thị tộc sở hữu đất.',
    ],
  },
  'Papua New Guinea': {
    tagline:
      'Xứ sở của 800 ngôn ngữ, văn hóa cao nguyên và thiên nhiên hoang sơ từ núi rừng đến biển san hô.',
    realityCheck:
      'Cần chủ động lên kế hoạch để đảm bảo an toàn cá nhân. Tập quán sở hữu đất truyền thống ảnh hưởng đến việc tìm chỗ ở, còn chất lượng dịch vụ khác biệt đáng kể giữa các tỉnh.',
    culture:
      'Mỗi tỉnh có thể dùng những ngôn ngữ hoàn toàn khác nhau. Trong giao tiếp hằng ngày, người dân thường dùng Tok Pisin — ngôn ngữ hình thành trên nền tiếng Anh — giúp người mới hiểu được chuyện ở chợ, trên xe buýt hay qua đài phát thanh chỉ sau vài tuần. Lễ hội singsing ở vùng cao nguyên, với hàng trăm người nhảy múa trong trang phục lông vũ rực rỡ, là điểm nhấn văn hóa và niềm tự hào của các cộng đồng làng bản. Kitô giáo hòa quyện sâu sắc với tín ngưỡng tổ tiên, khiến nghĩa vụ với nhà thờ và dòng họ gắn liền nhau.',
    people:
      'Trong phạm vi gia đình và họ hàng, người dân thường rất rộng lượng và sẵn sàng giúp đỡ nhau mà không cần nói thành lời. Với người ngoài, những lần gặp đầu tiên thường có phần trang trọng hơn. Bắt tay lâu và chắc là cách chào hỏi phổ biến; hỏi thăm về gia đình cũng giúp xây dựng sự tin tưởng. Khi đã trở nên thân thiết, mọi người thường thoải mái đùa cợt, đôi khi khá bỗ bã và hài hước theo kiểu rất trực diện.',
    costOfLiving:
      'Chi phí sinh hoạt tại đây có thể đắt hơn nhiều người hình dung khi so với các nước trong khu vực. Hàng nhập khẩu ở thủ đô Port Moresby phải gánh chi phí vận chuyển và bảo vệ an ninh cao, trong khi thực phẩm tại các khu chợ buổi sáng như khoai lang kaukau, rau xanh và dứa lại rất rẻ. Mức lương của người lao động địa phương thấp hơn nhiều so với mức giá mà người nước ngoài thường phải trả, khiến hai nhóm có trải nghiệm chi tiêu rất khác nhau dù sống trên cùng một con phố.',
    workday:
      'Việc làm chính thức thường tập trung ở các cơ quan nhà nước, mỏ khai khoáng và nhà máy khí hóa lỏng LNG. Trong khi đó, phần lớn người dân kiếm sống bằng việc trồng trọt trong vườn nhà hoặc bán hàng ở chợ. Mạng lưới quan hệ wantok — những người có chung ngôn ngữ, nguồn gốc hoặc quan hệ thân tộc — có ảnh hưởng đáng kể đến việc ai được tuyển dụng, cho vay tiền hay giúp đỡ khi gặp khó khăn. Ở Port Moresby, người đi làm thường xuất phát và trở về sớm để tránh giờ cao điểm cũng như những khu vực có rủi ro an ninh.',
    evening:
      'Khi trời tối, mọi người thường ở trong khuôn viên nhà riêng hoặc tụ tập cùng mạng lưới wantok thay vì đi bộ ngoài phố. Những quán kai bar bán đồ ăn mang đi và các sạp bán trầu cau (buai) là những hoạt động kinh doanh dễ bắt gặp. Ở các ngôi làng, buổi tối yên tĩnh hơn với ánh đèn trong nhà, tiếng đàn guitar và các buổi sinh hoạt nhà thờ.',
    upsides: [
      'Người biết tiếng Anh có thể học Tok Pisin và nhanh chóng sử dụng được trong giao tiếp hằng ngày chỉ sau vài tháng — một lợi thế ngôn ngữ khá hiếm có.',
      'Các vùng cao nguyên nằm ở độ cao lớn nên có khí hậu mát mẻ quanh năm. Người dân ở Goroka và Mount Hagen thường mặc áo khoác ấm thay vì phải dùng quạt.',
      'Tham gia một lễ hội singsing vào cuối tuần là cơ hội để hòa mình vào văn hóa bản địa, thay vì chỉ đứng ngoài quan sát như một khách du lịch.',
    ],
    downsides: [
      'Cần chủ động lên kế hoạch để đảm bảo an toàn cá nhân. Tập quán sở hữu đất truyền thống ảnh hưởng đến việc tìm chỗ ở, còn chất lượng dịch vụ khác biệt đáng kể giữa các tỉnh.',
      'Sốt rét vẫn là nguy cơ thường trực ở những vùng đất thấp. Sử dụng màn chống muỗi, thuốc dự phòng theo chỉ định và thuốc xua côn trùng là những biện pháp cần duy trì.',
      'Port Moresby thường xuyên phải cắt điện luân phiên, vì vậy pin dự phòng và các nguồn điện dự phòng là vật dụng thiết yếu trong nhiều gia đình.',
    ],
  },
  Samoa: {
    tagline:
      "Nếp sống cộng đồng theo tinh thần fa'a Sāmoa, hồ bơi tự nhiên giữa lòng núi lửa và nhịp sống thong dong dưới bóng dừa.",
    realityCheck:
      'Ngày Chủ nhật gần như dành trọn cho nhà thờ và gia đình, còn mùa bão kéo dài từ tháng 11 đến tháng 4.',
    culture:
      "Aiga (đại gia đình) là nền tảng vận hành xã hội, và nghĩa vụ với gia đình được tính vào ngân sách chẳng khác gì tiền thuê nhà. Các dịp gia đình gọi là fa'alavelave thường đi kèm kỳ vọng đóng góp tài chính thực sự. Nghệ thuật xăm truyền thống vẫn mang ý nghĩa thiêng liêng: pe'a — hình xăm phủ gần như toàn thân — đòi hỏi nhiều buổi xăm kéo dài và được người mang nó tự hào suốt đời. Các nghi lễ là một phần bình thường của đời sống, từ diễn văn, tước hiệu đến quà tặng, tất cả đều tuân theo những quy tắc đã định.",
    people:
      'Thân thiện, ban đầu trang trọng rồi mới trở nên hài hước: những lần gặp đầu thường chú trọng tước hiệu và sự kính trọng người lớn tuổi, sau đó không khí mới thoải mái hơn với những câu đùa trong các buổi picnic nhà thờ. Lòng hiếu khách được thể hiện qua những điều rất cụ thể: khách luôn được mời ăn trước và ăn nhiều nhất, còn việc ăn thêm một phần gần như là điều đương nhiên. Những lời mời giao lưu thường đến qua nhà thờ và cộng đồng làng, chứ không phải từ các tụ điểm vui chơi về đêm.',
    costOfLiving:
      'Chi phí sinh hoạt cơ bản khá thấp: nông sản ở chợ và vé xe buýt rẻ, còn tiền thuê nhà quanh Apia tương đối phải chăng so với mặt bằng khu vực. Ngược lại, hàng tạp hóa, nhiên liệu và vật liệu kim khí nhập khẩu đều đắt hơn do chi phí vận chuyển. Vườn rau của gia đình và những bữa ăn chung giúp nhiều hộ giữ chi phí thực phẩm ở mức thấp.',
    workday:
      "Công việc văn phòng trong khu vực nhà nước ở Apia là lựa chọn ổn định. Tuy nhiên, theo tinh thần fa'a Sāmoa — lối sống truyền thống của người Samoa — các nghĩa vụ như tham gia sự kiện của tù trưởng, tang lễ tại nhà thờ hay việc gia đình có thể được ưu tiên hơn bất kỳ cuộc họp nào. Nhịp sống nhìn chung thong thả, trong khi tiền người thân ở nước ngoài gửi về là nguồn hỗ trợ quan trọng cho ngân sách của nhiều gia đình.",
    evening:
      "Ở nhiều ngôi làng, người ta vẫn thổi tù và bằng vỏ ốc hoặc rung chuông lúc chạng vạng để báo hiệu giờ sa buổi tối — khoảng thời gian ngắn mọi người tạm dừng đi lại và vui chơi để cầu nguyện cùng gia đình. Sau đó, sinh hoạt thường ngày lại tiếp diễn dưới những mái fale thoáng đãng. Bữa tiệc to'ona'i vào Chủ nhật, với mọi người thay phiên dùng bữa quanh nhà, là điểm hẹn cố định trong tuần.",
    upsides: [
      "Nghi lễ 'ava — trong đó kava được pha chế và dâng theo một trình tự nghi thức nghiêm ngặt — biến việc chào đón người mới thành một sự kiện trang trọng.",
      "Hố nước biển tự nhiên To Sua và những bờ biển phủ đá nham thạch ở Savai'i đều nằm trong tầm một chuyến đi trong ngày từ Apia.",
      'Các dàn hợp xướng làng mang đến những buổi biểu diễn âm nhạc miễn phí tuyệt vời, tuần này qua tuần khác — kể cả những buổi tập cũng đáng nghe.',
    ],
    downsides: [
      'Ngày Chủ nhật gần như dành trọn cho nhà thờ và gia đình, còn mùa bão kéo dài từ tháng 11 đến tháng 4.',
      'Thứ Bảy là khoảng thời gian chính để giải quyết việc cá nhân trong tuần, vì vậy ngân hàng và chợ thường đông nghịt vào buổi sáng.',
      "Muốn đến Savai'i rồi quay về, bạn phải sắp xếp lịch trình theo giờ phà và cả điều kiện thời tiết.",
    ],
  },
  'Solomon Islands': {
    tagline:
      'Những vũng biển lưu dấu xác tàu Thế chiến II, sở hữu đất theo tập tục bản địa và nhịp sống làng đảo trải khắp chín tỉnh.',
    realityCheck:
      'Đi lại giữa các đảo và dịch vụ cơ bản còn nhiều hạn chế; tại Honiara, cần chú ý đến mức độ an toàn của từng khu vực.',
    culture:
      'Tiếng Pijin — ngôn ngữ lai dựa trên tiếng Anh — giúp người mới đến có thể giao tiếp trong đời sống thường ngày chỉ sau vài tuần, dù đất nước có hàng chục ngôn ngữ bản địa khác nhau. Tiền làm từ những đĩa vỏ sò vẫn được chế tác và trao đổi trong các nghi lễ ở Malaita. Lịch sử chiến tranh vẫn hiện diện rất gần gũi: người lớn tuổi truyền lại những câu chuyện về thời chiến tại Guadalcanal như chuyện kể trong gia đình, còn nhiều địa danh vẫn lưu dấu những từ ngữ gắn với cuộc chiến.',
    people:
      'Hiền hòa và coi trọng cộng đồng: khách đến thường nhanh chóng được hòa vào sinh hoạt của làng, còn những bữa ăn chung là cách xây dựng tình thân. Người dân thường giao tiếp khá gián tiếp — một lời đề nghị đôi khi được mở đầu bằng cả một câu chuyện. Bên dưới vẻ ngoài ít nói là niềm tự hào mạnh mẽ về tỉnh quê hương và các tập tục địa phương.',
    costOfLiving:
      'Rẻ nếu chủ yếu tiêu dùng hàng địa phương: nông sản ở chợ, cá tươi và xe buýt đều có giá thấp. Trái lại, thực phẩm nhập khẩu ở Honiara đắt bất ngờ so với mặt bằng khu vực. Nhiên liệu và mọi mặt hàng vận chuyển bằng đường biển đều chịu thêm chi phí vận tải. Một hộ gia đình chủ yếu dựa vào nguồn cung tại chỗ có thể sống khá tiết kiệm, nhưng chi phí sẽ tăng nhanh nếu theo đuổi lối sống phụ thuộc vào hàng nhập khẩu.',
    workday:
      'Honiara tập trung phần lớn việc làm chính thức, chủ yếu trong cơ quan nhà nước, tổ chức phi chính phủ và các công ty khai thác gỗ. Ở những nơi khác, người dân chủ yếu làm vườn, đánh bắt cá và khai thác nguồn lợi từ rạn san hô; ngày họp chợ cũng góp phần định hình nhịp sinh hoạt. Nghĩa vụ liên quan đến đất đai theo tập tục và các hoạt động của nhà thờ có thể được ưu tiên hơn lịch làm việc, và mọi người đều hiểu điều đó.',
    evening:
      'Các buổi tập hát hợp xướng là hoạt động hằng tuần được coi trọng, bởi dàn hợp xướng nhà thờ là niềm tự hào của cả nước. Những sinh hoạt khác thường xoay quanh bữa cá tươi ăn với cơm, các quán kava ở Honiara, hoặc ánh sáng từ máy phát điện tại những hòn đảo còn lại.',
    upsides: [
      'Đầm phá Marovo — một trong những đầm phá nước mặn lớn nhất thế giới — là điểm nghỉ cuối tuần thuận tiện cho cư dân tỉnh Western.',
      'Tiếng Pijin giúp người mới đến xoay xở trong đời sống hằng ngày mà không cần trải qua khóa học ngôn ngữ bài bản.',
      'Với phần lớn cư dân, chỉ cần đi xe buýt là đã có thể đến những khu rừng mưa nhiệt đới và địa điểm lặn ngắm san hô — tận hưởng thiên nhiên hoang dã mà không cần tổ chức một chuyến thám hiểm phức tạp.',
    ],
    downsides: [
      'Đi lại giữa các đảo và dịch vụ cơ bản còn nhiều hạn chế; tại Honiara, cần chú ý đến mức độ an toàn của từng khu vực.',
      'Sốt rét vẫn lưu hành ở các tỉnh vùng thấp, vì vậy việc ngủ màn và dùng thuốc phòng bệnh là những biện pháp quen thuộc trong sinh hoạt gia đình.',
      'Nhà cho thuê chất lượng tốt ở Honiara rất khan hiếm và có giá cao, tương đương mặt bằng của hàng hóa nhập khẩu.',
    ],
  },
  Tonga: {
    tagline:
      'Vương quốc bản địa cuối cùng của Thái Bình Dương, với những đảo san hô, ngày Chủ nhật tĩnh lặng và nghi lễ hoàng gia truyền đời.',
    realityCheck:
      'Đất nước thường xuyên chịu ảnh hưởng của bão, phà giữa các đảo có lịch trình hạn chế, và nhiều hoạt động phải đóng cửa vào Chủ nhật theo quy định được hiến pháp bảo vệ.',
    culture:
      "Sự trang trọng gần như là một nghệ thuật quốc gia: nam giới thường quấn ta'ovala — tấm chiếu dệt từ lá dứa dại, buộc quanh eo — khi tham dự các sự kiện của nhà thờ và nhà nước. Tang lễ cũng huy động cả làng, với những món quà trang trọng như vải tapa và chiếu dệt tinh xảo. Các bài phát biểu trong nghi lễ thường dài nhưng giàu tính nghệ thuật; việc xác định thứ bậc giữa con người và các dịp lễ được thực hiện vừa chính xác vừa hóm hỉnh. Lịch trình của hoàng gia cũng tạo nên những dấu mốc quan trọng trong đời sống công cộng suốt năm.",
    people:
      'Lịch thiệp, trang trọng nhưng không thiếu khiếu hài hước: người lạ ban đầu được chào đón theo đúng phép tắc, rồi sẽ được trêu đùa thân tình khi đôi bên trở nên quen thuộc. Việc tiếp đãi khách bằng đồ ăn gần như là một cuộc thi xem ai hiếu khách hơn, còn nghĩa vụ gia đình luôn được xem là lý do chính đáng để ưu tiên mọi việc. Người lớn tuổi được kính trọng, và ý kiến của người cao tuổi nhất thường có tiếng nói quyết định trong các vấn đề gia đình.',
    costOfLiving:
      "Các loại củ, nông sản ở chợ và cá tươi giúp bữa ăn có chi phí thấp; tiền thuê nhà tại Nuku'alofa cũng tương đối phải chăng so với một thủ đô. Hàng nhập khẩu như nhiên liệu, sữa và vật liệu kim khí đều phải vận chuyển bằng tàu nên giá bán phản ánh chi phí đó. Việc chia sẻ nguồn lực trong đại gia đình cũng giúp giảm nhu cầu mua sắm những thứ mà ở nơi khác người ta thường phải tìm đến cửa hàng.",
    workday:
      "Thị trường việc làm văn phòng tại Nuku'alofa khá nhỏ và chủ yếu thuộc khu vực công. Các cửa hàng mở cửa vào sáng thứ Bảy vẫn là hình ảnh bình thường trong tuần. Chủ nhật gần như mọi hoạt động đều ngừng lại: không buôn bán, không làm việc, không có chuyến bay quốc tế — ngay cả các trạm xăng cũng đóng cửa.",
    evening:
      "Những buổi faikava — nơi mọi người cùng uống kava, chơi ghi-ta và trò chuyện hàng giờ về chuyện làng cũng như nhà thờ — thường kéo dài đến khuya, nhất là vào dịp cuối tuần. Những buổi tối khác thường dành cho bữa cơm gia đình, sinh hoạt của các nhóm thanh thiếu niên nhà thờ và những chuyến tản bộ thong thả dọc bờ biển Nuku'alofa.",
    upsides: [
      "Cá voi lưng gù đến vùng biển quanh Vava'u sinh con mỗi năm; người dân địa phương thường xuyên bơi cùng chúng như một hoạt động theo mùa, chứ không phải trải nghiệm chỉ dành cho khách du lịch.",
      'Bữa tiệc umu — thức ăn được nấu trong lò đất — có thể biến bất kỳ dịp nào thành một sự kiện kéo dài cả buổi chiều, đáng để dành trọn một ngày.',
      'Chế độ quân chủ vẫn tồn tại và duy trì lịch nghi lễ phong phú, từ các ngày diễu hành, ngày treo quốc kỳ đến lễ hội mùa hè Heilala.',
    ],
    downsides: [
      'Đất nước thường xuyên chịu ảnh hưởng của bão, phà giữa các đảo có lịch trình hạn chế, và nhiều hoạt động phải đóng cửa vào Chủ nhật theo quy định được hiến pháp bảo vệ.',
      'Toàn bộ đất đai thuộc Vương thất và được phân bổ thông qua các điền trang quý tộc, vì vậy người nước ngoài muốn thuê nhà thường phải tìm hiểu và thương lượng hợp đồng thuê thay vì đơn giản chọn từ các tin đăng.',
      'Thực phẩm chuyên biệt và phụ tùng thay thế phụ thuộc vào lịch tàu vận chuyển, nên kiên nhẫn là điều cần có khi mua sắm.',
    ],
  },
  Tuvalu: {
    tagline:
      'Một quốc đảo bé nhỏ, xa xôi giữa Thái Bình Dương, với những bờ đảo thấp và tình làng nghĩa xóm bền chặt.',
    realityCheck:
      'Tàu tiếp tế không đến thường xuyên, internet còn hạn chế, và triều cường ngày càng ảnh hưởng đến Funafuti.',
    culture:
      'Fatele — những tiết mục ca hát tập thể kết hợp với các điệu múa dậm chân nhiều lớp — là phần không thể thiếu trong mọi dịp lễ hội. Cả làng cùng tham gia, từ đám cưới, tiệc nhà thờ đến lễ đón các đoàn khách. Đất đai được các gia đình sở hữu và truyền lại qua nhiều thế hệ, nên mỗi hộ gia đình đều có đất riêng và gần như không tồn tại quan hệ thuê đất giữa các cá nhân. Nhà thường không khóa cửa; người tìm đến thăm thường là họ hàng của một ai đó trong cộng đồng, và thế là đủ để mọi người tin tưởng nhau.',
    people:
      'Người dân nói năng nhẹ nhàng, chào hỏi trang trọng và nhanh chóng tìm cách để khách có thể góp sức vào sinh hoạt chung — tham gia là con đường nhanh nhất để trở thành một phần của cộng đồng. Vị thế của mỗi người trong cộng đồng rất rõ ràng, nhưng được duy trì bằng những cách nhắc nhở nhẹ nhàng. Người ta thường dùng cảm giác xấu hổ thay vì trách mắng để điều chỉnh hành vi. Những câu đùa về cuộc sống xa xôi, biệt lập thường được người dân tự kể một cách thoải mái.',
    costOfLiving:
      'Cá, dừa và khoai môn trồng trên đất gia đình gần như không tốn tiền. Ngược lại, các mặt hàng phải chở bằng tàu như gạo, đồ hộp và nhiên liệu đều có giá cao do chi phí vận chuyển. Kinh tế tiền mặt và lối sống tự cung tự cấp tồn tại song song; tỷ trọng của mỗi hình thức trong sinh hoạt gia đình quyết định mức độ thoải mái về tài chính.',
    workday:
      'Gần như mọi công việc hưởng lương đều là vị trí trong khu vực nhà nước tại Funafuti, và ngay cả những công việc này cũng vận hành theo nhịp sống đặc trưng của đảo. Tiền người thân làm nghề đi biển ở nước ngoài gửi về là nguồn thu quan trọng của nhiều gia đình. Trên các đảo xa, một ngày thường xoay quanh việc đánh cá, thu hoạch dừa và tham gia falekaupule — hội đồng các bô lão có tiếng nói quan trọng, đôi khi còn được coi trọng hơn cả các bộ ngành nhà nước.',
    evening:
      'Vào lúc 18 giờ 45 mỗi tối, cả nước tạm dừng sinh hoạt: xe cộ, công việc và vui chơi đều ngừng lại để mọi người tham gia giờ cầu nguyện buổi tối của Nhà thờ Tuvalu. Đây là khoảng 15 phút cầu nguyện được thực hiện trên phạm vi toàn quốc. Sau đó, các gia đình quây quần dưới mái fale thoáng đãng; nhà thờ cũng chiếm phần lớn thời gian của những buổi tối còn lại trong tuần.',
    upsides: [
      'Cộng đồng gắn bó chặt chẽ giúp mọi người san sẻ việc chăm sóc trẻ nhỏ, người cao tuổi và chuẩn bị bữa ăn hằng ngày mà không cần phải thương lượng hay phân chia quá nhiều.',
      'Quy mô đất nước nhỏ khiến đóng góp của mỗi người đều dễ được nhìn thấy — chỉ cần giúp tổ chức một buổi gây quỹ, cả nước có thể biết đến việc đó trong vòng một tuần.',
      'Đầm phá Funafuti là không gian vui chơi chung của cả đất nước, nằm ngay trên một đảo san hô có thể đi bộ khám phá — biển luôn ở bên cạnh, chứ không phải một điểm đến phải lên kế hoạch để ghé thăm.',
    ],
    downsides: [
      'Tàu tiếp tế không đến thường xuyên, internet còn hạn chế, và triều cường ngày càng ảnh hưởng đến Funafuti.',
      'Những trường hợp bệnh nặng cần được chuyển viện bằng máy bay sang Fiji; các gia đình phải tính đến cả thời gian xa nhà, chứ không chỉ chi phí điều trị.',
      'Việc làm hưởng lương ngoài khu vực nhà nước rất khan hiếm, vì vậy người nước ngoài thường chỉ có thể sinh sống tại đây nếu có thu nhập từ công việc từ xa hoặc được cử đến làm việc.',
    ],
  },
  Vanuatu: {
    tagline:
      'Tám mươi hòn đảo núi lửa, những ngôi làng gìn giữ phong tục tổ tiên (kastom) và vùng biển nổi tiếng với những xác tàu đắm.',
    realityCheck:
      'Mùa bão có thể rất khắc nghiệt, hoạt động núi lửa là rủi ro hiện hữu, và việc đi lại giữa các đảo phụ thuộc nhiều vào thời tiết.',
    culture:
      'Hơn một trăm ngôn ngữ bản địa được kết nối nhờ Bislama — ngôn ngữ bồi vui nhộn gốc tiếng Anh — giúp người nói tiếng Anh giao tiếp cơ bản chỉ sau vài ngày. Đất đai thuộc quyền sở hữu theo tập tục cộng đồng, không phải của nhà nước, nên mọi hợp đồng thuê đều phải có sự đồng ý của gia đình sở hữu đất. Mỗi mùa thu ở Nam bán cầu, tại đảo Pentecost, các chàng trai thực hiện nghi lễ naghol: nhảy từ những tháp gỗ cao với dây leo buộc quanh mắt cá chân. Đây là hình thức nhảy bungee nguyên thủy, tổ chức vào mùa thu hoạch khoai mỡ.',
    people:
      'Thứ bậc xã hội và tập tục truyền thống được coi trọng thực sự — các tù trưởng có thể đứng ra giải quyết những tranh chấp không bao giờ được đưa đến tòa án. Dù vậy, giao tiếp thường ngày khá thoải mái và luôn có nhiều tiếng cười. Khách thường được chào đón thông qua các mối liên hệ trong làng: trước tiên là lời giới thiệu, tiếp đến là một món quà, rồi mới chính thức được đón nhận vào cộng đồng. Ở Port Vila, đời sống xã hội còn có thêm nét chuyên nghiệp chịu ảnh hưởng từ cả văn hóa Pháp lẫn Anh.',
    costOfLiving:
      'Chi phí sinh hoạt có sự khác biệt rõ rệt giữa thành thị và nông thôn. Ở vùng quê, người dân chủ yếu tự cung tự cấp và bán thêm một số nông sản để có thu nhập. Trong khi đó, giá cả tại Port Vila phụ thuộc nhiều vào hàng nhập khẩu, khiến thực phẩm, nhiên liệu và nhà ở đắt hơn vẻ ngoài yên bình của hòn đảo có thể khiến bạn nghĩ. Chợ trung tâm Port Vila là nơi mua nông sản vừa ngon vừa rẻ; hầu hết những mặt hàng khác trên kệ đều có thêm chi phí vận chuyển trong giá bán.',
    workday:
      'Port Vila bắt đầu ngày làm việc khá sớm: các cơ quan nhà nước, doanh nghiệp du lịch và tổ chức phi chính phủ thường kết thúc công việc vào cuối buổi chiều, xen giữa là khoảng nghỉ trưa dài để tránh nắng. Tại các ngôi làng, lịch sinh hoạt được quyết định bởi những nghĩa vụ theo kastom (tập tục truyền thống) và công việc trong vườn nhà, chứ không phải giờ giấc cố định.',
    evening:
      'Trời tối khá sớm, và nhiều người tìm đến nakamal — những nhà sinh hoạt cộng đồng của làng, cũng là nơi mọi người tụ tập uống kava vào buổi tối. Kava mới pha thường được rót vào khoảng hoàng hôn và thưởng thức trong những cuộc trò chuyện nhỏ nhẹ. Đây là trung tâm giao lưu xã hội của đất nước; sau đó, mọi người có thể tiếp tục buổi tối bằng những ván bài, sinh hoạt nhà thờ hoặc các bữa tiệc nướng tại nhà.',
    upsides: [
      'Bislama là một trong những ngôn ngữ dễ học nhất để người nói tiếng Anh có thể nhanh chóng giao tiếp trong đời sống hằng ngày — chỉ cần vài tuần là có thể sử dụng khá thành thạo.',
      'Mùa naghol trên đảo Pentecost thường diễn ra vào các ngày thứ Bảy từ tháng 4 đến tháng 6, với cả ngôi làng cùng tham gia và cổ vũ.',
      'Không có thuế thu nhập cá nhân — một lợi thế pháp lý đáng kể, càng đáng giá trong nhịp sống vốn đã thong thả trên đảo.',
    ],
    downsides: [
      'Mùa bão có thể rất khắc nghiệt, hoạt động núi lửa là rủi ro hiện hữu, và việc đi lại giữa các đảo phụ thuộc nhiều vào thời tiết.',
      'Vì gần như toàn bộ đất đai thuộc quyền sở hữu theo tập tục của cộng đồng, muốn thuê đất hoặc nhà ở thường phải trực tiếp thương lượng với cộng đồng sở hữu — một quá trình chậm rãi nhưng cần thiết.',
      'Ngoài Port Vila, nguồn điện và kết nối internet phụ thuộc nhiều vào hệ thống điện mặt trời và tín hiệu viễn thông vốn không ổn định, khiến khả năng làm việc từ xa bị hạn chế.',
    ],
  },
  'New Caledonia': {
    tagline:
      'Đầm phá xanh ngọc giữa Thái Bình Dương, những buổi sáng đậm chất Pháp và văn hóa Melanesia chỉ cách thủ đô một chuyến thuyền.',
    realityCheck:
      'Giá hàng nhập khẩu ngang mặt bằng Australia, tiếng Pháp gần như bắt buộc ngoài ngành du lịch, và các cuộc bạo loạn năm 2024 cho thấy căng thẳng chính trị có thể khiến đường phố tê liệt nhanh đến mức nào.',
    culture:
      'Hai thế giới cùng chia sẻ một vùng đầm phá: Nouméa như nước Pháp thu nhỏ — bánh mì baguette, cảnh sát hiến binh và trung tâm văn hóa Renzo Piano mang tên lãnh tụ Kanak Jean-Marie Tjibaou. Đời sống truyền thống của người Kanak với nhà cộng đồng lớn, đất do thị tộc nắm giữ và nghi lễ theo mùa khoai mỡ vẫn mạnh ở miền Bắc và quần đảo Loyalty. Giữa hai thế giới ấy là hệ rạn san hô được UNESCO công nhận, rộng khoảng 24.000 km², bên trên những mỏ niken từ lâu dẫn dắt nền kinh tế.',
    people:
      'Tiếng Pháp là ngôn ngữ làm việc chủ đạo khắp nơi, đồng thời là chìa khóa tiếp cận mọi thứ, từ tòa thị chính đến khu chợ. Tuy nhiên, ở các cộng đồng theo tập tục truyền thống, việc chào hỏi và kính trọng người lớn tuổi còn quan trọng hơn ngữ pháp chính xác. Cộng đồng Caldoche, Kanak, Polynesia và người Pháp chính quốc đều giữ vòng tròn xã hội riêng. Người ngoài biết tôn trọng những ranh giới đó và tìm hiểu câu chuyện văn hóa từng khu vực sẽ được đón nhận.',
    costOfLiving:
      'Chi phí sinh hoạt gần tương đương Sydney: một con gà mua ở siêu thị có thể đắt ngang một phần thịt bò chất lượng tốt tại châu Âu, tiền thuê căn hộ ở Nouméa có thể chiếm một phần ba mức lương điển hình, và ngay cả những mặt hàng thiết yếu cũng phải nhập từ Pháp hoặc Australia. Chu kỳ tăng trưởng và suy thoái của ngành niken quyết định nền kinh tế địa phương đang dư dả hay khó khăn; giá cả cũng giảm đáng kể khi rời khỏi khu đô thị Greater Nouméa.',
    workday:
      'Giờ làm việc mang phong cách Pháp nhưng có điều chỉnh theo nhịp sống Thái Bình Dương: văn phòng thường mở cửa vào khoảng 7 giờ 30, nghỉ trưa thực sự dài và kết thúc ngày làm việc vào khoảng 16 giờ. Tuần làm việc theo luật định là 39 giờ, dài hơn mức 35 giờ ở Pháp chính quốc. Kinh tế Nouméa chủ yếu dựa vào việc làm trong khu vực nhà nước, ngành công nghiệp niken và lĩnh vực dịch vụ. Cuối giờ làm, nhiều người còn tranh thủ ghé mua bánh mì baguette — một việc nhỏ nhưng cũng đáng để canh giờ.',
    evening:
      'Buổi tối thường xoay quanh biển. Các bãi Anse Vata và Baie des Citrons nhộn nhịp với người xuống biển ngắm hoàng hôn, những quán bar và nhà hàng có sân hiên phục vụ đồ uống apéro, cùng trẻ em chơi ván lướt sóng. Ẩm thực địa phương cũng đa dạng, từ thực đơn kiểu bistro Pháp đến các nhà hàng mang phong cách Việt-Caledonia. Chủ nhật thường dành cho những chuyến đi ra các đảo nhỏ: lặn ngắm san hô ở Îlot Maître, đi phà đến Île des Pins hoặc tổ chức tiệc nướng gia đình dưới những hàng thông araucaria. Trong khi đó, phần lớn thành phố lại khá vắng vẻ vì các cơ sở kinh doanh đóng cửa.',
    upsides: [
      'Hệ thống đầm phá được UNESCO công nhận gần như là sân sau của cư dân địa phương: có thể đi xe buýt từ văn phòng đến điểm lặn ngắm san hô, hoặc đi phà ra các đảo vào cuối tuần.',
      'Người lao động được hưởng các quyền lợi theo hệ thống luật lao động Pháp, bao gồm thời gian nghỉ phép hằng năm dài và chế độ an sinh xã hội bảo vệ cả người lao động lẫn gia đình.',
      'Aircalin khai thác các chuyến bay thẳng từ thủ đô đến Sydney, Auckland và Tokyo, biến nơi đây thành một điểm trung chuyển hiếm hoi ở Thái Bình Dương có kết nối thuận tiện với cả Australia lẫn châu Á.',
    ],
    downsides: [
      'Giá hàng nhập khẩu ngang mặt bằng Australia, tiếng Pháp gần như bắt buộc ngoài ngành du lịch, và các cuộc bạo loạn năm 2024 cho thấy căng thẳng chính trị có thể khiến đường phố tê liệt nhanh đến mức nào.',
      'Ngoài khu đô thị Greater Nouméa, cơ hội việc làm khá hạn chế, chủ yếu tập trung ở các nhà máy niken, cơ quan nhà nước và ngành du lịch. Riêng ngành niken cũng đã liên tục cắt giảm nhân sự trong thập niên 2020.',
      'Mùa bão kéo dài từ tháng 11 đến tháng 4; việc đi lại giữa các tỉnh và đảo phụ thuộc vào lịch phà, chuyến bay và điều kiện thời tiết.',
    ],
  },
};
