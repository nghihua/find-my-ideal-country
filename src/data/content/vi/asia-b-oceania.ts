import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/asia-b-oceania.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_ASIA_B_OCEANIA: Record<string, CountryDossierProse> = {
  Brunei: {
    tagline:
      'Xứ sở dầu mỏ thanh bình, nơi những thánh đường vàng son nép mình bên rừng già Borneo.',
    realityCheck:
      'Luật Sharia chi phối đời sống xã hội, rượu bị cấm hoàn toàn, và cuộc vui về đêm nổi tiếng là im ắng.',
    culture:
      "Sự thịnh vượng lặng lẽ đặt toàn bộ tâm thế: xăng thuộc hàng rẻ nhất khu vực, nhà ở được trợ giá cho công dân, và triết lý 'MIB' — Melayu Islam Beraja, chế độ quân chủ Hồi giáo Malay — thấm vào nhà trường lẫn đời sống công. Thánh đường dát vàng là điểm tựa của mọi thị trấn, còn rừng nhiệt đới bắt đầu ngay mép thành phố. Nhịp sống bình yên, trật tự, chậm rãi đến mức khiến người từ những thủ đô nhộn nhịp phải ngỡ ngàng.",
    people:
      'Giọng nói nhẹ nhàng và phép lịch sự là mặc định, tiếng Anh được dùng rộng rãi nên giao tiếp hằng ngày khá dễ. Mạng lưới gia đình là tấm bản đồ xã hội thật sự, và lời mời về nhà ăn cơm đến nhanh hơn bạn tưởng. Sự ấm áp là thật nhưng không vội vã; trò chuyện xoay quanh cơm nước, gia đình và bóng đá hơn là chuyện phiếm.',
    costOfLiving:
      'Xăng trợ giá, điện nước rẻ, tiền nhà vừa phải — đổ đầy bình còn rẻ hơn một bữa tối ở gần như bất cứ đâu trên thế giới. Ăn ngoài không đắt nhưng lựa chọn hạn chế, còn hàng nhập khẩu và đồ điện tử đều bị cộng thêm giá. Nhiều người dân dồn các chuyến mua sắm lớn qua biên giới, ở Miri hoặc Kota Kinabalu.',
    workday:
      "Tuần làm việc ở đây duy nhất thế giới theo kiểu bị đứt quãng: thứ Hai đến thứ Năm cộng thêm thứ Bảy, thứ Sáu dành cho lễ Jumu'ah và Chủ nhật cho gia đình. Chính phủ là ông chủ tuyển dụng lớn nhất bên cạnh dầu khí, và đến cả công ty tư cũng phải xếp lịch quanh giờ cầu nguyện thứ Sáu.",
    evening:
      'Đời sống xã hội xoay quanh ẩm thực và không có rượu: satay với kueh ở chợ đêm Gadong, những chuyến lái xe dọc bờ sông, thăm người thân ở Kampong Ayer — làng nổi trên mặt nước. Trung tâm thương mại mở khuya làm nơi hẹn hò mặc định — và đó gần như là toàn bộ đêm sống của nơi này.',
    upsides: [
      'Rừng Ulu Temburong chỉ cách một chuyến xuồng dài — vườn quốc gia nguyên sơ trong tầm một chuyến cuối tuần.',
      'Gần như không có thuế thu nhập, cộng xăng và dịch vụ trợ giá, nên việc để dành tiền dễ đến mức bất thường.',
      'Tiền dầu hiện rõ trên con đường nhựa mượt, phòng khám đầy đủ trang thiết bị, và không gian công cộng sạch bong.',
    ],
    downsides: [
      'Luật Sharia chi phối đời sống xã hội, rượu bị cấm hoàn toàn, và cuộc vui về đêm nổi tiếng là im ắng.',
      'Con đường sự nghiệp phần lớn trôi về nhà nước và các công ty dính dầu khí, nên thị trường việc làm tư nhân khá mỏng.',
      'Không có tàu hỏa, xe buýt thưa thớt, nên một chiếc xe gần như bắt buộc với mọi việc thường ngày.',
    ],
  },
  Cambodia: {
    tagline:
      'Từ những ngọn tháp Angkor cổ kính đến nhịp sống bình dị bên dòng Mekong..',
    realityCheck:
      'Nắng nóng, mùa mưa, và khả năng tiếp cận y tế tùy theo từng nơi.',
    culture:
      "Phật giáo Nam tông định hình cả năm tháng: các nhà sư khất thực lúc rạng sáng len qua từng con phố, chùa là điểm tựa của mọi làng quê, và 'Pchum Ben' — lễ hội tôn kính tổ tiên — mỗi độ thu lại kéo người thành phố về quê. Chiếc khăn 'krama' ca rô là vật đa dụng nhất đời: quàng vai, lau mặt, cuộn đầu, đựng đồ. Tết Khmer vào tháng Tư mang lại ba ngày hắt nước, cũng là dịp sum họp gia đình lớn nhất năm.",
    people:
      "Niềm ấm áp đến kèm tiếng cười: trêu đùa là dấu hiệu bạn đã được chấp nhận, và khách đến nhà luôn được ăn cho đến khi quá no. Lời chào diễn qua 'sampeah' — hai tay chắp trước ngực kèm cái cúi đầu khẽ — dù bắt tay cũng chẳng sao. Sự tò mò về người lạ là thật, và lời mời ra mắt theo ngay sau khi ai đó thấy quý bạn.",
    costOfLiving:
      'Một trong những mức sống nhẹ nhàng nhất khu vực: bữa ăn đường phố chỉ vài đô la, chuyến tuk-tuk trả tiền lẻ, còn căn hộ dễ chịu ở Phnom Penh hay Siem Reap cho thuê với giá vừa phải nếu tránh lõi du lịch. Nền kinh tế chạy bán đô la — giá niêm yết bằng cả riel lẫn tiền Mỹ — giúp người mới đến đỡ mất một bài học tiền tệ.',
    workday:
      'Tốc độ theo cái nắng và bắt đầu sớm: văn phòng đông đủ quanh 8 giờ sáng, nhiều nơi chia ngày thành ca sáng và ca chiều, còn các nhà máy may mặc — ông chủ tuyển dụng lớn nhất nền kinh tế chính thức — chạy tuần sáu ngày dài dằng ngoài vành Phnom Penh. Bữa trưa là cơm với thịt heo hoặc bò nướng từ xe hàng rong, ăn nhanh và ăn cùng nhau.',
    evening:
      'Bờ sông là nghi thức thường ngày: các gia đình Phnom Penh dạo Sisowath Quay lúc hoàng hôn với cà phê đá và đồ chiên, rồi trôi về các vườn bia nơi cốc bia năm mươi xu giữ câu chuyện không ngớt. Ra khỏi thủ đô, buổi tối đơn giản là kết thúc sớm.',
    upsides: [
      'Với người sống ở Siem Reap, quần thể Angkor là thói quen cuối tuần chứ không phải chuyến đi một lần trong đời.',
      'Kinh tế đô la hóa sâu khiến người nhận lương Mỹ không cần học thêm bài nào về tỷ giá.',
      'Dân số trẻ, nói tiếng Anh nhiều, nên việc chạy vặt, tuyển người hay tìm gia sư đều dễ đến bất thường.',
    ],
    downsides: [
      'Nắng nóng, mùa mưa, và khả năng tiếp cận y tế tùy theo từng nơi.',
      "An toàn giao thông là rủi ro âm thầm mỗi ngày — trên thực tế mũ bảo hiểm vẫn là 'tùy tâm', và lái xe đêm ngoài đô thị thì tốt nhất đừng.",
      'Visa dài hạn khởi đầu dễ dàng nhưng gia hạn theo chu kỳ, nên những chuyến chạy giấy tờ định kỳ nằm luôn trong lịch.',
    ],
  },
  China: {
    tagline: 'Một đất nước rộng lớn, muôn sắc văn hóa, vạn dặm kỳ quan.',
    realityCheck:
      'Đời sống thường ngày khác nhau rất nhiều tùy thành phố; tiếng Quan Thoại, giới hạn internet và các quy định địa phương có thể chi phối mạnh trải nghiệm của bạn.',
    culture:
      'Mua bán hằng ngày sống trên chiếc điện thoại: quét mã QR bao trùm từ gánh hàng rong đến cổng ga tàu điện, còn tiền mặt — vẫn hợp pháp và nay được quy định bảo vệ rõ ràng — đã thành món đồ hiếm ở các thành phố lớn. Lòng tự hào ẩm thực vùng miền là bản sắc: vị cay Tứ Xuyên, dim sum Quảng Đông, mì Tây An là quyền sinh ra chứ không phải lựa chọn trong thực đơn. Lịch âm vẫn cai quản năm tháng, từ Thanh Minh đi tảo mộ đến đêm gala mừng Xuân trên mọi màn hình.',
    people:
      "Dưới lớp vỏ kinh tế ứng dụng, lòng hiếu khách xưa vẫn còn: câu chào 'chī le ma' — ăn cơm chưa? — vẫn mở đầu mọi câu chuyện, và hàng xóm chia nhau món ăn như một phản xạ. Được người quen giới thiệu quan trọng hơn tự đến làm quen. Tình nghĩa với phương ngữ rất sâu — người ta chuyển sang Quan Thoại khi làm việc, rồi trở về giọng quê để nói chuyện vui.",
    costOfLiving:
      'Chi phí hằng ngày vẫn vừa phải ngoài những lõi đô thị nhóm một: đi tàu điện và gọi đồ giao về nổi tiếng rẻ, còn các thành phố hạng hai cho chất sống đô thị lớn với giá thuê chỉ bằng một phần ở Thượng Hải. Còn trong nội thành Bắc Kinh, Thượng Hải hay Thâm Quyến, tiền nhà nuốt một phần thu nhập không nhỏ. Đường sắt cao tốc còn rẻ hơn cả tự lái đi liên tỉnh.',
    workday:
      "Giờ hành chính trên danh nghĩa là 9 giờ sáng đến 6 giờ tối với bữa trưa dài, nhưng ngành công nghệ chạy nóng hơn nhiều — nhịp '996' tai tiếng (9 giờ sáng đến 9 giờ tối, sáu ngày một tuần) vẫn tồn tại ngay cả sau khi tòa án tối cao tuyên nó phi pháp năm 2021. Giờ chợp mắt sau bữa trưa ('xiuxi') được thừa nhận công khai: đèn vặn mờ, đầu gục xuống bàn, không ai chớp mắt.",
    evening:
      "Buổi tối kéo dài và đầy xã giao: lẩu kéo hàng giờ, ăn vặt chợ đêm, và các đội 'guangchangwu' — khiêu vũ quảng trường — chiếm lấy mọi sân công sau khi trời tối. Hầu hết đều được tổ chức trong các nhóm chat WeChat — từ bữa tiệc, karaoke cho đến chuyến leo núi cuối tuần.",
    upsides: [
      'Mạng lưới đường sắt cao tốc lớn nhất thế giới biến cả nước thành vùng trong tầm chuyến đi cuối tuần.',
      'Đồ ăn đường phố và app giao hàng mang lại chất lượng trên từng đồng vượt trội ở mọi giờ trong ngày.',
      'Công viên công cộng đúng nghĩa là phòng khách của khu phố — thái cực quyền rạng sáng, thư pháp bút nước trên nền xi măng, cờ vua dưới tán cây.',
    ],
    downsides: [
      'Đời sống thường ngày khác nhau rất nhiều tùy thành phố; tiếng Quan Thoại, giới hạn internet và các quy định địa phương có thể chi phối mạnh trải nghiệm của bạn.',
      "Tết Nguyên đán kích hoạt 'chunyun' — cơn di chuyển về quê toàn quốc — khi vé tàu biến mất và mọi chuyến đi cần tính toán kỹ.",
      'Những đợt smog mùa đông miền Bắc là chuyện cả nhà bàn mỗi năm, với máy lọc không khí và ngăn kéo khẩu trang là đồ tiêu chuẩn.',
    ],
  },
  Laos: {
    tagline:
      'Xứ sở thanh bình của những thị trấn ven sông, núi xanh và di sản Phật giáo.',
    realityCheck:
      'Giao thông vùng nông thôn và khả năng tiếp cận y tế còn hạn chế so với thủ đô.',
    culture:
      "Nghi lễ khất thực lúc rạng sáng ('tak bat') vẫn len qua các con phố Luang Prabang, và lịch 'boun' theo âm lịch trao cho mỗi tháng một lễ hội — lễ bắn pháo cầu mưa, đua thuyền khép lại mùa mưa. Xôi trong giỏ mây là trụ cột của mỗi bữa ăn, và nhịp sống chậm rãi ở khắp mọi nơi. Người lạ đứng trước chùa làng là vị khách trước tất cả những gì khác.",
    people:
      "Dịu dàng và nói khẽ đến mức khiến người mới đến ngạc nhiên: to tiếng là mất mặt, và 'bo penh nyang' — không sao đâu, để đấy — hóa giải mọi va chạm nhỏ trong ngày. Lòng hiếu khách mang tính đương nhiên: khách được bưng ra đĩa ngon nhất mà không cần nghi thức. Cuộc gặp đầu vẫn giữ phép tắc, rồi mới nới lỏng thành sự trêu đùa ấm áp khi lòng tin đã có.",
    costOfLiving:
      'Nằm trong nhóm quốc gia rẻ nhất châu Á: bữa cơm chợ và sinh hoạt thường ngày tốn rất ít, còn căn hộ dễ chịu ở Vientiane cho thuê với giá vừa phải. Hàng nhập khẩu — từ phô mai đến đồ điện tử — bị cộng thêm giá đau lòng. Đi lại thì rẻ nhưng chậm — khoảng cách ở đây tính bằng thời gian hơn là tiền bạc.',
    workday:
      'Nằm trong nhóm nhịp hành chính chậm nhất châu Á: văn phòng mở cửa quanh 8 giờ sáng, nghỉ trưa thoải mái, và vãn nghỉ vào 5 giờ chiều, với nền kinh tế dựa vào bộ máy nhà nước, thương mại nhỏ và thủy điện. Cái nắng giữa trưa đặt lại toàn bộ kế hoạch, và chẳng ai phải xin lỗi vì điều đó.',
    evening:
      'Bia Beerlao bên Mekong lúc hoàng hôn là nghi thức gần như hằng ngày ở Vientiane, và chợ đêm ven sông buôn bán đều — nhưng đây là một trong những thủ đô đóng sớm nhất châu Á: hầu hết địa điểm đóng cửa trước 11 giờ theo lệnh giới nghiêm nửa đêm, và đường phố vắng trước cả giờ đó.',
    upsides: [
      'Thác nước và núi đá vôi trong tầm cuối tuần — thác Kuang Si từ Luang Prabang, vách đá Vang Vieng chỉ cách thủ đô một chuyến xe khách.',
      'Khu phố cổ thời Pháp thuộc và các quán cà phê ven sông của Vientiane giữ một sự bình yên mà những thủ đô lớn hơn đã mất từ lâu.',
      'Chi phí thấp đến mức một nguồn thu nhập từ xa khiêm tốn cũng đủ cho một cuộc sống dễ chịu thật sự, với bữa ăn ngoài hàng là chuyện thường ngày.',
    ],
    downsides: [
      'Giao thông vùng nông thôn và khả năng tiếp cận y tế còn hạn chế so với thủ đô.',
      'Thanh toán bằng thẻ gần như không tồn tại ngoài các khách sạn lớn, nên những chuyến rút tiền và tính toán ATM là chuyện thường ngày.',
      'Chữ Lào khó đọc hơn phần lớn chữ viết khác — menu, biểu mẫu và biển hiệu đều đòi hỏi khả năng đoán mò bền bỉ.',
    ],
  },
  Malaysia: {
    tagline:
      'Thiên đường ẩm thực đường phố, rừng già xanh thẳm, đô thị hiện đại và nhịp sống đa văn hóa thân tình.',
    realityCheck:
      'Phụ thuộc xe hơi nặng nề ngoài các tuyến tàu điện trung tâm Kuala Lumpur, và các luật liên bang bảo thủ về các vấn đề LGBTQ+.',
    culture:
      'Ba dòng ẩm thực — Malay, Hoa, Ấn — chung một bàn, và lịch lễ hội chồng lên nhau: mở nhà dịp Hari Raya, tiệc sum họp dịp Tết Nguyên đán, tiệc Deepavali, và hàng xóm đạo khác được chờ đợi ở cả ba. Đam mê sầu riêng là một nền văn hóa riêng, với các giống theo mùa được tranh luận như bảng xếp hạng bóng đá. Các bang duyên hải đông giữ nhịp Malay-Hồi giáo đậm hơn các thành phố đa văn hóa ven biển tây.',
    people:
      'Sự thong dong đa văn hóa là kỹ năng quốc dân: tiếng Anh là ngôn ngữ thứ hai chung, chuyển code diễn ra liên tục, và bữa cơm là lời mời phổ quát. Phép lịch sự thưởng cho sự nhẹ nhàng — tay phải đưa đồ, điềm tĩnh hơn tranh cãi. Người ngoài được hấp thụ nhanh; một gương mặt nước ngoài chẳng có gì lạ ở Kuala Lumpur hay Penang.',
    costOfLiving:
      'Giá trị trên từng đồng xuất sắc: bữa cơm hè phố tốn ít, tiền nhà KL ngoài trung tâm vàng vừa phải, và chuyến xe công nghệ rẻ. Xe hơi là ngoại lệ kỳ lạ — thuế nhập khẩu khiến việc cầm lái đắt đỏ. Chuyến bay nội địa và chợ nông sản giữ việc đi lại và tạp hóa nhẹ nhàng trên mọi ngân sách.',
    workday:
      'Phần lớn là 9 giờ sáng đến 5 giờ chiều, thứ Hai đến thứ Sáu — dù Kelantan, Terengganu và Kedah vẫn giữ ngày nghỉ thứ Sáu–thứ Bảy để cầu nguyện. Bữa trưa thứ Sáu ở khắp nơi kéo dài đến giữa chiều để đồng nghiệp Hồi giáo đủ giờ vào nhà thờ, còn chuyến chạy mamak sáng sớm lấy roti canai và teh tarik gần như là nghi thức văn phòng.',
    evening:
      'Quán mamak — tiệm cà phê Ấn-Hồi giáo mở 24 giờ — là điểm neo của đêm: teh tarik được rót lại, roti canai ném dẹt trên chảo, và đám đông đứng chen chân xem bóng khi Ngoại hạng Anh lên sóng. Chợ đêm pasar malam khu phố luân phiên từng ngày bán satay, char kway teow và đủ thứ lặt vặt cho nhà.',
    upsides: [
      'George Town ở Penang thuộc nhóm thành phố di sản đáng sống nhất châu Á — nhà phố, đồ ăn đường phố, và trung tâm đi bộ trong tầm chân.',
      'Khắp nơi đều dùng được tiếng Anh, từ phòng khám đến chủ nhà, nên ma sát khi ổn định cuộc sống gần như bằng không.',
      'Rừng nhiệt đới, cao nguyên chè và các hòn đảo nằm trong tầm lái xe nội địa hoặc một chuyến bay ngắn.',
    ],
    downsides: [
      'Phụ thuộc xe hơi nặng nề ngoài các tuyến tàu điện trung tâm Kuala Lumpur, và các luật liên bang bảo thủ về các vấn đề LGBTQ+.',
      'Gió mùa duyên hải đông đem lũ đường sá về như một chu kỳ hằng năm, phần lớn năm rơi giữa tháng Mười Một và tháng Ba.',
      'Luật visa dài hạn đã được viết lại không chỉ một lần trong những năm gần đây, nên kế hoạch cần đối chiếu với chính sách hiện hành.',
    ],
  },
  Mongolia: {
    tagline:
      'Thảo nguyên trải dài bất tận, di sản du mục lâu đời và thủ đô không ngừng chuyển mình.',
    realityCheck:
      'Sương khói mùa đông ở Ulaanbaatar thuộc hàng ô nhiễm nhất thế giới, và khoảng cách giữa các dịch vụ là cực lớn.',
    culture:
      "Trên thảo nguyên, lòng hiếu khách là luật không cần cảnh sát: người lạ trước cửa gerd được mời trà sữa, thịt cừu và chỗ nằm không một câu hỏi. Mùa hè là mùa 'airag' — sữa mare lên men — khi các gia đình chăn nuôi cưỡi hàng giờ để thăm hàng xóm xa xôi; khoảng cách ở đây định nghĩa lại chữ 'gần'. Ngay cả người Mongolia sinh ra ở thành phố cũng giữ lịch du mục, mở trại hè ngoài rìa thị trấn mỗi năm.",
    people:
      'Thẳng thắn theo kiểu trông như thô lỗ cho đến khi bạn nhận ra đó là trung thực: hỏi về tuổi tác, công việc, gia đình là cách mở đầu câu chuyện chứ không phải xâm phạm giới hạn. Giới trẻ đô thị thế giới hóa và đa ngôn ngữ, trong khi người lớn tuổi ở nông thôn có thể chỉ nói tiếng Mongolia. Lòng hiếu khách mang tính thi đua — làm chủ nhà tốt mang lại địa vị thật.',
    costOfLiving:
      'Rẻ theo bất kỳ chuẩn nào trong khu vực: thịt và sữa dồi dào, bữa ăn nhà hàng ở Ulaanbaatar vừa túi tiền, và tiền thuê nhà thành phố vẫn hợp lý. Hàng nhập khẩu và rau trái mùa bị cộng thêm giá. Sưởi ấm mùa đông là khoản theo mùa mà mọi hộ gia đình đều tính đến.',
    workday:
      'Ulaanbaatar chạy nhịp 9 giờ sáng–6 giờ tối quanh chính phủ, ngân hàng và khai mỏ, với bữa trưa nóng đúng nghĩa rời bàn làm việc. Ra ngoài thảo nguyên, ngày thuộc về đàn vật — việc chăn nuôi theo thời tiết và mùa, không phải giờ hành chính.',
    evening:
      'Về mùa đông, khói than phủ lên các khu gerd ngoại thành đẩy mọi người vào trong nhà sớm — trung tâm thương mại, quán cà phê, bữa cơm căn hộ. Mùa hè lật ngược lại: công viên đông đến khuya, lễ Naadam tháng Bảy, và giới trẻ Ulaanbaatar lấp đầy một quầy bar mạnh đến bất ngờ.',
    upsides: [
      'Một trong những vùng đất cuối cùng nơi một ngày lái xe có thể kết thúc tại một gerd với những người bạn mới quen một giờ trước.',
      'Lông cashmere là ngành nội địa — áo len và áo khoác nghiêm túc bán theo giá xưởng.',
      "'Tsagaan sar' — Mặt Trăng Trắng, năm mới âm lịch — biến cả nước thành một vòng tiệc gia đình mà người ngoài bị kéo vào luôn.",
    ],
    downsides: [
      'Sương khói mùa đông ở Ulaanbaatar thuộc hàng ô nhiễm nhất thế giới, và khoảng cách giữa các dịch vụ là cực lớn.',
      'Cái lạnh lục địa là một kỷ luật riêng — đợt rét sâu giữa mùa đòi hỏi đủ lớp áo khi di chuyển và bình sưởi ấm động cơ.',
      'Chỗ chấp nhận thẻ thưa nhanh chóng ra khỏi thủ đô, nên tính toán tiền mặt là một phần của mọi chuyến đường dài.',
    ],
  },
  Myanmar: {
    tagline:
      'Miền đất của những ngôi chùa vàng, đồng bằng ven sông và bản sắc văn hóa đa dạng.',
    realityCheck:
      'Tình hình an ninh và khả năng tiếp cận dịch vụ biến động; nên tra cứu hướng dẫn chính thức hiện tại.',
    culture:
      "Các chùa dát vàng là phòng khách chứ không phải đài tưởng niệm: bậc thềm Shwedagon đầy gia đình vào lúc chạng vạng, và các lễ hội chùa theo âm lịch mới là ngày lễ thật của năm. Hầu như ai cũng quàng 'longyi' — tấm vải quàng quanh hông — và 'thanaka', bột vỏ gỗ đàn hương, thoa lên má chống nắng. Thingyan, lễ hội nước tháng Tư, đặt lại năm mới trong một cơn hỗn loạn ướt sũng và vui nhộn.",
    people:
      'Lịch sự trang trọng, hóm hỉnh nhẹ nhàng, và hào phóng với đồ ăn đến mức khiến người ngạc nhiên — đĩa của khách được châm đầy trước khi kịp cạn. Sự tò mò về người lạ cởi mở và không phòng bị. Các gia đình mang trong mình cả lòng kiên nhẫn Phật giáo sâu xa lẫn một nét hóm hỉnh cay đắng về hoàn cảnh; câu chuyện ấm hơn tiêu đề báo chí nhiều.',
    costOfLiving:
      'Sống ở đây thuộc nhóm rẻ nhất châu Á: bữa ăn chợ, may đo và chuyến xích lô tốn tiền lẻ. Nhưng nền kinh tế phần lớn phi chính thức và chạy bằng tiền mặt, còn hàng nhập khẩu thì đắt và khan hiếm. Giá cả đi theo xăng dầu và tỷ giá, nên việc tính ngân sách là thói quen hằng tuần chứ không phải thiết lập rồi quên.',
    workday:
      "Từ cuộc đảo chính năm 2021, việc làm đã biến mất hoặc chuyển sang phi chính thức, cắt điện theo lịch trải dài trong ngày, và nhiều người còn đi làm thì làm từ nhà hay từ nước ngoài — vậy mà chợ và văn phòng vẫn tiến. Quán trà vẫn là trung tâm thật của ngày dài: 'lahpet yay' — trà sữa ngọt — và 'lahpet thohk', salad lá trà, nuôi mọi thương lượng và câu chuyện.",
    evening:
      'Mất điện định giờ của buổi tối — máy phát rung bên ngoài nhà hàng, và các quán trà thắp nến vẫn mở bất chấp. Đời sống xã hội giữ gần gũi và êm ả: bữa cơm gia đình, ghé chùa, và điện thoại với người thân rải khắp nơi bởi cuộc biến động.',
    upsides: [
      'Sự đa dạng vùng miền khổng lồ cho một quốc gia — làng nổi Inle, các thị trấn đồi Shan, và vùng châu thổ — mỗi nơi giữ ẩm thực và tiếng địa phương riêng.',
      'Tiếng Anh sống sót từ một thời hệ thống giáo dục cũ, và giới chuyên môn thường trò chuyện thoải mái.',
      'Chợ buổi sáng đem lại nông sản phi thường — cá sông, rau thơm, rau xanh — với giá không đáng kể.',
    ],
    downsides: [
      'Tình hình an ninh và khả năng tiếp cận dịch vụ biến động; nên tra cứu hướng dẫn chính thức hiện tại.',
      'Việc làm chính thức còn khan hiếm, nên phần lớn người dân xoay xở giữa lao động phi chính thức và buôn bán nhỏ.',
      'Giữ kết nối đòi hỏi các biện pháp thay thế — hạn chế dữ liệu di động đến rồi đi, và liên lạc với bên ngoài thường phụ thuộc vào chúng.',
    ],
  },
  'North Korea': {
    tagline:
      'Một đất nước khép kín, với thủ đô Bình Nhưỡng hoành tráng và bộ máy nhà nước kiểm soát nghiêm ngặt."',
    realityCheck:
      'Không thể định cư độc lập; hiện diện chỉ giới hạn trong các tour được duyệt hoặc công tác dưới sự giám sát nghiêm ngặt.',
    culture:
      "Đến cả lịch pháp cũng mang màu chính trị: báo chí ghi hai cách đếm năm — Dương lịch và 'Juche', cách đếm riêng của nhà nước neo vào năm sinh Kim Il-sung — và các ngày lễ lớn nhất là sinh nhật lãnh đạo chứ không phải lễ âm lịch. Khi các màn đồng diễn quy mô lớn được tổ chức, hàng chục nghìn người vận động thành một bức tranh duy nhất khắp sân vận động — một quy mô biểu diễn không quốc gia nào dám thử. Văn hóa hằng ngày tổ chức quanh tổ công tác và khu dân cư chứ không quanh cá nhân.",
    people:
      'Đời sống xã hội chạy qua các vòng tròn được chỉ định — đồng nghiệp, buổi học tập, tổ dân phố — nên tình bạn trông như được phân bổ chứ không tự chọn, và nó ấm áp trong phạm vi đó. Những cuộc gặp người nước ngoài được giám sát hơn là bị cấm; sự tò mò thật sự chảy cả hai chiều, diễn đạt một cách cẩn trọng. Sự hóm hỉnh là thật, và cũng rất cẩn trọng.',
    costOfLiving:
      'Tiền tệ vận hành khác hẳn ở đây: phần lớn công dân nhận nhà ở do nhà nước phân bổ và những nhu yếu phẩm định lượng, nên các khoản chi tiền mặt rất hẹp. Người nước ngoài được duyệt cư trú sống trong một nền kinh tế song song — nhà được chỉ định, vài cửa hàng nhập khẩu, và các mức giá không liên hệ gì đến lương địa phương. Trên thực tế, chi phí gần như hoàn toàn phụ thuộc vào ai trả và theo thỏa thuận nào.',
    workday:
      'Việc làm do nhà nước phân công và tuần chạy sáu ngày — thứ Bảy là ngày làm việc bình thường ở nhà máy, nông trại hợp tác xã và cơ quan nhà nước, thường nối tiếp bằng các buổi học tập có tổ chức. Cuộc sống chạy theo thời khóa biểu nhà nước, và ngay cả điện ở Bình Nhưỡng cũng chập chờn theo giờ.',
    evening:
      'Thời gian tối được tổ chức hơn là tự phát: họp nhóm người lao động, các bộ phim truyền hình được duyệt, và những buổi múa quần chúng định kỳ ở quảng trường. Đêm sống kiểu tư nhân theo nghĩa phương Tây gần như không tồn tại; các gia đình tự xoay xở với dòng điện còn lại trong đêm đó.',
    upsides: [
      'Tàu điện Bình Nhưỡng đồng thời là một cung điện ngầm — đèn chùm và tranh bích họa nằm sâu dưới lòng đất, thuộc nhóm nhà ga sâu nhất thế giới.',
      'Khi các màn đồng diễn được dàn dựng, người dân được ngồi hàng ghế đầu xem một hình thức biểu diễn không tồn tại ở bất cứ đâu khác.',
      'Những ngọn núi như Myohyang và Kumgang gần như chưa ai chạm đến — rừng thông, chùa chiền, và không một đám đông.',
    ],
    downsides: [
      'Không thể định cư độc lập; hiện diện chỉ giới hạn trong các tour được duyệt hoặc công tác dưới sự giám sát nghiêm ngặt.',
      'Di chuyển trong nước cần giấy phép và người hộ tống — ngay cả người bản địa cũng phải nộp giấy tờ đi lại để qua ranh giới tỉnh.',
      'Truyền thông được niêm kín: mạng nội bộ trong nước thay thế internet, và cuộc gọi quốc tế hiếm hoi và nằm dưới sự kiểm soát.',
    ],
  },
  Philippines: {
    tagline:
      '7000 hòn đảo nhiệt đới, tiếng hát karaoke rộn ràng và lòng hiếu khách nồng hậu.',
    realityCheck:
      'Kẹt xe kinh khủng ở Metro Manila, những cơn mưa mùa bão, và hạ tầng internet nội địa chênh lệch.',
    culture:
      "Gia đình là hệ điều hành: các hộ gia đình trải qua nhiều thế hệ chung một mái, 'balikbayan' — người Philippines trở về quê — kéo về với những thùng quà, và mùa Giáng sinh khởi đầu từ tháng Chín. Jeepney — hậu duệ được sơn vẽ và kéo dài của xe jeep quân đội Mỹ — vẫn là trụ cột của mọi chuyến đi làm. Mỗi barangay có một lễ hội và một sân bóng rổ, và cả hai đều được dùng thật sự.",
    people:
      "Ấm áp đến tức thì và mang tính biểu diễn: hóm hỉnh là kiểu đối phó mặc định, trêu đùa nghĩa là bạn đã được chấp nhận, và một người lạ đến dự họp mặt gia đình sẽ kết thúc trong tấm ảnh chung. Tiếng Anh trôi chảy khiến kết bạn không có ma sát. 'Bayanihan' — hàng xóm xúm vào giúp — sống sót dưới hình thái đô thị: cả con phố giúp bạn khiêng chiếc sofa.",
    costOfLiving:
      'Rất phải chăng ngoài các tháp Makati: bữa ăn chợ và tiền xe jeepney trả bằng xu, còn tiền thuê nhà tỉnh chỉ bằng một phần của Metro Manila. Hàng nhập khẩu, đồ điện tử và máy lạnh chạy tốt bị cộng thêm giá. Các chuyến bay nội địa biến việc nhảy đảo thành khả thi với một ngân sách khiêm tốn.',
    workday:
      "Hai ca chạy song song: văn phòng và chính phủ giữ 8 giờ sáng–5 giờ chiều với 'merienda' — bữa xế — quanh 3 giờ chiều, turon hay puto từ xe hàng ở sảnh, trong khi ngành BPO, hơn một triệu người, làm theo giờ đêm của Mỹ và ngủ xuyên qua cái nắng ban ngày.",
    evening:
      'Trung tâm thương mại là hạ tầng buổi tối — các khu phức hợp SM và Ayala điều hòa mở khuya làm phòng gym, chỗ tụ và điểm ăn tối — rồi đến videoke cùng gia đình hoặc đồ nướng ven đường và một chai San Miguel bên lề đường.',
    upsides: [
      'Mọi thứ bằng tiếng Anh — hợp đồng, phòng khám, chuyện phiếm — xóa bỏ hoàn toàn đường cong học tập khi chuyển đến.',
      'Kiều hối từ một trong những cộng đồng hải ngoại lớn nhất thế giới chống lưng các hộ gia đình, hiện ra dưới dạng lòng hào phóng với khách và tiền chi cho việc học.',
      'Một quần đảo đầy bờ biển biến chuyến đi biển cuối tuần thành chuyện thường ngày chứ không phải chi tiêu dịp lễ.',
    ],
    downsides: [
      'Kẹt xe kinh khủng ở Metro Manila, những cơn mưa mùa bão, và hạ tầng internet nội địa chênh lệch.',
      'Lưới điện tỉnh vẫn mất điện theo đợt, nên máy phát và pin dự phòng là trang bị hộ gia đình thường trực.',
      'Y tế chuyên sâu dồn về Manila và Cebu, nên ca phức tạp nghĩa là đi đường và chờ đợi.',
    ],
  },
  Singapore: {
    tagline:
      'Đảo quốc xanh giữa lòng đô thị tương lai, ẩm thực đường phố trứ danh và nhịp sống hiện đại.',
    realityCheck:
      'Tiền thuê nhà tư nhân và chi phí sở hữu ô tô thuộc hàng đắt đỏ nhất, độ ẩm nhiệt đới gắt gao quanh năm, và nhịp làm việc cạnh tranh.',
    culture:
      "Trật tự là phép lịch sự địa phương: tiền phạt rèn thói quen cả một thế hệ, tàu điện cấm sầu riêng bằng biển báo lịch sự nhưng cứng rắn, và không gian công cộng sạch theo mặc định. Nhà ở là thành tựu công đúng nghĩa — phần lớn dân cư sống trong các căn HDB, nơi tầng trệt với hành lang trống tổ chức cả đám cưới, đám tang và bàn cờ. 'Kiasu' — nỗi sợ thua thiệt — thúc đẩy mọi thứ, từ xếp hàng học thêm đến tiệc buffet.",
    people:
      'Hiệu quả, đa ngôn ngữ, và ấm hơn tiếng ngoài miệng: đồng nghiệp cho bạn ăn trước khi kết bạn, và phép xếp hàng gần như thiêng liêng. Chuyện phiếm ngắn; thẳng thắn là bình thường, không phải thô lỗ. Đời sống xã hội tụ lại quanh bữa cơm và mall hơn là nhà riêng, nhất là khi tình bạn còn non.',
    costOfLiving:
      'Nghịch lý lớn của vùng: tiền nhà và hệ thống giấy phép ô tô nằm trong nhóm đắt nhất thế giới, vậy mà một bữa ở trung tâm ẩm thực vẫn quanh mức S$4–6 và đi MRT tốn tiền lẻ. Rượu và căn hộ chung cư bẻ cong ngân sách; ăn ngoài thì không nhất thiết. Dịch vụ công — thư viện, hồ bơi, giao thông — làm được nhiều hơn giá của chúng rất nhiều.',
    workday:
      'Ngành ngân hàng và công nghệ đặt nhịp — giờ chính thức 9 giờ sáng–6 giờ tối, nhưng đèn văn phòng sáng vượt qua đó, và ra về đúng 6 giờ có thể bị đọc là thiếu tâm huyết. Bữa trưa là điểm cao của ngày: xếp hàng trung tâm ẩm thực lấy cơm gà hay laksa Katong, rẻ hơn một ly latte ở bất cứ đâu khác.',
    evening:
      'Bữa tối ở trung tâm ẩm thực, chạy bộ quanh vòng ven Marina Bay, và rượu ở Clarke Quay hay góc kopitiam lấp đầy tuần lễ. Cuối tuần nghĩa là chuyến bay giá rẻ ra ngoài, hay xe buýt qua cầu Johor để mọi thứ rẻ hơn.',
    upsides: [
      'Văn hóa ẩm thực hè phố được UNESCO công nhận và là chuyện hằng ngày — nơi ăn ngon rẻ nhất thế giới, cách nhà vài bước chân.',
      'MRT cộng thêm đi bộ phủ gần như toàn bộ cuộc sống, khiến ô tô thật sự là tùy chọn.',
      'Thủ tục hành chính bằng tiếng Anh, viên chức tuân thủ quy trình, và mọi thứ đã số hóa khiến việc ổn định cuộc sống gần như không ma sát.',
    ],
    downsides: [
      'Tiền thuê nhà tư nhân và chi phí sở hữu ô tô thuộc hàng đắt đỏ nhất, độ ẩm nhiệt đới gắt gao quanh năm, và nhịp làm việc cạnh tranh.',
      'Đời sống gia đình uốn quanh áp lực học hành — các kỳ phân ban và lịch học thêm là một chi phí thật khi nuôi con ở đây.',
      'Thường trú nhân tùy nghi quyết và chậm, nên sự chắc chắn dài hạn có thể mất nhiều năm gia hạn mới tới.',
    ],
  },
  'Timor-Leste': {
    tagline:
      'Quốc gia trẻ nhất Đông Nam Á, với biển ngọc san hô, núi rừng cà phê và sức sống kiên cường.',
    realityCheck:
      'Hạ tầng và y tế còn hạn chế ngoài Dili, và Tetum hoặc tiếng Bồ Đào Nha là điều cần thiết để dùng dịch vụ.',
    culture:
      "Chủ quyền còn non — độc lập chỉ từ năm 2002 — và bản sắc xếp tầng lên nhau: những mặt tiền thuộc địa Bồ Đào Nha, đời sống làng Tetum, nghi thức Công giáo, và một lịch sử kháng chiến mà mỗi gia đình đều chia sẻ. 'Tais' — vải dệt tay — được mặc và tặng trong mọi lễ nghi. Các ngày lễ độc lập tổ chức lịch công hơn cả thương mại.",
    people:
      'Phẩm chất lặng lẽ và ấm áp không vội: lời chào có trọng lượng, người lớn tuổi được chào trước, và câu chuyện chạy dài một cách dễ chịu. Lòng tin xây bằng những ân huệ nhỏ lặp lại chứ không phải sự quyến rũ nhanh. Các buổi lễ là chuyện công khai — người lạ có lòng kiên nhẫn và lời chào lễ phép sẽ có một chỗ ngồi.',
    costOfLiving:
      'Tầng nền thì rẻ — nông sản chợ, gạo, cá tươi tốn ít, còn tiền thuê nhà Dili khiêm tốn vẫn nhẹ nhàng. Hàng tạp hóa nhập khẩu và bữa ăn nhà hàng đắt hơn bên kia biên giới Indonesia, hệ quả của quy mô nhỏ và tuyến tàu mỏng. Thợ tay nghề khan hiếm, nên sửa chữa tốn thời gian hoặc tiền.',
    workday:
      'Nền kinh tế chính thức nhỏ và mang tính công — các bộ, NGO, và văn phòng nuôi bằng tiền dầu mỏ, gần như tất cả ở Dili — trong khi phần còn lại của nước làm nông, đi đánh cá, hay trồng cà phê, cây hàng hóa chính. Ngày bắt đầu sớm để né cái nắng.',
    evening:
      'Hoàng hôn kéo Dili ra bãi biển: quầy cá nướng và đồ uống lạnh ở Areia Branca, bóng chuyền cát, và câu chuyện dài bên mặt nước. Ngoài thủ đô, buổi tối thuộc về khu nhà gia đình và lịch nhà thờ.',
    upsides: [
      'Dân số thuộc nhóm trẻ nhất thế giới khiến đời sống thường ngày mang màu học đường, tràn đầy năng lượng.',
      'Lặn ngắm san hô ngoài khơi bờ bắc và những ngọn đồi mát Maubisse nằm trong cùng một chuyến đi thứ Bảy.',
      'Tiếng Tetum học được trong vài tháng, mở ra đời sống làng quê theo cách mà ngôn ngữ của các nước lớn hơn không bao giờ làm được.',
    ],
    downsides: [
      'Hạ tầng và y tế còn hạn chế ngoài Dili, và Tetum hoặc tiếng Bồ Đào Nha là điều cần thiết để dùng dịch vụ.',
      'Nguồn việc có lương dồn về chính phủ, NGO và một số ít dự án được tài trợ — thị trường tư nhân còn rất nhỏ.',
      'Đường núi mùa mưa hóa bùn và qua những khúc sông, nên biết đọc lịch mùa là một kỹ năng thật.',
    ],
  },
  Fiji: {
    tagline:
      "Ba trăm ba mươi hòn đảo nhiệt đới, đầm phá xanh ngọc và lời chào 'Bula' nồng hậu.",
    realityCheck:
      'Mùa bão (tháng Mười Một–tháng Tư), lô-gíc đi lại giữa các đảo, và quy định thuê đất theo cộng đồng dành cho người ngoài.',
    culture:
      "Hai di sản cùng chia sẻ các hòn đảo: đời sống làng iTaukei chạy trên 'vanua' — đất, người và tù trưởng là một hệ thống — với 'sevusevu', nghi dâng rễ kava, là phép lịch sự bắt buộc khi vào làng; các gia đình Indo-Fiji, con cháu công nhân mía khế ước, thêm vào đó những đền Hindu, Tết Diwali như ngày nghỉ lễ quốc gia, và tình yêu chung với cà ri. Bóng bầu dục gắn kết cả hai cộng đồng, và ngày thi đấu là ngày hội của cả khu.",
    people:
      "Lời chào to, nụ cười đến dễ dàng, và sự hóm hỉnh thể hiện qua thân hình, liên tục. Khách được kéo vào đời sống làng chứ không được tiếp đón bên lề nó. Gián tiếp chiếm ưu thế trong xung đột — một chữ 'để xem đã' nhẹ nhàng thường nghĩa là không — và người lớn tuổi cùng tù trưởng xứng đáng một phép tắc mà người ngoài nên soi gương.",
    costOfLiving:
      'Hai nền kinh tế thực phẩm: nông sản chợ, cá tươi và chuyến xe buýt tốn ít, trong khi tạp hóa nhập khẩu, xăng dầu và đồ kim khí bị cộng thêm giá đảo. Tiền thuê nhà Suva và Nadi vẫn hợp lý so với vùng. Mức lương địa phương khiêm tốn, nên tỉ lệ quan trọng hơn bất kỳ mức giá đơn lẻ nào.',
    workday:
      'Nhà nước là xương sống của thị trường lao động, giờ sáng linh hoạt giữa 7 và 9 giờ sáng — và kava bị cấm chính thức trong tòa nhà chính phủ, điều này cho bạn biết chính xác nó xảy ra lúc nào. Các nghĩa vụ làng và nhà thờ cắt ngang tuần thoải mái.',
    evening:
      "Đêm ở Fiji thuộc về các buổi 'grog' — những vòng kava (yaqona) trong nhà sinh hoạt, gara và nhà riêng, chạy từ lúc mặt trời lặn sâu vào đêm, với guitar và bài tẻ giữa các vòng. Chủ nhật là nhà thờ, hết.",
    upsides: [
      'Bóng bầu dục là keo kết dính xã hội — trẻ em lớn lên với trái bóng trong tay, và các ngày thi đấu quốc tế là dịp của cả nước.',
      'Diwali, Eid và Giáng sinh đều nằm trên lịch quốc gia — một năm lễ hội thực sự chung cho mọi cộng đồng.',
      'Nội địa Viti Levu biến cuối tuần xanh thành chuyện thường — sông, rừng, và đường làng trong tầm chuyến đi thứ Bảy.',
    ],
    downsides: [
      'Mùa bão (tháng Mười Một–tháng Tư), lô-gíc đi lại giữa các đảo, và quy định thuê đất theo cộng đồng dành cho người ngoài.',
      'Ngoài Suva và Nadi, cửa hàng, ngân hàng và dịch vụ chuyên môn thưa rất nhanh.',
      'Độ ẩm nhiệt đới là một việc nhà — nấm mốc, phơi nệm, và chu kỳ quét sơn là thói quen theo mùa.',
    ],
  },
  Kiribati: {
    tagline:
      'Những đảo san hô ngay giữa đường xích đạo, trải rộng khắp Thái Bình Dương và chênh vênh trước biến đổi khí hậu.',
    realityCheck:
      'Nước ngọt và các chuyến tàu tiếp tế mong manh, còn thủy triều lớn ngày càng làm ngập nhiều phần của Tarawa.',
    culture:
      'Hát hợp xướng gần như là một môn nghệ thuật quốc gia; tiếng hòa ca lấp đầy các nhà thờ trên mọi đảo san hô, và các lễ hội tôn giáo định hình lịch của cả năm. Đất đai truyền theo dòng họ và không bao giờ được bán, nên để dựng gốc ở đây là bằng sự gắn bó chứ không phải bằng tiền mua. Hài hước ở đây khô khan và hay tự trào về sự hẻo lánh của quê mình, và người mới đến học cách bắt nhịp ấy rất nhanh.',
    people:
      'Hiền lành, hóm hỉnh và gắn chặt với cộng đồng: người dưng được cho ăn và kéo vào sinh hoạt trong vòng một ngày, và ăn một mình lặng lẽ bị coi là chuyện lạ. Trò chuyện thưởng cho kẻ lắng nghe hơn kẻ khẳng định mình. Lời khen thường bị gạt đi, nhưng đóng góp cho tập thể thì người ta ghi nhớ.',
    costOfLiving:
      'Nửa cuộc sống bản địa gần như không tốn tiền — cá, dừa và đất của gia đình lo phần cơ bản — còn lối hàng hóa từ tàu thì gánh trọn giá cước vận tải. Nam Tarawa, nơi phần lớn dân số sống dọc một con đường duy nhất, đắt hơn nhưng nắm gần như toàn bộ cửa hàng thật sự.',
    workday:
      'Làm công ăn lương đồng nghĩa với bộ máy nhà nước ở Nam Tarawa; ngoài các đảo xa, đó là copra, dừa và rạn đá lúc triều rút. Maneaba — nhà họp mở bốn bức tường nằm ở tim mỗi làng — vẫn sắp đặt đời sống hòn đảo, một chỗ cho họp hội đồng, tổ chức lễ hội và xử lý bất đồng.',
    evening:
      'Maneaba kiêm luôn sân khấu buổi tối — chuyện trò, hát và họp cộng đồng dưới mái nhà ấy, trong khi sóng đài phát thanh Kiribati rì rĩ từ loa của ai đó. Những khoảng trống thì đi bắt cá trên rạn lúc thủy triều rút, còn Chúa nhật thì hoàn toàn thuộc về nhà thờ.',
    upsides: [
      'Một không gian biển hàng triệu ki-lô-mét vuông ôm quanh ít ỏi mấy đảo cát — biển chính là đất nước, và nó ở khắp mọi nơi.',
      'Quần đảo Line nằm quá xa về phía đông đến mức Kiritimati chào đón ngày mới sớm hơn gần như mọi nơi trên Trái Đất.',
      'Nhịp sống thật thà: làm việc, nhà thờ, thủy triều — không văn hóa trình diễn, không kịch tính đi làm sáng tối.',
    ],
    downsides: [
      'Nước ngọt và các chuyến tàu tiếp tế mong manh, còn thủy triều lớn ngày càng làm ngập nhiều phần của Tarawa.',
      'Ngoài danh lương nhà nước, việc làm ăn lương rất hiếm — đa số người ngoài cần thu nhập từ xa hoặc một vị trí điều cử.',
      'Chăm sóc y tế nghiêm túc nghĩa là chuyến bay chuyển viện sang Fiji, nên các gia đình sắp đặt cả kế hoạch quanh chuyện đó.',
    ],
  },
  'Marshall Islands': {
    tagline:
      'Quần đảo san hô của những người con biển cả, nơi nghệ thuật hàng hải truyền đời hòa cùng dấu ấn Hoa Kỳ.',
    realityCheck:
      'Các quy định cư trú theo Compact of Free Association, rủi ro bão, và những tầng nước ngọt mỏng manh.',
    culture:
      'Di sản hàng hải thấm sâu: thủy thủ Marshallese xưa đọc sóng qua biểu đồ que — xương cọ và vỏ sò vẽ lại mô hình sóng thay vì đảo — và nghề đóng thuyền đang được khôi phục thành môn học ở trường. Nhà thờ lấp đầy tuần lễ, tiếng Marshallese và tiếng Anh cùng chia sẻ biển hiệu, biểu mẫu và bảng thánh ca. Nhiều hộ gia đình giữ người thân ở Springdale, Arkansas vững như ở Majuro.',
    people:
      'Nghĩa vụ gia đình là tuyệt đối — người thân đến thăm được cho ở, cho ăn và chu cấp mà không cần bàn cãi. Hài hước khô khan và liên tục, nhà thờ là trụ cột xã hội. Người ngoài được đón niềm nở nhưng luôn ở tư cách khách của ai đó, chứ không phải kẻ tự do đến đi.',
    costOfLiving:
      'Đắt hơn phong cảnh gợi ý: gần như mọi thứ đều qua Majuro, nên tạp hóa mang giá cước vận tải trong khi cá vũng và breadfruit vẫn rẻ. Danh lương nhà nước làm điểm trụ cho đa số ngân sách các hộ, còn đánh cá và buôn bán nhỏ lấp khoảng trống. Rau củ quả khan hiếm đến mức thành đề tài bàn tán.',
    workday:
      'Majuro mặc định chạy theo ngày làm khu vực công — gần đây còn ngắn hơn nữa, vì thiếu nhiên liệu khiến các cơ quan chính phủ đóng cửa từ đầu giờ chiều nhưng vẫn trả nguyên lương. Ngoài danh lương, tuần lễ được lấp đầy bằng đánh cá, copra và nghĩa vụ đại gia đình.',
    evening:
      'Buổi tối nhẹ nhàng và hướng về gia đình: bóng chuyền, họp nhà thờ, đánh bài dưới ánh đèn máy phát, với các quầy bar dọc tuyến đường chính duy nhất của Majuro đông lên vào cuối tuần phát lương. Ở đảo xa, chiều tối thuộc về thả câu lúc hoàng hôn và đi ngủ sớm.',
    upsides: [
      'Việc làm tại căn cứ quân sự Hoa Kỳ ở Kwajalein trả lương theo chuẩn Mỹ cho người lao động Marshallese — một nấc thang địa phương hiếm có.',
      'Cuộc sống quanh vũng biển là thật: đánh cá, lặn và dệt lát vào buổi tối không tốn gì ngoài thời gian.',
      'Nền kinh tế đô-la Mỹ cộng với tiếng Anh trong mọi văn phòng khiến đời sống thực tế quen thuộc ngay từ ngày đầu.',
    ],
    downsides: [
      'Các quy định cư trú theo Compact of Free Association, rủi ro bão, và những tầng nước ngọt mỏng manh.',
      'Ngoài danh lương nhà nước và căn cứ quân sự, việc làm chính quy rất ít — sự nghiệp thường đồng nghĩa với chuyển đến Hawaii hoặc lục địa Mỹ.',
      'Đi lại giữa các đảo phụ thuộc lịch trình tàu tiếp tế và sự kiên nhẫn chờ thời tiết — di chuyển nội địa tự nó là một dự án.',
    ],
  },
  Micronesia: {
    tagline:
      'Bốn bang giữa Thái Bình Dương bao la, những xác tàu ngủ yên dưới làn nước và nhịp sống làng đảo bình dị.',
    realityCheck:
      'Các chuyến bay giữa đảo vừa hiếm vừa đắt; bốn bang khác nhau không kém bốn quốc gia riêng biệt.',
    culture:
      'Phế tích đá Nan Madol nhô lên từ vũng Pohnpei, những đĩa đá rai khổng lồ của Yap vẫn trao tay trong nghi lễ, và mỗi bang giữ riêng ngôn ngữ, ẩm thực và phép tắc của mình. Tập quán thị tộc đứng trên giấy tờ, cả trong chuyện đất đai lẫn nghi lễ. Cộng hòa liên bang gắn bốn bang lại với nhau nằm rất nhẹ trên nhịp sống làng quê.',
    people:
      'Hiếu khách làng quê là mặt bằng chung: người ngoài được cho ăn, cho ở và nhận vào một mạng lưới gia đình trong vài ngày. Lề lối quan trọng — sự tôn trọng tù trưởng và người lớn tuổi dạy từ bé, và cả khách đến cũng được kỳ vọng vậy. Bản sắc Pohnpei, Yap, Chuuk và Kosrae vẫn phân biệt rõ ràng, và dân địa phương sẽ nói cho bạn chính xác điều đó.',
    costOfLiving:
      'Giá hàng nhập khẩu đặt tông: tạp hóa đi tàu đến và giá cũng theo đó, trong khi các thủ phủ bang đắt hơn những làng xung quanh. Đô-la Mỹ và mức lương gắn với Mỹ làm điểm tựa cho toàn vùng. Bất cứ thứ gì ngoài nhu yếu phẩm — đồ điện tử, xe cộ, rượu vang — thường phải đặt mua qua Guam hoặc Hawaii.',
    workday:
      'Việc khu vực công là giải thưởng ở cả bốn bang, và tuần 40 giờ là chuẩn — trừ Kosrae, nơi 32 giờ đã tính là toàn thời gian. Cúp điện là chuyện thường xuyên, nên nhiều gia đình giữ vườn và cần câu như nửa đáng tin cậy của nền kinh tế.',
    evening:
      'Ở Pohnpei, buổi tối xoay quanh sakau — dạng kava bản địa — được giã tươi sau trời tối và uống gần như trong im lặng tại các quán làng. Yap giữ lối bảo thủ, Chuuk đặt gia đình lên trước, còn ở Kosrae nhà thờ nắm lịch — khắp nơi, đêm làng đều kết thúc sớm.',
    upsides: [
      'Nan Madol và tiền đá của Yap ở khoảng cách một chuyến đi trong ngày — di sản tầm thế giới mà không có dòng khách đông.',
      'Tiếng Anh là ngôn ngữ chính thức bên cạnh các tiếng bản địa, nên giấy tờ và chuyện phiếm dùng chung một nền tảng.',
      'Đường mòn lên thác ở Kosrae và Pohnpei biến cuối tuần thành chuyến rừng mà không cần lo thủ tục tour.',
    ],
    downsides: [
      'Các chuyến bay giữa đảo vừa hiếm vừa đắt; bốn bang khác nhau không kém bốn quốc gia riêng biệt.',
      'Người nước ngoài không được mua đất — chuyện thuê nhà đi qua các thửa của thị tộc, nên kiên nhẫn là kỹ năng về nhà cửa.',
      'Trường hợp bệnh nặng phải bay ra Guam hoặc Philippines, nên sắp đặt y tế là một phần của cuộc sống nơi đây.',
    ],
  },
  Nauru: {
    tagline:
      'Đảo san hô đơn độc giữa đại dương, nơi cuộc sống cộng đồng đan xen cùng di sản khai thác phosphate.',
    realityCheck:
      'Diện tích đất tí hon, nước và điện nhập khẩu, và hạn ngạch thị thực khắt khe lên số lượng khách.',
    culture:
      'Một con đường vành đai chạy vòng quanh toàn bộ hòn đảo, và phần lớn cuộc sống diễn ra dọc theo nó. Cơn bão phosphat biến phần lòng đảo thành topside — cao nguyên gồ ghề của đá san hô nhọn hoắt — chừa lại dải ven biển gánh gần như mọi mái nhà, cùng một khoảng xanh duy nhất là hồ nội địa Buada. Trên đảo cỡ này, cộng đồng chính là khung cảnh xã hội: ai cũng gọi nhau bằng tên, kể cả các chính trị gia.',
    people:
      'Khít sát chưa đủ diễn tả: mọi thửa đất đều thuộc các dòng họ Nauru, nên tư cách thuộc về là thừa kế chứ không phải thuê mượn. Khách đến hiếm đến mức thành một sự kiện nho nhỏ, và sự tò mò về thế giới bên ngoài chân thật và không bao giờ cạn. Lòng hiếu khách giản dị như chuyện hiển nhiên — bạn ăn món gì nhà ấy ăn và nghe mọi người nghĩ gì.',
    costOfLiving:
      'Gần như không có gì được trồng hay sản xuất tại đây, nên giỏ hàng tuần đến kèm sẵn giá cước vận tải; cá rạn và vườn nhà bù đắp phần nào. Lương khu vực công nuôi các hộ nổi trên mặt nước. Chẳng còn mấy thứ để tiêu tiền, điều khá hợp với nhịp sống.',
    workday:
      'Một danh lương áp đảo: khu vực công nuôi đa số các hộ, còn lại là phần mỏng của hoạt động phosphat hồi sinh và mấy tiệm nhỏ gia đình. Đảo nhỏ đến mức mọi lộ trình đi làm tính bằng phút, và tuần làm việc không hề gấp gáp.',
    evening:
      'Chiều tối xoay quanh nhà thờ, các khu nhà gia đình và mối đam mê thật sự của đảo: bóng bầu dục Úc, chơi dưới ánh đèn và cãi nhau náo nhiệt ở mọi buổi gặp gỡ. Bản đồ xã hội là các sân trước nhà, và ai cũng có tên trên đó.',
    upsides: [
      'Kết nối đã bứt phá — mạng 5G toàn quốc và liên kết vệ tinh nay vượt nhiều hòn đảo lớn hơn.',
      'Rạn đá là công viên, phòng gym và kho thực phẩm — đánh cá từ bờ là kỹ năng hằng ngày chứ không phải thú vui.',
      'Một quốc gia có chủ quyền mà không có một đèn tín hiệu giao thông nào — con đường vành đai đặt nhịp điệu cho cả nước.',
    ],
    downsides: [
      'Diện tích đất tí hon, nước và điện nhập khẩu, và hạn ngạch thị thực khắt khe lên số lượng khách.',
      'Không có thị trường đất — từng hec-ta đều thuộc các gia đình Nauru, nên chỗ ở cho người ngoài nghĩa là thỏa thuận qua nơi sử dụng lao động.',
      'Rau củ tươi bán hết giữa hai chuyến tàu, nên một đĩa xà-lách xanh có thể thành thứ xa xỉ nho nhỏ.',
    ],
  },
  Palau: {
    tagline:
      'Quần đảo Đá xanh ngọc, hồ Sứa kỳ ảo và vùng biển được gìn giữ như báu vật.',
    realityCheck:
      'Chuyến bay hạn chế, chi phí nhập khẩu cao, và các quy định môi trường khắt khe cũng chi phối thói quen hằng ngày.',
    culture:
      'Bảo tồn là bản sắc: mọi du khách khi đến đều ký Tuyên thệ Palau — lời cam kết vì môi trường đóng dấu ngay trên hộ chiếu — và học sinh đọc lại nó trong giờ học. Xã hội chạy theo hệ mẫu hệ, đất của thị tộc và tước hiệu tù trưởng truyền theo dòng phụ nữ. Biển là chủ đề, kho thực phẩm và đường chân trời mặc định; mọi cuộc trò chuyện rồi cũng đi về đó.',
    people:
      'Ấm áp, thẳng thắn, và tự hào về vai trò gìn giữ của mình mà không hề đạo mạo. Nghĩa vụ gia đình sắp đặt tuần lễ, và người mới đến nhanh chóng được lồng vào nhịp sinh hoạt làng. Tiếng Anh phổ biến bên cạnh tiếng Palau, di sản của thời gắn bó với nước Mỹ.',
    costOfLiving:
      'Cá, khoai môn và nông sản địa phương giữ mức phải chăng; phần giỏ hàng nhập khẩu thì không. Tạp hóa, nhiên liệu và đồ kim khí đi tàu đến và giá cũng tính theo cước, trong khi tiền thuê nhà ở Koror vẫn trong tầm tay của người làm ăn thường trú. Mức lương đô-la trong khu vực công và du lịch giữ điểm tựa cho ngân sách các hộ.',
    workday:
      'Thuyền lặn và bàn giấy nhà nước chia nhau nền kinh tế — du lịch, phần lớn là lặn, là nguồn thu lớn nhất trong khi nhà nước là người sử dụng lao động lớn nhất. Một ngày làm nghĩa là hoặc buổi giao lưu sáng sớm ra quần đảo Đá, hoặc văn phòng ở Koror, thị trấn thật sự duy nhất.',
    evening:
      'Koror lắng xuống sớm — bữa tối gia đình, gây quỹ nhà thờ, bóng rổ mạnh ai nấy chơi — và hầu hết bếp đóng cửa trước 9 giờ tối. Cuối tuần thuộc về thuyền: dã ngoại và chuyến lặn quanh quần đảo Đá là phiên bản địa phương của chuyện đi đâu xa.',
    upsides: [
      'Truyền thống bul — các tù trưởng đóng cửa rạn đá cho biển hồi phục — khiến bảo tồn là luật địa phương chứ không phải ý thức hệ nhập khẩu.',
      'Sợi dây với nước Mỹ giữ đời sống thực tế trơn tru: đô-la, ngân hàng quen thuộc, và đường bay nối dễ dàng sang Guam và Hawaii.',
      'Koror cộng Babeldaob gọn ghẽ đến mức đời sống thường ngày không có chuyến đi làm nào đáng để nhắc.',
    ],
    downsides: [
      'Chuyến bay hạn chế, chi phí nhập khẩu cao, và các quy định môi trường khắt khe cũng chi phối thói quen hằng ngày.',
      'Ngoài chăm sóc cơ bản, điều trị nghĩa là một chuyến bay ra nước ngoài — bệnh mạn tính đòi hỏi cả khâu hậu cần.',
      'Người nước ngoài không thể mua đất, nên sinh sống nghĩa là hợp đồng thuê được thương lượng với các thị tộc sở hữu.',
    ],
  },
  'Papua New Guinea': {
    tagline:
      'Xứ sở của 800 ngôn ngữ, văn hóa cao nguyên và thiên nhiên hoang sơ từ núi rừng đến biển san hô.',
    realityCheck:
      'An ninh cá nhân cần có kế hoạch, luật đất theo tập quán định hình chuyện chỗ ở, và dịch vụ khác nhau theo từng tỉnh.',
    culture:
      'Chưa hai tỉnh nào dùng chung tiếng mẹ đẻ — đời sống hằng ngày chạy trên tiếng Tok Pisin, một ngôn ngữ lai gốc Anh khiến chợ, xe buýt và đài phát thanh trở nên dễ hiểu với người ngoài trong vài tuần. Các buổi singsing trên cao nguyên — đám múa đông trong trang phục lông vũ rực rỡ — neo lịch lễ hội và niềm tự hào làng quê. Kitô giáo dệt vào tập quán tổ tiên đến mức nhà thờ và thị tộc gộp thành một bộ nghĩa vụ.',
    people:
      'Trong vòng thân tộc, sự rộng lượng là trọn vẹn và nghĩa vụ không cần nói ra; ra ngoài vòng đó, buổi gặp đầu vẫn giữ phép tắc. Bắt tay dài và chắc, và hỏi chuyện gia đình là cách xây niềm tin nhanh nhất. Hài hước trào phúng, bộc trực và liên tục một khi bạn đã vào được vòng trong.',
    costOfLiving:
      'Đắt một cách đầy đánh lừa so với vùng này: hàng nhập khẩu ở Port Moresby gánh nặng cước vận tải và chi phí an ninh, trong khi chợ buổi sáng — khoai lang, rau xanh, dứa — rẻ đáng yêu. Mức lương địa phương thấp hơn xa phần giá dành cho người nước ngoài, nên hai nền kinh tế cùng đứng trên mỗi con phố.',
    workday:
      'Công việc chính quy nghĩa là bàn giấy nhà nước, hầm mỏ và nhà máy LNG, trong khi phần lớn sinh kế là vườn nhà và sạp chợ; mạng wantok (thân tộc) lặng lẽ quyết định ai được thuê, được vay tiền, được cho trú chân. Chuyến đi làm ở Port Moresby bắt đầu sớm và kết thúc sớm, tính toán quanh chuyện kẹt xe lẫn an ninh.',
    evening:
      'Tối đến, cuộc sống dời vào các khu nhà và các buổi họp mặt wantok thay vì trên phố — kai bar (quán bán mang đi) và sạp trầu cau là nơi buôn bán nhìn thấy được. Chiều tối làng quê trầm lặng hơn: đèn dầu, ghi-ta, và nhà thờ trên lịch.',
    upsides: [
      'Tok Pisin trao cho người nói tiếng Anh một ngoại ngữ dùng được trong vài tháng — món quà ngôn ngữ hiếm hoi.',
      'Cao nguyên nằm ở độ cao mang khí hậu như mùa xuân — dân Goroka và Mount Hagen mặc áo len, không dùng quạt.',
      'Một cuối tuần singsing đưa bạn vào giữa văn hóa thay vì ngắm nó qua hàng chờ vé.',
    ],
    downsides: [
      'An ninh cá nhân cần có kế hoạch, luật đất theo tập quán định hình chuyện chỗ ở, và dịch vụ khác nhau theo từng tỉnh.',
      'Sốt rét là chuyện đời thường của vùng đất thấp — mùng, thuốc dự phòng và thuốc xịn côn trùng thuộc thói quen hằng ngày.',
      'Chia ca cắt điện thường xuyên đánh vào Port Moresby, nên bộ ắc-quy dự phòng là thiết bị tiêu chuẩn của mọi gia đình.',
    ],
  },
  Samoa: {
    tagline:
      "Nếp sống cộng đồng theo tinh thần fa'a Sāmoa, hồ bơi tự nhiên giữa lòng núi lửa và nhịp sống thong dong dưới bóng dừa.”",
    realityCheck:
      'Chúa nhật hoàn toàn dành riêng cho nhà thờ và gia đình, và mùa bão kéo dài từ tháng 11 đến tháng 4.',
    culture:
      "Aiga (đại gia đình) là hệ điều hành của đất nước, và nghĩa vụ với nó được ghi vào ngân sách như tiền thuê nhà — các sự kiện gia đình mang tên fa'alavelave đến kèm kỳ vọng quyên góp thật. Nghề xăm truyền thống vẫn thiêng liêng: pe'a — họa tiết phủ toàn thân — phải đổi bằng những phiên dài đằng đẵng và được mang theo niềm tự hào trọn đời. Nghi lễ ở đây là năng lực thường nhật, với bài phát biểu, tước hiệu và quà tặng đều theo đúng khuôn sẵn có.",
    people:
      'Thân tình, nghiêm trang trước rồi bật cười sau: buổi gặp đầu tôn trọng tước hiệu và người lớn tuổi, rồi thả lỏng thành trò đùa kiểu picnic nhà thờ. Lòng hiếu khách mang tính thể chất — khách được cho ăn trước và nhiều nhất, và suất thứ hai không phải là lựa chọn. Lời mời đến qua nhà thờ và làng quê chứ không qua đêm vui chơi.',
    costOfLiving:
      'Ổn ở phần nền móng: nông sản chợ và vé xe buýt rẻ mạt, tiền thuê nhà vùng Apia giữ mức hợp lý theo chuẩn khu vực. Tạp hóa, nhiên liệu và đồ kim khí nhập khẩu gánh giá cước. Vườn làng và bữa cơm chung giữ hóa đơn ăn uống của nhiều nhà ở mức thấp.',
    workday:
      "Bàn giấy nhà nước ở Apia là công việc bền vững, và fa'a Sāmoa — cách sống theo làng — nghĩa là tước hiệu tù trưởng, đám ma nhà thờ và nghĩa vụ gia đình có thể chính đáng xếp trên mọi buổi họp. Nhịp sống không vội, và các khoản kiều hối từ người thân ở nước ngoài chống lưng ngân sách nhiều gia đình.",
    evening:
      "Nhiều làng vẫn thổi vỏ ốc hoặc rung chuông lúc hoàng hôn cho khoảng sa buổi tối — một giới nghiêm ngắn khi xe cộ và vui chơi tạm dừng cho kinh nguyện gia đình — trước khi cuộc sống trôi lại về giờ dưới mái fale thoáng gió. Bữa tiệc to'ona'i chúa nhật, ăn theo từng lượt quanh nhà, là điểm neo cố định của cả tuần.",
    upsides: [
      'Nghi lễ ava — kava pha chế và dâng theo đúng trật tự nghi thức — biến lời chào đón người mới đến thành một sự kiện.',
      "Hố đáy biển To Sua và bờ nham thạch của Savai'i nằm trong tầm chuyến đi trong ngày từ Apia.",
      'Dàn hợp xướng làng mang đến những buổi nhạc miễn phí hay nhất Thái Bình Dương, tuần này qua tuần khác — kể cả đêm luyện tập.',
    ],
    downsides: [
      'Chúa nhật hoàn toàn dành riêng cho nhà thờ và gia đình, và mùa bão kéo dài từ tháng 11 đến tháng 4.',
      'Thứ bảy trở thành cửa sổ chạy việc của cả tuần, nên ngân hàng và chợ xếp hàng dài sáng hôm đó.',
      "Ra Savai'i và trở về nghĩa là sống theo lịch phà, thời tiết kể cả trong đó.",
    ],
  },
  'Solomon Islands': {
    tagline:
      'Những vũng biển lưu dấu xác tàu Thế chiến II, sở hữu đất theo tập tục bản địa và nhịp sống làng đảo trải khắp chín tỉnh.”',
    realityCheck:
      'Đi lại giữa đảo và các dịch vụ còn thô sơ, và an ninh Honiara đòi hỏi biết cảnh giác theo từng khu.',
    culture:
      'Tiếng Pijin — ngôn ngữ lai gốc Anh — khiến đất nước trở nên dễ đi lại trong vài tuần, xuyên qua hàng chục tiếng địa phương. Tiền đĩa vỏ sò vẫn được chế tác và trao đổi trong nghi lễ ở Malaita. Lịch sử ở rất gần: các cụ truyền những câu chuyện thời chiến ở Guadalcanal như giai thoại gia đình, và nhiều địa danh vẫn mang theo từ vựng của cuộc chiến.',
    people:
      'Hiền hòa và lấy cộng đồng làm trước: khách đến nhanh chóng được lồng vào nhịp làng, và bữa cơm chung là đồng tiền của tình bạn. Trò chuyện gián tiếp — một lời đề nghị có thể đến bọc trong một câu chuyện. Niềm tự hào về tỉnh lẻ và tập quán cháy bỏng dưới lớp vẻ ngoài nhẹ nhàng.',
    costOfLiving:
      'Rẻ ở phần bản địa — nông sản chợ, cá tươi và vé xe giá bèo — trong khi tạp hóa nhập khẩu ở Honiara đắt gây kinh ngạc cho vùng này. Nhiên liệu và bất cứ thứ gì đi tàu đều kèm phần chênh vận tải. Một hộ gia đình neo vào chợ địa phương tiêu ít; một lối sống nhập khẩu cộng dồn nhanh.',
    workday:
      'Honiara giữ phần lớn việc làm chính quy — nhà nước, tổ chức phi chính phủ, công ty khai thác gỗ — trong khi phần còn lại của đất nước làm vườn và đi rạn, lấy ngày chợ làm nhịp. Nghĩa vụ đất theo tập quán và cam kết nhà thờ có thể vượt lên bất cứ lịch trình nào, và ai cũng biết điều đó.',
    evening:
      'Luyện hợp xướng là nghĩa vụ tuần lễ nghiêm túc — dàn hợp xướng nhà thờ là niềm tự hào quốc gia — bên cạnh cá tươi với cơm, các quán kava ở Honiara, và máy phát điện lo phần chiếu sáng khắp các đảo còn lại.',
    upsides: [
      'Vũng Marovo — nằm trong số những vũng nước mặn lớn nhất thế giới — là chuyến cuối tuần của cư dân tỉnh Western.',
      'Pijin khiến đời sống thường ngày thật sự quản được mà không cần học ngôn ngữ bài bản.',
      'Đi bộ rừng mưa và ngắm san hô cách một chuyến xe với đa số cư dân — hoang dã không cần hậu cần thám hiểm.',
    ],
    downsides: [
      'Đi lại giữa đảo và các dịch vụ còn thô sơ, và an ninh Honiara đòi hỏi biết cảnh giác theo từng khu.',
      'Sốt rét vẫn lưu hành ở các tỉnh vùng thấp — mùng và thuốc dự phòng là thói quen gia đình bình thường.',
      'Nhà cho thuê tốt ở Honiara hiếm hoi và đòi giá ngang mặt hàng nhập khẩu.',
    ],
  },
  Tonga: {
    tagline:
      'Vương quốc bản địa cuối cùng của Thái Bình Dương, với những đảo san hô, ngày Chủ nhật tĩnh lặng và nghi lễ hoàng gia truyền đời.',
    realityCheck:
      'Tiếp xúc bão, phà giữa đảo hạn chế, và các ngày nghỉ chúa nhật được hiến pháp bảo vệ.',
    culture:
      "Nghi thức là nghệ thuật quốc gia: nam giới quàng ta'ovala — chiếc chiếu dệt từ lá dứa siết quanh eo — trong dịp nhà thờ và quốc gia, và đám ma huy động cả làng với quà tặng chính thức gồm vải tapa và chiếu quý. Lời nói nghi thức dài mà đẹp; xếp thứ bậc người và dịp lễ được làm bằng sự hóm hỉnh lẫn chính xác. Lịch hoàng gia cung cấp các dấu chấm công cộng cho cả năm.",
    people:
      'Lịch sự vương giả kèm nụ cười sẵn sàng: người dưng được chào theo phép tắc, rồi bị trêu đùa ấm áp khi quen biết bắt đầu. Cho khách ăn là môn thể thao tính điểm, và nghĩa vụ gia đình là lý do đầu tiên được chấp nhận cho bất cứ chuyện gì. Tuổi tác được tôn kính; giọng nói lớn tuổi nhất trong nhà phân giải phần lớn câu chuyện gia đình.',
    costOfLiving:
      "Khoai mì, nông sản chợ và cá tươi giữ bữa ăn rẻ; tiền thuê nhà ở Nuku'alofa hợp lý cho một thủ đô. Hàng nhập khẩu — nhiên liệu, sữa, đồ kim khí — đi tàu đến và giá theo cước. Việc san sẻ trong đại gia đình làm thay phần lớn công việc mà nơi khác do cửa hàng đảm nhiệm.",
    workday:
      "Thế giới văn phòng của Nuku'alofa nhỏ và phần lớn thuộc khu vực công, và cửa hàng mở bán sáng thứ bảy vẫn là một phần bình thường của tuần. Chúa nhật là toàn phần: không buôn bán, không làm việc, không chuyến bay quốc tế — đến trạm xăng cũng đóng cửa.",
    evening:
      "Những vòng faikava — kava, ghi-ta, và những cuộc tranh biện dài về chuyện làng và nhà thờ — kéo về khuya, nhất là sát cuối tuần. Ngoài ra, buổi tối là bữa tối gia đình, nhóm trẻ nhà thờ, và một vòng dạo chậm ven biển Nuku'alofa.",
    upsides: [
      "Cá voi gù sinh con quanh Vava'u mỗi năm — dân địa phương bơi cùng chúng như thói quen theo mùa, không phải chuyến ghi vào sổ mơ.",
      'Bữa tiệc umu (lò đất) biến bất cứ dịp nào thành sự kiện cả buổi chiều đáng để dành nguyên một ngày.',
      'Một chế độ quân chủ còn sống giữ lịch đầy nghi lễ — ngày diễu hành, ngày quốc kỳ, và lễ Heilala hè.',
    ],
    downsides: [
      'Tiếp xúc bão, phà giữa đảo hạn chế, và các ngày nghỉ chúa nhật được hiến pháp bảo vệ.',
      'Toàn bộ đất đai thuộc Vương thất và cấp qua các thái ấp quý tộc, nên thuê làm người ngoài nghĩa là đi qua hợp đồng thuê chứ không phải danh sách đăng tin.',
      'Đồ tạp hóa đặc chủng và phụ tùng phụ thuộc lịch tàu, nên kiên nhẫn là kỹ năng mua sắm.',
    ],
  },
  Tuvalu: {
    tagline:
      'Một quốc đảo bé nhỏ, xa xôi giữa Thái Bình Dương, với những bờ đảo thấp và tình làng nghĩa xóm bền chặt.”',
    realityCheck:
      'Tàu tiếp tế thưa thớt, internet hạn chế, và thủy triều lớn ngày càng ảnh hưởng Funafuti.',
    culture:
      'Fatele — những bài hát tập thể với lớp múa dậm chân — đánh dấu mọi dịp lễ, và cả làng cùng tham gia: đám cưới, lễ hội nhà thờ, lễ đón đoàn khách. Đất thuộc về các gia đình mãi mãi, điều khiến mỗi hộ đều là chủ đất và chẳng ai là người thuê. Cửa không khóa; người nào đi đến cũng là anh chị em của ai đó, và điều đó khép lại mọi câu hỏi.',
    people:
      'Nói nhẹ nhàng, chào hỏi đúng phép, và nhanh chóng khiến khách có việc để làm — tham gia là con đường nhanh nhất để thuộc về. Địa vị trong cộng đồng là thật nhưng được giữ bằng nhẹ nhàng; sự xấu hổ, không phải lời rầy la, chỉnh đốn hành vi. Hài hước về sự hẻo lánh thoải mái và do chính người trong lòng tự nói ra.',
    costOfLiving:
      'Cá, dừa và khoai môn từ đất gia đình gần như không tốn; phần hàng đi tàu — gạo, đồ hộp, nhiên liệu — mang giá cước. Nền kinh tế tiền mặt và nền tự cung chạy song song, và tỷ lệ giữa hai bên quyết định mức sung túc. Một chuyến tàu về muộn cũng đủ làm đổi nhịp cả Funafuti.',
    workday:
      'Gần như mọi việc làm có lương là một chức vụ chính phủ ở Funafuti, và ngay cả thế cũng giữ giờ đảo; các khoản kiều hối của thủy thủ ở nước ngoài chống lưng nhiều hộ gia đình. Trên đảo xa, ngày của người ta là đánh cá, dừa, và falekaupule — hội đồng các bô lão vẫn xếp trên bất cứ bộ nào.',
    evening:
      'Lúc 6:45 mỗi tối cả nước tạm dừng: xe cộ, công việc và vui chơi ngừng lại cho giờ đạo tối của Nhà thờ Tuvalu, một quỹ thời gian cầu nguyện được cả nước tuân giữ. Sau đó là giờ gia đình dưới mái fale thoáng, với nhà thờ lấp phần lớn các buổi tối còn lại.',
    upsides: [
      'Mật độ cộng đồng nghĩa là giữ trẻ, săn sóc người già và bữa ăn hằng ngày được san sẻ mà không cần thương lượng.',
      'Quy mô nhỏ khiến đóng góp của bạn hiện hình rõ — góp một buổi gây quỹ là cả nước biết trong tuần.',
      'Vũng Funafuti là sân chơi quốc gia nằm trên một đảo cát có thể đi bộ — biển là người láng giềng thường trực, không phải điểm đến.',
    ],
    downsides: [
      'Tàu tiếp tế thưa thớt, internet hạn chế, và thủy triều lớn ngày càng ảnh hưởng Funafuti.',
      'Bệnh nặng đồng nghĩa chuyến bay chuyển viện sang Fiji — các gia đình dành cả thời gian chứ không chỉ tiền cho chuyện sức khỏe.',
      'Việc làm có lương ngoài các chức vụ nhà nước hiếm hoi, nên đời sống của người ngoài thường chạy trên thu nhập từ xa hoặc một chuyến công tác điều cử.',
    ],
  },
  Vanuatu: {
    tagline:
      'Tám mươi hòn đảo núi lửa, những ngôi làng gìn giữ phong tục tổ tiên (kastom) và vùng biển nổi tiếng với những xác tàu đắm.',
    realityCheck:
      'Mùa bão dữ dội, hoạt động núi lửa là có thật, và đi lại giữa đảo phụ thuộc thời tiết.',
    culture:
      'Hơn trăm tiếng địa phương được Bislama — một pidgin vui tính gốc Anh — khâu lại với nhau, đủ để người nói tiếng Anh được hiểu trong vài ngày. Đất do tập quán giữ — cộng đồng chứ không phải nhà nước nắm chủ quyền — nên mọi hợp đồng thuê bắt đầu bằng sự đồng ý của gia đình sở hữu. Mỗi mùa thu phương nam ở Pentecost, các chàng trai nhảy từ tháp gỗ với dây leo buộc ở cổ chân trong nghi lễ naghol — trò bungee nguyên thủy, tính theo mùa thu hoạch khoai mì.',
    people:
      'Đẳng cấp và tập quán được tôn trọng thật sự — các tù trưởng phân xử những vụ kiện mà tòa án không bao giờ biết đến — trong khi chuyện trò dễ chịu và tiếng cười liên tục. Khách được đón qua kênh làng quê: một lời giới thiệu, một món quà, rồi sự đón nhận trọn vẹn. Port Vila thêm một lớp chuyên nghiệp Pháp-Anh lên nét xã giao mang hơi hướng đảo.',
    costOfLiving:
      'Hai tầng bậc: đời sống thôn quê chạy trên tự cung và nông sản tiền mặt, trong khi giá Port Vila bám theo hàng nhập khẩu — tạp hóa, nhiên liệu và nhà cửa đắt hơn phong cảnh gợi ý. Chợ chính Port Vila tuyệt vời và rẻ cho nông sản; mọi thứ còn lại trên kệ đều mang cước vận tải trong giá.',
    workday:
      'Port Vila giữ giờ sớm — các việc nhà nước, du lịch và tổ chức phi chính phủ khép lại lúc chiều muộn, xen khoảng nghỉ trưa dài né nắng. Trong làng, nghĩa vụ kastom (tập quán) và vườn nhà sắp đặt lịch thay cho bất cứ chiếc đồng hồ nào.',
    evening:
      'Tối đến sớm, và nó lao thẳng về nakamal — những nhà sinh hoạt làng chuyển thành quán kava buổi tối, nơi các bát kava được rót quanh lúc hoàng hôn và uống trong tiếng chuyện rì rầm. Đó là điểm neo xã hội của cả nước; đánh bài, nhà thờ và bữa nướng nhà lấy tiếp từ đó.',
    upsides: [
      'Bislama là ngôn ngữ chức năng nhanh nhất mà người nói tiếng Anh có thể học — sự thành thạo tính bằng tuần.',
      'Mùa naghol ở Pentecost diễn ra mỗi thứ bảy từ tháng 4 vào tháng 6, các làng cùng cất tiếng.',
      'Không thuế thu nhập cá nhân — một quy định pháp lý cộng thêm đắc lực vào nhịp sống đảo.',
    ],
    downsides: [
      'Mùa bão dữ dội, hoạt động núi lửa là có thật, và đi lại giữa đảo phụ thuộc thời tiết.',
      'Vì gần như toàn bộ đất đai do tập quán giữ, tìm hợp đồng thuê nghĩa là thương lượng với cộng đồng sở hữu — chậm chạp, và đúng là phải vậy.',
      'Điện và kết nối ngoài Port Vila lẻ tẻ theo mặt trời và sóng điện thoại, nên làm việc từ xa có ranh giới của nó.',
    ],
  },
  'New Caledonia': {
    tagline:
      'Đầm phá xanh ngọc giữa Thái Bình Dương, những buổi sáng đậm chất Pháp và văn hóa Melanesia chỉ cách thủ đô một chuyến thuyền.”',
    realityCheck:
      'Giá hàng nhập khẩu ngang mặt bằng Australia, tiếng Pháp gần như bắt buộc ngoài du lịch, và các cuộc bạo loạn 2024 cho thấy căng thẳng chính trị khóa phố nhanh đến mức nào.',
    culture:
      'Hai thế giới dùng chung một vũng biển: Nouméa là nước Pháp thu nhỏ — bánh baguette, cảnh sát hiến binh, trung tâm văn hóa của Renzo Piano mang tên lãnh tụ Kanak Jean-Marie Tjibaou — trong khi thế giới Kanak theo tập quán với những nhà lớn truyền thống, đất do thị tộc nắm giữ và lễ nghi theo lịch khoai mì vẫn vững vàng ở miền Bắc và quần đảo Loyauté. Giữa họ là hệ rạn san hô được UNESCO công nhận rộng chừng 24.000 ki-lô-mét vuông, nằm bên trên những mỏ niken từ lâu dẫn dắt nền kinh tế.',
    people:
      'Tiếng Pháp là ngôn ngữ làm việc khắp nơi và tấm vé vào cổng mọi thứ, từ tòa thị chính đến chợ, dù chào hỏi người lớn tuổi ở vùng tập quán quan trọng hơn ngữ pháp. Các cộng đồng Caldoche, Kanak, Polynesian và chính quốc mỗi bên giữ vòng tròn riêng, và người ngoài tôn trọng những ranh giới ấy — và biết khu nào thuộc câu chuyện nào — được đón với sự tò mò thiện chí.',
    costOfLiving:
      'Chi phí gần bằng Sydney: một con gà siêu thị giá bằng miếng bò châu Âu, một căn hộ Nouméa nuốt một phần ba mức lương điển hình, và ngay cả nhu yếu phẩm cũng nhập từ Pháp hoặc Australia. Chu kỳ phình-sụp của niken quyết định vùng lãnh thổ thấy mình dư dật hay căng thẳng, và giá rơi sâu khi ra ngoài vùng đô thị Nouméa.',
    workday:
      'Giờ giấc kiểu Pháp pha giọng Thái Bình Dương — văn phòng mở cửa cận 7:30, nghỉ trưa đàng hoàng, và khép lại quanh 16:00 trên tuần làm việc pháp định 39 giờ, dài hơn mức 35 giờ của chính quốc. Nouméa chạy trên các chức vụ nhà nước, ngành niken và dịch vụ, và chuyến chạy mua baguette cuối giờ được coi là việc đáng canh thời gian.',
    evening:
      'Buổi tối xoay quanh mặt nước: Anse Vata và Baie des Citrons đầy người tắm hoàng hôn, sân thượng apéro và trẻ em trên ván trượt nước, trong khi các nhà hàng chia đôi giữa thực đơn bistro Pháp và những bếp Việt-Caledonian của vùng lãnh thổ. Chúa nhật dành cho các đảo nhỏ — lặn ngắm san hô ở Îlot Maître, chuyến phà đi Île des Pins, một bữa nướng gia đình dưới thông araucaria — còn thành phố thì khép lại.',
    upsides: [
      'Một vũng biển được UNESCO công nhận là sân sau hằng ngày, lặn ngắm san hô cách văn phòng một chuyến xe và phà đi đảo vào cuối tuần.',
      'Các quyền lợi lao động Pháp đi theo vùng lãnh thổ — nghỉ hằng năm dài và chế độ an sinh xã hội bao cả người làm lẫn gia đình họ.',
      'Aircalin bay thẳng từ thủ đô đến Sydney, Auckland và Tokyo — một căn cứ Thái Bình Dương hiếm hoi có đường bay hướng về cả Australia lẫn châu Á.',
    ],
    downsides: [
      'Giá hàng nhập khẩu ngang mặt bằng Australia, tiếng Pháp gần như bắt buộc ngoài du lịch, và các cuộc bạo loạn 2024 cho thấy căng thẳng chính trị khóa phố nhanh đến mức nào.',
      'Ngoài vùng đô thị Nouméa, thị trường việc làm thu hẹp lại thành nhà máy niken, chức vụ công và du lịch, và chính ngành niken cũng cắt giảm lao động liên tục suốt thập niên 2020.',
      'Mùa bão chạy từ tháng 11 đến tháng 4, và đi lại giữa các tỉnh và đảo chờ phà, chuyến bay và khung thời tiết.',
    ],
  },
};
