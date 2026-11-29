import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/americas-a.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_AMERICAS_A: Record<string, CountryDossierProse> = {
  Argentina: {
    tagline:
      'Điệu tango nồng nàn, tiệc nướng asado nổi tiếng, những con phố mang kiến trúc Paris ở Buenos Aires và sông băng hùng vĩ Patagonia.',
    realityCheck:
      'Kinh tế biến động và tỷ giá đổi chiều liên tục đòi hỏi bạn phải khéo léo với tiền mặt và tỷ giá song song (dólar blue).',
    culture:
      "Chủ nhật quay quanh 'asado': một người đứng 'parrilla' (vỉ nướng) hàng giờ trong khi họ hàng kéo về đông nghịt, Fernet trộn Coke chảy đều và không ai buồn xem đồng hồ. Vòng tròn mate biến ghế công viên thành phòng khách, và thế hệ ông bà gốc Ý vẫn định hình mâm cỗ. Giá thay đổi đến mức thực đơn phải ghi ngày hiệu lực, còn các khoản mua lớn thường được báo theo 'cuotas' (trả góp) nhiều hơn là tổng giá.",
    people:
      'Ấm áp và hay cãi nhau với đúng tỷ lệ — hôn má là lối chào chuẩn, và vị khách xa lạ được mời vào bàn trong vài phút. Cãi vã là một cách thể hiện thân tình ở đây: chính trị, bóng đá và lạm phát đều là chủ đề công khai ngay buổi gặp đầu tiên. Khí hài đen tối về nền kinh tế là cách cả nước tự trấn an, và nó vui thật.',
    costOfLiving:
      'Bít tết, Malbec và một tối chơi cả thị thành chỉ tốn một phần nhỏ so với Paris hay New York, nên người nhận lương ngoại tệ sống dịu dàng đến bất ngờ. Hợp đồng thuê thường báo giá bằng đô la, và chủ nhà thích tiền xanh hơn peso. Đồ nhập khẩu — điện tử, quần áo hiệu — bị đội giá cao, khiến dân địa phương gom hàng qua vali Miami và các mạng chuyển hàng chui.',
    workday:
      "Ở Buenos Aires giờ làm thật sự kéo dài — 9:00 đến 18:30 hay 19:00 — với đợt 'merienda' hồi sinh lúc 17:00: cà phê cùng medialunas (bánh sừng bò bơ) chống đói tới bữa tối rất muộn. Bữa trưa thường là 'menú ejecutivo' nhanh gần văn phòng.",
    evening:
      'Bữa tối hiếm khi bắt đầu trước 22:00, và các bếp đã tính sẵn cho chuyện đó. Buổi tối thuộc về quán cà phê góc phố, bóng đá vòng hội trên TV, và những milonga (vũ trường tango) nơi điệu nhảy kéo dài thâu đêm.',
    upsides: [
      'Văn hóa ẩm thực khiến bữa bít tết cùng Malbec là thói quen thứ ba bình thường chứ không phải dịp sang chảnh, và vùng rượu vang chỉ cách thủ đô một chuyến xe khách.',
      "Buenos Aires sống thoải mái không cần ô tô: tàu điện 'subte', xe buýt và các khu phố dày đặc đi bộ bao trùm sinh hoạt hằng ngày.",
      'Bốn mùa rõ rệt, với những chuyến cuối tuần từ thác Iguazú cận nhiệt đến các vùng hồ dãy Andes.',
    ],
    downsides: [
      'Kinh tế biến động và tỷ giá đổi chiều liên tục đòi hỏi bạn phải khéo léo với tiền mặt và tỷ giá song song (dólar blue).',
      "Mọi 'trámite' — mở tài khoản, thuê nhà, đấu điện nước — đều qua hàng giấy tờ và gặp mặt trực tiếp, nuốt trọn cả buổi sáng.",
      'Các căn hộ cũ ở Buenos Aires xây trước thời điều hòa phổ biến, và cái nóng ẩm tháng Giêng khiến chuyện đó thành cãi vã mỗi ngày.',
    ],
  },
  Belize: {
    tagline:
      'Bờ biển Caribbean thơ mộng, rạn san hô chắn bờ lớn nhất Tây Bán cầu và đời sống văn hóa đa dạng, phóng khoáng.',
    realityCheck:
      'Hứng chịu bão, đường sá mùa mưa, và y tế chuyên sâu hạn chế ngoài Belize City.',
    culture:
      'Nói tiếng Anh, quay mặt về Caribbean và thảnh thơi đến tận xương, với tiếng Kriol (ngôn ngữ lai địa phương) nhuộm màu mọi cuộc trò chuyện. Văn hóa Garifuna — truyền thống afro-bản địa đến bằng thuyền từ St. Vincent — mang đến trống, điệu punta và những căn bếp ven biển, còn người Maya và Mestizo trong nội địa giữ nhịp chợ riêng và món ăn gốc ngô. Tháng 6–7 có các lễ hội tôm hùm, và dân tới gần như bắt buộc.',
    people:
      'Nhỏ đến mức vài tuần là nhận ra mặt nhau, lần gặp thứ hai là gọi được tên. Hiếu khách thoải mái và đến ngay — lời mời chạy bằng miệng, lịch sinh hoạt quanh nhà thờ và gia đình, và không ai vội vã khi chia tay. Người lạ nào chậm rãi hòa theo nhịp địa phương sẽ được đón như hàng xóm chứ không phải khách.',
    costOfLiving:
      'Rau quả chợ, cá tươi và tiền thuê ở đất liền khá vừa phải so với khu vực, trong khi các đảo cayes và mọi thứ gần điểm du lịch đều tính giá bằng đô la Mỹ. Tự nấu thì rẻ; ăn ngoài nhanh chóng tiến tới mức giá Caribbean, và các điểm nghỉ trên đảo đòi hỏi một ngân sách riêng kiểu nghỉ dưỡng.',
    workday:
      "Chạy theo 'Belize time' không vội — văn phòng mở cửa khoảng 8:00, và ngày làm bẻ quanh du lịch, nông trại và kỳ lương cơ quan. Bữa trưa là đĩa cơm đậu với gà hầm, và cái nóng giữa trưa khiến quãng chiều trôi theo nhịp riêng.",
    evening:
      'Khi giờ làm dứt, các quán ven biển rót Belikin mát cùng ceviche tươi hay cá đỏ chiên, và bàn domino ngồi đầy ra ngoài. Cuối tuần nghĩa là chuyến thuyền ra cayes; mùa bão (tháng 6–11) âm thầm chi phối lịch của mọi người.',
    upsides: [
      'Hợp đồng, phòng khám, chuyện trò đều bằng tiếng Anh — hiếm ở khu vực này, và nó xóa cả một tầng ma sát khi chuyển nhà.',
      'Rạn san hô lớn nhất bán cầu nằm trong tầm một chuyến thuyền từ cửa nhà, với lặn và câu cá là lựa chọn thường ngày chứ không phải mục ước.',
      'Lịch văn hóa đa văn hóa thật sự — trống Garifuna, hội hè Mestizo, và đời làng Maya cách nhau vài giờ lái xe.',
    ],
    downsides: [
      'Hứng chịu bão, đường sá mùa mưa, và y tế chuyên sâu hạn chế ngoài Belize City.',
      'Giá đội lên của hàng nhập khẩu là sát thủ ngân sách âm thầm: ngũ cốc, kem đánh răng, sạc điện thoại đều mang số học container.',
      'Không có giao thông công cộng đáng kể — hai tuyến quốc lộ với xe buýt trường Mỹ về hưu, và phần còn lại cần xe, thuyền hoặc lòng kiên nhẫn.',
    ],
  },
  Bolivia: {
    tagline:
      'Những thành phố nằm giữa núi cao, cánh đồng muối Uyuni kỳ vĩ và những truyền thống bản địa lâu đời.',
    realityCheck:
      'Sống ở độ cao lớn cùng điều tiếp cận giao thông có thể ảnh hưởng đến sinh hoạt hằng ngày và sức khỏe.',
    culture:
      "Đời sống cao nguyên vận hành theo hệ quả của không khí loãng: trà lá coca ('mate de coca') được mời như cà phê, nước sôi lăn tăn kiểu lễ phép, và mặt trời xuyên qua mũ trước trưa. Truyền thống Aymara và Quechua là sống, không phải trưng bày — các 'cholitas' đội mũ bowling điều hành chợ và xuất hiện ở đêm đấu vật El Alto, lễ hội tháng Hai ở Oruro được UNESCO công nhận, và lễ dâng Pachamama ban phước cho cả xe tải mới lẫn đứa trẻ mới sinh.",
    people:
      "Sự tôn trọng đi qua lời chào — 'buenos días' trang trọng trước bất kỳ lời nhờ nào — cùng kiên nhẫn với những cách làm mang tính nghi lễ, không vội. Khách nước ngoài gặp nhiều tò mò hơn là sự khéo léo; tiếng Anh mỏng ngoài vùng du lịch, nên vài câu Tây Ban Nha cơ bản đổi lấy thiện cảm thật. Lời mời đến quanh mâm cơm, và quy tắc là nhận thứ được mời.",
    costOfLiving:
      'Tiền thuê, đồ chợ và đi lại thuộc nhóm rẻ nhất Nam Mỹ. Vấn đề là điều tiếp cận, không phải giá: điện tử, ô tô và hàng hiệu nhập khẩu bị thuế nặng và lựa chọn nghèo nàn, nên câu hỏi tiền bạc là thứ đó có bán ở đây không. Chợ rau quả tươi đẹp và gần như miễn phí theo chuẩn phương Bắc.',
    workday:
      "Tại La Paz, gần 12.000 feet trên mực nước biển, độ cao định nhịp — buổi sáng bắt đầu nhanh, và nhiều văn phòng nghỉ trưa dài cho 'almuerzo' chuẩn: súp, một đĩa chính và tráng miệng. Giữa sáng thuộc về salteñas, bánh ngàn lớp nhồi thịt mọng ăn nóng cùng trà.",
    evening:
      'Buổi tối Andes trở lạnh nhanh, nên đồ ăn đường phố chạy theo độ nóng: xe đẩy bán api (nước tím từ ngô) nóng hổi cùng bánh chiên pastel, và các sạp làm tucumana cùng papa rellena. Gia đình ăn sớm theo chuẩn Mỹ Latin — thường 19:00–20:00 — và phố vắng hẳn trước 22:00.',
    upsides: [
      'Mi Teleférico biến chuyến đi làm thành chuyến cáp treo ngắm cả hẻm núi — giao thông trên không trải khắp thành phố.',
      'Văn hóa sống sâu hơn danh sách di sản: tiếng Aymara, tiếng Quechua, lễ hội và kinh tế chợ định hình cả một thứ ba bình thường.',
      'Căn cứ tiền sảnh cho các điểm nổi tiếng cao nguyên — ruộng muối Uyuni, hồ Titicaca, con đường Yungas — với giá địa phương, không phải giá trọn gói.',
    ],
    downsides: [
      'Sống ở độ cao lớn cùng điều tiếp cận giao thông có thể ảnh hưởng đến sinh hoạt hằng ngày và sức khỏe.',
      'Nhà được xây cho nắng, không phải cho lạnh — sưởi trung tâm hiếm gặp, nên đêm đông trong nhà gần ngưỡng đóng băng và cả gia đình sống trong nhiều lớp áo.',
      'Giấy tờ hành chính chạy bằng tiếng Tây Ban Nha (đóng dấu tận ba bản), và ngoài ngành du lịch gần như không ai đổi sang tiếng Anh cho bạn.',
    ],
  },
  Brazil: {
    tagline:
      'Vũ điệu samba sôi động, rừng Amazon hùng vĩ, tình yêu bóng đá cuồng nhiệt và niềm vui sống lan tỏa khắp nơi.',
    realityCheck:
      'An toàn đòi hỏi tỉnh táo theo đúng chuẩn địa phương ở các đô thị lớn, và thành thạo tiếng Bồ Đào Nha là điều kiện.',
    culture:
      "Một lục địa chung chất giọng của niềm vui: văn hóa chăn nuôi gaúcho và những thị trấn rợn màu châu Âu ở miền Nam, candomblé cùng nhịp afro-Bahia ở Đông Bắc, các thị trấn sông nước miền Bắc Amazonia, và sự phình to cần mẫn của São Paulo khâu tất lại. Thứ bảy 'feijoada' (bò hầm đậu đen) là hẹn gia đình lặp lại, còn Carnival là bản lề của năm — nhiều tháng chuẩn bị, rồi một tuần cả nước đồng ý dừng lại.",
    people:
      'Cử chỉ gần gũi và cười nhanh — trò chuyện kèm đập vai và bàn ăn ồn, không gian riêng chỉ là gợi ý. Khách nước ngoài bị kéo vào kế hoạch nhóm gần như tức thì, nhưng tình bạn sâu chạy bằng tiếng Bồ: thiếu ngôn ngữ, bạn vẫn chỉ là vị khách dễ mến. Lòng tự hào vùng dữ dội, chọc ghẹo là cách thể hiện thương, và ai cũng cãi về vùng nào làm tốt mọi thứ nhất.',
    costOfLiving:
      'Giá rau củ, bữa ăn quán góc và tiền xe công nghệ chỉ bằng một phần so với thành phố phương Tây nào, và tiền thuê ở các thủ phủ vùng thấp hơn Rio hay São Paulo rất nhiều. Điện tử và ô tô nhập khẩu bị thuế nặng, nên chợ đồ cũ và chạy hàng qua biên giới là hành vi trung lưu bình thường. Chợ phiên mỗi tuần khiến nền gạo đậu của khẩu phần gần như miễn phí.',
    workday:
      "Bộ luật lao động CLT giới hạn tuần 44 giờ, thường 8:00 hay 9:00–18:00 với bữa trưa ngồi đàng hoàng — bữa lớn nhất ngày, một 'prato executivo' gồm cơm, đậu, salad và món chính. Văn phòng ở Rio vắng sớm khi bãi biển gọi to, nhất là thứ sáu.",
    evening:
      'Thứ năm là đêm happy hour không chính thức: boteco (quán góc) đầy chopp (bia tươi), petisco (đồ nhắm) và tranh luận rôm rả về futebol. Bữa cuối tuần kéo dài quanh lò churrasco sân nhà hay một churrascaria chật khách.',
    upsides: [
      "'13º salário' (lương tháng thứ 13) là thưởng năm bắt buộc theo luật, và cả công việc bình thường cũng có kỳ nghỉ phép được văn hóa tôn trọng thật.",
      'Thực đơn vùng miền cho nhiều kiểu sống — vùng rượu vang phía Nam, văn hóa biển Đông Bắc, hay thành phố sông Amazon — trong cùng một biên giới.',
      'Hệ thống y tế công (SUS) nghĩa là chăm sóc nghiêm túc miễn phí có thật, và đại học công không thu học phí.',
    ],
    downsides: [
      'An toàn đòi hỏi tỉnh táo theo đúng chuẩn địa phương ở các đô thị lớn, và thành thạo tiếng Bồ Đào Nha là điều kiện.',
      "Giấy tờ công chứng ở mọi bước: thuê căn hộ hay mua xe nghĩa là tới 'cartório' và có mã số thuế CPF trước bất cứ việc gì khác.",
      'Quốc gia rộng như lục địa — gặp bạn ở vùng khác thường đồng nghĩa chuyến bay nội địa đắt đỏ hay hai ngày xe khách.',
    ],
  },
  Chile: {
    tagline:
      'Dãy Andes hùng vĩ, bờ biển Thái Bình Dương, cuộc sống hiện đại ổn định và thiên nhiên hoang sơ Patagonia.',
    realityCheck:
      'Tiếng Tây Ban Nha Chile nhanh và khó nghe, cần thời gian quen tai, và sương mù mùa đông tại thung lũng Santiago có thể dai dẳng.',
    culture:
      "Quốc gia dài nhất thế giới sống chung với địa chất của mình: tiêu chuẩn chống động đất nghiêm ngặt, vốn từ chung là 'temblor' (rung chấn), và các tòa nhà được thiết kế lắc lư sau trận Valdivia kỷ lục 1960. Thung lũng rượu vang cách thủ đô một giờ, và Fiestas Patrias tháng Chín biến công viên thành 'fonda' (sạp tiệc dựng tạm) với điệu cueca và xiên nướng. Vấn đề tiếng Mapuche và vùng đất bản địa vẫn là chuyện dân sự thường nhật ở miền Nam.",
    people:
      'Dè dặt hơn khuôn mẫu khu vực — xếp hàng, giữ lịch, và chuyện phiếm ngắn gọn trước chuyện chính. Sự ấm áp đến bằng lời mời: trong vòng tròn thân quen, chủ nhà hào phóng và buổi tụ họp kéo dài. Cuộc so găng giữa Santiago và mọi nơi khác là nguyên liệu ăn nói thường trực, còn người ngoài nào theo kịp tiếng lóng nhanh của địa phương được ngầm khâm phục.',
    costOfLiving:
      'Các quận đẹp của Santiago tính giá kiểu Nam Âu — tiền thuê, brunch và quán rượu đều cao — trong khi chợ rau và dịch vụ khu phố vẫn hiền. Thành phố tỉnh lẻ rẻ hơn thủ đô xa mây, và vang siêu thị Chile là một trong những món mua hàng ngày đáng tiền bậc nhất thế giới.',
    workday:
      "Metro Santiago gánh phần lớn, chật cứng từ 7:30 sáng, và văn phòng chạy khoảng 8:30 hay 9:00–18:30. Đợt 'once' buổi chiều — trà với bánh mì, giăm bông và palta (bơ) — là quãng nghỉ gánh mọi người tới buổi tối.",
    evening:
      "Cơm tối đến muộn và thường nhẹ: 'once-comida' — bánh mì, phô mai và trà quanh 21:00 — thay cho bữa chính nấu nướng vào nhiều đêm trong tuần. Cuối tuần mở ra với tiệc nướng asado, pisco sour và bạn bè ghé chơi chẳng cần báo trước.",
    upsides: [
      'Chất liệu đời thường của thế giới thứ nhất — nước máy uống được, xếp hàng đàng hoàng, dịch vụ đúng hẹn — hiếm ở vĩ độ này.',
      'Trượt tuyết trên Andes ngay trên đầu thành phố và lướt sóng Thái Bình Dương trong cùng cuối tuần; ít thủ đô nào có cả hai.',
      'Ngân hàng, bảo hiểm và hợp đồng dài hạn thực sự vận hành — nền ổn định để cắm rễ kế hoạch.',
    ],
    downsides: [
      'Tiếng Tây Ban Nha Chile nhanh và khó nghe, cần thời gian quen tai, và sương mù mùa đông tại thung lũng Santiago có thể dai dẳng.',
      'Đất nước trải dài hơn 4.000 km — thăm công viên quốc gia của chính mình thường nghĩa là chuyến bay nội địa và tính toán nghiêm túc.',
      'Tiền thuê ở các comuna ưa chuộng nuốt một phần lương địa phương không nhỏ, và hợp đồng thuê thường đòi bảo lãnh nặng nề từ người mới.',
    ],
  },
  Ecuador: {
    tagline:
      'Núi cao Andes, bờ biển Thái Bình Dương và rừng mưa Amazon cùng hội tụ trong một đất nước nhỏ bé.',
    realityCheck:
      'Khí hậu, độ cao và điều kiện an toàn thay đổi đáng kể giữa các vùng.',
    culture:
      "Ba nước trong một — duyên hải, cao nguyên sierra và Amazon — gần nhau đến mức một cuối tuần dài là qua đủ kiểu khí hậu. Chiếc mũ mà Panama nổi tiếng thực ra dệt ở đây từ rơm 'toquilla', và các đám rước mùa Chay ở Quito đổ đầy đường phố bằng 'cucurucho' (người ăn năn áo tím). Di sản Kichwa và mestizo chia sẻ chung lịch với ngày chợ và fanesca, món súp mười hai hạt của lễ Phục sinh vẫn giữ lửa bếp gia đình.",
    people:
      'Thân thiện nhưng ban đầu trang trọng — lời chào có nghĩa, và lời mời đến qua gia đình hay công việc chứ không đến bỗng. Cộng đồng bản địa giữ nhịp lịch sự, không vội, và kỳ vọng điều tương tự đáp lại. Người nước ngoài được đối xử dịu dàng ngay khi nỗ lực lộ ra: vài câu Tây Ban Nha biến người lạ thành đồng minh.',
    costOfLiving:
      'Đô la hóa xóa toán tỷ giá nhưng cũng nhập luôn một phần giá Mỹ: chợ rau và tiền xe buýt rẻ, trong khi hàng đóng gói nhập và điện tử cao. Quito và Cuenca thuê vừa phải so với chất lượng sống; Galápagos và các thị trấn du lịch tính giá cho khách.',
    workday:
      "Bắt đầu sớm — 8:00 hay 8:30 ở văn phòng Quito — và xoay quanh 'almuerzo' trung tâm phố: bữa trưa set gồm súp, đĩa cơm và nước ép tươi giá vài đô. Thói quen siesta cũ tùy thành phố và đang mờ đi trong đời văn phòng; đa số làm viên nghỉ đúng một giờ.",
    evening:
      'Thời gian gia đình cai quản buổi tối — ăn tối quanh 19:30, rồi những vòng chậm quanh Parque La Carolina của Quito hay kè Malecón 2000 của Guayaquil. Kế hoạch cuối tuần mặc định là ceviche, bia lạnh và nhà ai rộng thì tới nhà đó.',
    upsides: [
      'Galápagos trong tầm chuyến bay nội địa, và các tuyến leo núi lửa bắt đầu từ mép những thị trấn như Baños hay Quito.',
      'Vi khí hậu theo yêu cầu: cao nguyên mát như mùa xuân, bờ biển nóng, hay sống giữa rừng mưa — trong cùng biên giới.',
      'Các lộ trình cư trú cho hưu trí và làm việc từ xa thuộc nhóm dễ đi nhất khu vực.',
    ],
    downsides: [
      'Khí hậu, độ cao và điều kiện an toàn thay đổi đáng kể giữa các vùng.',
      'Đường núi khiến khoảng cách bịp người — chuyến liên tỉnh ngắn trên bản đồ có thể ngốn gần hết ngày bằng xe buýt.',
      'Thủ tục cư trú và mua đất chỉ bằng tiếng Tây Ban Nha, phải gặp trực tiếp, và thích hẹn bạn quay lại thêm một lần để đóng thêm con dấu.',
    ],
  },
  'El Salvador': {
    tagline:
      'Những bãi biển Thái Bình Dương, núi lửa trập trùng và nhịp sống đô thị trẻ trung, đầy sức sống.',
    realityCheck:
      'Hãy kiểm tra hướng dẫn an toàn địa phương hiện hành và thời tiết theo mùa trước khi chọn nơi ở.',
    culture:
      "Nhỏ, dày đặc và chất caffeine: tiền kiều hối từ gia đình bên Mỹ đan vào sinh hoạt thường ngày, và tuần lễ các thánh tháng Tám — 'fiestas patronales' ở mọi thị trấn — vẫn neo cả lịch. Cuộc thí nghiệm bitcoin 2021 từng đưa đất nước lên trang nhất fintech toàn cầu; cải cách 2025 thu về chế độ tự nguyện, nhưng các thị trấn lướt sóng như El Zonte vẫn nhận nó cạnh đô la. Đám rước Công giáo cùng dân số trẻ cho nơi đây một sắc năng lượng hậu kỳ bùng nổ.",
    people:
      'Cười nhanh và nuôi bạn còn nhanh hơn — hiếu khách to và không giả vờ, và kiều bào nghĩa là ai cũng có người cậu em ở nước ngoài lo được đủ thứ. Tiếng Anh lỏng ngoài tầng lớp kinh doanh, nên tiếng Tây Ban Nha cầm trịch, nhưng sự ấm áp không cần thành thạo. Mọi ràng buộc chạy qua gia đình và nhà thờ, và khách được bưng món ngon nhất.',
    costOfLiving:
      'Bảng giá đọc như chuyến du lịch Mỹ đang khuyến mãi — đô la là tiền chính thức từ 2001, nên không có toán tỷ giá, chỉ có phần đội giá nhập khẩu trên mọi thứ đóng gói hay điện tử. Đồ chợ và xe buýt rẻ; San Salvador đắt hơn các thị trấn, và dải bờ biển lướt sóng đã học được cách tính tiền khách du lịch.',
    workday:
      'Giữ khung giờ Mỹ — cùng đồng hồ với giờ Trung tâm, và các call center San Salvador theo lịch Mỹ để phục vụ khách phương Bắc. Văn phòng chạy 8:00–17:00, và bữa trưa là đĩa cơm đậu bánh tortilla đàng hoàng, không phải chiếc bánh mì gặm tại bàn.',
    evening:
      'Pupusa cai quản buổi tối: pupusería nướng bánh ngô dày nhân phô mai, loroco hay chicharrón, ăn kèm curtido (bắp cải muối chua), và gia đình xếp hàng từ 18:00. Cuối tuần thêm bóng đá trên TV và chuyến lướt sóng ra El Tunco.',
    upsides: [
      'Duyên hải lướt sóng Thái Bình Dương chưa đầy một giờ khỏi thủ đô — chạy công việc lúc bình minh là lối sống có thật ở đây.',
      'Địa lý gọn giữ mọi thứ gần nhau: leo núi lửa, thị trấn cổ, và bãi biển cách nhau chưa tới một giờ.',
      'Đợt siết an toàn khởi đầu 2022 đã mở lại phố phường và nhịp buổi tối ở những khu dân cư mà dân từng bỏ mặc.',
    ],
    downsides: [
      'Hãy kiểm tra hướng dẫn an toàn địa phương hiện hành và thời tiết theo mùa trước khi chọn nơi ở.',
      'Tiền nhập hàng — ô tô, điện tử, đồ đóng gói — cắn mạnh trong nền kinh tế nhỏ với tuyến vận tải biển thưa thớt.',
      'Hành chính chạy bằng tiếng Tây Ban Nha và hàng giấy tờ, và gia hạn cư trú là việc định kỳ chứ không phải thủ tục một lần là xong.',
    ],
  },
  Guatemala: {
    tagline:
      'Những ngôi làng vùng cao nguyên, di sản Maya lâu đời và các thành phố cổ rực rỡ sắc màu.',
    realityCheck:
      'Độ cao, mùa mưa và điều kiện an toàn khác nhau tùy điểm đến.',
    culture:
      "Văn hóa Maya còn sống làm nên đất nước này: hơn hai mươi tiếng Maya được nói thường ngày, các thị trấn chợ luân phiên 'día de mercado' (ngày chợ), và đám rước mùa Chay ở Antigua dệt 'alfombra' — thảm mùn cưa dài hết con phố — dựng qua đêm rồi bị một đám rước quét sạch. Ngày 1 tháng 11 có những con diều khổng lồ của Sumpango, thả lên để gửi lời đến người đã khuất. Lịch Công giáo và lịch Maya chồng lấp khắp nơi, và ngày lễ thánh làm cả thị trấn lặng đi.",
    people:
      'Dịu dàng với người lạ, và chia đồ ăn ngay khi chuyện ấy hình thành. Cộng đồng Maya kỳ vọng lời chào tôn trọng và nhịp không vội; đời đô thị ladino nhanh và ồn hơn. Logic gia đình điều hành mọi lời mời — tất cả đều gồm trẻ con, anh chị em họ và người dì ghé không báo.',
    costOfLiving:
      'Một trong những mức giá hời nhất khu vực: rau chợ, tiền xe buýt và tiền thuê cao nguyên rẻ, còn giúp việc nhà vừa túi ngay cả thu nhập ngoại khá khiêm tốn. Antigua và các quận đẹp của thủ đô tính giá cho người nước ngoài, còn điện tử và ô tô nhập khẩu bị thuế dốc.',
    workday:
      "Khớp với ngày làm Mỹ — văn phòng 8:00–17:00 — với đợt 'refacción' buổi chiều là quãng nghỉ thiêng liêng: cà phê cùng bánh ngọt quanh 16:00. Bữa trưa là bữa chính, thường tortilla, đậu và thịt nướng, ăn gần nhà hay gần văn phòng.",
    evening:
      'Sau khi trời tối, kế hoạch dồn vào các trung tâm thương mại có máy lạnh như Oakland hay ở nhà với họ hàng, vì vấn đề an toàn khiến đi chơi tối phải thận trọng. Thứ sáu nghĩa là chuyến Pollo Campero và bóng đá trên TV — hàng đợi gà rán là một thiết chế xã hội có thật.',
    upsides: [
      'Antigua và hồ Atitlán cho lối sống thuộc địa giữa núi lửa với cẩm nang người nước ngoài định cư đã lâu đời — trường song ngữ, phòng khám, và những người thuộc sẵn giấy tờ.',
      'Các thành phố cao nguyên quanh năm mát như mùa xuân — không tiền sưởi, không máy lạnh, hóa đơn sinh hoạt thấp.',
      'Văn hóa Maya sống động — dệt may, ngôn ngữ, lễ nghi, ngày chợ — là thứ ba thường ngày của hàng xóm, không phải màn trình diễn di sản.',
    ],
    downsides: [
      'Độ cao, mùa mưa và điều kiện an toàn khác nhau tùy điểm đến.',
      'Thủ đô phình to theo xe hơi và không có đường sắt: giờ cao điểm bò, và xe buýt trải từ xe trường Mỹ cũ chật cứng tới vài tuyến BRT.',
      'Thuế nhập khẩu khiến điện tử và ô tô thuộc nhóm đắt nhất khu vực — hãy hoạch ngân sách chiếc laptop như hóa đơn sửa chữa.',
    ],
  },
  Guyana: {
    tagline:
      'Bờ biển Đại Tây Dương, những cánh rừng mưa bạt ngàn và một xã hội đa văn hóa nói tiếng Anh.',
    realityCheck:
      'Cơ sở hạ tầng và tiếp cận y tế hạn chế ngoài các trung tâm lớn.',
    culture:
      "Nhịp Caribbean đặt trên bản đồ Nam Mỹ: lễ Hindu, lễ Hồi giáo và lễ Cơ Đốc chia sẻ chung lịch — Diwali thắp sáng phố, Phagwah tô màu phố — và pepperpot chủ trì bữa sáng Giáng sinh. Phần lớn bờ biển nằm dưới mực nước biển sau các cổng 'koker' kiểu Hà Lan và kênh thoát nước, vận hành không drama mỗi mùa mưa. Dòng máu châu Phi, Ấn, bản địa và lai chung sống trong một thủ đô nhỏ và trong lễ hội của nhau.",
    people:
      "Lời chào mở ra mọi thứ ở đây — một 'good morning' đàng hoàng trước bất kỳ việc gì — và người lớn tuổi được nhường nhịn chẳng ai bàn. Hiếu khách chạy bằng đồ ăn và ân tình, và lời mời đến qua nhà thờ, gia đình, hay một đồng nghiệp đã quyết định bạn được tính. Người ngoài hiếm đến mức thú vị thật, và sự kiên nhẫn dành cho bạn cũng thật.",
    costOfLiving:
      'Nhu cầu từ ngành dầu đang đẩy giá thuê và nhà hàng Georgetown lên trong khi lương địa phương trung bình hụt hẫng phía sau, nên thành phố đắt hơn diện mạo khu phố của nó. Rau chợ và cá sông vẫn vừa túi; hàng tạp hóa nhập, vật liệu xây dựng và điện tử đội giá cước container.',
    workday:
      'Cơn bùng nổ dầu ngoài khơi đã điện lại Georgetown: cơ quan nhà nước và hãng thương mại cổ chia thành phố với nhà thầu năng lượng và ngân hàng ngoại, và con đường East Bank giờ chỉ càng tắc hơn. Nơi làm việc vẫn trang trọng và có hệ bậc — chào hỏi trước rồi mới đến việc.',
    evening:
      'Tối về, mọi người kéo nhau ra kè chắn sóng — phố đi bộ phòng thủ biển của Georgetown — hóng gió, bàn chuyện cricket và vòng rượu ở rum shop với bia Banks cùng cơm cook-up (cơm dừa nấu chung một nồi). Tiền dầu lộ rõ trong những nhà hàng mới, nhưng chủ nhật vẫn là ngày gia đình nấu nướng ngoài trời.',
    upsides: [
      'Mọi thứ bằng tiếng Anh — hợp đồng, phòng khám, tòa án, chuyện trò — trên lục địa vốn nói tiếng Tây Ban Nha và Bồ Đào Nha.',
      'Vùng nội địa rừng già và sông ngòi mà phần lớn người Nam Mỹ chưa từng thấy, với làng bản địa và lodge tiếp cận bằng máy bay hay thuyền.',
      'Một trong những nền kinh tế tăng trưởng nhanh nhất thế giới đang tạo việc làm thật và chi tiêu hạ tầng tốc độ cao — năng lượng lên sóng sớm hiếm có.',
    ],
    downsides: [
      'Cơ sở hạ tầng và tiếp cận y tế hạn chế ngoài các trung tâm lớn.',
      'Sống dưới mực nước biển nghĩa là canh lũ: mưa lớn nhấn phố và sân đến khi koker kịp thoát nước.',
      'Giá cước nhập khẩu cộng khan hiếm thị trường nhỏ khiến điện tử và tạp hóa đặc sản là khoản mua có kế hoạch, không phải việc chạy vặt.',
    ],
  },
  Honduras: {
    tagline:
      'Hai dải bờ biển Caribbean và Thái Bình Dương, những thị trấn miền núi yên bình và đời sống văn hóa địa phương sôi động.',
    realityCheck:
      'An ninh và dịch vụ công chênh lệch theo từng thành phố và vùng miền; hãy cập nhật thông tin hướng dẫn địa phương hiện tại.',
    culture:
      "Hai dải bờ biển ôm lấy một lưng núi: các thị trấn cao nguyên sống bằng cà phê và gia súc dưới khí hậu mùa xuân quanh năm, còn bờ Caribbean phía bắc nhún nhảy theo trống Garifuna và điệu punta. Quần đảo Vịnh — Roatán, Utila, Guanaja — giữ tiếng Anh, nhịp sống đảo thong thả và một lịch sử tách biệt với đất liền nói tiếng Tây Ban Nha; tàn tích Maya ở Copán nằm im trong một thung lũng miền tây yên tĩnh. Lễ hội làng 'ferias' cùng các ngày kính thánh lượng lịch cho vùng nội địa.",
    people:
      'Ấm áp, biết tự trào và xoay quanh gia đình — mọi kế hoạch dễ dàng nhường đường cho đám cưới anh em họ hay ngày kính thánh mà chẳng cần xin lỗi. Sự hiếu khách không bóng bẩy nhưng trọn vẹn: bạn được cho ăn trước khi ai đó hỏi han gì. Ngoài các thành phố lớn, gương mặt người nước ngoài vẫn là một sự kiện, và sự chú ý ấy thân thiện.',
    costOfLiving:
      'Chi phí sinh hoạt trên đất liền thuộc hàng thấp nhất khu vực — tiền thuê, thực phẩm chợ và vé xe buýt đều rẻ, và các cao nguyên trồng cà phê mang đến chất lượng sống giá tốt nhất. Quần đảo Vịnh định giá theo đồng đô du lịch, còn xăng dầu, đồ điện tử và hàng nhập khẩu đều nhích cao.',
    workday:
      'Ngày làm theo giờ Mỹ, và buổi trưa dừng lại cho bữa ăn chính dài — thường là baleadas, bánh tortilla dày cuốn đậu, phô mai và kem. Tegucigalpa trải dài trên các ngọn đồi, nên đường đi làm quanh co và chậm đến mức người ta phải xuất phát thật sớm.',
    evening:
      'Đời về đêm nghiêng về những khu phố an toàn và không gian trong nhà — an ninh vẽ nên bản đồ buổi tối — vậy nên trung tâm thương mại, tiệc nướng gia đình và bóng đá gánh cả tuần, với các quán baleada và gà rán vẫn tấp nập đến khuya.',
    upsides: [
      'Rạn san hô Mesoamerica ngoài khơi Quần đảo Vịnh mang đến trải nghiệm lặn nghiêm túc với giá balo bụi — các khóa học cấp chứng chỉ ở Utila là một nghi thức khởi đầu nổi tiếng khắp thế giới.',
      'Các thị trấn cao nguyên trồng cà phê như Marcala hay Santa Rosa de Copán có khí hậu mùa xuân kèm tiền thuê thuộc nhóm rẻ nhất.',
      'Cuộc sống ít ô tô là khả thi ở các thị trấn bờ biển phía bắc, nơi đi bộ, phà và xe tuk-tuk lo được phần lớn nhu cầu.',
    ],
    downsides: [
      'An ninh và dịch vụ công chênh lệch theo từng thành phố và vùng miền; hãy cập nhật thông tin hướng dẫn địa phương hiện tại.',
      'Di chuyển giữa các vùng là cả một dự án riêng — ít chuyến bay nội địa và những chặng đường dài quanh co qua núi.',
      'Nắng và ẩm ven biển xếp lịch ngày của bạn quanh bóng mát và quạt, còn thung lũng Sula nướng quanh năm.',
    ],
  },
  Nicaragua: {
    tagline:
      'Những hồ nước rộng lớn, núi lửa hùng vĩ, các thành phố cổ kính và thị trấn ven biển mang nhịp sống thong thả.',
    realityCheck:
      'Nắng nóng, bão mùa và điều kiện địa phương chênh lệch theo vùng.',
    culture:
      'Địa hình núi lửa vẽ nên bản đồ: Granada và León là những thị trấn kiểu thuộc địa xếp ô vuông dưới chân các ngọn núi lửa lớn, Ometepe là hòn đảo làm từ hai núi lửa, và bờ biển Thái Bình Dương bán giá lướt sóng tốt nhất châu Mỹ. Thơ ca là tài sản quốc gia — mặt Rubén Darío in trên tờ tiền. Từ 2018, chính trị chia rẽ nhiều gia đình và đẩy nhiều người ra nước ngoài, dù những người mới tính toán chi tiêu vẫn tiếp tục định cư ở Granada và San Juan del Sur.',
    people:
      'Không vội vàng, hiền hòa, với phép lịch sự miền quê tồn tại ngay giữa đời phố. Bóng chày là ngôn ngữ chung của mọi thế hệ, còn những lời mời xoay quanh khu nhà gia đình và tiệc ngày kính thánh. Cư dân nước ngoài được đón nhận chân thành bên cạnh sự tò mò lặng lẽ về vì sao chọn nơi này.',
    costOfLiving:
      'Thuộc nhóm rẻ nhất bán cầu ở gần như mọi thứ: tiền thuê thị trấn kiểu thuộc địa, bữa ăn chợ và vé xe buýt đều chạm đáy. Các dải du lịch như San Juan del Sur định giá riêng, còn điện tử và ô tô nhập khẩu dính thuế cộng thêm lựa chọn mỏng.',
    workday:
      'Managua giữ giờ Trung Bộ Mỹ với nhịp độ thong thả — văn phòng 8:00–5:00, gallo pinto (cơm trộn đậu) vào bữa trưa, và một lần cà phê giữa chiều mà chẳng ai vội vàng. Chính quyền và nông nghiệp quyết định nhịp bước nhiều hơn tính gấp gáp.',
    evening:
      'Khi cơn nóng lắng xuống, những chiếc ghế bập bênh trước hiên — một thói quen quốc gia thật sự — lần lượt có người ngồi, và cả nhà kéo đến Puerto Salvador Allende, đại lộ ven nước Managua, ăn vigorón (sắn, da heo chiên, bắp cải) bên mặt nước. Phố La Calzada ở Granada thống trị các dịp cuối tuần.',
    upsides: [
      'Vùng hồ và núi lửa nằm trong tầm một ngày đi về từ thủ đô — hai đỉnh Ometepe, miệng núi lửa Masaya rực đỏ dung nham, và những hồ miệng núi lửa có thể tắm được.',
      'Granada và León mang vẻ đẹp thuộc địa tầm thành phố lớn với chi phí thị trấn nhỏ, cùng các cộng đồng người nước ngoài đã ổn định để rút ngắn thời gian tìm hiểu.',
      'Sức mua của người làm từ xa nhận lương Mỹ hay châu Âu trải dài ở đây xa hơn gần như bất cứ nơi nào ở bán cầu.',
    ],
    downsides: [
      'Nắng nóng, bão mùa và điều kiện địa phương chênh lệch theo vùng.',
      'Bác sĩ chuyên khoa, nhu cầu ngân hàng và mua sắm nghiêm túc đều đòi hỏi một chuyến vào Managua, nơi tắc đường và xếp hàng nuốt cả ngày.',
      'Hàng hóa nhập về thì ít và giá cũng vậy — ô tô, đồ điện tử và thực phẩm đặc thù đều chịu một phần khan hiếm thật sự.',
    ],
  },
  Panama: {
    tagline:
      'Kênh đào nối liền hai đại dương, những tòa nhà ven biển rực sáng, nền kinh tế sử dụng đồng USD và các quần đảo nhiệt đới xanh tươi.',
    realityCheck:
      'Ẩm nhiệt đới dày và mưa buổi chiều, với tương phản gắt giữa thủ đô hiện đại và vùng nông thôn.',
    culture:
      "Con kênh đã biến nơi đây thành ngã tư: đường chân trời của thủ đô ngân hàng, khu vực từng thuộc Mỹ với những dãy nhà bungalow vẫn định hình thành phố, và cộng đồng Guna tự quản 'comarca' (vùng lãnh thổ tự trị) của mình tại quần đảo San Blas. Carnival ở Las Tablas là màn liên hoan tập thể của cả nước, còn 'mola' — nghệ thuật vải nhiều lớp cắt lộ màu bên dưới — là món thủ công ai cũng mang về. Đồng đô la Mỹ là tờ tiền duy nhất; balboa còn sống qua các đồng xu.",
    people:
      'Chính trang kiểu doanh nghiệp ở thủ đô, thả lỏng kiểu bãi biển ở ven biển — một đất nước gọn được cả hai kiểu. Sự lịch sự trong ngân hàng là gọn gàng-thương mại, còn buổi chủ nhật gia đình thì ấm áp-rộng rãi. Người Guna tiếp khách San Blas theo điều kiện của họ, giấy phép đầy đủ, và người ngoài đã quen mặt đến mức chẳng đáng chú ý — một kiểu thoải mái riêng.',
    costOfLiving:
      "Thủ đô chia đôi gắt gao: tiền thuê khu tháp và nhà hàng sang chảnh nghiêng về Miami, trong khi chợ địa phương, 'fondas' (quán cơm bình dân) và các thị trấn tỉnh lẻ vẫn dễ chịu. Nền kinh tế đô la đồng nghĩa mọi thứ nhập khẩu mang giá kiểu Mỹ.",
    workday:
      "Ngân hàng, Cơ quan Kênh đào và các văn phòng doanh nghiệp đều chạy theo giờ Đông của Mỹ — cả nước đồng bộ với New York. Ngày làm 8:00–5:00 với bữa trưa đúng nghĩa rời bàn, dù 'el tráfico' kéo đường đi làm ở thành phố Panama thành một tiếng mỗi chiều.",
    evening:
      'Hơi nóng tan đi, đại lộ ven biển Cinta Costera đầy người chạy bộ, các gia đình và xe food truck bán ceviche và raspao (đá bào). Thứ sáu trôi dần vào các quán nóc nhà của Casco Viejo; chủ nhật là bữa sancocho (canh gà) tại nhà với cả họ hàng.',
    upsides: [
      'Hạ tầng neo vào kênh đào và nền tảng đô la — ngân hàng, vận tải biển và logistics vượt mặt cả khu vực.',
      'Quần đảo San Blas do người Guna tự quản mang đến Caribbean bản địa tự trị mà bạn ghé thăm theo luật chơi của cộng đồng.',
      'Hai đại dương trong một ngày là việc vặt thật sự ở đây — lướt sóng Thái Bình Dương buổi sáng, cát Caribbean trước giờ trưa, trên một quốc gia hẹp chỉ rộng một tiếng ngang eo.',
    ],
    downsides: [
      'Ẩm nhiệt đới dày và mưa buổi chiều, với tương phản gắt giữa thủ đô hiện đại và vùng nông thôn.',
      'Đi chợ ngoài nông sản địa phương đắt thêm phần nhập khẩu, còn mua đồ điện tử đồng nghĩa với các mall thủ đô hoặc một chuyến Miami.',
      'Ngoài khu Metro của thủ đô, xe buýt và ô tô gánh mọi việc, và phương tiện ở tỉnh đòi hỏi sự kiên nhẫn.',
    ],
  },
  Paraguay: {
    tagline:
      'Nhịp sống thong thả nơi miền đất không giáp biển, những thành phố bên dòng sông và văn hóa bản địa lâu đời.',
    realityCheck:
      'Hòa nhập vào đời sống thường ngày đòi hỏi tiếng Tây Ban Nha và Guarani.',
    culture:
      "Song ngữ đến tận xương: Guaraní và tiếng Tây Ban Nha đều là ngôn ngữ chính thức, và lời ăn tiếng nói hằng ngày là 'jopara' — pha trộn nghiêng về Guaraní khi nói chuyện tình cảm và tiếng Tây Ban Nha khi làm giấy tờ. Huyền thoại Guaraní về Yvy Marane'ỹ, vùng đất không tội lỗi, được dạy trong trường; 'chipa' (bánh phô mai bột sắn) bán ở mọi đèn đỏ; và lễ hội Carnival ven sông ở Encarnación là bữa tiệc biển của nam bán cầu nam. Thủy điện Itaipú giữ giá điện rẻ gần như không đáng đo.",
    people:
      "Ban đầu rụt rè-thực dụng, nhưng ấm áp nhanh chóng: lời chào khá trang trọng — 'buen día' và cái bắt tay — nhưng lời mời đến rất nhanh khi bạn đã quen mặt. Gia đình là hệ điều hành, và bữa trưa chủ nhật không phải lựa chọn. Người nước ngoài nhận nhiều câu hỏi thân thiện, và thậm chí tiếng Guaraní vụng về cũng khiến người ta nở nụ cười ngạc nhiên thích thú.",
    costOfLiving:
      'Tiền thuê, thực phẩm chợ và hóa đơn tiện ích nằm ở mức thấp nhất Nam Mỹ, và thủy điện Itaipú giữ tiền điện gần như bằng không. Điện tử và ô tô nhập khẩu trả giá đắt ở biên giới; cảnh ẩm thực Asunción đang lên nhưng vẫn khiêm tốn. Các bãi biển sông và thị trấn tỉnh là chốn giá hời.',
    workday:
      'Tereré quyết định nhịp ngày làm — thức uống thảo mộc mate lạnh như đá được chuyền tay quanh văn phòng trong guampas (cốc kim loại) với ống hút bombilla dùng chung, giữa buổi sáng và một lần nữa giữa chiều. Giờ ở Asunción chạy khoảng 8:00–6:00, được dịu đi nhờ bữa trưa gia đình đúng nghĩa ở giữa.',
    evening:
      'Đêm về rút vào các trung tâm thương mại có máy lạnh như Paseo La Galería và Shopping del Sol, còn tiệc nướng asado cuối tuần gánh cả lịch gia đình. Dãy quầy bar Carmelitas vẫn bốc cháy — chỉ là chưa trước 11 giờ đêm, khi dân chơi đêm mới chịu xuất hiện.',
    upsides: [
      'Công suất thủy điện Itaipú mang lại nguồn điện rẻ bậc nhất lục địa — lợi thế thật cho điều hòa chạy hết công suất hay xưởng làm việc tại nhà.',
      'Một ngôn ngữ bản địa còn sống làm lời nói quốc gia hằng ngày — Guaraní đồng chính thức, được dạy học và dùng ngay trên góc phố.',
      'Đời sống ven sông chưa ai khám phá: các bãi biển Encarnación và những thị trấn Paraná yên tĩnh chạy rẻ và êm.',
    ],
    downsides: [
      'Hòa nhập vào đời sống thường ngày đòi hỏi tiếng Tây Ban Nha và Guarani.',
      'Mùa hè Asunción vượt qua 40°C với độ ẩm kiểu xông hơi, và đời sống tháng 12–2 xoay quanh máy lạnh và hồ bơi.',
      'Thuế nhập khẩu điện tử và ô tô thuộc hàng cao nhất khu vực, và lựa chọn mỏng ngoài thủ đô.',
    ],
  },
  Peru: {
    tagline:
      'Bờ biển Thái Bình Dương, cao nguyên Andes hùng vĩ và nền ẩm thực vùng miền phong phú.',
    realityCheck:
      'Độ cao, khí hậu và hạ tầng chênh lệch đáng kể theo từng vùng.',
    culture:
      "Ẩm thực là dự án bản sắc quốc gia: ceviche vào bữa trưa, món xào 'chifa' (kiều Hoa-Peru) làm món an ủi, và tháng Mười với Señor de los Milagros — khi phần lớn Lima khoác áo tím và một trong những cuộc rước Công giáo lớn nhất thế giới đi qua các con phố. Các tiểu khí hậu tổ chức bản sắc: dân Limeños cười về cơn mưa bụi 'garúa' xám xịt, người cao nguyên cuộn chăn, còn phía Amazon thì xông hơi. Các cuộc thi khiêu vũ marinera giữ niềm tự hào vùng luôn rộn ràng.",
    people:
      'Lịch thiệp và đặt gia đình lên trước, với sự trang trọng tan nhanh giữa những bàn ăn. Giờ giấc co giãn với tiệc tùng nhưng cứng như thé với chuyến xe buýt; lời mời xoay quanh những bữa trưa dài thay vì đồ uống. Người nước ngoài nhận được sự tò mò chân thành, và mỗi vùng đều bán cho bạn món quê nhà trong vòng vài phút.',
    costOfLiving:
      'Chợ nông sản rẻ và lộng lẫy, di chuyển rẻ đến ngạc nhiên, và tiền thuê khu dân cư ở Lima hợp lý so với một thủ đô; Miraflores và Cusco đầy khách du lịch định giá cho khách. Điện tử nhập khẩu dính thuế, và logistics vùng Amazon cộng thêm chi phí vào mọi thứ.',
    workday:
      "Ở Lima ngày bắt đầu sớm để né giao thông cộng thêm hàng giờ thật vào mỗi chuyến đi làm, và văn phòng chạy 9:00–6:00. Bữa trưa thiêng liêng và dễ chi trả: 'menú' — canh, một món chính và chicha morada (nước bắp tím) — với giá trọn gói từ các bếp khu phố.",
    evening:
      'Những chiếc xe đẩy anticucho nướng tim bò ướp ở góc phố từ chạng vạng — khói, rẻ, kèm khoai tây luộc. Cuối tuần, quận Barranco của Lima lên ngôi: ban công kiểu thuộc địa, quán pisco và các bếp criolla náo nhiệt đến khuya.',
    upsides: [
      'Một nền ẩm thực tranh tài tầm thế giới với giá ăn hằng ngày — các bếp Lima chứng minh danh tiếng mỗi đêm.',
      'Phong cảnh trong tầm cuối tuần, từ đường trek Andes đến ốc đảo sa mạc Huacachina và các thị trấn cửa ngõ Amazon.',
      'Điểm ngọt cho thu nhập từ xa: tiện nghi thủ đô với một phần nhỏ chi phí Mỹ hay châu Âu.',
    ],
    downsides: [
      'Độ cao, khí hậu và hạ tầng chênh lệch đáng kể theo từng vùng.',
      "Lima chìm dưới tấm mền mưa bụi 'garúa' xám từ tháng 5 đến tháng 11 — nhiều tháng trời u ám khiến ai trông chờ nắng nhiệt đới sẽ bất ngờ.",
      "Giải quyết việc hành chính đồng nghĩa với 'trámites' — tiếng Tây Ban Nha, trực tiếp, đi lại nhiều lần, và mỗi lần lại thêm một bản photo đóng dấu.",
    ],
  },
  Suriname: {
    tagline: 'Một đất nước nhỏ với nhiều cộng đồng văn hóa khác nhau, những cánh rừng mưa bạt ngàn và mạng lưới sông ngòi rộng lớn.',
    realityCheck:
      'Tiếng Hà Lan là ngôn ngữ chính thức; các dịch vụ tập trung ở Paramaribo.',
    culture:
      "Một quốc gia Hà Lan-Creole giữa lòng Amazon: giấy tờ chạy bằng tiếng Hà Lan, đường phố chạy bằng Sranan Tongo, và 'no spans!' (thôi mà, bỏ qua) là triết lý quốc gia. Các quốc gia Maroon — hậu duệ của người nô lệ thoát chạy đã giành tự trị bằng hiệp ước thập niên 1760 — vẫn cai quản lãnh thổ sông của riêng họ. Ở Paramaribo, một nhà thờ Hồi giáo và một giáo đường Do Thái cùng chung một con phố, và các ngày lễ Hindu, Hồi giáo, Java và bản địa đều có trên lịch chính thức.",
    people:
      'Nhẹ giọng, dễ chịu, và đa văn hóa là mặc định — phần lớn gia đình mang ba bốn dòng máu và cả bàn bếp để chứng minh. Lời chào quan trọng, áp lực thì không; cam kết là thật nhưng linh hoạt về thời điểm. Người ngoài hiếm và được tiếp đón ấm áp, nhất là khi bạn biết vài từ Hà Lan hay Sranan.',
    costOfLiving:
      'Paramaribo chạy ở mức trung bình khu vực, với phần giá cộng thêm từ vận chuyển container gần như mọi thứ và lựa chọn mỏng ngoài thủ đô. Nông sản địa phương, cá sông và bữa ăn chợ vẫn dễ chi trả; ô tô, điện tử và hàng đặc nhập thì khan hiếm và định giá theo kiểu đó.',
    workday:
      'Văn phòng chạy bằng tiếng Hà Lan, nhưng Sranan Tongo gánh lời nói hành lang; các cơ quan chính phủ, doanh nghiệp vàng và gỗ, cùng dòng tiền dầu ngoài khơi mới neo giữ kinh tế Paramaribo. Tuần chạy thứ hai đến thứ sáu, kèm bữa trưa roti — bánh mì dẹt ăn với cà ri từ quầy Java hay Ấn ở góc phố.',
    evening:
      'Waterkant của Paramaribo, con đường ven sông, là nghi thức buổi tối: các quầy bán bami kiểu Java, món ăn Hoa-Suriname và dawet mát lạnh trong khi gió sông thổi. Phần lớn đêm khép lại cỡ gia đình; pom (món nồi gà khoai taro nướng) đánh dấu các ngày kỷ niệm.',
    upsides: [
      'Rừng mưa che phủ phần lớn đất nước và thực sự dễ tiếp cận — các chuyến thuyền đến làng Maroon và lodge rừng chạy theo logistics địa phương, không phải du lịch trọn gói.',
      'Một lõi lịch sử bằng gỗ nằm trong danh sách UNESCO ở Paramaribo, một trong những thủ đô yên tĩnh nhất mà bạn từng dạo bước.',
      'Hành chính tiếng Hà Lan ngay giữa Nam Mỹ — một thế giới giấy tờ bằng ngôn ngữ châu Âu, với tiếng Anh thường được hiểu.',
    ],
    downsides: [
      'Tiếng Hà Lan là ngôn ngữ chính thức; các dịch vụ tập trung ở Paramaribo.',
      'Nắng nóng và độ ẩm xích đạo quanh năm không có mùa mát — lịch chỉ ghi nóng, ướt, nóng hơn, ướt hơn.',
      'Người Suriname trẻ rời đi Hà Lan đều đặn, nên gia đình và tình bạn vươn dài qua đại dương, và ngày lễ là những buổi đoàn tụ.',
    ],
  },
  'United States': {
    tagline:
      'Cơ hội kinh tế rộng mở, phong cảnh đẹp như phim, tinh thần khởi nghiệp mạnh mẽ và nền văn hóa đa dạng.',
    realityCheck:
      'Ngoài New York và San Francisco, phần lớn người dân cần ô tô để đi lại. Chi phí y tế cao và văn hóa tiền tip cũng làm tăng đáng kể chi phí sinh hoạt.',
    culture:
      'Văn hóa Mỹ khác nhau rõ rệt giữa các vùng miền. Thanksgiving là dịp đoàn tụ gia đình lớn nhất năm, khi hàng triệu người về quê sum họp bên mâm cơm, còn Super Bowl gần như trở thành sự kiện toàn quốc với tiệc tùng cùng bạn bè. Bản sắc vùng miền rất đậm nét: BBQ Texas, bóng bầu dục đại học miền Nam, hội chợ hè vùng Trung Tây. Tiền tip là phần quan trọng của văn hóa dịch vụ, được kỳ vọng ở nhà hàng cùng nhiều dịch vụ khác. Tôn giáo ảnh hưởng khác nhau tùy khu vực, phản ánh lịch sử, cộng đồng và lối sống đa dạng của người Mỹ.',
    people:
      'Người Mỹ cởi mở và dễ bắt chuyện: nhân viên thu ngân sẽ trò chuyện, người lạ khen chú chó của bạn, và các hoạt động chung như lớp gym hay đội bóng của con cái nhanh chóng cho bạn những người bạn mới. Tuy nhiên, tình bạn sâu hơn cần thời gian, bởi dân Mỹ thường chuyển bang theo công việc nên các vòng xã hội luôn xoay vòng. Lời mời rất tự nhiên và ít tính xã giao; ai nói rủ đi cà phê thường thật lòng — nhưng bạn cần chủ động liên hệ để biến lời nói thành cuộc hẹn cụ thể.',
    costOfLiving:
      'Chi phí sinh hoạt chênh lệch rất lớn giữa các khu vực: tiền thuê căn hộ một phòng ngủ ở vùng Trung Tây hay miền Nam có thể chỉ bằng một nửa so với New York, San Francisco hay Los Angeles. Đồ ăn tương đối cạnh tranh so với Tây Âu, nhưng ô tô ăn vào một khoản đáng kể với tiền trả góp, bảo hiểm, xăng và bảo dưỡng. Nhà ở là yếu tố quyết định nhất đến mức sống và khả năng chi trả tại Mỹ.',
    workday:
      'Ngày làm việc 9-to-5 khá phổ biến ở Mỹ, nhưng trên thực tế, giờ làm thường kéo dài hơn dự kiến. Bữa trưa đôi khi chỉ là một phần salad ăn vội ngay tại bàn làm việc giữa những cuộc họp. Việc kiểm tra email và xử lý công việc ngoài giờ cũng không hiếm gặp, trong bối cảnh luật liên bang không quy định người lao động được hưởng số ngày nghỉ phép có lương tối thiểu. Phần lớn người Mỹ đi làm bằng ô tô cá nhân, thường là tự lái một mình. Tan làm đúng 5 giờ chiều vì thế đôi khi trở thành điều nhiều người mong muốn nhưng không dễ thực hiện.',
    evening:
      'Khoảng 5–7 giờ chiều là thời điểm các quán bar và nhà hàng thường có chương trình Happy Hour với đồ uống giá ưu đãi, thu hút dân văn phòng sau giờ làm. Sau đó, nhịp sống buổi tối có sự khác biệt tùy theo độ tuổi và hoàn cảnh gia đình. Các gia đình có con nhỏ thường bận rộn đưa đón con đi tập thể thao, chuẩn bị bữa tối và lo việc nhà. Trong khi đó, với nhiều người sống ở vùng ngoại ô, một buổi tối bình thường có thể chỉ xoay quanh việc tập gym rồi về nhà xem phim hoặc các chương trình trực tuyến. Cuối tuần, đi ăn brunch (bữa ăn kết hợp giữa bữa sáng và bữa trưa) thường là một hoạt động được dành hẳn vài tiếng để gặp gỡ bạn bè và thư giãn.',
    upsides: [
      'Hệ thống vườn quốc gia và đất công rộng lớn. Ở nhiều nơi, người dân chỉ cần lái xe vài giờ là có thể đến núi rừng, hồ và các khu bảo tồn thiên nhiên để nghỉ dưỡng cuối tuần.',
      'Mỗi thành phố thường có thế mạnh kinh tế riêng: năng lượng ở Houston, điện ảnh ở Atlanta, công nghệ sinh học ở Boston. Chuyển đến một thành phố khác để phát triển sự nghiệp chứ không cần phải sang một quốc gia khác.',
      'Cộng đồng nhập cư góp phần tạo nên bản sắc đa văn hóa của Mỹ, thể hiện qua ẩm thực, lễ hội và ngôn ngữ. Tại các đô thị lớn, bạn có thể khám phá nhiều nền văn hóa ngay trong khu phố mình sinh sống.',
    ],
    downsides: [
      'Ngoài New York và San Francisco, phần lớn người dân cần ô tô để đi lại. Chi phí y tế cao và văn hóa tiền tip cũng làm tăng đáng kể chi phí sinh hoạt.',
      'Bảo hiểm y tế thường gắn liền với công việc. Vì vậy, khi nghỉ việc hoặc chuyển sang công ty mới, người lao động có thể phải làm lại thủ tục bảo hiểm cho cả gia đình, gây thêm nhiều phiền toái và áp lực tài chính.',
      'Mỹ có diện tích rất lớn, nên việc thăm gia đình ở một bang khác thường đòi hỏi vé máy bay và nhiều giờ di chuyển. Điều này khiến việc duy trì sự gắn kết với gia đình trở nên tốn kém và mất thời gian hơn.',
    ],
  },
  Uruguay: {
    tagline:
      'Những bãi biển Đại Tây Dương yên bình, văn hóa uống trà mate, các quyền tự do dân sự tiến bộ và nền dân chủ ổn định.',
    realityCheck:
      'Giá thực phẩm, công nghệ và điện tử khá cao vì thuế nhập khẩu, và gió ven biển mùa đông thì ẩm.',
    culture:
      "Tự tin một cách lặng lẽ và nuôi bằng thịt bò: trống candombe — nhịp Afro-Uruguay mà UNESCO ghi danh — dội qua Barrio Sur của Montevideo vào các chủ nhật hè, và Carnaval kéo dài nhiều tuần 'murga', sân khấu châm biếm ở mọi khu phố. Thế tục theo luật và theo thói quen — nhà thờ và nhà nước chia tay sớm và cứ thế xa nhau. Buổi tối thuộc về những mâm cơm gia đình thong thả và niềm tin rằng chẳng ai đang vội.",
    people:
      'Tử tế theo chuẩn Bắc Âu — ấm áp thật lòng, ít kịch tính, và không bao giờ ép buộc. Tình bạn chạy bằng sự hiện diện nhẹ nhàng lặp lại: quán cà phê ấy, bãi biển ấy, nhóm ấy. Sự thẳng thắn dịu dàng nhưng thật, tán gẫu là môn thể thao cường độ thấp, và người ngoài được chào đón rồi nhanh chóng được trao những ý kiến thật.',
    costOfLiving:
      'Montevideo đắt hơn quy mô của nó — ăn ngoài và tiền thuê thủ đô tiệm cận châu Âu, dù rượu Tannat và thịt bò nội địa vẫn công bằng đáng nể so với chất lượng. Punta del Este thành xa xỉ theo mùa; các thị trấn ven biển nhỏ cho thuê rẻ hơn hẳn ngoài mùa.',
    workday:
      'Hãy nhìn chiếc bình giữ nhiệt dưới mỗi cánh tay — mate nhấp cả ngày tại bàn, rót nước nóng và chia vòng giữa buổi sáng và buổi chiều. Văn phòng chạy 9:00–6:00, và bữa trưa là cuộc ngồi xuống đàng hoàng chứ không phải chiếc bánh mì gặm tại bàn.',
    evening:
      'Con rambla — đường ven biển Montevideo — gánh việc buổi tối: dạo bước, thả câu trên đá, và mate chia nhau lúc hoàng hôn trên sông Plate. Cuối tuần xoay quanh các bữa asado gia đình, và torta frita (bột chiên) xuất hiện ngay khi trời đổ mưa.',
    upsides: [
      'Mức tin cậy công cộng thường ngày hiếm có trong khu vực — bạn đi bộ về nhà ban đêm mà không cần kế hoạch.',
      'Hôn nhân cùng giới hợp pháp và cần sa giải trí đã là luật ổn định từ 2013, chống lưng bởi văn hóa sống và để sống.',
      'Các thị trấn biển Đại Tây Dương, từ hào quang Punta del Este đến làng chài yên ngủ, cách thủ đô chỉ vài giờ lái.',
    ],
    downsides: [
      'Giá thực phẩm, công nghệ và điện tử khá cao vì thuế nhập khẩu, và gió ven biển mùa đông thì ẩm.',
      'Bờ biển vơi còn một vệt ngoài mùa, khi nhà hàng đóng cửa và đời sống bãi biển ngủ đông đến tháng 12.',
      'Sự êm ả có thể phẳng lì thành chán: chủ nhật thật sự yên tĩnh, lịch văn hóa mỏng, và người hay xao xuyến bắt đầu đặt vé sang Buenos Aires.',
    ],
  },
  Venezuela: {
    tagline:
      'Bờ biển Caribbean đầy nắng, những dãy núi hùng vĩ và các truyền thống văn hóa phong phú.',
    realityCheck:
      'Điều kiện kinh tế, an ninh và dịch vụ chênh lệch; hãy kiểm tra khuyến nghị chính thức hiện tại.',
    culture:
      "Cuộc sụp đổ kinh tế rút ruột đời sống thường ngày — hàng triệu người thân giờ sống ở nước ngoài, và kệ hàng của một cửa hàng bất kỳ thay đổi theo tuần — nhưng tấm lưới xã hội thì nổi tiếng là nguyên vẹn. Tháng 12 mang đến 'gaitas' (nhạc tiệc vùng Zulia) và những buổi gói hallaca cả ngày, nơi đại gia đình bọc những gói ngô Giáng sinh thành dây chuyền. Bóng chày, không phải bóng đá, mới là sổ cái cảm xúc, và góc phố nào cũng tranh luận về triển vọng cầu thủ lớn.",
    people:
      "Hiếu khách rôm rả và nhanh cho đi tình cảm: bạn được cho ăn trong vòng vài phút từ khi xuất hiện, và 'chamo' (bạn ơi) vào vốn từ của bạn ngay ngày thứ hai. Mạng lưới gia đình làm việc mà các thiết chế không làm nổi — anh họ của anh họ tìm ra thuốc, thợ máy, câu trả lời. Tiếng cười về cảnh khó là kiểu đen, đều đặn, và thật sự hài hước.",
    costOfLiving:
      'Thực tế chi phí mang tính sẵn có hơn là giá: hàng nhập khan hiếm và đội giá, và thứ gì cụ thể đồng nghĩa với việc chạy vài cửa hàng hay chờ nó xuất hiện. Nông sản tươi và dịch vụ thường ngày vẫn rẻ với người kiếm đô la; Caracas là điểm đắt nhất, còn các tỉnh lẻ rẻ hơn nhưng lựa chọn mỏng hơn.',
    workday:
      "Cuộc khủng hoảng tái dây công việc: phần lớn nền kinh tế giờ chạy phi chính thức, nhiều chuyên gia đăng nhập vào ông chủ Mỹ hay châu Âu từ xa để nhận lương đô la, và tiền kiều hối đỡ các gia đình. Văn phòng chính thức vẫn giữ giờ 8:00–5:00, gói đầu cuối bằng ly 'guayoyo' đậm.",
    evening:
      "Arepas là hằng số buổi tối — các quán arepera mở cửa khuya, nướng bánh ngô nhồi thịt bò xé, phô mai trắng hay salad gà 'reina pepiada'. Ngay cả túi tiền căng thẳng, những buổi tụ ở quảng trường và các buổi phát trực tiếp bóng đá vẫn giữ cơ bắp xã hội hoạt động.",
    upsides: [
      'Caracas được xây tựa vào El Ávila, một vườn quốc gia bạn có thể trek đến ngay từ thành phố — thủ đô có sống núi hoang làm vườn sau.',
      'Bờ biển Caribbean trong một tiếng từ thủ đô giữ bãi biển là nghi thức cuối tuần thường nhật thay vì một chuyến đi.',
      'Với ai kiếm đô la, thức ăn, đi lại và giúp việc gia đình rẻ hơn xa các thủ đô khu vực — khoảng cách sức mua rộng nhất bán cầu.',
    ],
    downsides: [
      'Điều kiện kinh tế, an ninh và dịch vụ chênh lệch; hãy kiểm tra khuyến nghị chính thức hiện tại.',
      'Cắt điện và gián đoạn nước vẫn xen vào mỗi tuần ở nhiều thành phố, và người làm từ xa coi pin dự phòng và thiết bị phát 4G là đồ tiêu chuẩn.',
      'Nắng vùng thấp định hình các thành phố như Maracaibo — đời giữa trưa thành bài toán xếp lịch quanh năm.',
    ],
  },
};
