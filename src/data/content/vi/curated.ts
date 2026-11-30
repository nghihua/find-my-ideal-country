import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/curated.ts — Phase 1F: all 22 Tier-1 flagship
// dossiers translated (docs/i18n-plan.md). Keys, order, and schema mirror the
// English file; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_CURATED: Record<string, CountryDossierProse> = {
  Portugal: {
    tagline:
      'Bờ biển Đại Tây Dương ngập nắng, con người thân thiện, gần gũi và nhịp sống thư thái bậc nhất châu Âu.',
    realityCheck:
      'Các thủ tục hành chính (nhập cư AIMA, điện nước, ngân hàng) có thể kéo dài đến mức nản lòng. Nhiều căn hộ cũ không có hệ thống sưởi trung tâm, khiến mùa đông ẩm thấp càng khó chịu.',
    culture:
      "Văn hóa Bồ Đào Nha gắn liền với 'saudade' — nỗi hoài niệm man mác khó diễn tả — cùng truyền thống đánh cá ven biển và những quán cà phê có bàn ngoài trời, nơi người ta nhâm nhi espresso (bica) và bánh trứng pastéis de nata. Cuộc sống diễn ra chậm rãi, coi trọng những điều bình dị: giờ nghỉ trưa thực sự được tôn trọng. Những con đường lát đá calçada, gạch men azulejo và thói quen cuối tuần về quê thăm gia đình vẫn gìn giữ nhịp sống truyền thống giữa nền kinh tế công nghệ và du lịch đang phát triển.",
    people:
      'Người Bồ Đào Nha thường cởi mở, nói năng nhẹ nhàng và khiêm tốn hơn nhiều người tưởng. Trình độ tiếng Anh thuộc hàng cao nhất Nam Âu, và người dân thường kiên nhẫn, chân thành, thân thiện với những vị khách biết tôn trọng văn hóa địa phương. Câu chuyện thường bắt đầu bằng gia đình và bóng đá. Một khi được mời đến ăn trưa Chủ nhật, bạn có thể ngồi bên bàn ăn đông vui suốt nhiều giờ.',
    costOfLiving:
      'Chi phí sinh hoạt ở mức vừa phải so với Tây Âu, dù giá thuê nhà tại Lisbon và Porto đã tăng mạnh. Những thị trấn ven biển nhỏ như Nazaré, Ericeira hay vùng Silver Coast vẫn có mức sống khá dễ chịu: một bữa hải sản tươi khoảng 10–14 USD, còn rượu vang địa phương có giá dưới 4 USD.',
    workday:
      'Buổi sáng thường bắt đầu thong thả trong khoảng 9:00–9:30. Buổi chiều có giờ nghỉ trưa kéo dài 1–2 tiếng, thường được dành để ăn uống cùng đồng nghiệp bên ngoài văn phòng. Văn hóa làm việc quá hối hả không được đánh giá cao; sự đều đặn và bền bỉ được coi trọng hơn việc lúc nào cũng tỏ ra bận rộn.',
    evening:
      "Người dân thường tụ tập tại các 'miradouro' — quảng trường hoặc điểm ngắm cảnh — nhâm nhi bia lạnh và ngắm mặt trời lặn trên biển. Sau đó là cá mòi nướng, súp caldo verde và những câu chuyện kéo dài đến tận nửa đêm.",
    upsides: [
      'Hơn 300 ngày nắng mỗi năm và những bờ biển có điều kiện lướt sóng tuyệt vời.',
      'Luôn nằm trong nhóm 5 quốc gia an toàn nhất thế giới.',
      'Người dân sử dụng tiếng Anh thành thạo và môi trường xã hội rất thân thiện với người nước ngoài.',
    ],
    downsides: [
      'Các thủ tục hành chính (nhập cư AIMA, điện nước, ngân hàng) có thể kéo dài đến mức nản lòng. Nhiều căn hộ cũ không có hệ thống sưởi trung tâm, khiến mùa đông ẩm thấp càng khó chịu.',
      'Mức lương trong nước khá thấp so với giá nhà đang tăng nhanh tại khu vực trung tâm Lisbon.',
      'Các vùng nội địa thường xuyên đối mặt với nguy cơ cháy rừng và thiếu nước vào mùa hè.',
    ],
  },
  Netherlands: {
    tagline:
      'Xã hội bình đẳng, xe đạp là phương tiện di chuyển phổ biến, lối giao tiếp thẳng thắn và quy hoạch đô thị tinh tế.',
    realityCheck:
      'Tình trạng thiếu nhà ở nghiêm trọng trên toàn quốc khiến việc tìm thuê nhà trở nên vô cùng cạnh tranh, trong khi mùa đông thường âm u và nhiều gió.',
    culture:
      "Văn hóa Hà Lan đề cao 'gezelligheid' — cảm giác ấm cúng, thân tình khi ở bên nhau — cùng môi trường làm việc ít thứ bậc và cách ra quyết định dựa trên đồng thuận, thường được gọi là 'mô hình polder'. Trong quy hoạch đô thị, xe đạp và người đi bộ được ưu tiên hơn ô tô. Tinh thần dân chủ trực tiếp thể hiện qua những buổi tham vấn quy hoạch ở cấp khu phố, phong trào tình nguyện rộng khắp và thói quen đạp xe bất kể mưa gió.",
    people:
      'Người Hà Lan thẳng thắn, diễn đạt rõ ràng và đặc biệt coi trọng sự bình đẳng. Với họ, nói thật không đồng nghĩa với thô lỗ; không làm mất thời gian của người khác mới là biểu hiện của sự tôn trọng. Hầu như ai cũng nói tiếng Anh lưu loát, giúp người mới đến dễ hòa nhập ban đầu. Tuy nhiên, điều này cũng có thể khiến bạn chậm học tiếng Hà Lan, vì đồng nghiệp thường chuyển ngay sang tiếng Anh khi thấy bạn ngập ngừng.',
    costOfLiving:
      'Chi phí sinh hoạt khá cao, chủ yếu do tình trạng thiếu nhà nghiêm trọng tại vùng Randstad, bao gồm Amsterdam, Utrecht và Rotterdam. Bù lại, bạn hầu như không cần sở hữu ô tô, hệ thống y tế có chất lượng hàng đầu, còn thực phẩm tươi tại siêu thị Albert Heijn có giá tương đối hợp lý.',
    workday:
      'Hà Lan được xem là hình mẫu về cân bằng công việc và cuộc sống. Hơn 50% người lao động làm việc bán thời gian, thường khoảng 32–36 giờ mỗi tuần. Rời văn phòng đúng 17:00 là chuyện hoàn toàn bình thường.',
    evening:
      "Đến giờ tan làm, đường phố đông kín xe đạp và tiếng chuông leng keng của những người đang trên đường về nhà. Buổi tối thường dành cho những buổi 'borrel' — gặp gỡ bạn bè bên bia, phô mai và bánh thịt chiên bitterballen — tại các quán cà phê nâu truyền thống, những buổi picnic ven kênh vào mùa hè hoặc bữa tối ấm cúng ở nhà.",
    upsides: [
      'Hệ thống đường dành cho xe đạp và quy hoạch đô thị thuộc hàng tốt nhất thế giới.',
      'Cân bằng công việc – cuộc sống vượt trội, cùng quyền làm việc linh hoạt được pháp luật bảo vệ.',
      'Tiếng Anh được sử dụng gần như phổ biến, giúp việc chuyển đến sinh sống ban đầu dễ dàng hơn nhiều.',
    ],
    downsides: [
      'Tình trạng thiếu nhà ở nghiêm trọng trên toàn quốc khiến việc tìm thuê nhà trở nên vô cùng cạnh tranh, trong khi mùa đông thường âm u và nhiều gió.',
      'Bảo hiểm y tế cơ bản là bắt buộc và phải thanh toán riêng, tạo thêm một khoản chi cố định hằng tháng.',
      'Lối giao tiếp thẳng thắn của người Hà Lan có thể khiến người mới đến cảm thấy họ quá lạnh lùng hoặc gay gắt, đặc biệt khi nhận góp ý tại nơi làm việc.',
    ],
  },
  Norway: {
    tagline:
      'Những vịnh hẹp hùng vĩ, mặt trời lúc nửa đêm, xã hội công bằng với niềm tin cộng đồng cao và người dân đặc biệt yêu thích hoạt động ngoài trời.',
    realityCheck:
      'Ăn uống bên ngoài và đồ uống có cồn cực kỳ đắt đỏ. Văn hóa tự làm mọi thứ khiến dịch vụ thuê ngoài có chi phí cao, trong khi mùa đông vừa tối kéo dài vừa lạnh dưới 0°C.',
    culture:
      "Lối sống Na Uy xoay quanh 'friluftsliv' — tận hưởng cuộc sống ngoài trời — và 'kos', cảm giác ấm cúng đặc trưng vùng Bắc Âu. Thiên nhiên không chỉ là nơi để đi chơi cuối tuần mà gần như được xem là một phần thiết yếu của cuộc sống, với 'allemannsretten' bảo đảm quyền tự do đi lại và cắm trại ở nhiều khu vực hoang dã. Những kỳ nghỉ cuối tuần tại cabin, đôi ván trượt tuyết băng đồng luôn sẵn bên cửa và xã hội ít phân cấp khiến văn hóa Na Uy trên thực tế bớt trang trọng hơn nhiều so với hình dung của người ngoài.",
    people:
      'Người Na Uy đề cao bình đẳng, sống khiêm tốn theo tinh thần luật Jante, tôn trọng không gian riêng tư và rất yêu thích các hoạt động ngoài trời. Để xây dựng tình bạn thân thiết ban đầu, bạn thường cần tham gia câu lạc bộ thể thao hoặc nhóm sở thích. Nhưng một khi đã trở thành bạn bè, các mối quan hệ thường rất bền chặt.',
    costOfLiving:
      'Na Uy thuộc nhóm quốc gia có chi phí sinh hoạt cao nhất thế giới. Ăn nhà hàng, mua đồ uống có cồn và ngay cả thực phẩm tươi sống đều rất đắt. Tuy nhiên, mức lương cao, học phí đại học miễn phí và hệ thống an sinh xã hội toàn diện giúp người sinh sống lâu dài cân đối được phần nào chi phí này.',
    workday:
      'Tuần làm việc tiêu chuẩn là 37,5 giờ và giờ giấc được tuân thủ nghiêm túc. Rời văn phòng trước 16:00 là điều phổ biến, để mọi người có thời gian đi bộ đường dài, trượt tuyết hoặc ở bên gia đình. Mối quan hệ giữa quản lý và nhân viên dựa trên mức độ tin tưởng rất cao.',
    evening:
      'Mùa hè, mặt trời gần như không lặn và người ta vẫn chèo kayak hay đi bơi lúc 22:00. Đến mùa đông, buổi tối trở nên ấm cúng với lò sưởi củi, chăn len, bữa tối dưới ánh nến và những cung đường trượt tuyết băng đồng được thắp sáng.',
    upsides: [
      'Những vịnh hẹp, thác nước ngoạn mục và thiên nhiên hoang sơ rộng lớn.',
      'Hệ thống an sinh xã hội hàng đầu, bình đẳng giới cao và niềm tin cộng đồng vững chắc.',
      'Hầu như ai cũng sử dụng tiếng Anh thành thạo, nhiều người nói gần như người bản xứ.',
    ],
    downsides: [
      'Ăn uống bên ngoài và đồ uống có cồn cực kỳ đắt đỏ. Văn hóa tự làm mọi thứ khiến dịch vụ thuê ngoài có chi phí cao, trong khi mùa đông vừa tối kéo dài vừa lạnh dưới 0°C.',
      'Thuế thu nhập và VAT cao; thuế đánh trên tài sản cũng có thể khiến người mới đến bất ngờ.',
      'Văn hóa giao tiếp dè dặt có thể khiến người hướng ngoại cảm thấy cô đơn trong thời gian đầu.',
    ],
  },
  Spain: {
    tagline:
      'Những quảng trường náo nhiệt về đêm, văn hóa tapas sôi động, hơi ấm Địa Trung Hải và cuộc sống chủ yếu diễn ra ngoài trời.',
    realityCheck:
      'Tỷ lệ thất nghiệp trong nước vẫn cao, khiến việc tìm việc tại địa phương không dễ dàng. Các vùng nội địa phải hứng chịu những đợt nắng nóng cực đoan vào mùa hè, còn thủ tục hành chính nổi tiếng là chậm chạp.',
    culture:
      'Văn hóa Tây Ban Nha giàu cảm xúc, coi trọng gia đình và hướng về cuộc sống ngoài trời. Bữa ăn là dịp giao lưu có thể kéo dài hàng giờ, còn quảng trường là phòng khách chung của mỗi thị trấn. Bản sắc vùng miền vẫn rất mạnh: tiếng Catalan, Galicia và Basque cùng tồn tại với tiếng Tây Ban Nha Castilian. Các lễ hội địa phương, từ fallas đến ferias, đôi khi có thể làm thay đổi toàn bộ lịch sinh hoạt của một thị trấn.',
    people:
      'Người Tây Ban Nha thường cởi mở, nhiệt tình và thích giao lưu. Việc tụ tập cùng bạn bè và gia đình nhiều thế hệ là chuyện thường ngày; cuộc sống xoay quanh bạn bè, ẩm thực và lễ hội. Các cuộc hẹn thường không quá cứng nhắc và đôi khi chỉ được xác nhận vào phút chót, vì vậy khả năng thích nghi với giờ giấc thay đổi quan trọng hơn việc luôn đúng giờ tuyệt đối.',
    costOfLiving:
      'Chi phí sinh hoạt tương đối phải chăng so với Bắc Âu. Nông sản tươi ngon, rượu vang địa phương giá khoảng 3–6 USD và dịch vụ y tế có chi phí hợp lý giúp cuộc sống hằng ngày khá dễ chịu. Giá thuê nhà tăng nhanh nhất tại Madrid, Barcelona và các thành phố ven biển, trong khi những thị trấn nội địa và thủ phủ vùng nhỏ vẫn có mức sống dễ chịu hơn đáng kể.',
    workday:
      'Theo truyền thống, ngày làm việc được chia thành hai ca, với giờ nghỉ trưa muộn khoảng 14:00–16:00. Tuy nhiên, nhiều văn phòng doanh nghiệp hiện đại đã chuyển sang lịch làm việc 9:00–18:00, đồng thời áp dụng quyền ngắt kết nối ngoài giờ được pháp luật bảo vệ.',
    evening:
      "Buổi tối bắt đầu khá muộn: người Tây Ban Nha hiếm khi ăn tối trước 21:30 hoặc 22:00. Mọi người thường đi 'tapear' — ghé nhiều quán để thưởng thức tapas — dọc những con phố cổ nhộn nhịp, rồi ăn kem và đi dạo, một hoạt động được gọi là 'paseo'.",
    upsides: [
      'Khí hậu Địa Trung Hải dễ chịu với số ngày nắng dồi dào mỗi năm.',
      'Hệ thống y tế công chất lượng cao cùng những thành phố cổ an toàn, thuận tiện cho việc đi bộ.',
      'Di sản văn hóa phong phú và đa dạng, trải dài từ Andalusia đến xứ Basque.',
    ],
    downsides: [
      'Tỷ lệ thất nghiệp trong nước vẫn cao, khiến việc tìm việc tại địa phương không dễ dàng. Các vùng nội địa phải hứng chịu những đợt nắng nóng cực đoan vào mùa hè, còn thủ tục hành chính nổi tiếng là chậm chạp.',
      'Giá thuê nhà tại Madrid, Barcelona và các thành phố ven biển tăng nhanh hơn nhiều so với mức lương địa phương.',
      'Ngôn ngữ và chính trị bản sắc vùng miền ảnh hưởng rõ rệt đến đời sống hằng ngày; tại Catalonia và xứ Basque, ngôn ngữ địa phương được sử dụng rộng rãi bên cạnh tiếng Tây Ban Nha.',
    ],
  },
  Germany: {
    tagline:
      'Mọi thứ vận hành chính xác, hiệu quả, không gian xanh rộng khắp, sự coi trọng cân bằng công việc – cuộc sống và bề dày lịch sử.',
    realityCheck:
      'Cửa hàng đóng cửa nghiêm ngặt vào Chủ nhật, kể cả siêu thị. Thủ tục hành chính vẫn phụ thuộc nhiều vào giấy tờ và quy trình trực tiếp (như đăng ký cư trú Anmeldung), trong khi dịch vụ thuê người làm việc nhà thường khá đắt.',
    culture:
      "Người Đức coi trọng sự đáng tin cậy, đúng giờ và ý thức bảo vệ môi trường. Đời sống cộng đồng diễn ra sôi nổi tại các vườn bia, công viên và trung tâm văn hóa. 'Vereinsleben' — mạng lưới câu lạc bộ đa dạng từ hợp xướng đến bóng đá — là nơi nhiều người xây dựng quan hệ xã hội. Những khoảng thời gian yên tĩnh vào Chủ nhật cũng là một phần quen thuộc trong nhịp sống hằng tuần.",
    people:
      'Người Đức thường giao tiếp thẳng thắn, có nguyên tắc và tôn trọng quy định chung. Ban đầu họ có thể khá dè dặt, nhưng khi đã có sự tin tưởng, tình bạn thường chân thành và đáng tin cậy. Những câu chuyện phiếm thường ngắn gọn, không quá xã giao; việc chỉ ra lỗi sai của người khác nhiều khi xuất phát từ ý muốn giúp đỡ chứ không phải để chỉ trích.',
    costOfLiving:
      'Chi phí sinh hoạt tương đối hợp lý nếu so với London hay Paris. Thực phẩm tại các siêu thị Aldi và Lidl khá rẻ, giao thông công cộng được trợ giá đáng kể và hệ thống y tế có phạm vi bảo hiểm toàn diện. Tuy nhiên, giá thuê nhà tại Berlin, Munich và Frankfurt đã tăng mạnh. Tiền đặt cọc cùng chi phí mua hoặc lắp đặt bếp có thể khiến khoản tiền cần chuẩn bị ban đầu khá lớn.',
    workday:
      'Môi trường làm việc tập trung và hiệu quả. Tuần làm việc 35–38 giờ được tuân thủ khá nghiêm túc, cùng chế độ nghỉ phép có lương hào phóng, thường lên đến 30 ngày mỗi năm.',
    evening:
      'Buổi tối tại các khu dân cư thường yên tĩnh. Vào mùa hè, người dân dành hàng giờ tại những vườn bia (Biergarten) trong khu phố; cuối tuần, nhiều người đi tàu đến các khu rừng để nghỉ ngơi và đi bộ.',
    upsides: [
      'Mạng lưới giao thông công cộng rộng khắp cùng hệ thống tàu cao tốc kết nối thuận tiện với nhiều nước châu Âu.',
      'Quyền lợi người lao động hào phóng và ranh giới giữa công việc với đời sống cá nhân được tôn trọng.',
      'Đời sống nghệ thuật, âm nhạc và văn hóa câu lạc bộ sôi động tại những thành phố như Berlin.',
    ],
    downsides: [
      'Cửa hàng đóng cửa nghiêm ngặt vào Chủ nhật, kể cả siêu thị. Thủ tục hành chính vẫn phụ thuộc nhiều vào giấy tờ và quy trình trực tiếp (như đăng ký cư trú Anmeldung), trong khi dịch vụ thuê người làm việc nhà thường khá đắt.',
      'Thuế và các khoản đóng bảo hiểm xã hội chiếm tỷ trọng lớn trong lương trước thuế, khiến mức lương thực nhận có thể thấp hơn nhiều so với kỳ vọng của người mới đến.',
      'Muốn hòa nhập sâu vào đời sống xã hội và phát triển sự nghiệp lâu dài, bạn thường cần học tiếng Đức.',
    ],
  },
  Italy: {
    tagline:
      'Nghệ thuật hiện diện khắp phố phường, niềm đam mê ẩm thực, những quảng trường lịch sử và nghệ thuật tận hưởng cuộc sống dolce far niente.',
    realityCheck:
      'Bộ máy hành chính rườm rà và nổi tiếng chậm chạp, cơ hội phát triển sự nghiệp tại địa phương hạn chế nếu không ở các trung tâm có nhiều công ty đa quốc gia, còn rào cản ngôn ngữ thể hiện rõ khi ra khỏi các thành phố lớn.',
    culture:
      'Văn hóa Italy gắn bó sâu sắc với lịch sử, cảm xúc và gia đình. Cuộc sống thường nhật xoay quanh chất lượng món ăn, những khu chợ địa phương, vẻ đẹp kiến trúc và nghệ thuật tận hưởng từng khoảnh khắc. Ly espresso buổi sáng, bữa trưa Chủ nhật kéo dài và buổi đi dạo chiều (passeggiata) đều là những nét sinh hoạt quan trọng. Mỗi thị trấn đều gìn giữ công thức món ăn riêng và tôn kính vị thánh bảo trợ của mình.',
    people:
      "Người Italy thường ấm áp, giàu cảm xúc, biểu cảm và rất tự hào về quê hương mình — một nét văn hóa gọi là 'campanilismo'. Những cuộc trò chuyện và mối quan hệ thân tình thường bắt đầu bên ly cà phê hoặc rượu vang. Trong lần gặp đầu, phép lịch sự và hình thức rất quan trọng: từ cách xưng hô, chào hỏi đến trang phục. Khi đã thân thiết, sự nồng nhiệt và những lời trêu đùa sẽ đến rất tự nhiên.",
    costOfLiving:
      'Chi phí sinh hoạt ở mức trung bình. Nguyên liệu tươi tại chợ, một ly espresso (khoảng 1,20 USD) và các bữa ăn tại quán địa phương có giá khá phải chăng nếu tránh những khu phố tập trung đông khách du lịch. Milan và khu vực trung tâm Rome đắt đỏ nhất, trong khi miền Nam và các thị trấn nhỏ trên đồi có giá thuê nhà thấp hơn nhưng cũng ít việc làm lương cao hơn.',
    workday:
      'Buổi sáng thường bắt đầu bằng một ly espresso nhanh tại quán cà phê quen thuộc gần nhà. Công việc kết hợp giữa niềm tự hào nghề nghiệp và các mối quan hệ đồng nghiệp, với những giờ nghỉ trưa tử tế để ăn uống và nghỉ ngơi.',
    evening:
      'Từ khoảng 18:30 là giờ aperitivo: mọi người gặp gỡ bên ly spritz và vài món ăn nhẹ. Sau đó là những buổi đi dạo chiều tối (passeggiata) trên các con phố lát đá trước khi dùng bữa tối vào khoảng 20:30–21:30.',
    upsides: [
      'Di sản văn hóa, bảo tàng và kiến trúc lịch sử có sức hấp dẫn khó nơi nào sánh được.',
      'Nền ẩm thực đẳng cấp thế giới, đặc biệt coi trọng chất lượng và độ tươi của nguyên liệu.',
      'Cảnh quan đa dạng, từ dãy Dolomites đến bờ biển Amalfi.',
    ],
    downsides: [
      'Bộ máy hành chính rườm rà và nổi tiếng chậm chạp, cơ hội phát triển sự nghiệp tại địa phương hạn chế nếu không ở các trung tâm có nhiều công ty đa quốc gia, còn rào cản ngôn ngữ thể hiện rõ khi ra khỏi các thành phố lớn.',
      'Tỷ lệ thất nghiệp ở người trẻ vẫn cao, trong khi việc tìm được hợp đồng lao động dài hạn và ổn định không hề dễ dàng.',
      'Giao thông công cộng bên ngoài các tuyến đường sắt chính có thể hoạt động thiếu ổn định.',
    ],
  },
  France: {
    tagline:
      'Di sản ẩm thực phong phú, quán cà phê đậm chất văn chương, tuần làm việc 35 giờ và niềm say mê mãnh liệt với nghệ thuật sống.',
    realityCheck:
      'Tiếng Pháp gần như là điều kiện bắt buộc để sinh hoạt và xử lý thủ tục hành chính. Các đợt đình công trong ngành giao thông và lao động diễn ra định kỳ, đôi khi làm đảo lộn lịch trình thường ngày.',
    culture:
      'Văn hóa Pháp tôn vinh l’art de vivre — nghệ thuật tận hưởng cuộc sống thông qua văn chương, rượu vang, tranh luận trí tuệ và ẩm thực. Người dân có niềm tự hào mạnh mẽ về hệ thống an sinh xã hội và chính sách hỗ trợ văn hóa. Những khu chợ, phiên chợ đồ cũ và đồ cổ (brocante), cùng các bữa trưa Chủ nhật kéo dài tạo nên nhịp sinh hoạt quen thuộc. Lịch học, đặc biệt là kỳ nghỉ tháng Tám khi nhiều người rời thành phố đi nghỉ, cũng ảnh hưởng lớn đến nhịp sống cả nước.',
    people:
      "Người Pháp thường có hiểu biết văn hóa, diễn đạt tốt và coi trọng phép lịch sự. Những lời chào đúng mực, chẳng hạn luôn nói 'Bonjour madame/monsieur', là điều rất quan trọng khi giao tiếp. Tình bạn thường hình thành chậm và có chọn lọc, nhưng một khi đã thân thiết, bạn sẽ nhận được sự hiếu khách rộng lượng cùng những cuộc tranh luận đầy nhiệt huyết.",
    costOfLiving:
      'Các thành phố vùng như Lyon, Bordeaux và Montpellier có chi phí sinh hoạt ở mức vừa phải, trong khi khu vực trung tâm Paris cực kỳ đắt đỏ. Giao thông công cộng phát triển tốt và nhiều sự kiện văn hóa được trợ giá. Thực phẩm và dịch vụ y tế thường rẻ hơn so với Anh hoặc Mỹ, nhưng chi phí ăn nhà hàng và thuê nhà tại Paris thuộc nhóm cao.',
    workday:
      'Tuần làm việc 35 giờ được pháp luật bảo vệ. Giờ nghỉ trưa kéo dài, đôi khi đến hai tiếng và có bữa ăn nóng, vẫn được coi trọng trong văn hóa công sở.',
    evening:
      'Các quán bistro với bàn ngoài trời thường đông khách nhâm nhi rượu vang và thưởng thức những đĩa thịt nguội, phô mai. Người dân đi dạo dọc bờ sông, trong khi các nhà hát và rạp chiếu phim mang đến đời sống văn hóa sôi động.',
    upsides: [
      'Ẩm thực, rượu vang, tiệm bánh và văn hóa phô mai thuộc hàng xuất sắc nhất thế giới.',
      'Mạng lưới tàu cao tốc TGV kết nối các thành phố nhanh chóng và thuận tiện.',
      'Chế độ nghỉ phép hằng năm hào phóng (tối thiểu 5 tuần) cùng các quyền lợi lao động được bảo vệ tốt.',
    ],
    downsides: [
      'Tiếng Pháp gần như là điều kiện bắt buộc để sinh hoạt và xử lý thủ tục hành chính. Các đợt đình công trong ngành giao thông và lao động diễn ra định kỳ, đôi khi làm đảo lộn lịch trình thường ngày.',
      'Nhà ở tại trung tâm Paris vừa khan hiếm vừa đắt đỏ; nhiều hợp đồng thuê nhà yêu cầu người bảo lãnh cư trú tại Pháp.',
      'Hệ thống thuế phức tạp và thủ tục hành chính rườm rà khiến việc giải quyết giấy tờ mất nhiều thời gian.',
    ],
  },
  'United Kingdom': {
    tagline:
      'Văn hóa quán pub ấm cúng, miền quê giàu dấu ấn lịch sử, óc hài hước sắc sảo và nhịp sống quốc tế sôi động.',
    realityCheck:
      'Thời tiết xám xịt, âm u kéo dài suốt mùa thu và mùa đông; chi phí tàu hỏa và nhà ở cao; thời gian chờ khám chữa bệnh trong hệ thống y tế công thường rất lâu.',
    culture:
      'Văn hóa Anh là sự kết hợp giữa những truyền thống hàng trăm năm và nghệ thuật, hài kịch, âm nhạc đương đại có tầm ảnh hưởng toàn cầu. Quán pub địa phương là trung tâm của đời sống cộng đồng. Giai cấp xã hội, giọng nói và vùng miền vẫn âm thầm ảnh hưởng đến cơ hội của mỗi người, trong khi lịch trình dày đặc các lễ hội, trận bóng đá và hội làng giúp bản sắc địa phương luôn hiện diện.',
    people:
      'Người Anh thường lịch thiệp, thích tự trào và có khiếu hài hước. Văn hóa xếp hàng và những màn đối đáp trêu đùa (banter) là nét đặc trưng trong giao tiếp. Sự dè dặt cũng được xem là một phép lịch sự: những ý kiến mạnh mẽ thường được diễn đạt một cách kín đáo, còn lời mời đến pub đôi khi mới là khởi đầu thực sự của một tình bạn.',
    costOfLiving:
      'London và vùng Đông Nam nước Anh có chi phí sinh hoạt cao, trong khi Scotland, Wales và miền Bắc nước Anh dễ sống hơn đáng kể. Tiền nhà chiếm phần lớn thu nhập, giá vé tàu thuộc hàng cao nhất châu Âu, còn thực phẩm và hóa đơn năng lượng trong những năm gần đây tăng nhanh hơn tiền lương.',
    workday:
      'Giờ làm việc phổ biến là từ 9:00 đến 17:30. Những buổi tụ tập tại pub vào chiều thứ Sáu vẫn là một truyền thống lâu đời ở nhiều ngành nghề.',
    evening:
      'Buổi tối thường dành cho những buổi gặp bạn bè bên vài cốc bia ale, những bữa cà ri ấm cúng, các buổi diễn tại khu nhà hát West End hoặc những trận bóng đá giao hữu trong khu phố.',
    upsides: [
      'London là một trong những trung tâm văn hóa hàng đầu thế giới, với nhiều bảo tàng quốc gia miễn phí vé vào cửa.',
      'Môi trường sử dụng tiếng Anh giúp việc giao tiếp thuận lợi ngay từ ngày đầu tiên.',
      'Nhiều thị trấn có thể khám phá dễ dàng bằng cách đi bộ, cùng những lối đi bộ xuyên vùng nông thôn đẹp như tranh (public footpaths).',
    ],
    downsides: [
      'Thời tiết xám xịt, âm u kéo dài suốt mùa thu và mùa đông; chi phí tàu hỏa và nhà ở cao; thời gian chờ khám chữa bệnh trong hệ thống y tế công thường rất lâu.',
      'Bất bình đẳng giữa các vùng rất rõ rệt, khi cơ hội việc làm và phát triển tập trung phần lớn tại London và vùng Đông Nam.',
      'Văn hóa uống rượu bia vẫn chi phối nhiều hoạt động giao lưu sau giờ làm, khiến người không uống đôi khi cảm thấy bị đứng ngoài.',
    ],
  },
  Switzerland: {
    tagline:
      'Sự chuẩn xác đặc trưng vùng Alps, hồ nước trong vắt, không gian công cộng sạch đẹp, trật tự và mức sống thịnh vượng hàng đầu.',
    realityCheck:
      'Chi phí sinh hoạt cực kỳ đắt đỏ: bảo hiểm y tế tư nhân là bắt buộc, một bữa ăn bình dân cũng có thể tốn hơn 30 USD. Giờ yên tĩnh (Ruhezeit) được thực thi nghiêm ngặt và các cửa hàng đóng cửa hoàn toàn vào Chủ nhật.',
    culture:
      'Xã hội Thụy Sĩ được xây dựng trên nền tảng dân chủ trực tiếp, chính sách trung lập, ý thức tôn trọng cộng đồng và sự tỉ mỉ trong nghề thủ công. Hòa bình, sạch sẽ và đúng giờ là những giá trị được đặt lên hàng đầu. Các câu lạc bộ địa phương, phiên chợ theo mùa và hệ thống nghĩa vụ quân sự dân quân tạo điều kiện để người dân tham gia vào đời sống cộng đồng. Ngay cả những thị trấn nhỏ cũng dựa nhiều vào hoạt động tình nguyện và các cuộc trưng cầu dân ý.',
    people:
      'Người Thụy Sĩ thường kín đáo, lịch thiệp và tôn trọng quy định chung. Tình bạn hình thành chậm, thường thông qua những hoạt động chung như đi bộ đường dài hay trượt tuyết. Quan hệ láng giềng thân thiện nhưng vẫn có ranh giới riêng tư rõ ràng. Tham gia một câu lạc bộ là cách phổ biến để biến những mối quen biết ban đầu thành tình bạn thực sự.',
    costOfLiving:
      'Thụy Sĩ có chi phí sinh hoạt cao nhất châu Âu. Bù lại, mức lương thuộc hàng dẫn đầu thế giới, thuế thu nhập tương đối thấp và hạ tầng công cộng được duy trì ở chất lượng xuất sắc. Bảo hiểm y tế là bắt buộc nhưng phải tự mua từ các công ty bảo hiểm tư nhân. Tại một số bang, chi phí gửi trẻ thậm chí còn cao hơn tiền thuê nhà.',
    workday:
      'Tuần làm việc thường kéo dài 40–42 giờ và sự đúng giờ được coi trọng tuyệt đối. Các chuyến tàu của Đường sắt Liên bang Thụy Sĩ (SBB) vận hành chính xác đến từng phút, như thể được điều khiển bằng đồng hồ.',
    evening:
      'Mùa hè, người dân thường bơi trên những dòng sông trong vắt như sông Aare ở Bern. Những buổi tối mùa lạnh dành cho bữa fondue ấm cúng, còn cuối tuần là dịp đi bộ đường dài trên các cung đường núi Alps.',
    upsides: [
      'Mức sống, an ninh công cộng và chất lượng hạ tầng thuộc hàng cao nhất châu Âu.',
      'Những đỉnh núi Alps hùng vĩ, hồ nước tuyệt đẹp và không khí núi rừng trong lành.',
      'Mạng lưới giao thông công cộng sạch sẽ, đáng tin cậy và cực kỳ đúng giờ.',
    ],
    downsides: [
      'Chi phí sinh hoạt cực kỳ đắt đỏ: bảo hiểm y tế tư nhân là bắt buộc, một bữa ăn bình dân cũng có thể tốn hơn 30 USD. Giờ yên tĩnh (Ruhezeit) được thực thi nghiêm ngặt và các cửa hàng đóng cửa hoàn toàn vào Chủ nhật.',
      'Thị trường thuê nhà cạnh tranh gay gắt; nhiều hợp đồng yêu cầu người bảo lãnh tại Thụy Sĩ và một khoản tiền đặt cọc lớn.',
      'Nếu không biết tiếng Đức hoặc tiếng Pháp, việc hòa nhập sâu vào đời sống xã hội sẽ khó khăn hơn nhiều.',
    ],
  },
  Greece: {
    tagline:
      'Biển Aegean xanh ngọc, cội nguồn triết học cổ đại, ẩm thực Địa Trung Hải và bầu trời xanh ngút ngàn.',
    realityCheck:
      'Thủ tục hành chính nhà nước chậm chạp và phức tạp, mùa hè nắng nóng gay gắt cùng tình trạng quá tải khách du lịch vào mùa cao điểm, trong khi mức lương trong nước khá khiêm tốn.',
    culture:
      'Người Hy Lạp sống giàu cảm xúc, thích suy ngẫm và đặc biệt coi trọng các mối quan hệ xã hội. Cuộc sống diễn ra ngoài trời — quanh bàn ăn tại các quán taverna, dọc lối đi ven biển và trên quảng trường các hòn đảo. Lễ Phục sinh Chính thống giáo, ngày lễ mừng thánh bổn mạng và những đêm hè dài định hình nhịp sinh hoạt trong năm. Lòng hiếu khách được xem là danh dự của mỗi gia đình, chứ không đơn thuần là một dịch vụ dành cho khách.',
    people:
      "Lòng hiếu khách chân thành, được gọi là 'Philoxenia', là một nét đặc trưng của người Hy Lạp. Những cuộc trò chuyện thường sôi nổi và giàu cảm xúc; khách đến nhà được tiếp đón như người thân. Người dân có thể hỏi chuyện cá nhân ngay từ lần đầu gặp mà không ngại ngần. Từ chối đồ ăn hoặc cà phê đôi khi bị xem như một cách khước từ sự hiếu khách của họ.",
    costOfLiving:
      'Hy Lạp là một trong những quốc gia có chi phí sinh hoạt phải chăng nhất ở Tây và Nam Âu. Ô liu, phô mai feta, hải sản tươi và nhà thuê trên các đảo có thể mang lại giá trị rất tốt. Tuy nhiên, giá thuê nhà tại Athens tăng nhanh, còn các đảo du lịch có sự chênh lệch lớn giữa mùa đông vắng khách, giá rẻ và mùa hè đông đúc, đắt đỏ.',
    workday:
      'Buổi sáng thường bắt đầu thong thả. Vào mùa hè, nhiều nơi nghỉ giữa trưa để tránh nắng nóng, sau đó tiếp tục làm việc vào buổi chiều khi thời tiết dịu hơn.',
    evening:
      'Bữa tối thường bắt đầu muộn, khoảng 21:30, dưới những giàn hoa giấy. Người ta thong thả thưởng thức bạch tuộc nướng, sốt tzatziki và rượu vang địa phương trong tiếng nhạc rembetiko vang lên trực tiếp tại quán.',
    upsides: [
      'Hàng nghìn hòn đảo tuyệt đẹp cùng làn nước trong xanh của biển Aegean và Ionian.',
      'Chi phí sinh hoạt phải chăng và di sản lịch sử phong phú.',
      'Khí hậu Địa Trung Hải ấm áp, nhiều nắng với hơn 250 ngày nắng mỗi năm.',
    ],
    downsides: [
      'Thủ tục hành chính nhà nước chậm chạp và phức tạp, mùa hè nắng nóng gay gắt cùng tình trạng quá tải khách du lịch vào mùa cao điểm, trong khi mức lương trong nước khá khiêm tốn.',
      'Cuộc sống trên các đảo phụ thuộc nhiều vào mùa du lịch; nhiều cửa hàng và tuyến phà hoạt động cầm chừng hoặc ngừng hoạt động vào mùa đông.',
      'Cháy rừng và thiếu nước ngày càng trở thành những rủi ro thường trực vào mỗi mùa hè.',
    ],
  },
  Japan: {
    tagline:
      'Mọi thứ vận hành cực kỳ hiệu quả, phép lịch sự sâu sắc, sự ấm áp kín đáo và những quy tắc ứng xử ngầm không thành văn.',
    realityCheck:
      'Bộ máy hành chính cứng nhắc (vẫn cần con dấu hanko và nhiều thủ tục giấy tờ trực tiếp), rào cản ngôn ngữ lớn bên ngoài các trung tâm đô thị và những quy tắc ứng xử ngầm khá khắt khe.',
    culture:
      "Đời sống xã hội xoay quanh 'wa' — sự hòa hợp cộng đồng — cùng sự trân trọng dành cho nghề thủ công, tính thời vụ và ý thức giữ gìn không gian chung. Những truyền thống như trà đạo và lễ hội matsuri ở khu dân cư vẫn được duy trì, song cuộc sống hiện đại cũng rất tiện nghi, đúng giờ và đề cao việc không làm phiền người khác.",
    people:
      "Lịch sự, kín đáo và sẵn lòng giúp đỡ khi được hỏi, nhưng để xây dựng tình bạn thân thiết với người bản địa, người nước ngoài thường cần nhiều thời gian và nỗ lực học tiếng. Người Nhật coi trọng sự khiêm tốn, đúng giờ và khả năng 'kuuki wo yomu' — đọc được bầu không khí để ứng xử phù hợp.",
    costOfLiving:
      'Chi phí sinh hoạt dễ chịu hơn nhiều người tưởng nếu bạn tránh những khu vực đắt đỏ ở trung tâm Tokyo. Một tô ramen ngon có giá $6–$8; căn hộ 1K hiện đại ở Tokyo hoặc Osaka có giá thuê khoảng $650–$1,100/tháng. Bảo hiểm y tế quốc dân có chi phí thấp và phạm vi chi trả rộng. Ngược lại, trái cây nhập khẩu và phí đường cao tốc khá đắt.',
    workday:
      "Ngày làm việc bắt đầu với những chuyến tàu gần như không bao giờ trễ giờ. Trên tàu, nhân viên văn phòng thường tranh thủ chợp mắt hoặc đọc sách trong im lặng. Văn hóa doanh nghiệp truyền thống vẫn có tình trạng làm việc kéo dài và những buổi 'nomikai' — đi uống cùng đồng nghiệp sau giờ làm — dù các công ty công nghệ và hình thức làm việc từ xa đang dần thay đổi điều đó. Giờ nghỉ trưa được coi trọng; nhiều người chọn hộp cơm bento ở cửa hàng tiện lợi (konbini) hoặc các suất cơm teishoku đầy đủ món.",
    evening:
      'Đường phố nhìn chung vẫn an toàn ngay cả lúc 3 giờ sáng. Buổi tối, bạn có thể ăn yakitori và uống highball dưới ánh đèn lồng ở những con hẻm nhỏ (yokocho), ghé nhà tắm công cộng sento trong khu phố hoặc về nhà nghỉ ngơi sau khi mua ít đồ ăn ở 7-Eleven.',
    upsides: [
      'An ninh đường phố, vệ sinh công cộng và hệ thống giao thông công cộng thuộc hàng tốt nhất thế giới.',
      'Chất lượng ẩm thực xuất sắc ở mọi mức giá, từ suất ăn tiện lợi $5 đến nhà hàng đạt sao Michelin.',
      'Bốn mùa rõ rệt, cùng nhiều cảnh quan thiên nhiên tuyệt đẹp có thể dễ dàng tiếp cận bằng tàu.',
    ],
    downsides: [
      'Bộ máy hành chính cứng nhắc (vẫn cần con dấu hanko và nhiều thủ tục giấy tờ trực tiếp), rào cản ngôn ngữ lớn bên ngoài các trung tâm đô thị và những quy tắc ứng xử ngầm khá khắt khe.',
      'Nhà ở thường có diện tích nhỏ; với giá thuê tại trung tâm Tokyo, bạn chỉ nhận được không gian sống khá hạn chế.',
      'Người nước ngoài không giao tiếp được bằng tiếng Nhật thường dễ rơi vào tình trạng cô lập xã hội.',
    ],
  },
  Vietnam: {
    tagline:
      'Nhịp sống đường phố sôi động, văn hóa cà phê trứ danh và tinh thần tự kinh doanh, xoay xở mưu sinh đầy nhiệt huyết nhưng gần gũi.',
    realityCheck:
      'Giao thông xe máy hỗn loạn và tiếng còi xe liên tục, độ ẩm nhiệt đới cùng chất lượng không khí suy giảm theo mùa ở các thành phố lớn, và chính sách thị thực thường xuyên thay đổi.',
    culture:
      'Đời sống Việt Nam là sự kết hợp giữa các giá trị gia đình chịu ảnh hưởng Nho giáo, kiến trúc thời Pháp thuộc và tinh thần lạc quan hướng tới tương lai. Sinh hoạt thường diễn ra ngay trên vỉa hè, từ những buổi tập thái cực quyền trong công viên lúc sáng sớm đến các bữa ăn quây quần bên những chiếc ghế nhựa thấp. Tín ngưỡng thờ cúng tổ tiên, những dịp đoàn tụ ngày Tết và cảnh cha mẹ đưa đón con đi học bằng xe máy đều cho thấy gia đình giữ vị trí trung tâm. Trong khi đó, thế hệ trẻ đang thúc đẩy sự phát triển nhanh chóng của văn hóa cà phê và hệ sinh thái startup.',
    people:
      'Ấm áp, tò mò, bền bỉ và nổi tiếng hiếu khách. Người Việt thường năng động trong việc làm ăn, coi trọng gia đình, đồng thời sẵn lòng trò chuyện bằng tiếng Anh hoặc mời người mới quen dùng bữa, uống trà đá. Sự hiếu khách thường rất tự nhiên, không câu nệ hình thức: thay vì trao danh thiếp, người ta có thể kéo thêm một chiếc ghế nhựa trên vỉa hè để mời bạn ngồi xuống.',
    costOfLiving:
      'Một trong những nơi có chi phí sinh hoạt tương xứng với chất lượng cuộc sống tốt nhất thế giới. Căn hộ hiện đại trong tòa nhà cao tầng có hồ bơi ở TP. Hồ Chí Minh hoặc Đà Nẵng có giá thuê khoảng $450–$750/tháng. Một tô phở hoặc ổ bánh mì có giá $1.50–$3, còn một chuyến Grab đi xuyên thành phố khoảng $2.',
    workday:
      'Ngày làm việc thường bắt đầu sớm, khoảng 7:30–8:00 sáng, để tránh cái nóng nhiệt đới. Nhiều người bắt đầu ngày mới bằng một ly cà phê sữa đá đậm đà. Không ít văn phòng và cửa hàng vẫn duy trì giờ nghỉ trưa từ 12:00 đến 1:30, dành thời gian ăn uống và chợp mắt trước khi làm việc trở lại.',
    evening:
      'Khi trời dịu mát, các thành phố bắt đầu nhộn nhịp hơn. Các gia đình chạy xe máy dọc bờ sông, giới trẻ tụ tập tại những quán cà phê được thiết kế đẹp mắt đến tận 11 giờ đêm, còn bạn bè gặp nhau ở những quán nhậu vỉa hè để thưởng thức hải sản nướng và bia lạnh.',
    upsides: [
      'Chi phí sinh hoạt thấp, cho phép tận hưởng chất lượng cuộc sống tốt và thường xuyên ăn ngoài mà không tốn kém.',
      'Ẩm thực đặc sắc và văn hóa cà phê khó nơi nào sánh kịp.',
      'Kinh tế phát triển nhanh, đời sống đầy năng lượng và người dân thân thiện.',
    ],
    downsides: [
      'Giao thông xe máy hỗn loạn và tiếng còi xe liên tục, độ ẩm nhiệt đới cùng chất lượng không khí suy giảm theo mùa ở các thành phố lớn, và chính sách thị thực thường xuyên thay đổi.',
      'Tiếng Anh ít phổ biến bên ngoài các khu du lịch và cộng đồng người nước ngoài; nhiều thủ tục hành chính cần sử dụng tiếng Việt.',
      'Mùa hè thường có mưa lớn, ngập lụt và bão, đặc biệt ở miền Trung và miền Bắc.',
    ],
  },
  'South Korea': {
    tagline:
      'Internet và dịch vụ số phủ khắp đời sống, công nghệ đổi mới thần tốc, cuộc sống về đêm sôi động và niềm tự hào về những cung điện cổ kính.',
    realityCheck:
      'Áp lực phải tuân theo các chuẩn mực xã hội rất lớn, quan điểm pháp lý còn bảo thủ đối với quyền LGBTQ+, cùng mùa hè nóng ẩm nối tiếp những tháng mùa đông có nhiệt độ xuống dưới 0°C.',
    culture:
      "Nhịp sống được định hình bởi tinh thần 'Ppalli-ppalli' — nhanh lên, nhanh hơn nữa — cùng làn sóng văn hóa đại chúng Hàn Quốc và truyền thống Nho giáo đề cao tuổi tác, học vấn. Từ Tết Nguyên đán đến Chuseok, các gia đình vẫn trở về quê tổ tiên để sum họp. Trong cùng một khu phố, những phòng học đêm, quán PC bang và cung điện cổ có thể cùng tồn tại như một phần tự nhiên của đời sống đô thị.",
    people:
      'Chăm chỉ, nhạy bén với xu hướng và hào phóng khi đã xây dựng được mối quan hệ thân thiết. Người dân có ý thức cộng đồng cao, đặc biệt coi trọng trật tự và an toàn nơi công cộng. Tuổi tác và thứ bậc xã hội ảnh hưởng đến cách xưng hô lẫn chỗ ngồi, vì vậy học những cách nói kính ngữ cơ bản và hỏi năm sinh của người mới quen ngay từ đầu là chuyện bình thường, không bị xem là tò mò quá mức.',
    costOfLiving:
      "Nhìn chung ở mức hợp lý. Giao thông công cộng có giá phải chăng, ăn uống tại các quán thịt nướng Hàn Quốc hay quán canh cũng không quá đắt. Tuy nhiên, hệ thống thuê nhà đặt cọc lớn 'jeonse' khá phức tạp. Thực phẩm và hàng nhập khẩu thường đắt hơn ở Nhật Bản hoặc Đài Loan, còn hóa đơn sưởi ấm có thể tăng đáng kể vào mùa đông.",
    workday:
      'Nhịp làm việc nhanh và năng động, với internet cáp quang tốc độ cao phổ biến, các khu văn phòng luôn nhộn nhịp và những bữa trưa thường được đặt giao tận nơi cho cả nhóm.',
    evening:
      "Các thành phố gần như không ngủ. Buổi tối thường xoay quanh gà rán Hàn Quốc ăn cùng bia ('chimaek'), các quán ăn đường phố trong lều 'pojangmacha', quán PC bang, phòng karaoke tính tiền theo lượt ('noraebang') và những quán cà phê mở cửa suốt ngày đêm.",
    upsides: [
      'Internet tốc độ cao, hệ thống giao thông hiện đại và mức độ an toàn cá nhân rất cao.',
      'Dịch vụ tiện lợi suốt ngày đêm, với dịch vụ giao hàng siêu tốc cho gần như mọi mặt hàng.',
      'Di sản lịch sử phong phú cùng tồn tại hài hòa với công nghệ hiện đại.',
    ],
    downsides: [
      'Áp lực phải tuân theo các chuẩn mực xã hội rất lớn, quan điểm pháp lý còn bảo thủ đối với quyền LGBTQ+, cùng mùa hè nóng ẩm nối tiếp những tháng mùa đông có nhiệt độ xuống dưới 0°C.',
      'Chất lượng không khí suy giảm đáng kể vào mùa xuân khi bụi vàng và bụi mịn từ phía tây tràn vào.',
      'Văn hóa doanh nghiệp ở nhiều công ty trong nước còn bảo thủ, với thời gian làm việc kéo dài.',
    ],
  },
  Thailand: {
    tagline:
      'Những ngôi chùa dát vàng, niềm đam mê ẩm thực trứ danh, những hòn đảo nhiệt đới tuyệt đẹp và xứ sở nụ cười.',
    realityCheck:
      'Nắng nóng và độ ẩm nhiệt đới gay gắt vào giữa trưa, khói bụi từ hoạt động đốt phụ phẩm nông nghiệp theo mùa ở miền Bắc và thủ tục gia hạn thị thực dài hạn phức tạp.',
    culture:
      "Nhịp sống chịu ảnh hưởng của 'Sabai-Sabai' — sự thư thái, dễ chịu — và 'Sanuk' — tìm thấy niềm vui trong những điều thường ngày. Phật giáo Nam tông định hình sâu sắc các phép tắc ứng xử và lễ hội tại chùa. Những hình ảnh như nhà sư đi khất thực vào buổi sáng, miếu thờ thần linh trước cửa hàng hay các quy tắc nghiêm ngặt liên quan đến hoàng gia, đầu và chân đều là những nét văn hóa hiện diện phía sau vẻ ngoài du lịch sôi động.",
    people:
      'Vô cùng nhã nhặn, luôn tươi cười và tôn trọng người khác. Người Thái thường cố gắng hết sức để khách cảm thấy được chào đón. Khi xảy ra bất đồng, họ thường tìm cách xoa dịu tình hình bằng nụ cười thay vì đối đầu trực diện. Vì vậy, lớn tiếng hay thể hiện sự bực bội nơi công cộng thường phản tác dụng, trong khi thái độ bình tĩnh và kiên nhẫn dễ đạt được kết quả hơn.',
    costOfLiving:
      'Chi phí sinh hoạt thấp so với chất lượng cuộc sống nhận được. Pad Thai và Tom Yum ở các quầy hàng ăn đêm có giá $1.50–$3, còn căn hộ cao cấp trong các tòa nhà có hồ bơi trên sân thượng cho thuê khoảng $500–$850/tháng. Bangkok và các đảo du lịch đắt đỏ hơn Chiang Mai và vùng Đông Bắc, nơi chi phí sinh hoạt hằng ngày thấp hơn đáng kể.',
    workday:
      'Ngày làm việc thường bắt đầu sớm để tránh thời điểm nắng nóng gay gắt nhất, với những ly trà sữa Thái đá và đồ ăn đường phố làm món ăn nhẹ. Môi trường công sở nhìn chung khá thoải mái và lịch sự.',
    evening:
      'Các khu chợ đêm trở nên nhộn nhịp với hương sả và ớt lan tỏa khắp nơi. Những quán bar trên sân thượng sôi động với khách du lịch, trong khi các thị trấn ven biển thường có những màn biểu diễn múa lửa bên bờ biển cùng nhạc acoustic.',
    upsides: [
      'Văn hóa ẩm thực đặc sắc, được đánh giá là một trong những nền ẩm thực hàng đầu thế giới.',
      'Có thể tận hưởng cuộc sống tiện nghi, sang trọng với chi phí hợp lý, cùng hệ thống bệnh viện tư chất lượng cao.',
      'Cộng đồng người nước ngoài và người làm việc từ xa đông đảo tại Bangkok, Chiang Mai và Phuket.',
    ],
    downsides: [
      'Nắng nóng và độ ẩm nhiệt đới gay gắt vào giữa trưa, khói bụi từ hoạt động đốt phụ phẩm nông nghiệp theo mùa ở miền Bắc và thủ tục gia hạn thị thực dài hạn phức tạp.',
      'An toàn giao thông kém hơn nhiều nước trong khu vực; việc di chuyển bằng xe máy tiềm ẩn rủi ro đáng kể.',
      'Tiếng Anh ít phổ biến bên ngoài ngành du lịch; các thủ tục chính thức thường cần sử dụng tiếng Thái.',
    ],
  },
  Taiwan: {
    tagline:
      'Những khu chợ đêm nổi tiếng, đường sắt xuyên núi ngoạn mục, cộng đồng có mức độ an toàn cao và người dân nổi tiếng thân thiện.',
    realityCheck:
      'Mùa hè nóng ẩm gay gắt kèm nguy cơ bão theo mùa, nhiều nhà ở cũ thiếu hệ thống cách nhiệt hiện đại và vị thế địa chính trị phức tạp.',
    culture:
      'Văn hóa Đài Loan là sự giao thoa hài hòa giữa truyền thống bản địa, văn hóa người Khách Gia, các cộng đồng thổ dân và di sản thời Nhật Bản cai trị. Ẩm thực, lòng tốt và ý thức trách nhiệm với cộng đồng được coi trọng. Lễ hội ở đền chùa, bàn thờ tổ tiên và những hàng người xếp hàng tại chợ đêm cùng tồn tại với nền kinh tế công nghệ phát triển nhanh, trong đó các phép lịch sự thường ngày như xếp hàng hay đứng đúng vị trí trên thang cuốn đều được thực hiện nghiêm túc.',
    people:
      'Người Đài Loan thường được xem là một trong những cộng đồng thân thiện và nhiệt tình nhất thế giới. Người lạ có thể sẵn lòng đi bộ thêm vài dãy phố chỉ để chỉ đường cho bạn. Sự lịch sự ở đây thiên về hành động thực tế hơn là nghi thức hình thức. Một khi được mời dùng bữa, bạn nên chuẩn bị tinh thần được chủ nhà tiếp đãi no nê đến khi phải từ chối thêm.',
    costOfLiving:
      'Chi phí sinh hoạt khá hợp lý so với chất lượng cuộc sống. Tàu cao tốc có giá phải chăng, những bữa ăn ngon ở chợ đêm thường chỉ $3–$6, còn hệ thống bảo hiểm y tế toàn dân (NHI) được đánh giá cao trên thế giới. Ngoại lệ lớn là giá thuê và giá mua nhà tại Đài Bắc; hàng nhập khẩu cũng thường đắt hơn đáng kể.',
    workday:
      'Nhịp làm việc chăm chỉ và tập trung vào công nghệ, xen kẽ với những ly trà sữa trân châu và các quãng nghỉ ngắn tại cửa hàng tiện lợi.',
    evening:
      'Những khu chợ đêm đông đúc bày bán đủ món hấp dẫn như đậu hũ thối, bánh hành lá và trái cây tươi. Sau đó, bạn có thể thư giãn tại các suối nước nóng ở Beitou.',
    upsides: [
      'Là nơi đầu tiên ở châu Á hợp pháp hóa hôn nhân đồng giới, với một trong những cuộc diễu hành Pride lớn nhất khu vực.',
      'Mức độ an toàn công cộng rất cao và hệ thống bảo hiểm y tế toàn dân thuộc hàng tốt nhất thế giới.',
      'Ẩm thực đường phố đặc sắc và cảnh quan núi rừng xanh tươi có thể dễ dàng tiếp cận ngay từ Đài Bắc.',
    ],
    downsides: [
      'Mùa hè nóng ẩm gay gắt kèm nguy cơ bão theo mùa, nhiều nhà ở cũ thiếu hệ thống cách nhiệt hiện đại và vị thế địa chính trị phức tạp.',
      'Chi phí nhà ở tại khu vực trung tâm Đài Bắc rất cao so với mức lương địa phương.',
      'Nguy cơ động đất là điều cần tính đến; khả năng chống chịu động đất của các tòa nhà cũ cũng khác nhau đáng kể.',
    ],
  },
  Indonesia: {
    tagline:
      'Những hòn đảo núi lửa, điểm lướt sóng giữa biển nhiệt đới, truyền thống chăm sóc sức khỏe tinh thần và văn hóa đa dạng giữa các đảo.',
    realityCheck:
      'Ùn tắc xe máy tại các khu du lịch, những thay đổi pháp lý mang xu hướng bảo thủ ở cấp quốc gia và các đợt mưa gió mùa nhiệt đới kéo dài, dữ dội.',
    culture:
      "Indonesia là một quần đảo với hơn 17.000 hòn đảo và sự đa dạng văn hóa sâu sắc, từ các nghi lễ Hindu tại đền chùa Bali, nghệ thuật Java đến truyền thống đi biển của những cộng đồng ven bờ. Tinh thần 'gotong royong' — tương trợ lẫn nhau — cùng các buổi cầu nguyện tập thể và nghi lễ làng xã khiến đời sống cộng đồng luôn hiện diện rõ nét. Lịch sinh hoạt tôn giáo và phong tục vùng miền cũng khác nhau đáng kể giữa các đảo.",
    people:
      "Nhã nhặn, tươi cười và coi trọng cộng đồng theo tinh thần 'gotong royong'. Sự tôn trọng dành cho người lớn tuổi, khách phương xa và truyền thống ăn sâu trong đời sống. Người dân thường ưu tiên giữ hòa khí hơn là nói thẳng, vì vậy bất đồng thường được diễn đạt một cách nhẹ nhàng. Kiên nhẫn và khéo léo thường mang lại kết quả tốt hơn đối đầu trực diện.",
    costOfLiving:
      'Chi phí sinh hoạt thực sự phải chăng. Biệt thự riêng có hồ bơi ở Bali cho thuê khoảng $700–$1,200/tháng, còn một bữa nasi goreng tại quán ăn địa phương (warung) chỉ tốn $1.50–$3. Jakarta và Surabaya có chi phí thấp hơn những khu du lịch nổi tiếng, dù tình trạng kẹt xe và thời gian đi lại có thể làm giảm đáng kể khoản tiết kiệm.',
    workday:
      'Nhịp làm việc khá thư thả theo phong cách nhiệt đới, đặc biệt tại những điểm đến ven biển và cộng đồng làm việc từ xa như Canggu và Ubud, giữa khung cảnh những cánh đồng lúa xanh mướt.',
    evening:
      'Ngắm hoàng hôn rực rỡ trên Ấn Độ Dương tại các câu lạc bộ bãi biển, thưởng thức hải sản nướng bên bờ biển hoặc tham gia những buổi tập yoga và biểu diễn nhạc acoustic.',
    upsides: [
      'Thiên nhiên nhiệt đới tuyệt đẹp, cùng nhiều địa điểm lướt sóng và lặn biển xuất sắc.',
      'Chi phí sinh hoạt thấp, cho phép tận hưởng cuộc sống trong biệt thự riêng và đầu tư nhiều hơn cho sức khỏe, tinh thần.',
      'Cộng đồng người làm việc từ xa và những người theo đuổi lối sống lành mạnh quốc tế đông đảo tại Bali.',
    ],
    downsides: [
      'Ùn tắc xe máy tại các khu du lịch, những thay đổi pháp lý mang xu hướng bảo thủ ở cấp quốc gia và các đợt mưa gió mùa nhiệt đới kéo dài, dữ dội.',
      'Công tác quản lý rác thải và chất lượng không khí chưa theo kịp tốc độ phát triển của các thành phố lớn.',
      'Chất lượng bảo hiểm y tế và dịch vụ cấp cứu khác nhau đáng kể giữa các đảo.',
    ],
  },
  Mexico: {
    tagline:
      'Sắc màu rực rỡ, lòng hiếu khách nồng hậu, tinh hoa ẩm thực được UNESCO công nhận và niềm vui sống bất tận.',
    realityCheck:
      'Mức độ an toàn khác biệt đáng kể giữa các khu phố và vùng miền, đòi hỏi người dân phải luôn cảnh giác và hiểu rõ môi trường xung quanh; nước máy tại các đô thị không an toàn để uống trực tiếp.',
    culture:
      'Văn hóa Mexico là sự hòa quyện đầy sức sống giữa các nền văn minh Mesoamerica cổ đại và di sản kiến trúc Baroque Tây Ban Nha. Gia đình, nghệ thuật, âm nhạc (mariachi, son jarocho) và các lễ hội giữ vị trí trung tâm trong đời sống. Bàn thờ Día de Muertos, những khu chợ tianguis ở góc phố và các bữa trưa Chủ nhật kéo dài giúp duy trì đời sống cộng đồng. Trong khi đó, bản sắc từng vùng, từ Oaxaca đến Yucatán, vẫn có những nét riêng rõ rệt thay vì hòa thành một bản sắc quốc gia đồng nhất.',
    people:
      'Ấm áp, cởi mở, hào phóng và tự hào về truyền thống phong phú của mình. Lòng hiếu khách là một giá trị nền tảng; người nước ngoài thường dễ dàng được mời tham gia những cuộc trò chuyện và dịp tụ họp. Một lời chào trước khi đưa ra yêu cầu, cùng sự cởi mở khi trò chuyện về gia đình, ẩm thực và quê hương, thường giúp tạo thiện cảm tốt hơn là chỉ chăm chăm vào sự nhanh gọn.',
    costOfLiving:
      'Chất lượng sống rất tốt so với chi phí, đặc biệt bên ngoài những khu du lịch cao cấp. Taco đường phố ngon có giá $1–$1.50, nông sản tại các khu chợ tianguis địa phương rất rẻ, còn căn hộ đẹp theo phong cách thuộc địa hoặc hiện đại có giá thuê khoảng $600–$1,100/tháng.',
    workday:
      "Môi trường làm việc sôi động và coi trọng các mối quan hệ cá nhân. Ngày làm việc thường có những bữa sáng muộn ('desayunos') và bữa trưa ngồi ăn cùng đồng nghiệp ('comidas') vào khoảng 2:00–4:00 chiều.",
    evening:
      'Các quảng trường trung tâm (zócalo) trở nên nhộn nhịp với trẻ em vui chơi, các cặp đôi khiêu vũ, xe hàng rong bán churro và những quán mezcalería phục vụ cocktail pha chế đến tận khuya.',
    upsides: [
      'Nền văn hóa đặc sắc, đa dạng sinh học phong phú và ẩm thực được UNESCO ghi nhận.',
      'Chi phí sinh hoạt thấp, cho phép tận hưởng cuộc sống thoải mái và thường xuyên đi du lịch.',
      'Khí hậu dễ chịu quanh năm, đặc biệt tại các vùng cao nguyên trung tâm với thời tiết mát mẻ như mùa xuân.',
    ],
    downsides: [
      'Mức độ an toàn khác biệt đáng kể giữa các khu phố và vùng miền, đòi hỏi người dân phải luôn cảnh giác và hiểu rõ môi trường xung quanh; nước máy tại các đô thị không an toàn để uống trực tiếp.',
      'Khả năng tiếp cận dịch vụ y tế có sự chênh lệch lớn giữa các bệnh viện tư nhân và phòng khám công thường quá tải.',
      'Thủ tục hành chính đôi khi khó đoán và thiếu nhất quán.',
    ],
  },
  Canada: {
    tagline:
      'Những vùng hoang dã bao la nguyên sơ, niềm tin vào thể chế và tinh thần công dân tiến bộ, sự ấm áp đa văn hóa và không khí núi rừng trong lành.',
    realityCheck:
      'Mùa đông khắc nghiệt kéo dài với nhiệt độ dưới 0°C, áp lực chi phí nhà ở rất lớn tại các thành phố lớn và những khu ngoại ô rộng mênh mông phụ thuộc gần như hoàn toàn vào ô tô.',
    culture:
      'Người Canada thường lịch sự, đa văn hóa, yêu thích hoạt động ngoài trời và có ý thức cộng đồng cao. Xã hội đa sắc tộc của Canada tôn vinh bản sắc của các cộng đồng nhập cư song song với những truyền thống của người bản địa. Mùa đông định hình lịch sinh hoạt cộng đồng qua các sân trượt khúc côn cầu, khu trượt tuyết và trung tâm sinh hoạt địa phương. Đến mùa hè, các chuyến nghỉ dưỡng tại nhà gỗ bên hồ, lễ hội và những buổi tụ tập ngoài hiên diễn ra dồn dập trong vài tháng ngắn ngủi.',
    people:
      'Nổi tiếng thân thiện, chu đáo và sẵn lòng giúp đỡ. Sự đa dạng được xem là một thế mạnh quốc gia, đặc biệt tại các thành phố lớn. Tuy nhiên, phép lịch sự đôi khi có thể bị hiểu là sự dè dặt: người lạ thường cư xử nhã nhặn nhưng cần thời gian để chuyển từ những cuộc trò chuyện xã giao sang tình bạn thân thiết. Phần lớn các mối quan hệ xã hội được hình thành qua công việc, thể thao hoặc những người hàng xóm.',
    costOfLiving:
      'Chi phí sinh hoạt cao, đặc biệt là nhà ở tại Vancouver và Toronto. Thực phẩm, vé máy bay nội địa và các gói cước di động đều đắt đỏ, dù các dịch vụ công tương đối ổn định. Những thành phố nhỏ và khu vực Prairie có chi phí thấp hơn, nhưng cơ hội việc làm ít hơn và mùa đông thường kéo dài hơn.',
    workday:
      'Môi trường làm việc chú trọng hợp tác, với giờ hành chính phổ biến từ 8:30 đến 17:00 và ngày càng linh hoạt hơn nhờ hình thức làm việc kết hợp tại văn phòng và từ xa. Sức khỏe thể chất lẫn tinh thần của nhân viên được quan tâm đáng kể.',
    evening:
      'Mùa đông thường dành cho khúc côn cầu trên băng, những buổi gặp gỡ tại các xưởng bia thủ công và các buổi tụ họp ấm cúng tại nhà. Mùa hè là thời điểm đi nghỉ ở nhà gỗ bên hồ, ăn uống ngoài hiên và đi bộ đường dài đến khi trời chạng vạng.',
    upsides: [
      'Dãy núi Rocky hùng vĩ, các vườn quốc gia rộng lớn và nguồn nước ngọt dồi dào.',
      'Xã hội cởi mở, an toàn và tiến bộ, thân thiện với người mới đến.',
      'Chất lượng giáo dục công lập và hệ thống y tế toàn dân ở mức cao.',
    ],
    downsides: [
      'Mùa đông khắc nghiệt kéo dài với nhiệt độ dưới 0°C, áp lực chi phí nhà ở rất lớn tại các thành phố lớn và những khu ngoại ô rộng mênh mông phụ thuộc gần như hoàn toàn vào ô tô.',
      'Thực phẩm, cước điện thoại di động và vé máy bay nội địa thường đắt hơn nhiều so với dự tính của người mới chuyển đến.',
      'Khói từ các vụ cháy rừng ngày càng thường xuyên bao phủ những thành phố ở miền tây Canada vào mùa hè.',
    ],
  },
  'Costa Rica': {
    tagline:
      'Lối sống Pura Vida thong thả, hệ sinh thái đa dạng hàng đầu thế giới, những khu rừng mây và thiên đường sinh thái thanh bình.',
    realityCheck:
      'Việc bảo trì cơ sở hạ tầng diễn ra chậm chạp (nhiều tuyến đường nông thôn đầy ổ gà), mưa lớn kéo dài trong mùa mưa và thuế nhập khẩu cao khiến đồ điện tử đắt đỏ.',
    culture:
      "'Pura Vida' — cuộc sống tươi đẹp — là triết lý đề cao lòng biết ơn, tinh thần cộng đồng và lối sống ít căng thẳng. Costa Rica nổi tiếng vì đã giải thể quân đội vào năm 1948 để dành nguồn lực cho y tế và giáo dục. Những trận bóng đá Chủ nhật, bữa trưa sum họp gia đình và cuộc hành hương thường niên đến Cartago góp phần duy trì bản sắc cộng đồng của một quốc gia nhỏ, dù ngành du lịch đang làm thay đổi nhiều thị trấn ven biển.",
    people:
      "Ấm áp, yêu chuộng hòa bình và có ý thức bảo vệ môi trường. Người Costa Rica, thường được gọi là Ticos, nhìn chung nhẹ nhàng và tránh đối đầu, luôn coi trọng sự hòa thuận trong các mối quan hệ. Họ hiếm khi từ chối thẳng thừng; một câu trả lời mơ hồ như 'để lúc khác nhé' đôi khi thực chất là lời từ chối. Vì vậy, kiên nhẫn và biết cách tiếp nhận những câu trả lời vòng vo sẽ giúp bạn tránh được nhiều hiểu lầm.",
    costOfLiving:
      'Chi phí ở mức trung bình. Đắt hơn các nước Trung Mỹ láng giềng do thuế môi trường và mức độ ổn định cao, nhưng vẫn phải chăng hơn nhiều so với Bắc Mỹ. Thực phẩm và đồ điện tử chịu thêm chi phí do nhập khẩu, còn giá thuê nhà tại các thị trấn biển nổi tiếng và khu tập trung đông người nước ngoài đã tăng cao hơn đáng kể so với mặt bằng chung cả nước.',
    workday:
      'Ngày làm việc thường bắt đầu sớm, khoảng 7 giờ sáng, với trái cây nhiệt đới tươi và món Gallo Pinto — cơm rang cùng đậu. Công việc thường kết thúc khi trời vẫn còn sáng, để mọi người có thời gian tham gia các hoạt động ngoài trời.',
    evening:
      'Ngắm hoàng hôn trên Thái Bình Dương, lắng nghe âm thanh của động vật trong rừng nhiệt đới và ghé những quán ăn gia đình bình dân gọi là soda.',
    upsides: [
      'Hơn 25% diện tích lãnh thổ được bảo vệ dưới hình thức vườn quốc gia và khu bảo tồn.',
      'Nền dân chủ ổn định và chỉ số phát triển con người cao.',
      'Những điểm lướt sóng tuyệt vời, rừng mưa nhiệt đới rộng lớn và cảnh quan xanh tươi quanh năm.',
    ],
    downsides: [
      'Việc bảo trì cơ sở hạ tầng diễn ra chậm chạp (nhiều tuyến đường nông thôn đầy ổ gà), mưa lớn kéo dài trong mùa mưa và thuế nhập khẩu cao khiến đồ điện tử đắt đỏ.',
      'Hệ thống y tế công hoạt động được nhưng thời gian chờ thường rất lâu, nên nhiều người dân mua thêm bảo hiểm y tế tư nhân.',
      'Giá bất động sản và tiền thuê nhà tại các thị trấn biển nổi tiếng tăng mạnh do nhu cầu từ người nước ngoài.',
    ],
  },
  Colombia: {
    tagline:
      'Khí hậu mùa xuân quanh năm, nhịp điệu salsa sôi động, những đỉnh Andes hùng vĩ và lòng hiếu khách nồng hậu.',
    realityCheck:
      'Sống ở đô thị đòi hỏi sự cảnh giác và khả năng xử lý tình huống trên đường phố; muốn vượt qua các dãy núi thường phải di chuyển bằng máy bay nội địa, trong khi tình trạng ùn tắc giao thông rất nghiêm trọng.',
    culture:
      'Âm nhạc, cảm xúc và bản sắc vùng miền là những nét đặc trưng của Colombia. Từ salsa vùng Caribbean ở Cali đến văn hóa cà phê vùng Andes tại Eje Cafetero, đời sống nơi đây luôn gắn với âm nhạc và tinh thần bền bỉ. Cumbia, vallenato và champeta đều mang dấu ấn riêng của từng vùng. Vào Chủ nhật, các chương trình ciclovía biến nhiều tuyến đường trong thành phố thành đường dành cho xe đạp và không gian nhảy múa tự phát.',
    people:
      'Ấm áp, lịch thiệp và vui vẻ. Người Colombia nổi tiếng thích trò chuyện và tự hào khi giới thiệu những đổi thay của đất nước mình. Lời chào thường được trao đổi khá đầy đủ và không vội vàng; bắt đầu một câu hỏi mà không chào trước có thể bị xem là lạnh lùng, thiếu thân thiện.',
    costOfLiving:
      'Chi phí sinh hoạt rất phải chăng. Một bữa ăn ngon tại nhà hàng ở Medellín hoặc Bogotá chỉ tốn một phần nhỏ so với mức giá ở Bắc Mỹ, còn căn hộ hiện đại trong các tòa nhà cao tầng có giá thuê khoảng $500–$800/tháng. Thực phẩm và phương tiện đi lại tương đối rẻ, trong khi đồ điện tử và ô tô nhập khẩu phải chịu mức thuế cao.',
    workday:
      'Ngày làm việc thường bắt đầu sớm với một ly cà phê đen đậm gọi là tinto. Việc xây dựng quan hệ cá nhân thân thiết thường được ưu tiên trước khi đi vào các giao dịch và thỏa thuận công việc.',
    evening:
      'Những câu lạc bộ salsa sôi động, quán cà phê rang xay tại El Poblado và các quảng trường ngoài trời nhộn nhịp với nhạc sống cùng đồ ăn đường phố.',
    upsides: [
      "Medellín có khí hậu ôn hòa quanh năm, xứng với biệt danh 'Thành phố mùa xuân vĩnh cửu'.",
      'Chi phí sinh hoạt thấp, cho phép người có thu nhập từ xa tận hưởng chất lượng cuộc sống cao.',
      'Người dân thân thiện, cởi mở, giúp việc thực hành tiếng Tây Ban Nha trở nên tự nhiên và dễ dàng.',
    ],
    downsides: [
      'Sống ở đô thị đòi hỏi sự cảnh giác và khả năng xử lý tình huống trên đường phố; muốn vượt qua các dãy núi thường phải di chuyển bằng máy bay nội địa, trong khi tình trạng ùn tắc giao thông rất nghiêm trọng.',
      'Tiếng ồn và ô nhiễm không khí tập trung tại các trục giao thông đông đúc trong đô thị.',
      'Các thủ tục ngân hàng và xác minh thị thực có thể rườm rà, khó đoán và mất nhiều thời gian.',
    ],
  },
  Australia: {
    tagline:
      'Những bãi biển cát vàng, lối sống năng động ngoài trời, văn hóa cà phê hàng đầu thế giới và tình bạn thân tình, phóng khoáng kiểu Australia.',
    realityCheck:
      'Vị trí địa lý xa xôi khiến việc đi lại quốc tế tốn kém, giá nhà ở các thành phố lớn rất cao và chi phí thuê thợ làm các công việc trong nhà đắt đỏ, khiến nhiều người chọn tự sửa chữa.',
    culture:
      "Người Australia đặc biệt yêu thích các hoạt động ngoài trời, từ lướt sóng đến tập thể dục. 'No worries' không chỉ là câu cửa miệng mà còn thể hiện triết lý sống bình đẳng, thoải mái trong cách đối xử. Văn hóa biển, các hoạt động thể thao cuối tuần và tiệc nướng ở sân sau là những sinh hoạt quen thuộc của một xã hội đa dạng về nguồn gốc. Di sản của người Aboriginal và cư dân quần đảo Torres Strait cũng ngày càng được ghi nhận rộng rãi trong đời sống công cộng.",
    people:
      "Thân thiện, thoải mái, hài hước và thẳng thắn. Người Australia thường đánh giá người khác qua tính cách chứ không phải chức danh hay vẻ ngoài hào nhoáng. Hiện tượng 'tall-poppy syndrome' khá phổ biến: những người thể hiện tham vọng hoặc thành công quá nổi bật có thể bị trêu chọc, trong khi khả năng tự giễu bản thân thường được đánh giá cao, đặc biệt ở các thị trấn nhỏ và những cộng đồng có nhiều lao động nghề.",
    costOfLiving:
      'Chi phí sinh hoạt cao, đặc biệt tại Sydney và Melbourne, nhưng được bù đắp phần nào bởi mức lương tối thiểu và lương chuyên môn thuộc hàng cao nhất thế giới. Giá thực phẩm, điện và ăn uống bên ngoài đã tăng mạnh; chi phí nhà ở tại các thành phố lớn chiếm phần đáng kể ngay cả trong những khoản lương khá cao.',
    workday:
      'Ngày làm việc thường bắt đầu sớm, khoảng 8 giờ sáng, với một ly flat white pha từ cà phê rang xay chất lượng cao. Nhiều người kết thúc công việc đúng giờ, khoảng 4:30–5:00 chiều, để đi tập gym, ra biển hoặc ghé công viên.',
    evening:
      'Đi dạo ven biển lúc hoàng hôn, tổ chức tiệc nướng cùng bia thủ công và dùng bữa tại những khu phố đa văn hóa.',
    upsides: [
      'Những bãi biển tuyệt đẹp, nhiều nắng và môi trường tự nhiên ngoài trời gần như nguyên sơ.',
      'Mức lương cao và chất lượng cuộc sống tổng thể thuộc hàng tốt nhất thế giới.',
      'Văn hóa quán cà phê và cà phê đặc sản phát triển mạnh mẽ.',
    ],
    downsides: [
      'Vị trí địa lý xa xôi khiến việc đi lại quốc tế tốn kém, giá nhà ở các thành phố lớn rất cao và chi phí thuê thợ làm các công việc trong nhà đắt đỏ, khiến nhiều người chọn tự sửa chữa.',
      'Thị trường lao động thường ưu tiên ứng viên có kinh nghiệm làm việc tại Australia; những người phụ thuộc vào visa bảo lãnh có tình trạng cư trú gắn với đơn vị tuyển dụng.',
      'Ánh nắng gay gắt và chỉ số UV cao đòi hỏi phải có biện pháp chống nắng nghiêm túc.',
    ],
  },
  'New Zealand': {
    tagline:
      'Những vùng núi non hoang sơ phủ tuyết ngoạn mục, sự tôn trọng văn hóa Māori, nhịp sống ven biển thong thả và không khí trong lành.',
    realityCheck:
      'Vị trí địa lý biệt lập khiến các chuyến bay về châu Âu và châu Á rất đắt đỏ, đời sống phụ thuộc nhiều vào ô tô và mức độ phơi nhiễm tia UV cao.',
    culture:
      "Văn hóa New Zealand gắn liền với khái niệm 'Kaitiakitanga' của người Māori — trách nhiệm gìn giữ và bảo vệ thiên nhiên — cùng tinh thần bình đẳng và óc sáng tạo thực tiễn, thường được ví với khả năng ứng biến bằng 'sợi dây số 8'. Đi bộ đường dài, các câu lạc bộ lướt sóng và vườn rau sau nhà là những hoạt động phổ biến, không phải sở thích của riêng một nhóm nhỏ. Hiệp ước Waitangi ngày càng có ảnh hưởng đến ngôn ngữ, chính sách công và cách đặt tên địa danh.",
    people:
      "Chân thành, thân thiện và không phô trương. Người New Zealand, thường được gọi là Kiwi, coi trọng sự khiêm tốn, những chuyến phiêu lưu ngoài trời và tinh thần chăm lo cho cộng đồng. Hiện tượng 'tall-poppy syndrome' cũng khá rõ nét: tham vọng thể hiện quá lộ liễu hay liên tục khoe thành tích thường bị đem ra trêu đùa, trong khi năng lực thực tế được tôn trọng một cách kín đáo.",
    costOfLiving:
      'Chi phí sinh hoạt cao do đặc thù địa lý của một quốc đảo và sự phụ thuộc vào hàng nhập khẩu. Thực phẩm và xăng dầu đều đắt, nhưng chất lượng cuộc sống và môi trường trong lành thuộc hàng xuất sắc. Chi phí nhà ở tại Auckland và Wellington chiếm phần lớn ngân sách; tiền thuê nhà ở các khu vực ngoài trung tâm thấp hơn nhưng vẫn đang tăng.',
    workday:
      'Giờ làm việc phổ biến từ 8:30 đến 17:00, và việc tăng ca thường không được khuyến khích. Buổi sáng, đồng nghiệp trò chuyện bên những ly flat white; tan làm, nhiều người nhanh chóng ra ngoài tham gia các hoạt động ngoài trời.',
    evening:
      'Lướt sóng lúc hoàng hôn, tiệc nướng ở sân sau, đi dạo dọc bờ biển yên bình và ngắm sao tại những khu vực ít ô nhiễm ánh sáng.',
    upsides: [
      'Sở hữu một trong những cảnh quan thiên nhiên hoang sơ và ngoạn mục nhất hành tinh.',
      'Mức độ an toàn cao, chính quyền minh bạch và tỷ lệ tội phạm thấp.',
      'Cân bằng công việc và cuộc sống tốt, cùng văn hóa hoạt động ngoài trời sâu sắc.',
    ],
    downsides: [
      'Vị trí địa lý biệt lập khiến các chuyến bay về châu Âu và châu Á rất đắt đỏ, đời sống phụ thuộc nhiều vào ô tô và mức độ phơi nhiễm tia UV cao.',
      'Thị trường việc làm nhỏ và ít đa dạng, vì vậy muốn chuyển hướng hoặc thăng tiến trong một số ngành nghề có thể phải ra nước ngoài.',
      'Nguy cơ động đất là một phần thực tế của cuộc sống tại khu vực Vành đai lửa Thái Bình Dương.',
    ],
  },
};
