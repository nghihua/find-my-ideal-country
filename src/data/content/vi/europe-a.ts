import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/europe-a.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_EUROPE_A: Record<string, CountryDossierProse> = {
  Albania: {
    tagline:
      'Những bãi biển Riviera, thị trấn cổ với kiến trúc đá từ thời Ottoman và sự hiếu khách nồng hậu đặc trưng của vùng Balkan.',
    realityCheck:
      'Cuộc sống ngoài đô thị vẫn dùng tiền mặt, điện và đường sá bất ổn, còn mưa mùa đông làm chậm mọi chuyến đi.',
    culture:
      'Nơi đây pha trộn Địa Trung Hải với Balkan, và mâm cơm gia đình đứng trên mọi thiết chế: byrek (bánh lá nhân mặn) là bữa sáng mặc định, phép tắc tiếp khách được coi như điều thiêng liêng, và những thập kỷ tự cô lập mới kết thúc không lâu nên sự cởi mở với người ngoài vẫn còn mới mẻ, chưa chai sạn. Người theo đạo Hồi, Chính thống và Công giáo làm hàng xóm, kết hôn với nhau chẳng ai làm lớn, còn lịch sinh hoạt thuộc về các ngày thánh và những bữa trưa chủ nhật kéo dài.',
    people:
      "Ấm áp đến mức khiến người mới giật mình: bạn sẽ được mời ngồi vào bàn ngay lập tức, được nâng cốc chúc mừng, và trong vòng một giờ nào đó sẽ tìm ra một người họ có thể giải quyết vấn đề bạn mang đến. 'Besa' — bộ luật cổ về giữ lời hứa — vẫn chi phối mọi cam kết giữa người với người. Sự hào phóng mang tính thi đua, còn thù dai thì không phải phong cách của nơi đây.",
    costOfLiving:
      'Rẻ theo tiêu chuẩn châu Âu: chợ nông sản, bữa ăn quán và cắt tóc chỉ tốn một phần giá phương Tây, còn thuê nhà ngoài trung tâm Tirana cũng dễ chịu. Hàng nhập khẩu và xăng dầu bị đội giá, còn lương nội địa thấp khiến cư dân vẫn cảm thấy căng. Giá thuê ven biển leo theo từng mùa hè.',
    workday:
      'Buổi sáng mở đầu bằng ly macchiato trên sân thượng — hẹn gì trước 10 giờ cũng là quá lạc quan. Giờ làm chạy 9:00–5:00, bữa trưa là quãng nghỉ đàng hoàng, và vòng cà phê buổi chiều được coi như hạ tầng sống chứ không phải dấu hiệu lười biếng. Ở Tirana, du lịch và doanh nghiệp gia đình định nhịp cho ngày dài.',
    evening:
      "Sau bữa tối, 'xhiro' — phong trào dạo bộ của cả thị trấn — lấp đầy các đại lộ, với những gia đình vòng qua tòa Pyramid và các bàn cà phê ở Blloku. Bữa tối là fergesë (ớt nướng trộn phô mai) hay qofte nướng, thêm một ly raki, và những sân thượng vẫn còn người qua 10 giờ đêm.",
    upsides: [
      'Dãy núi Albanian Alps quanh Theth và Valbona cho những cung đường leo núi nghiêm túc và các nhà nghỉ làng đá chỉ cách bờ biển vài giờ lái xe.',
      'Đêm phà từ Durrës nối thẳng đến Bari và mạng lưới đường sắt nước Ý.',
      'Quán cà phê, nhà hàng hay chợ nông sản đều rẻ đến mức một khoản thu nhập khiêm tốn nuôi nổi cả một đời sống xã hội trọn vẹn.',
    ],
    downsides: [
      'Cuộc sống ngoài đô thị vẫn dùng tiền mặt, điện và đường sá bất ổn, còn mưa mùa đông làm chậm mọi chuyến đi.',
      'Chuyện giấy tờ, thủ tục hành chính hầu như phải chạy qua quan hệ cá nhân thay vì quy trình rõ ràng — điều đó rất đáng yêu cho đến khi chính bạn là người cần nó.',
      "Đường sắt hành khách gần như xóa sổ, nên đi giữa các thành phố nghĩa là lên 'furgon' (minivan ghép khách) trên đường uốn lượn và cái nút thắt giao thông Tirana.",
    ],
  },
  Andorra: {
    tagline:
      'Vi quốc gia miễn thuế nằm giữa dãy Pyrenees, với các khu trượt tuyết, đường mòn đi bộ và nhịp sống miền núi yên bình, ngăn nắp.',
    realityCheck:
      'Giấy cư trú yêu cầu ký quỹ hoặc chứng minh thu nhập, và mọi thứ đều đổ dồn về hai thị trấn thung lũng.',
    culture:
      "Hiến pháp của nước này đọc lên như một điều kỳ thú: tổng thống Pháp và một giám mục Catalan cùng làm đồng thân vương, còn đất nước được cai quản qua bảy 'parròquie' (xã) có trước phần lớn các nhà nước hiện đại. Tiếng Catalan là ngôn ngữ chính thức, vang bên cạnh tiếng Tây Ban Nha và tiếng Pháp, và khi tuyết phủ kín các đèo, 'escudella' — món hầm thịt với đậu gà — lại xuất hiện trên bếp các gia đình. Cuộc sống ở đây gọn gàng, do gia đình vận hành và lặng lẽ một cách chủ ý.",
    people:
      'Cư dân bản địa ở đây lại là thiểu số ở chính quê mình — người Tây Ban Nha, Bồ Đào Nha và Pháp cộng lại đông hơn — nên xã hội này thuộc bài đón người mới đến một cách hiếm có. Nhã nhặn kiểu miền núi: chào hỏi khi bước vào cửa hàng là điều bắt buộc, còn quan hệ được xây theo mùa chứ không theo tuần. Cư dân thế hệ hai, bất kể gốc gác nào, đơn giản là người Andorra.',
    costOfLiving:
      'Giá thấp hơn Pháp và Tây Ban Nha ở điện tử, xăng dầu và mỹ phẩm nhờ nền kinh tế bán lẻ thuế thấp, còn hàng tạp hóa ngang mức Tây Ban Nha. Tiền thuê nhà là điểm nghẽn — quỹ nhà ít và bị định giá theo thị trấn trượt tuyết, nhu cầu theo mùa càng bóp thêm. Vé trượt tuyết cùng trang thiết bị là khoản chi mùa đông mà hầu hết ngân sách quên tính.',
    workday:
      'Một nền kinh tế đi làm thu nhỏ: văn phòng hoạt động khoảng 9:00 đến 6:00 trong môi trường song ngữ Tây Ban Nha–Catalan, với ngân hàng, bán lẻ và ngành trượt tuyết định lịch. Lịch bán lẻ và du lịch uốn quanh cuối tuần và mùa vụ — thứ Bảy vẫn là ngày làm việc với nhiều người.',
    evening:
      'Với một nước miền núi, đêm ở đây kết thúc sớm: các xã lặng đi từ khoảng 9 giờ và bữa tối gia đình là chuẩn mực. Ngoại lệ là Caldea, tháp thuỷ tinh của tổ hợp suối khoáng ở Escaldes-Engordany, nơi phần lớn đất nước ngâm mình sau khi trời tối suốt mùa đông.',
    upsides: [
      'Người dân ở đây thuộc nhóm sống thọ bậc nhất thế giới, với đi bộ đường dài và trượt tuyết nằm sẵn trong tuần mặc định chứ không phải bổ sung thêm.',
      'Mức thuế thấp làm điện tử, mỹ phẩm và xăng dầu rẻ hơn hẳn so với Pháp và Tây Ban Nha láng giềng.',
      'Sườn trượt, điểm khởi đầu đường mòn và hồ suối khoáng đều cách gần như mọi xã chỉ một chặng lái xe ngắn.',
    ],
    downsides: [
      'Giấy cư trú yêu cầu ký quỹ hoặc chứng minh thu nhập, và mọi thứ đều đổ dồn về hai thị trấn thung lũng.',
      'Xe hơi gần như bắt buộc: đường núi mùa đông không đùa được, còn mạng xe buýt thưa nhanh chóng khi rời các thung lũng chính.',
      'Việc làm hẹp — vận hành trượt tuyết, bán lẻ, ngân hàng và khách sạn là các trụ cột, ngoài ra gần như chẳng còn gì.',
    ],
  },
  Austria: {
    tagline:
      'Vẻ thanh lịch cổ điển của di sản đế chế, những thung lũng Alps được gìn giữ chỉn chu và chất lượng sống hàng đầu.',
    realityCheck:
      'Cửa hàng đóng cửa nghiêm ngặt ngày chủ nhật, giờ yên tĩnh bảo thủ (Ruhezeit), và giá ăn uống cùng dịch vụ cao.',
    culture:
      "Nghi lễ công dân cấu trúc cả ngày: câu chào 'Grüß Gott' mở đầu mọi quầy hàng, mùa vũ hội biến mùa đông Viên thành dịp trang trọng, và đa số dân thủ đô sống trong nhà ở xã hội hay nhà thuê giá cộng đồng do chương trình 'Gemeindebau' hơn trăm năm dựng nên. Cuối tuần lên núi mới là tín ngưỡng thật sự của tuần — tàu hoá đầy ba lô và gậy leo từ xuân tới thu. Nhạc cổ điển ở đây là hạ tầng công cộng, định giá cho dân địa phương chứ không cho du khách.",
    people:
      "Chính thức ở lối vào, chung thủy sau đó: lần gặp đầu kèm lịch sự và một khoảng cách nhỏ, tình bạn thật đến chậm, rồi gắn chặt mãi mãi. Cái 'Grant' của người Viên — than phiền công khai như một nghệ thuật — báo hiệu sự thoải mái chứ không phải thù ghét. Lời mời về nhà riêng mới là cột mốc thật.",
    costOfLiving:
      'Danh tiếng đắt đỏ là xứng đáng ở bàn ăn và dịch vụ — món chính nhà hàng và bất kỳ giờ thợ thủ công nào cũng tốn tiền thật — nhưng di sản nhà ở công cộng của Viên giữ giá thuê hợp lý hơn London, Paris hay Zurich. Tạp hóa siêu thị chiết khấu vẫn vừa túi, và giao thông công cộng cho phép sống không cần ô tô. Chỗ nghỉ trên núi là nơi ngân sách lặng lẽ gãy.',
    workday:
      "Viên làm việc 9:00–5:30 nghiêm ngặt với quãng nghỉ trưa đúng 12:00 — ai cũng tranh nhau bảng khuyến mãi 'Mittagsmenü' và thật sự rời tòa nhà. Cấp bậc có thật, chức danh được dùng đàng hoàng, nhưng ngày làm kết thúc đúng giờ, và không ai cảm ơn bạn vì chịu ở lại muộn.",
    evening:
      'Buổi tối thuộc về bếp nhà và quán Heuriger (rượu vang mới) trong xóm, nơi một carafe Grüner Veltliner và đồ nguội có thể kéo dài cả tối. Ở thành phố, một ly Melange trong quán cà phê trăm năm hay một vòng đi bộ quanh đại lộ Ring khép lại ngày dài.',
    upsides: [
      'Đa số người Viên sống trong nhà ở do thành phố xây hoặc trợ cấp, giữ giá thuê bị chặn bởi chính sách chứ không phải cơn hoảng của thị trường.',
      'Nước máy Viên chảy xuống bằng trọng lực từ các mạch suối trên núi Alps qua những đường ống lịch sử.',
      'Đường sắt Semmering được UNESCO công nhận cùng bản hiện đại hoá của nó đưa các đầu mối đi bộ trên núi vào tầm một giờ từ thủ đô.',
    ],
    downsides: [
      'Cửa hàng đóng cửa nghiêm ngặt ngày chủ nhật, giờ yên tĩnh bảo thủ (Ruhezeit), và giá ăn uống cùng dịch vụ cao.',
      'Sự trang trọng xã hội làm chậm việc hoà nhập: các vòng bạn bè hình thành quanh trường học, gia đình và đồng nghiệp lâu năm, người mới thường phải chờ nhiều năm mới được vào trong.',
      'Về mùa đông, Viên xám, ẩm và sương mù kín — chẳng giống tấm bưu thiếp núi Alps hai giờ đường về phía tây.',
    ],
  },
  Belarus: {
    tagline:
      'Những đại lộ rộng lớn mang dấu ấn thời Xô viết, rừng nguyên sinh và đời sống công cộng ngăn nắp, ít phiền toái.',
    realityCheck:
      'Áp bức chính trị và lệnh trừng phạt cô lập đời sống thường nhật; quy định xuất nhập cảnh thay đổi liên tục và đòi hỏi hướng dẫn chính thức cập nhật.',
    culture:
      'Đời sống công cộng sạch bóng và đúng giờ — nền ga metro không một hạt bụi, mọi thứ chạy theo lịch — còn đời sống riêng tư giữ phần màu sắc: chuyện phiếm bên bàn bếp, cuối tuần vào rừng, và xem sân khấu là một thói quen thật chứ không phải dịp đặc biệt. Lịch năm giữ cả hai thứ lịch, với Giáng sinh Chính thống ngày 7 tháng 1 là ngày nghỉ công bên cạnh cây thông năm mới. Tiếng Nga thống trị lời nói thường ngày, tiếng Belarus len lỏi qua đời sống chính thức và biển hiệu.',
    people:
      'Bề ngoài dè dặt và quy tắc được tôn trọng nơi công cộng, nhưng một lời mời lên bàn bếp đổi thay tất cả — hiếu khách nghĩa là ép ăn và rót trà đến khi bạn chịu hàng. Tình bạn khi đã hình thành kéo dài hàng chục năm. Hãy đợi những ý kiến thẳng thắn khi niềm tin đã có; hãy đợi sự im lặng ở bất cứ đâu chạm đến chính trị.',
    costOfLiving:
      'Tính theo giá tuyệt đối thì rẻ: tạp hóa, giao thông và tiện ích chỉ tốn một phần giá phương Tây, còn thuê nhà ngoài trung tâm Minsk cũng vừa phải. Cái bắt là sự khan hiếm chứ không phải giá — nhiều thương hiệu nhập khẩu, đồ điện tử và hàng chất lượng khó tìm hoặc bị đội giá. Lương địa phương thấp, nhưng giá của những thứ cơ bản cũng vậy.',
    workday:
      'Nhà nước neo giữ cả ngày — các bộ, nhà máy và những người sử dụng lao động lớn chạy ca 8:00–5:00 đúng giờ, và metro Minsk đông đều theo lịch. Giờ trưa mang tính chức năng hơn là kéo dài, và nhiều thị trấn vẫn tổ chức đời sống quanh doanh nghiệp quốc doanh khổng lồ của mình.',
    evening:
      'Trà bên bàn bếp, dạo xuống đại lộ Độc lập hay qua công viên Gorky, và draniki (bánh khoai tây) cho bữa tối — buổi tối ở đây mặc định là buổi tối trong nhà. Cuối tuần nghĩa là dacha, khu rừng, và những mùa hái nấm cùng quả mọng.',
    upsides: [
      'Khu bảo tồn Belovezhskaya Pushcha nuôi đàn bò rừng châu Âu trong một số khu rừng già nhất lục địa, cách Minsk vài giờ.',
      'Vé opera, ballet và kịch được trợ giá xuống mức giữ trọn cả năm nghệ thuật trong tầm với ở mọi mức lương.',
      'Metro, xe buýt và tàu điện Minsk dày đặc, đúng giờ, rẻ đến mức ô tô thật sự chỉ là tuỳ chọn.',
    ],
    downsides: [
      'Áp bức chính trị và lệnh trừng phạt cô lập đời sống thường nhật; quy định xuất nhập cảnh thay đổi liên tục và đòi hỏi hướng dẫn chính thức cập nhật.',
      'Kệ hàng thời trừng phạt cho thấy điều đó: nhiều thương hiệu phương Tây, phụ tùng và hàng nhập khẩu đã khan hiếm, đắt lên, hoặc biến mất hẳn.',
      'Nền kinh tế mang dáng dấp nhà nước, nên khối tư nhân và công ty ngoại gần như vắng bóng — thị trường việc làm chỉ có một kiến trúc duy nhất.',
    ],
  },
  Belgium: {
    tagline:
      'Những quảng trường thị trấn thời Trung cổ, bia thủ công đẳng cấp thế giới, nghệ thuật làm sô-cô-la tinh xảo và vị trí ngay trung tâm châu Âu.',
    realityCheck:
      'Thuế thu nhập cá nhân cao và mùa thu đông thường xuyên xám xịt, mưa gió.',
    culture:
      "Câu hỏi mà hầu như nước nào không đặt ra lại cấu trúc đời thường: bạn đang ở vùng ngôn ngữ nào? Flanders, Wallonia và Brussels song ngữ, mỗi bên mang riêng cửa hàng, chính trị và trường học, và vượt qua một ranh giới ngôn ngữ là đổi cả chất liệu của con phố. Mùa hè thuộc về 'kermis' — hội chợ làng chiếm cả quảng trường thị trấn — còn cuối tuần trôi về phía bờ biển để ăn 'moules-frites' (hến ăn với khoai chiên) ngay trên cát.",
    people:
      'Khiêm tốn, thực tế và dị ứng với chuyện khoe khoang; trò chuyện nghiêng về tranh luận bên bàn ăn thay vì xã giao, và ý kiến bay tới tự do một khi bạn đã ngồi xuống. Lòng chung thủy là đồng tiền xã hội — người Bỉ giữ những vòng nhỏ bền bỉ thay vì rộng. Đa ngôn ngữ từ nhỏ, họ đổi giọng không cần nghi lễ.',
    costOfLiving:
      'Đắt, nhưng không đều: tiền thuê ở Brussels và Antwerp đau, món chính nhà hàng ngang mức thượng hạng phương Tây, và một tối đi chơi cộng dồn nhanh chóng. Tạp hóa là chỗ cân bằng — siêu thị thường định giá thực phẩm hợp lý — và mạng lưới đường sắt dày đặc khiến ô tô không cần thiết. Dịch vụ và thợ thủ công tốn tiền thật.',
    workday:
      "Tuần 38 giờ là chuẩn pháp lý và hầu như được tôn trọng, dù những cuộc họp tìm đồng thuận hay kéo dài lịch. Giờ làm chạy khoảng 8:30–5:00, bữa trưa là một 'broodje' (bánh mì kẹp) nhanh hay khay căng tin, và thứ Sáu khép lại bằng 'vrijdagmiddagborrel' — những ly bia buổi chiều khai mạc cuối tuần.",
    evening:
      "Khoai tây chiên từ 'frietkot' (quán chiên), chấm mayonnaise trên bàn dã ngoại, vẫn là khép ngày kinh điển. Đêm dời về các quán cà phê màu nâu — gỗ tối, chuyện phiếm rì rầm, mỗi lần một ly bia tuyệt hảo — còn sáng chủ nhật thuộc về các chợ gia đình.",
    upsides: [
      'Một trong những mạng lưới đường sắt dày đặc nhất châu Âu đặt Antwerp, Ghent và bờ biển trong tầm một giờ từ phần lớn các chuyến đi làm hằng ngày.',
      'Brussels nằm ngay ngã tư: Paris, Amsterdam, Cologne và London đều trong tầm một ngày bằng đường sắt tốc độ cao.',
      "'Gentse Feesten' mười ngày ở Ghent cùng một lịch lễ hội kín mích mang cả một năm văn hoá của thành phố lớn với giá Bỉ chứ không phải giá Paris.",
    ],
    downsides: [
      'Thuế thu nhập cá nhân cao và mùa thu đông thường xuyên xám xịt, mưa gió.',
      'Quy trình ở xã (commune) nổi tiếng là chậm — đăng ký cư trú hay gia hạn giấy phép có thể kéo thành nhiều tháng ghé quầy chờ đợi.',
      'Ranh giới ngôn ngữ chi phối việc làm: nhiều vị trí đòi tiếng Hà Lan hoặc tiếng Pháp cụ thể, và sai vùng với ngôn ngữ của bạn là cửa đóng.',
    ],
  },
  'Bosnia and Herzegovina': {
    tagline:
      'Những thung lũng núi, thị trấn cổ và văn hóa quán cà phê sôi nổi, gắn kết cộng đồng.',
    realityCheck:
      'Chất lượng không khí mùa đông có thể xấu đi ở một số thung lũng đô thị.',
    culture:
      "Những thung lũng núi nơi ba tôn giáo cùng chia sẻ các thành phố nhỏ bé — tháp gọi cầu nguyện, tháp chuông và một nhà thờ Do Thái cổ trong cùng một đường chân trời — và các ngày buộc quanh những bữa ăn dài và câu chuyện còn dài hơn. 'Sevdah', dòng dân ca u sầu sinh ra ở Sarajevo thời Ottoman, là âm thanh của nền văn hoá này: chậm, da diết, hay nhất khi nghe sống. Hai thực thể hành chính chồng lên bản đồ, nên giấy tờ có thể khác nhau tùy bạn đang đứng ở nửa nào của đất nước.",
    people:
      'Hào phóng và không vội vàng trong tình cảm: khách được cho ăn vượt mức, còn câu chuyện đi sâu thật nhanh — đừng ngạc nhiên khi chỉ vài phút đã bị hỏi về gia đình và cuộc sống. Hài đen là nghệ thuật đối phó của dân địa phương, và họ dùng nó rất điêu luyện. Người ngoài chịu chậm lại sẽ được đón nhận chẳng cần nghi lễ.',
    costOfLiving:
      'Một trong những góc dễ chịu nhất châu Âu: bữa ăn quán cà phê, nông sản và tiền thuê ngoài trung tâm Sarajevo chỉ tốn một phần so với giá Croatia bên kia biên giới. Hàng nhập khẩu bị đội giá, còn lương trung bình rất thấp. Đồng mark chuyển đổi neo vào euro, giữ giá cả ổn định.',
    workday:
      'Sáng ra chưa vội: miếng burek (bánh lá nhân thịt) với sữa chua trên đường đi, rồi ly cà phê đầu tiên thuộc về chuyện trò. Văn phòng giữ giờ khoảng 8:00–4:00, và quãng nghỉ cà phê chậm rãi kiểu Bosnia được coi là một phần của ngày làm, không phải đồng xu bị móc khỏi nó.',
    evening:
      'Korzo — dạo bộ buổi tối — mới là sự kiện thật: ai cũng đi trên Ferhadija hay các con hẻm Baščaršija trong cái mát buổi chiều tối. Bữa tối là ćevapi với hành sống và bánh somun, kế đến ly cà phê kéo gần đến nửa đêm.',
    upsides: [
      'Chèo thuyền vượt thác trên Neretva và Tara ngang tầm các chuyến Alpine mà chỉ tốn một phần giá hướng dẫn viên.',
      'Liên hoan phim tháng 8 của Sarajevo lấp thành phố bằng điện ảnh quốc tế và là sự kiện văn hoá của cả năm.',
      'Ngôi chùa đạo dervish ở Blagaj bên miệng hang sông cùng cây cầu Mostar được dựng lại đều trong tầm với của cả hai thành phố lớn.',
    ],
    downsides: [
      'Chất lượng không khí mùa đông có thể xấu đi ở một số thung lũng đô thị.',
      'Di cư đã rỗng lớp lao động trẻ — các thị trấn trông già hơn tuổi thật, và tìm một dịch vụ chuyên biệt có thể mất nhiều thời gian.',
      'Hệ thống ray thưa thớt và đường bộ uốn lượn; đi giữa các thành phố nghĩa là xe buýt chậm hay lái xe kiên nhẫn.',
    ],
  },
  Bulgaria: {
    tagline:
      'Những bãi biển bên bờ Biển Đen, các thung lũng trồng hoa hồng và nho làm vang, cùng chi phí sinh hoạt tại các thành phố lớn thuộc hàng thấp nhất châu Âu.',
    realityCheck:
      'Hành chính chậm chạp, mùa đông đồng bằng xám xịt, và dân số già hoá ngoài Sofia và Plovdiv.',
    culture:
      "Ngày 1 tháng 3 đến với 'Martenitsa' — sợi len đỏ trắng buộc vào cổ tay và cành cây để vội vàng đón xuân — còn ngày 24 tháng 5 kỷ niệm chính bảng chữ Cyrillic bằng những cuộc diễu hành của học sinh. Vi khuẩn làm nên sữa chua quốc hồn mang tên chính đất nước này, một niềm tự hào lặng lẽ. Múa dân gian 'Horo' xuất hiện lại ở mọi đám cưới, và núi giăng quanh hầu hết cuối tuần của ai có đôi giày leo.",
    people:
      'Dè dặt trước, ấm áp sau: người Bulgaria cần một nhịp mới tan băng, rồi mang đến sự hiếu khách khiến bạn kinh ngạc — trong đó có việc cho bạn ăn dù bạn đến lúc đói hay không. Cú nghịch đảo gật-lắc nổi tiếng — gật đầu có thể nghĩa là không — khiến mọi người mới vấp ít nhất một lần. Lòng chung thủy với bạn bè mạnh mẽ và bền lâu.',
    costOfLiving:
      'Đây là nơi có một số mức sinh hoạt đô thị rẻ bậc nhất EU: bữa ăn nhà hàng, vé giao thông và tiền thuê ở Sofia chỉ là một phần so với các thủ đô phương Tây, còn thị trấn nhỏ còn rẻ hơn. Hàng nhập khẩu và ô tô là ngoại lệ — chúng mang giá phương Tây so với lương địa phương. Các khu nghỉ núi vẫn rẻ ngoài những tuần trượt tuyết.',
    workday:
      "Văn phòng Sofia chạy 9:00–6:00, buổi sáng bắt đầu với miếng banitsa (bánh phô mai) lấy từ cửa sổ lò bánh, ăn ấm tại bàn. Bữa trưa thường là 'biznes menyu' — canh, món chính và tráng miệng bằng giá một ổ bánh mì sandwich phương Tây — được tranh nhau trong khoảng 12:30 đến 2:00.",
    evening:
      'Đêm bắt đầu hơi muộn: ly rakia cùng salad shopska trước món chính, rồi dạo xuống đại lộ Vitosha hay vòng quanh công viên Borisova gradina. Mùa hè những sân thượng vẫn rộn ràng qua nửa đêm; mùa đông dời cả thế giới vào các mehana (quán rượu) với thịt nướng và nhạc dân gian.',
    upsides: [
      'Núi Vitosha mọc lên ngay mép mạng xe buýt phía nam Sofia, đưa đường mòn trên núi vào tầm một giờ từ thành phố.',
      'Plovdiv — Thủ đô Văn hoá châu Âu 2019 — trải sân khấu La Mã và những con hẻm Ottoman quanh khu phố cổ dễ đi bộ.',
      'Bãi biển Biển Đen ở Varna và Burgas giữ giá rẻ và vắng người vào tháng 6 và tháng 9.',
    ],
    downsides: [
      'Hành chính chậm chạp, mùa đông đồng bằng xám xịt, và dân số già hoá ngoài Sofia và Plovdiv.',
      'Sofia nằm trong một cái bát thung lũng: nghịch đảo mùa đông giam khói bụi trên thành phố nhiều ngày liền.',
      'Bệnh viện công chạy theo hàng đợi dài, nên bảo hiểm tư nhân và chi trả ngoài túi mới là chuẩn mực vận hành.',
    ],
  },
  Croatia: {
    tagline:
      'Làn nước Adriatic trong vắt, những cung điện ven biển mang kiến trúc Venice, văn hóa cà phê thư thái và hàng nghìn hòn đảo.',
    realityCheck:
      'Các thị trấn ven biển tĩnh lặng và dịch vụ đóng cửa suốt mùa đông thấp điểm, còn lương nội địa vẫn thấp.',
    culture:
      'Một đất nước của những vùng mạnh — sự thong thả ven biển Dalmatia, sự dứt khoát vùng nội địa, truyền thống làng quê Slavonia — mỗi vùng giữ riêng trung thành về ẩm thực và giọng nói. Dầu ô-liu và rượu tự làm trong gia đình là thói quen sống chứ không phải màn trưng bày di sản: tháng 10 nghĩa là hái, tháng 11 nghĩa là ép. Lịch Công giáo cấu trúc cả năm, với các ngày thánh đồng thời là ngày lễ làng khắp dọc bờ biển.',
    people:
      'Thẳng, dí dỏm và nhanh với ý kiến — người Dalmatia đặc biệt trao nhau những trào tiếu vui vẻ như một hình thức chào đón. Hiếu khách theo kịch bản cứng: bạn được mời thứ tốt nhất trong nhà, và từ chối không nằm trên thực đơn. Một người quen mùa hè mà quay lại vào mùa đông sẽ thành người nhà.',
    costOfLiving:
      'Mức trung theo tiêu chuẩn EU cộng thêm phần phụ du lịch: thuê nhà và hoá đơn nhà hàng ở Split và Dubrovnik nhảy vọt vào tháng 7-8, còn Zagreb và các thị trấn nội địa rẻ hơn đáng kể quanh năm. Tạp hóa hợp lý; sống trên đảo cộng thêm phí phà và phí nhập hàng. Euro đến vào 2023, chấm dứt bài toán quy đổi kuna trong đầu.',
    workday:
      'Ngày bắt đầu với ly kava có thể kéo dài cả giờ — không ai vội ly cà phê đầu, và đó là nơi các quyết định thật được chốt. Văn phòng giữ 8:00–4:00 hay 9:00–5:00, và các thị trấn ven biển đổi cả nhịp sống theo mùa hè.',
    evening:
      'Tạm xa bàn làm, fjaka — nghệ thuật nhàn nhã kiểu Dalmatia — lên ngôi, rồi đến korzo: ai cũng đi dạo trên Riva ở Split hay bờ biển Zadar trước bữa tối. Cá nướng với chard và khoai tây là chuẩn của buổi tối, và ly cà phê lúc 9 giờ đêm hoàn toàn bình thường.',
    upsides: [
      'Thành viên khối euro và Schengen từ tháng 1 năm 2023 xóa hàng chờ biên giới và phiền toái đổi tiền với phần còn lại của EU.',
      'Các lối đi băng ván của hồ Plitvice cùng một dải vườn quốc gia nằm trong tầm chuyến cuối tuần từ cả hai thành phố lớn.',
      'Mùa thấp điểm Adriatic từ tháng 10 đến tháng 5 trao cho cư dân chính bờ biển ấy với giá địa phương.',
    ],
    downsides: [
      'Các thị trấn ven biển tĩnh lặng và dịch vụ đóng cửa suốt mùa đông thấp điểm, còn lương nội địa vẫn thấp.',
      'Tháng 7 và 8 nhân đôi giá ven biển — nhà hàng, chỗ đậu xe và phòng nghỉ cùng chuyển sang giá du khách chỉ sau một đêm.',
      'Cơ quan hành chính vẫn đòi chữ ký và ghé quầy trực tiếp; đừng ngạc nhiên khi cần công chứng viên cho những việc phần còn lại của châu Âu làm trực tuyến.',
    ],
  },
  Cyprus: {
    tagline:
      'Cuộc sống trên hòn đảo ngập nắng, nơi văn hóa của cộng đồng người Síp gốc Hy Lạp và gốc Thổ Nhĩ Kỳ cùng tồn tại, bên cạnh môi trường thuế thấp hấp dẫn doanh nghiệp.',
    realityCheck:
      'Một hòn đảo chia đôi: dịch vụ, bất động sản và di chuyển khác nhau giữa nam và bắc; mùa hè dữ dội.',
    culture:
      "Lái xe bên trái, xếp hàng kiểu Anh, giao dịch bằng tiếng Anh — di sản thuộc địa định hình chất liệu đời thường hơn cả những gì cư dân để ý. Phương ngữ Hy Lạp Síp là một nền nhạc riêng, và các kafeneia (quán cà phê) làng quê vẫn làm nhiệm vụ quốc hội của thế hệ lớn tuổi. 'Siga siga' — chậm mà chắc — không còn là câu nói mà là triết lý cai quản, và cái nóng tháng 5 đến tháng 10 thi hành nó một cách nghiêm khắc.",
    people:
      'Vui miệng, ấm áp và kết nối đến mức cực đoan — ai cũng biết anh họ của ai, và một lời giới thiệu cá nhân vượt mọi trang đánh giá. Gia đình là hệ điều hành, và lời mời tuôn chảy nhanh khi bạn đã được biết đến. Hiếu khách nghĩa là phần thứ hai được ép xuống như một vấn đề danh dự.',
    costOfLiving:
      'Hòn đảo tự định giá cao: tạp hóa cao hơn Hy Lạp nội địa, xăng đắt, còn thuê nhà ở Limassol đã leo lên nhóm dốc nhất lục địa. Ăn ngoài khả thi ở đầu quán taverna và chua ở đầu bến du thuyền. Cơ cấu lương thuế thấp mua lại một phần cảm giác đó cho cư dân.',
    workday:
      'Chuẩn mực ảnh hưởng Anh còn nguyên: tiếng Anh là ngôn ngữ kinh doanh mặc định, các cuộc họp bắt đầu đúng giờ, và cơ quan nhà nước mở sớm — nhiều nơi từ 7:30 đến 8:30 — rồi đóng cửa giữa chiều. Khối tư nhân giữ giờ dài hơn, máy lạnh chống lại cái nóng từ tháng 5 đến tháng 10.',
    evening:
      'Bữa tối taverna neo giữ đêm — meze trải dài, halloumi nướng và cá dưới giàn nho, kéo dài hai ba giờ thong thả. Mùa hè thêm tắm hoàng hôn và dạo bờ biển ở Limassol và Larnaca; mùa đông thêm bóng đá trên TV quán và một ly Commandaria.',
    upsides: [
      'Tiếng Anh được dùng khắp nơi — hợp đồng, bệnh viện và cơ quan nhà nước vận hành thoải mái bằng nó.',
      'Thuế doanh nghiệp 12,5% giữ thị trường việc làm chuyên môn và khởi nghiệp quốc tế hoá bất thường.',
      'Bơi kéo dài từ tháng 5 vào tháng 11, và bãi biển là lựa chọn sau giờ làm ngày thường chứ không phải kỳ nghỉ.',
    ],
    downsides: [
      'Một hòn đảo chia đôi: dịch vụ, bất động sản và di chuyển khác nhau giữa nam và bắc; mùa hè dữ dội.',
      'Không có đường sắt và xe buýt thưa dần ngoài các thành phố chính — hòn đảo chạy bằng ô tô, và giao thông phơi bày điều đó.',
      'Khô hạn triền miên và sự phụ thuộc vào nhà máy khử muối khiến nước là ràng buộc thật; các giới hạn xuất hiện vào những mùa hè khô.',
    ],
  },
  'Czech Republic': {
    tagline:
      'Những ngọn tháp Gothic như bước ra từ truyện cổ tích, truyền thống bia pilsner nổi tiếng, phố cổ thuận tiện cho việc đi bộ và vị trí ngay trung tâm châu Âu.',
    realityCheck:
      'Tiếng Séc nổi tiếng khó với người nước ngoài, và giấy tờ hành chính thường chậm.',
    culture:
      "Tính gia đình Bohemia pha một chút sân khấu: truyền thống cá chép Giáng sinh từng giữ con cá sống trong bồn tắm gia đình, hội hái nấm cuối tuần được tính điểm như môn thể thao, và văn hoá 'chata' (nhà nghỉ thôn quê) rỗng Prague vào các thứ Sáu. Nghệ thuật rối, hài hước phi lý và nhạc cổ điển ăn sâu vào hình ảnh tự thân của nền văn hoá. Tôn giáo hầu như không hiện diện — lịch làm việc thế tục triệt để.",
    people:
      'Lạnh lùng bề ngoài, khô ráo và dị ứng với cách bán hàng — chân thành được đo bằng việc bạn diễn ít đến mức nào. Small talk giữ ở mức tối thiểu, tình bạn bồi đắp chậm qua những bàn ăn chung và những chuyến đi bộ. Người Séc giữ một lời bình mang tính nhại lại chính đất nước mình; tham gia vào đó là nửa chặng đường trở thành người trong cuộc.',
    costOfLiving:
      'Prague đã trôi về phía giá phương Tây ở trung tâm, nhưng vé giao thông, tạp hóa và sống lấn một khu lân cận vẫn vừa túi. Tiền thuê là điểm nghẽn — lõi thành phố định giá theo du khách và thiếu hàng rao. Brno và các thành phố vùng rẻ hơn đáng kể so với thủ đô.',
    workday:
      "'Denní menu' là định chế của ngày làm: nhà hàng in thực đơn trưa cố định gồm canh cộng món chính, phục vụ 11:00–2:00, và các văn phòng rỗng người đúng giờ ấy. Giờ làm chạy 8:00–4:30 hay 9:00–5:00, tàu điện chở hết mọi người, và ở lại muộn không thuộc về văn hoá.",
    evening:
      "Một pivo ở pub đầu ngõ hay vườn bia ('letní zahrádka') sau giờ làm gần như nghĩa vụ công dân. Bữa tối thường là goulash với knedlíky (bánh bột hấp) hay miếng schnitzel, và buổi tối khép sớm theo tiêu chuẩn Nam Âu.",
    upsides: [
      'Gói giao thông cả năm của Prague phủ tàu điện, metro, xe buýt và cáp lên Petřín với giá rẻ hơn mức nhiều người châu Âu trả trong một tháng.',
      'Tàu hoá về Berlin, Vienna, Kraków và Budapest trong vài giờ — quốc gia đầu mối của Trung Âu.',
      'Hẻm núi đá cát của Bohemian Switzerland và rừng Šumava nằm trong tầm chuyến tàu cuối tuần từ thủ đô.',
    ],
    downsides: [
      'Tiếng Séc nổi tiếng khó với người nước ngoài, và giấy tờ hành chính thường chậm.',
      'Thị trường cho thuê Prague chặt và nặng phí môi giới; căn hộ tốt bay nhanh và giá trung tâm bám theo thương mại du lịch.',
      'Tiệm nhỏ và dịch vụ ngoài đô thị vẫn kỳ vọng tiền mặt nhiều hơn những gì người mới quen thẻ mong đợi.',
    ],
  },
  Denmark: {
    tagline:
      'Không khí ấm cúng theo tinh thần hygge, mạng lưới đường cao tốc dành cho xe đạp hàng đầu thế giới, thiết kế đặc trưng Đan Mạch và mức độ tin cậy xã hội rất cao.',
    realityCheck:
      'Gió lùa và bóng tối mùa đông, cạnh tranh nhà ở khốc liệt ở Copenhagen, và mức giá ăn ngoài đắt đỏ hằng ngày.',
    culture:
      "Văn hoá đồng thuận với một bức tường chặn sự tự mãn: 'Janteloven' — luật Jante, quy ước bất thành văn cấm tỏ ra hơn người — khiến việc khoe khoang tốn kém về mặt xã hội. Tháng 12 thuộc về 'julefrokost' — chuỗi tiệc trưa Giáng sinh với cá trích, rượu snaps và bài phát biểu — còn mùa hè nén cả năm xã giao vào sáu tuần ánh sáng. Cửa để mở, xe nôi đậu bên quán cà phê và xe đạp không khóa là cảnh bình thường chứ không phải giai thoại.",
    people:
      'Thân thiện trong khuôn khổ: người Đan Mạch dễ gặp nhưng khó kết bạn — vòng bạn thời thơ ấu và câu lạc bộ giữ nguyên cả đời, và lịch đã kín trước vài tuần. Sự thẳng thắn nhẹ nhàng nhưng thật; một câu không đến mà không có lớp bọc. Khi đã vào trong vòng, lòng chung thủy chạy hàng chục năm.',
    costOfLiving:
      'Phân khúc trên là thật: món chính nhà hàng, chuyến taxi và bất kỳ công việc dịch vụ nào đều đắt đến mức trừng phạt, và nhà ở Copenhagen cạnh tranh khốc liệt. Tạp hóa siêu thị chiết khấu vẫn trong giới hạn, và không ai cần ô tô — xe đạp cùng giao thông công hấp thụ phần lớn chuyến đi. Thuế đổi lại y tế, giữ trẻ và học hành không cần hoá đơn.',
    workday:
      "Luật định tuần 37 giờ và văn phòng tôn trọng điều đó — tại bàn từ 8:30, ra về trước 4:30. Bữa trưa là 'madpakke' mang theo hay bánh mì đen căng tin, phân cấp gần như vô hình, và nhiều đội nhóm khép tuần bằng bánh thứ Sáu.",
    evening:
      "Tối chạy theo 'foreningsliv' — đời sống câu lạc bộ của thể thao có tổ chức, hướng đạo và tình nguyện hấp thụ lịch của cha mẹ — hay hygge tại nhà. Mùa hè, các hồ bơi cảng ở Islands Brygge đầy những người bơi sau giờ làm.",
    upsides: [
      "'Flexicurity' — thuê dễ đi kèm lưới an toàn mạnh — khiến đổi việc và khởi nghiệp thật sự ít rối ren.",
      'Cầu Øresund đặt Malmö và miền nam Thuỵ Điển cách trung tâm Copenhagen khoảng ba mươi lăm phút tàu hoá.',
      'Ánh sáng mùa hè trôi qua mười giờ tối, và cả thành phố di cư xuống bờ nước, công viên và tiệc vườn cho tới khi nó kết thúc.',
    ],
    downsides: [
      'Gió lùa và bóng tối mùa đông, cạnh tranh nhà ở khốc liệt ở Copenhagen, và mức giá ăn ngoài đắt đỏ hằng ngày.',
      'Tình bạn tuổi trưởng thành là hàng đợi chậm: những vòng bạn bè từ trường học và câu lạc bộ suốt đời hiếm khi mở, và người mới có thể chờ nhiều năm cho một lời mời thật.',
      'Sở hữu ô tô bị đánh thuế tàn nhẫn — lệ phí đăng ký có thể nhân đôi hoặc nhân ba giá xe — giữ đất nước ưu tiên xe đạp bất kể bạn thích hay không.',
    ],
  },
  Estonia: {
    tagline:
      'Chính phủ tiên phong trong số hóa dịch vụ công, khu phố cổ Tallinn từ thời Trung cổ và những cánh rừng thông bạt ngàn bên bờ Baltic.',
    realityCheck:
      'Mùa đông tối dài, thị trường nhỏ xoay quanh Tallinn, và tiếng Estonia hay tiếng Nga cần cho một số thủ tục hành chính.',
    culture:
      "Quốc gia ca hát: các lễ hội 'Laulupidu' từng góp phần chấm dứt chế độ Xô viết vẫn lấp đầy nhà hát ngoài trời chuyên dụng bằng hàng chục nghìn giọng, và hát hợp xướng vẫn là sở thích bình thường chứ không hẹp. Truyền thống xông khói được UNESCO công nhận còn sống ở vùng đông nam, và các đầm lầy Soomaa cho những chuyến đi giày tuyết qua cảnh quan như thời tiền loài người. Hơn nửa đất nước là rừng, và người Estonia dùng nó liên tục.",
    people:
      'Nóng ấm theo kiểu lặng lẽ và dị ứng với lời thừa: người Estonia nói đúng ý mình, bỏ qua chuyện thời tiết, và xem sự im lặng trong trò chuyện là thoải mái chứ không gượng gạo. Tình bạn được chứng minh bằng hành động — một chuyến đi đầm lầy, một góc câu cá, một lời mời về lều gỗ. Người ngoài nào tôn trọng sự dè dặt sẽ thấy cánh cửa mở khá nhanh.',
    costOfLiving:
      'Tổng thể cao nhất trong ba nước Baltic, vẫn thấp hơn nhiều so với các nước Bắc Âu bên kia biển: thuê nhà và tạp hóa Tallinn cao hơn Riga và Vilnius, bù lại lương cao hơn. Rượu bị đánh thuế dứt khoát. Giải trí cuối tuần chủ yếu là rừng, đầm và bờ biển — thứ không tốn gì và định hình cảm giác thực tế của ngân sách.',
    workday:
      "Đời sống số không ma sát — nộp thuế, toa thuốc và giấy tờ chỉ vài phút — nhưng giờ văn phòng vẫn truyền thống: khoảng 9:00–6:00 với bữa trưa nóng đàng hoàng, thường là món 'päevapraad' của ngày. Cảnh công nghệ và khởi nghiệp Tallinn nghiêng về linh hoạt, làm từ xa và tiếng Anh.",
    evening:
      'Ánh sáng mùa hè giữ sân thượng cà phê đông tới nửa đêm; mùa đông lật đời sống vào trong nhà — sauna, tối bàn cờ và nấu ăn tại gia. Những người gan góc giữ nghi thức quanh năm của một cú bơi lạnh ở Pirita hay một hồ rừng, kế đến là sauna.',
    upsides: [
      'Chương trình e-Residency cho phép người ngoài cư trú vận hành một công ty cờ EU trên đường đua số của Estonia hoàn toàn trực tuyến.',
      'Phà Tallinn–Helsinki vượt biển trong khoảng hai giờ, đặt thủ đô Phần Lan vào tầm cuối tuần.',
      'Rừng ven biển và công viên trang viên của Lahemaa nằm dưới một giờ lái xe từ thủ đô.',
    ],
    downsides: [
      'Mùa đông tối dài, thị trường nhỏ xoay quanh Tallinn, và tiếng Estonia hay tiếng Nga cần cho một số thủ tục hành chính.',
      'Y tế chuyên sâu nghĩa là thư giới thiệu và chờ đợi; nơi điều trị tốt dồn về Tallinn và Tartu, và mọi thứ không khẩn cấp đều xếp hàng.',
      'Chủ nhật gần như câm lặng: cửa hàng đóng sớm, và ngoài hai thành phố lớn, lựa chọn cuối tuần co lại thành rừng và nhà.',
    ],
  },
  Finland: {
    tagline:
      'Quốc gia thường xuyên đứng đầu bảng xếp hạng hạnh phúc, văn hóa sauna đặc sắc, những cánh rừng phương Bắc nguyên sơ và nhịp sống thanh bình.',
    realityCheck:
      'Những mùa đông Bắc Âu dài và giá lạnh, giao tiếp hướng nội với small talk hiếm hoi, và thuế rượu cao.',
    culture:
      "'Sisu' — từ không dịch nổi cho sự bền gan nghiến răng — là tự định nghĩa quốc gia. Lịch năm chứng minh điều đó: hè chí được trải qua ở 'mökki' (lều ven hồ) với bơi, lửa trại và muỗi, còn tháng 12 chạy bằng nến và chuỗi tiệc 'pikkujoulu'. Tango — trong mọi thứ nhập khẩu — lại là niềm đam mê Phần Lan thật sự với lễ hội mùa hè riêng, và cà phê được uống ở mức bình quân đầu người không nước nào sánh.",
    people:
      'Sức ấm đến trong hành động chứ không phải lời — lời mời về lều, góc câu cá được chỉ cho, hoặc rót thêm ly không cần hỏi. Ngưỡng vào tình bạn Phần Lan cao, và lòng chung thủy phía sau nó hiếm hoi và vĩnh viễn. Sự một mình nơi công cộng được tôn trọng như một quyền lợi, không bị xem như triệu chứng.',
    costOfLiving:
      'Helsinki chạy phân khúc trên cho ăn uống và dịch vụ, dù tiền thuê vẫn dưới Stockholm hay Copenhagen, và giá nhả càng lên bắc càng nhẹ. Chợ đồ cũ là định chế thật chứ không phải văn hoá ngách. Phần lớn giải trí cuối tuần — hồ, rừng, lều — không tốn một xu nào.',
    workday:
      'Giờ làm bắt đầu sớm và khép sớm — chuẩn khoảng 7,5 giờ, thường 8:00–4:00 — và bữa trưa căng tin được trợ giá tại công trường là báu vật quốc gia thầm lặng: bữa nóng ba món vài euro. Đội nhóm phẳng, small talk tối thiểu, và các cuộc họp ngắn.',
    evening:
      "Sauna buổi tối là nghi thức gần như mỗi ngày — sauna tại nhà hay bể bơi địa phương — cùng chiếc 'saunamakkara' nướng và ly bia sau làn hơi nước. Mùa hè thêm tắm hồ dưới ánh sáng vô tận; mùa đông thêm nến, ghế sofa và đi ngủ sớm.",
    upsides: [
      "'Jokamiehenoikeus' — quyền của mọi người — cho phép bạn cắm trại, đi bộ và hái lượm trên gần như toàn bộ đất tư nhân trong giới hạn hợp lý.",
      'Không khí Phần Lan được các nghiên cứu quốc tế lặp đi lặp lại xếp vào nhóm sạch nhất từng đo được.',
      'Nghỉ hè theo luật chạy dài, và tháng 7 cho thấy điều đó — văn phòng thưa người nhiều tuần liền mà không ai xin lỗi.',
    ],
    downsides: [
      'Những mùa đông Bắc Âu dài và giá lạnh, giao tiếp hướng nội với small talk hiếm hoi, và thuế rượu cao.',
      'Nghề nghiệp ngoài ngành công nghệ quốc tế thường chạy bằng tiếng Phần Lan — học ngôn ngữ không phải lựa chọn cho ván dài.',
      'Ngoài Helsinki bản đồ rỗng: khoảng cách dài, dịch vụ mỏng, và mọi thứ chuyên sâu có thể nghĩa là một chuyến đi về phía nam.',
    ],
  },
  Hungary: {
    tagline:
      'Văn hóa quán cà phê lâu đời và sang trọng ở Budapest, các nhà tắm khoáng nóng và vùng trồng nho làm vang dọc thung lũng sông với chi phí thuộc hàng thấp nhất EU.',
    realityCheck:
      'Một số quyền tự do dân sự và tự do báo chí bị chính sách chính phủ làm nguội lạnh; muốn xử lý giấy tờ thì tiếng Hungary là bắt buộc.',
    culture:
      "Tiếng Hungary đứng hoàn toàn riêng lẻ — không họ hàng với bất cứ thứ gì quanh vùng — và chính điều đó nuôi một văn hóa chơi chữ, thuộc thơ làu làu và cãi nhau cho vui như một môn giải trí. Rượu 'pálinka' (brandy trái cây) cai quản các ly chúc, gulyás là món đồ ăn nhà chứ không phải bẫy du khách, và các đội múa dân gian vẫn tồn tại như những thiết chế cộng đồng thật sự. Bản tính dân tộc nghiêng về kiểu hài đen; than thở là một nghệ thuật đối thoại được thực hành với niềm tự hào.",
    people:
      'Nói nhanh, hay cãi, và hiếu khách theo kiểu xưa — khách đến là được mời ăn liên tục, và một lời mời ăn tối nghĩa là cả buổi chứ không phải mấy phút. Sự ấm áp luôn đi kèm một lớp mỉa mai. Bi quan là phương ngữ chung chứ không phải một tâm trạng, còn niềm tin một khi đã thiết lập thì sâu và cá nhân đến mức hiếm thấy.',
    costOfLiving:
      'Trung Âu kiểu giá đáng đồng tiền: đi chợ đầu mối, xe transit và phần lớn dịch vụ rẻ hơn Viên bên kia biên giới chỉ một giờ lái xe rất nhiều. Giá thuê ở Budapest leo theo nhu cầu nhưng vẫn thấp hơn Tây Âu, còn các tỉnh thì rẻ đến chóng mặt. Đồng forint lên xuống khiến điện tử nhập khẩu và ô tô trở nên đắt so với lương địa phương.',
    workday:
      "Văn phòng Budapest làm việc 9:00–5:00, và buổi trưa thuộc về 'napi menü' — suất trưa ghi bảng gồm súp và một món chính, thứ giữ cho các nhà hàng thành phố sống tiếp qua giờ trưa. Khu vực nhà nước đông người và hình thức; các văn phòng startup và tech của thủ đô chạy lỏng hơn, dùng tiếng Anh trước.",
    evening:
      'Ruin bar là đặc sản Budapest — sân trong vẽ graffiti của Szimpla Kert kéo cả người địa phương lẫn khách du lịch — nhưng nhiều tối khác giản dị hơn: một chiếc lángos, bữa cơm nhà, rồi dạo bộ dọc sông Danube. Tháng 12 thêm rượu vang nóng ở các chợ Giáng sinh.',
    upsides: [
      'Các thị trấn biển hồ Balaton và đồi vườn nho cách thủ đô một chuyến tàu dễ chịu, vừa đủ cho những cuối tuần hè.',
      'Vé nhà hát opera và hòa nhạc chỉ bằng một phần nhỏ so với bất kỳ thủ đô Tây Âu nào — nghe nhạc giữa tuần là thói quen bình thường.',
      'Khúc quanh Danube — những mảng đường lên thành Visegrád và các con hẻm nghệ sĩ Szentendre — biến một thứ Bảy rảnh thành một buổi chơi đàng hoàng.',
    ],
    downsides: [
      'Một số quyền tự do dân sự và tự do báo chí bị chính sách chính phủ làm nguội lạnh; muốn xử lý giấy tờ thì tiếng Hungary là bắt buộc.',
      'Y tế công lập thiếu kinh phí — xếp hàng chờ dài khiến hầu hết người đi làm phải mua thêm bảo hiểm tư nhân.',
      'Đến mùa đông, lớp sương nghịch đảo đọng trên bát sông Budapest nhiều ngày liền; chất lượng không khí chậm hơn các thủ đô phương Tây.',
    ],
  },
  Iceland: {
    tagline:
      'Những suối nước nóng địa nhiệt, hiện tượng mặt trời lúc nửa đêm, bãi biển cát đen và cảnh quan núi lửa kỳ vĩ như ngoài hành tinh.',
    realityCheck:
      'Chi phí ăn uống, đi chợ và ăn ngoài thuộc hàng đắt nhất hành tinh, thời tiết gió bão khó đoán, và không có ô tô gần như không sống được.',
    culture:
      "Lịch năm ở đây viết bằng ánh sáng: hè kéo dài buổi tối đến khi nó tan biến, còn tháng 12 co lại còn vài giờ xám ngọc trai. Tiếng Iceland thích tạo từ mới thay vì vay mượn — 'sími' nghĩa là điện thoại — và tiệc 'þorrablót' giữa đông tái hiện các món lên men thời Viking với vẻ tận hưởng không hề giả tạo. Xã hội nhỏ đến mức ai cũng cách nhau hai người quen, và nó sống đúng như vậy.",
    people:
      'Thẳng đến mức thô, thân mật đến mức gọi tên đệm cho tất cả — từ thủ tướng trở xuống ai cũng được xưng tên riêng. Trong lần làm quen, thứ bậc gần như vô hình, và cuộc nói chuyện bắt đầu ngay từ giữa vấn đề chứ không phải chuyện thời tiết. Sự hào phóng mang tính thực dụng hơn là nghi lễ.',
    costOfLiving:
      'Mọi thứ nhập khẩu đều đeo theo cước vận chuyển, nên giỏ đi chợ làm người mới sốc — chuỗi giảm giá Bónus là thân hữu số một của ngân sách, còn sưởi địa nhiệt giữ hóa đơn tiện ích thành những bất ngờ hiếm hoi dễ chịu. Nấu ăn ở nhà là chiến lược sinh tồn quốc gia; nhà hàng là sự kiện theo thiết kế. Lương được lên tương ứng, giúp người bản địa nhiều hơn du khách.',
    workday:
      'Một công việc bình thường là 8:00–5:00 hoặc ít hơn — thử nghiệm tuần bốn ngày của thủ đô từng làm cả thế giới bàn tán — và phép năm được nghỉ thật. Trung tâm sinh hoạt sau giờ làm là bể bơi khu phố: ngâm bể nóng và tám chuyện không vội vàng thắng mọi văn hóa quán bar ở đây.',
    evening:
      "Buổi tối xoay quanh các bể nóng của hồ bơi, bữa cơm gia đình, và một công chúng đi xem phim say mê khác thường. Ánh sáng mùa hè cho phép dạo bộ lúc nửa đêm và bắt trận golf muộn; mùa đông thì đọc sách dưới ánh nến trong 'jólabókaflóð' — cơn lũ sách Giáng sinh.",
    upsides: [
      'Sưởi district bằng địa nhiệt khiến hóa đơn tiện ích mùa đông chỉ bằng một phần nhỏ so với những gì vĩ tuyến này hàm ý.',
      'Vành đai Ring Road lặp vòng quanh núi lửa, sông băng và thác nước thành một lộ trình ô tô trọn vòng mà dân bản địa đi trong những dịp cuối tuần dài.',
      'Tiếng Anh gần như phổ thông khiến đi làm và giao tiếp xã hội mở ra ngay từ ngày đầu tiên.',
    ],
    downsides: [
      'Chi phí ăn uống, đi chợ và ăn ngoài thuộc hàng đắt nhất hành tinh, thời tiết gió bão khó đoán, và không có ô tô gần như không sống được.',
      'Xã hội nhỏ đến mức không có chuyện ẩn danh — chủ nhà, sếp và nha sĩ của bạn ở chung một group chat, và ai cũng biết chuyện của ai.',
      'Mọi thứ đều phải đặt trước: nhà thuê, bàn ăn và chuyến đi cần vài tháng chuẩn bị, còn mùa hè cao điểm khiến kể cả việc vặt ngoài phố cũng lách khó.',
    ],
  },
  Ireland: {
    tagline:
      'Văn hóa vui chơi, chuyện trò rôm rả được gọi là craic, sự hiếu khách chân thành, những vách đá xanh hùng vĩ và ngành công nghệ phát triển mạnh.',
    realityCheck:
      'Khủng hoảng nhà ở nghiêm trọng tại Dublin và Cork với giá thuê cực đắt, cộng thêm mưa phùn dai dẳng và trời âm u triền miên.',
    culture:
      'Trò chuyện là nghề quốc gia — thời tiết làm câu mở đầu, thể thao là câu thứ hai, đến câu thứ ba thì không còn chủ đề cấm — và lịch năm thuộc về các thiết chế cộng đồng: câu lạc bộ GAA điều hành lớp huấn luyện thiếu niên, vòng xổ số, và một nửa máy móc xã giao của giáo xứ bằng công sức tình nguyện. Kỳ thi Leaving Cert biến mùa thi thành quốc kịch có phát trên đài phát thanh. Mùa hè ngập các lễ hội địa phương, mỗi thị trấn đều tin lễ hội của mình mới là thật.',
    people:
      "Sự ấm áp đến trong năm phút đầu — tán gẫu ở đây là thật lòng, và người lạ cũng châm ngón chuyện ở trạm xe buýt ngay lập tức không hề ngượng. 'Slagging' (trêu chọc tình cảm) là phương ngữ của tình bạn: nếu người địa phương trêu bạn, nghĩa là bạn đang được chào mừng. Thân tình dễ nhưng chưa tự động mở được vòng tròn thân cận; tuy nhiên nó khiến sự chờ đợi dễ chịu.",
    costOfLiving:
      'Đi chợ, xăng và ly bia đắt nhưng vẫn trong tầm thường; nhà ở mới là ngoại lệ bẻ cong mọi ngân sách — Dublin đuổi cả những mức lương tử tế ra khỏi khu phố nơi họ làm việc. Giá cả dịu nhanh chóng ngoài thủ đô. Một hóa đơn sưởi trong ngôi nhà quê cũ có thể làm người mới đến mùa đông giật mình.',
    workday:
      "Các văn phòng tech và tài chính Dublin giữ tuần hybrid 9:00–5:30, nhưng nhiều cuộc họp mà làm một email thì hơn, và vòng trà là thiêng liêng — đến lượt mà bỏ sẽ bị để ý. Ngoài thủ đô, 'carvery lunch' (bữa nướng trong quán rượu) vẫn neo định ngày thứ Sáu.",
    evening:
      "Quán rượu là phòng khách mở rộng: một buổi nhạc trad có thể nổ ra bất kể tối nào, căn 'snug' nhỏ kín các khách quen, và thứ Năm thường diễn vai thứ Sáu. Cuối tuần xoay quanh các trận GAA — hurling và bóng đá Gaelic — nơi câu lạc bộ là tim mạch xã hội của thị trấn.",
    upsides: [
      'Quốc gia duy nhất trong EU dùng tiếng Anh làm ngôn ngữ đời thường — hậu Brexit, đó là bến đỗ tự nhiên cho người muốn tiếng Anh làm thứ tiếng đầu.',
      'Hệ thống câu lạc bộ GAA trao người mới một cộng đồng tức thì — huấn luyện, tình nguyện và trại hè gom cả gia đình mới vào chỉ trong vài tuần.',
      'Những cuối tuần dọc Wild Atlantic Way đưa biển lướt ván, thị trấn cảng và các buổi nhạc nhỏ vào tầm một buổi lái thứ Bảy từ các thành phố lớn.',
    ],
    downsides: [
      'Khủng hoảng nhà ở nghiêm trọng tại Dublin và Cork với giá thuê cực đắt, cộng thêm mưa phùn dai dẳng và trời âm u triền miên.',
      'Y tế công lập chạy bằng danh sách chờ — một giấy giới thiệu chuyên khoa nghĩa là vài tháng, và bảo hiểm tư nhân gần như bắt buộc với ai đang đi làm.',
      'Ngoài Dublin, bản đồ giao thông công cộng mỏng đi thấy rõ; sống ở quê là trọn gói với một chiếc ô tô và những quãng đường dài.',
    ],
  },
  Kosovo: {
    tagline:
      'Quốc gia trẻ nhất châu Âu, với không khí quán cà phê trẻ trung ở Pristina, những thị trấn miền núi mang dấu ấn Ottoman và các hẻm núi hoang sơ.',
    realityCheck:
      'Việc được công nhận một phần gây rắc rối cho một số hộ chiếu, thị thực và chuyến bay; điện và bộ máy hành chính vẫn thất thường.',
    culture:
      "Dân số trẻ nhất châu Âu với cách biệt rất xa — tuổi trung vị chỉ cỡ ba mươi — và năng lượng ấy nghe được ngay trên đường Pristina. Gia đình là hệ điều hành, và mùa hè kiều bào về quê biến các con đường thành dàn xe biển Đức, biển Thụy Sĩ, nhân đôi dân số nhiều thị trấn. 'Fli', lớp bánh nướng nhiều tầng trong hàng giờ dưới tro, trụ cột của các ngày lễ; sự hào phóng quanh bàn ăn vừa thi đua vừa chân thành.",
    people:
      'Trẻ, thân mật, và thành thạo các thứ tiếng của nơi khác — tiếng Anh khá phổ biến trong nhóm dưới bốn mươi, và hiếu khách là điều người ta mang theo niềm tự hào thật. Khách được cho ăn vượt mức thoải mái, và giới thiệu chuyển qua mạng lưới gia đình rất nhanh. Dấu ấn kiều bào khiến nhiều người sở hữu song song hai vốn văn hóa.',
    costOfLiving:
      'Một trong những mặt bằng giá thấp nhất châu Âu: tiền thuê, bữa ăn ngoài và tối đi chơi chỉ bằng một phần nhỏ so với các nước láng giềng, và một khoản thu nhập khiêm tốn kiểu phương Tây sống rất sung. Hàng nhập khẩu cộng thêm phần chênh, còn lương thì thuộc nhóm thấp nhất lục địa. Đồng euro là tiền dùng hằng ngày, nên giá cả vẫn dễ đọc.',
    workday:
      "Toàn bộ thành phố chạy bằng espresso: ngày ở Pristina bắt đầu bằng ly 'makjato' trên đại lộ Nënë Tereza, và tách cà phê đầu tiên kiêm luôn buổi họp vạch kế hoạch. Văn phòng giữ giờ 9:00–5:00 hơn ít hơn, được định hình bởi khu vực công lớn, các tổ chức quốc tế và doanh nghiệp gia đình.",
    evening:
      'Những tối ấm áp, cả thành phố ra đường — đại lộ korzo rì rầm kem và bàn cà phê đến nửa đêm. Mùa hè thuộc về mùa cưới, với tiệc tùng mấy đêm một tuần; mùa đông dời cuộc tụ họp về nhà, quanh tách cà phê và baklava.',
    upsides: [
      'Hẻm núi Rugova trên Peja mở ra các đường leo núi, via ferrata và điểm tắm suối trong vòng một giờ từ thủ đô.',
      'Một tối đi chơi rẻ đến mức cả lịch xã giao chạy bằng lương địa phương mà chẳng nặng vai.',
      'Độ tuổi trung vị thuộc hàng thấp nhất châu Âu giữ nhịp cả nước luôn bồn chồn — quán mới, lễ hội mới và các dự án nhỏ mở liên tục.',
    ],
    downsides: [
      'Việc được công nhận một phần gây rắc rối cho một số hộ chiếu, thị thực và chuyến bay; điện và bộ máy hành chính vẫn thất thường.',
      'Muốn ra khỏi khu vực thường nghĩa là phải vòng qua các thủ đô lân bang — chuyến bay thẳng và các kết nối rất thưa.',
      'Mùa đông, không khí Pristina đặc lại khi trời lạnh đọng và lò sưởi gia đình đồng loạt lên khói.',
    ],
  },
  Latvia: {
    tagline:
      'Những bãi biển Baltic với cát vàng ánh hổ phách, kiến trúc Art Nouveau ở Riga và những miền quê yên tĩnh thoang thoảng hương thông, nơi nhịp sống chậm rãi.',
    realityCheck:
      'Mùa đông dài và tối, thị trường lao động dồn về Riga; biết tiếng Latvia hay tiếng Nga giúp nhiều khi cần dịch vụ.',
    culture:
      "Bài hát là xương sống quốc gia: Lễ hội Ca vũ diễn mỗi năm năm lần đổ đầy một amphitheater ven sông bằng hàng chục nghìn người trong quốc phục, và kho dân ca 'dainas' — những tứ tuyệt bốn câu — là di sản quốc gia. Phong tục đông chí có trước Cơ Đốc giáo của đất nước này một cách thoải mái; các ký hiệu cổ trang trí từ găng tay đến tiền giấy. 'Riga Black Balsam', rượu thảo mộc vị đắng, luôn xuất hiện ở phần chọc ghẹo của các lời chúc rượu.",
    people:
      'Cân từng câu, kiệm lời và chuẩn xác — người Latvia chỉ nói khi có điều cần nói, và coi việc làm quen là chuyện nghiêm túc. Sự dè dặt kiểu Baltic tan chảy theo mùa chứ không theo số lần gặp; một lời mời vào bàn ăn gia đình mới là mốc thật sự. Hài khô chớm xuất hiện khi lòng tin đã ổn định.',
    costOfLiving:
      'Tiền thuê và đi chợ thấp hơn Tallinn, còn phần còn lại của đất nước rẻ hơn thủ đô rõ rệt. Hàng nhập khẩu và ăn ngoài nghiêng về mặt bằng giá gần phương Tây. Nền kinh tế cuối tuần của nông thôn chạy trên các nông trại của bạn bè, nên giải trí gần như miễn phí.',
    workday:
      "Riga giữ giờ 8:00 hoặc 9:00–5:00 kỷ luật, với bữa trưa nóng ra trò — 'dienas piedāvājums' tức suất ăn trong ngày — vào giữa trưa. Thị trường việc làm dồn vào các văn phòng ngân hàng, logistics và IT của thủ đô, và các nhóm tech làm từ xa ngày càng phổ biến.",
    evening:
      'Buổi tối nhàn nhạt: đi bộ qua công viên Bastejkalns hoặc dọc sông Daugava, một ly bia trong quán hầm khu phố cổ, rồi về nhà ăn tối. Trung hè (Jāņi) là ngoại lệ lớn nhất — cả nước dời về quê cho đống lửa, phô mai hạt thì là, và một đêm không ngủ.',
    upsides: [
      'Khu nghỉ dưỡng bãi cát trắng Jūrmala cách trung tâm Riga nửa giờ tàu — tắm Baltic trước bữa tối là lựa chọn thật, không phải mơ.',
      'Năm kho Zeppelin cải tạo của Chợ Trung tâm vận hành một trong những chợ thực phẩm ngày thường hay nhất châu Âu, với giá địa phương.',
      'Nửa đất nước là rừng và bờ biển, đều công khai, gần như trống trải, và hiếm khi xa hơn một giờ lái.',
    ],
    downsides: [
      'Mùa đông dài và tối, thị trường lao động dồn về Riga; biết tiếng Latvia hay tiếng Nga giúp nhiều khi cần dịch vụ.',
      'Nông thôn đang rỗng dần — làng mạc mất người trẻ về Riga và về việc làm ở nước ngoài, để lại dịch vụ ngày càng mỏng.',
      'Tàu và xe liên tỉnh thưa thớt, nên sống ngoài thủ đô âm thầm mặc định là có ô tô.',
    ],
  },
  Liechtenstein: {
    tagline:
      'Công quốc giàu có giữa dãy Alps, nổi bật với những lâu đài, ngành ngân hàng và các cung đường đi bộ giữa Thụy Sĩ và Áo.',
    realityCheck:
      'Nhà ở và giấy phép cư trú đều khan hiếm, và nhiều nhu cầu thiết thực phải tràn sang Áo hoặc Thụy Sĩ.',
    culture:
      "Công quốc này vận hành như một công ty gia đình: lâu đài của thân vương nhìn Vaduz từ sườn đồi, cứ khoảng bảy dân thì có một công ty đăng ký, và sự giàu có của nhà nước nuôi một sự bình thản được cắt tỉa kỹ. 'Käsknöpfle' — bánh Knöpfle phô mai nướng dưới lớp hành phi — là món an ủi quốc dân. Tiếng Đức là ngôn ngữ, franc Thụy Sĩ là tiền tệ, và cả đất nước chạy qua chỉ trong chừng nửa giờ ô tô.",
    people:
      'Kín đáo, đúng giờ, và tử tế một cách lặng lẽ — chào hỏi trang trọng, danh tiếng là chuyện cả xóm, và ai cũng biết họ của ai. Người mới được đón tiếp lịch sự và tiêu hóa chậm. Một phần ba lực lượng lao động đến hằng ngày từ các nước láng giềng, nên tấm thảm xã hội không kín đáo như thoạt nhìn.',
    costOfLiving:
      'Giá franc Thụy Sĩ đi kèm lương cấp Thụy Sĩ cho dân bản địa: đi chợ, ăn uống và dịch vụ ngang mặt bằng Zurich, dịu bớt nhờ chuyến siêu thị qua biên giới. Ăn ngoài đắt đến mức bếp nhà là chủ đạo. Con số này cân được nếu bạn có việc làm; tự nuôi mình thì tàn nhẫn.',
    workday:
      'Một phần rất lớn lực lượng lao động vượt biên giới vào hằng ngày từ Áo và Thụy Sĩ — từ dân ngân hàng đến kỹ sư Hilti — cho một ngày 8:00–5:00 đúng giờ tại Vaduz hay Schaan. Công quốc sống bằng tài chính và chế tạo chính xác, nói tiếng Đức, với sự trang trọng cấp Thụy Sĩ.',
    evening:
      'Cả nước về cơ bản chấm công lúc 6 giờ chiều: các làng lặng đến 9 giờ tối, và buổi tối nghĩa là bữa cơm gia đình, leo đồi mùa hè trên cao nguyên Rhine, và fondue mùa đông. Một buổi thử rượu tại hầm rượu Hofkellerei của thân vương là mức hoang dã tối đa của một tối chơi.',
    upsides: [
      'Đường dắt bộ Alp bắt đầu ngay mép làng, và mạng lưới của cả công quốc đi bộ được từ đáy thung lũng Rhine.',
      'Tội phạm gần như không tồn tại, và trẻ con tự đi bộ đến trường qua các ngôi làng mà ai cũng nhận mặt được.',
      'Lương ngang mặt bằng Thụy Sĩ trong khi quãng đi làm và lịch năm chạy theo quy mô ngôi làng.',
    ],
    downsides: [
      'Nhà ở và giấy phép cư trú đều khan hiếm, và nhiều nhu cầu thiết thực phải tràn sang Áo hoặc Thụy Sĩ.',
      'Không có sân bay riêng — Zurich là cửa ngõ gần nhất — và lịch văn hóa mỏng đến mức tối kiểu đại thành phải qua biên giới mới có.',
      'Mùa đông, sương mù trùm thung lũng Rhine nhiều tuần liền, làm mờ thứ ánh sáng Alp mà ai cũng đến để xem.',
    ],
  },
  Lithuania: {
    tagline:
      'Kiến trúc Baroque ở Vilnius, ngành công nghệ tài chính (fintech) phát triển nhanh và những vùng hồ xen rừng rộng lớn, đủ để dành trọn những ngày cuối tuần khám phá.',
    realityCheck:
      'Đông lạnh và tối kéo dài, nông thôn co rút; dịch vụ và việc làm tụ về Vilnius và Kaunas.',
    culture:
      "Bóng rổ là tôn giáo chung — những tối Euroleague tại Kaunas đổ đầy nhà thi đấu Zalgiris như một nhà thờ — và bàn tiệc đêm Giáng sinh gánh lễ 'Kūčios' mười hai món nghiêm ngặt. Món 'šaltibarščiai' hồng lạnh (súp củ dền) là chữ ký mùa hè, còn cuối tuần hồ vườn là giải trí mặc định. Đống lửa giữa hè và mùa săn nấm mùa thu điều hành lịch của các gia đình.",
    people:
      'Kiệm lời nơi công cộng, phơi phới trên bàn ăn: người Lithuania cần vài lần gặp để tan chảy, rồi trao lại một lòng trung thành tính theo thập kỷ. Sự thẳng thắn đến không kèm đệm, và than về thời tiết là nghi lễ kết thân. Hiếu khách thể hiện qua thức ăn — để ai đó rời bàn Lithuania mà đói là thất bại của chủ nhà, chưa bao giờ của khách.',
    costOfLiving:
      'Giá Vilnius leo theo những năm bùng nổ — trung tâm giờ mang mặt bằng thủ đô thật sự — nhưng đi chợ, đi lại và các tỉnh vẫn khiêm tốn, và một bữa trưa nóng ở căng tin khu phố vẫn rẻ vô kể. Các thành phố vùng chạy rẻ hơn thủ đô nhiều. Với một thu nhập trung bình, giá trị ở đây thuộc hàng mạnh nhất châu Âu.',
    workday:
      "Vilnius giữ giờ 8:30–5:30, với fintech là động cơ tăng trưởng — các văn phòng startup của thủ đô chạy linh hoạt, tiếng Anh trước. Bữa trưa là suất 'dienos pietūs', rẻ đến mức nấu ăn giữa trưa thành điều không bắt buộc, còn khu vực nhà nước giữ nhịp nghiêm ngặt hơn.",
    evening:
      'Tối hè là bia và ban công — dạo bờ sông qua phố cổ, nướng ngói ở các mảnh vườn canh tác — trong khi đông tối gọi cepelinai (bánh khoai) và sauna. Thứ Sáu thường khép lại bằng bữa tối dài với ông bà.',
    upsides: [
      'Bề dune của Curonian Spit — dải UNESCO phải đi phà đến — tạo nên một cuối tuần hè phi thường.',
      'Vilnius đứng trong nhóm thủ đô xanh nhất châu Âu, với công viên giữa phố và rừng ngay ven mép.',
      'Hồ và chỗ tắm điểm khắp thôn quê gần đến mức một trận tắm tối là chuyện thường ngày, không phải chuyến đi.',
    ],
    downsides: [
      'Đông lạnh và tối kéo dài, nông thôn co rút; dịch vụ và việc làm tụ về Vilnius và Kaunas.',
      'Giá thuê Vilnius leo nhanh theo những năm tăng trưởng — chênh lệch giữa thủ đô và thôn quê rộng thêm mỗi năm.',
      'Hàng nhập khẩu, điện tử và xăng đeo mác giá phương Tây trong khi lương thì rõ ràng chưa phương Tây.',
    ],
  },
  Luxembourg: {
    tagline:
      'Thủ đô đa ngôn ngữ với ngành tài chính phát triển, nép mình giữa những thung lũng xanh và lâu đài cổ; phương tiện giao thông công cộng miễn phí trên toàn quốc.',
    realityCheck:
      'Nhà ở khan hiếm và đắt, còn phần lớn người lao động sang công qua biên giới Pháp, Bỉ hoặc Đức.',
    culture:
      "Thực chất là một thủ đô được làng lâu đài vây quanh, nhưng lịch của Đại công quốc vẫn chừa chỗ cho 'Schueberfouer' — hội chợ khổng lồ chạy từ năm 1340, mỗi mùa hè chiếm cánh đồng Glacis suốt ba tuần. Ba ngôn ngữ hành chính chia nhau phần giấy tờ, và bản sắc quốc gia chạy lặng lẽ tự tin dưới lớp kính ngân hàng. Bữa trưa gia đình Chủ nhật trong vườn làng giữ phần lớn xã hội này không rã.",
    people:
      'Lịch sự, quốc tế, và dè dặt — tỷ lệ dân sinh nước ngoài thuộc hàng cao nhất châu Âu khiến việc là người mới trở thành bình thường chứ không hiếm. Tình bạn hình thành qua công việc, câu lạc bộ và con cái nhiều hơn qua ngẫu nhiên. Tiếng Luxembourgish, ngôn ngữ quốc gia, là cánh cửa của người trong; chỉ vài câu cũng mở được sự ấm áp thật.',
    costOfLiving:
      'Lương thuộc nhóm cao nhất EU, và giá thì cạnh tranh lại: nhà ở trung tâm và ăn ngoài chạy top đầu, đi chợ bớt, còn chiến lược dân bản địa kinh điển là chạy siêu thị sang Pháp hoặc Đức. Xăng rẻ đến mức hàng xóm đổ đầy tại đây. Phép tính này cân được nhờ sàn lương cao.',
    workday:
      'Ba ngôn ngữ theo mặc định — tiếng Pháp cho văn bản, Luxembourgish trong hành lang, tiếng Anh trong tech — với giờ 8:00–5:30 và một giờ nghỉ trưa ra trò. Ngân hàng, quỹ và các cơ quan EU định nhịp ngày, và tàu miễn phí toàn quốc biến đoạn đi làm thành phần dễ chịu nhất.',
    evening:
      'Ly đồ uống sau giờ làm đổ đầy các bãi ven sông khu Grund bên dưới phố cổ, nhưng phần đông lái xe về nhà làng ăn tối. Cuối tuần thuộc về những chuyến đi bộ gia đình qua mê cung đá Mullerthal và picnic bên các thung lũng chấm lâu đài.',
    upsides: [
      'Các cơ quan EU, quỹ đầu tư và một ngành tài chính dày khiến thị trường việc làm sâu rộng cho cả người nói tiếng Anh, Pháp lẫn Đức.',
      'Địa lý cuối tuần trải ba nước — vườn nho Moselle, vùng Ardennes, và các thị trấn ven sông Đức trong vòng một giờ.',
      'An ninh vượt trội cho một thủ đô tài chính — tội phạm bạo lực hiếm và phố vẫn êm đến khuya.',
    ],
    downsides: [
      'Nhà ở khan hiếm và đắt, còn phần lớn người lao động sang công qua biên giới Pháp, Bỉ hoặc Đức.',
      'Lịch văn hóa yên tĩnh so với đẳng cấp tài sản trên màn trình diễn — cảnh đoàn của một thị trấn tầm trung với giá thủ đô.',
      'Thiếu tiếng Pháp, Đức hay Luxembourgish, đời sống chuyên môn dừng ngay rìa bong bóng các công ty quốc tế.',
    ],
  },
  Malta: {
    tagline:
      'Quần đảo Địa Trung Hải sử dụng tiếng Anh rộng rãi, nổi bật với mùa lễ hội làng festa, các điểm lặn biển và cộng đồng người nước ngoài sinh sống đông đảo.',
    realityCheck:
      'Một trong những đảo dày đặc nhất châu Âu: mùa hè chật ních, nhà ở khan hiếm, và tiếng ồn mùa xây dựng.',
    culture:
      'Một quần đảo Công giáo nơi đời làng vẫn xoay quanh giáo xứ — lịch năm, trường học và nhịp Chủ nhật đều khúm núm theo — và tiếng Malta, ngôn ngữ Semitic duy nhất của châu Âu, viết gốc Ả Rập bằng chữ Latinh bên trên đổ thêm một lớp Ý. Quần đảo nhỏ đến biển cách mọi nơi vài phút, và điều đó định hình kế hoạch cuối tuần, bất động sản lẫn tính tình cùng lúc. Biển hiệu tiếng Anh phủ lên toàn bộ.',
    people:
      'Rôm rả, ấm, và to tiếng theo nghĩa trìu mến — câu chuyện bắt đầu giữa chừng câu dở, hàng xóm biết chuyện nhà bạn, và hiếu khách nghĩa là cho khách ăn theo phản xạ. Tiếng Anh giúp nhập hội dễ dàng ngay từ ngày đầu. Mạng lưới gia đình chạy cả thế giới thực dụng; vấn đề nào cũng có một người anh họ đứng sau.',
    costOfLiving:
      'Kinh tế đảo: đi chợ chạy cao hơn lục địa, và tiền thuê Sliema đến St Julian’s leo dữ dội theo nhu cầu làm từ xa. Thợ bánh khu phố và đồ ăn địa phương vẫn rẻ; thứ gì nhập khẩu hay giáp mặt biển thì được định giá tương ứng. Mùa điều hòa cộng thêm một dòng điện mùa hè vào hóa đơn.',
    workday:
      'Công việc chạy bằng tiếng Anh — các công ty iGaming, tài chính và du lịch định nhịp — với giờ 8:30–5:00 hơn ít hơn và một quãng nghỉ giữa buổi pastizzi với trà mà không ai hỏi vì sao. Đi làm ngắn theo chuẩn châu Âu, dù một hòn đảo dày thế này vẫn khiến nó chậm.',
    evening:
      'Mùa hè thuộc về các festa — lễ giáo xứ với pháo hoa và ban kèn đồng lật ngược cả kế hoạch tối thường ngày — cộng thêm dạo bờ biển Sliema và tắm từ các mỏm đá. Bữa tối nghi thức là fenkata, hầm thỏ với rượu vang, ăn chậm rãi trên bàn nông trại.',
    upsides: [
      'Tiếng Anh là ngôn ngữ chính thức — tòa án, bệnh viện và chính phủ chạy bằng nó như ngôn ngữ mẹ đẻ.',
      'Mùa tắm kéo dài từ tháng 4 vào tháng 11, và các bãi đá nằm trong tầm đi bộ từ phần lớn thị trấn.',
      'Cả nước gói gọn trong nửa giờ lái — kể cả sân bay, vách đá và bãi biển.',
    ],
    downsides: [
      'Một trong những đảo dày đặc nhất châu Âu: mùa hè chật ních, nhà ở khan hiếm, và tiếng ồn mùa xây dựng.',
      'Mật độ ô tô thuộc nhóm cao nhất châu Âu trên các con đường sinh ra cho một thế kỷ chậm hơn — tắc nghẽn là cấu trúc, không phải giờ cao điểm.',
      'Sốt đảo là thật ở kích thước này: một kỳ nghỉ giải tỏa thật sự cần sân bay và một chuyến bay.',
    ],
  },
  Moldova: {
    tagline:
      'Một trong những vùng ít được du khách ghé thăm nhất châu Âu, với những ngôi làng bên tu viện, hầm rượu vang quy mô khổng lồ và nhịp sống nông thôn thong thả.',
    realityCheck:
      'Kinh tế vẫn thuộc nhóm nghèo nhất châu Âu; giá năng lượng, di cư, và tiếng Romania hay tiếng Nga định hình đời thường.',
    culture:
      "Văn hóa làng khoác lên mình bộ đồ quốc gia: lòng hiếu khách kiểu tiệc nhà sâu đến đáy, sợi chỉ đỏ trắng 'Mărțișor' buộc ngày 1 tháng 3, và các ngày lễ Chính thống vẫn sắp xếp năm của nông thôn. Tiếng Romania và tiếng Nga cùng lưu hành, đánh dấu cả thế hệ lẫn địa lý. Vách đá vôi Orheiul Vechi, với các hang ẩn tu khắc trên sông, neo định bản sắc của vùng đất.",
    people:
      'Thuộc nhóm những người bỗng chốc thân thiện nhất châu Âu — lời mời theo sau lần làm quen rất nhanh, và bàn ăn đầy mọi thứ nhà có. Câu hỏi thẳng thắn về đời bạn đến trong vài phút. Nhóm dưới bốn mươi ngày càng nói tiếng Anh và dẫn bằng tiếng Romania, trong khi tiếng Nga vẫn là cầu nối các thế hệ.',
    costOfLiving:
      'Chi phí thấp nhất châu Âu: rau củ chợ, bánh mì, bữa ăn ngoài và tiền thuê đều chạy ở mức mà phần còn lại của lục địa đã quên — một căn hộ Chisinau rẻ theo mọi tiêu chuẩn. Hàng nhập khẩu và xăng gánh phần chênh mà tiền thuê không có. Một thu nhập từ xa hoặc IT khiến phép tính trở nên phi thường.',
    workday:
      'Chisinau thuộc nhóm thủ đô rẻ nhất châu Âu, và ngày làm phản ánh điều đó: giờ 9:00–6:00, khu vực công lớn, nông nghiệp, và một làng IT nhỏ nhưng đang lớn. Giờ nghỉ trưa đủ dài cho mămăligă (bột ngô) với phô mai hay một chiếc plăcintă từ chợ.',
    evening:
      'Tối ở đây xoay quanh bếp gia đình và rượu vang tự ủ — tỷ lệ hộ tự đóng chai của riêng mình đáng nể một cách lạ lùng. Khách được đưa thẳng xuống hầm sâu Cricova hay Mileștii Mici cho các trận chúc rượu marathon; tối thường ngày khép lặng lẽ bên tách trà và câu chuyện.',
    upsides: [
      'Tu viện hang và thung lũng sông Orheiul Vechi tạo nên nửa ngày tham quan ngoạn mục từ thủ đô với chi phí gần bằng không.',
      'Các điền trang rượu như Purcari rót những chai đạt chuẩn quốc tế với giá địa phương, cách thủ đô một giờ về phía nam.',
      'Làng IT nhỏ của Chisinau đấm xa hơn mức thu nhập cả nước rất nhiều, tuyển người ưu tiên tiếng Anh với lương địa phương khá.',
    ],
    downsides: [
      'Kinh tế vẫn thuộc nhóm nghèo nhất châu Âu; giá năng lượng, di cư, và tiếng Romania hay tiếng Nga định hình đời thường.',
      "Đường giữa các thị trấn vá víu và chậm, và 'marshrutka' (minivan ghép khách) đặt nhịp liên tỉnh.",
      'Ngoài thủ đô, tiền mặt vẫn là mặc định đang vận hành — phủ sóng thẻ mỏng đi nhanh ở các thị trấn nhỏ.',
    ],
  },
  Monaco: {
    tagline:
      'Sự xa hoa đặc trưng của Địa Trung Hải, từ những bến cảng sang trọng đến đường đua Formula 1 trên phố, trong một quốc gia nhỏ nổi tiếng về an ninh.',
    realityCheck:
      'Định cư đòi hỏi chứng minh tài sản đáng kể hoặc một chủ lao động tại Monaco, và phần lớn người lao động sang công từ Pháp.',
    culture:
      "Quốc gia sườn đồi này vận hành như câu lạc bộ riêng: cung điện của thân vương trên 'Le Rocher' (tảng đá) nhìn xuống một cảng du thuyền cỡ lớn, nhà hát opera giữ đều mùa diễn của mình, và mọi thứ được đánh bóng đến độ sáng không bao giờ phai hẳn. Chính người Monégasque — một bộ tộc nhỏ với phương ngữ Liguria riêng — giữ những truyền thống mà phần lớn du khách không bao giờ để ý dưới lớp lấp lánh. Đời ở đây trang trọng, gắn với biển, và an toàn đến mức hơi nhạt.",
    people:
      'Nhã nhặn, kín đáo, và phân tầng xã hội rõ ràng — các gia đình Monégasque, cư dân quốc tế và lực lượng lao động nói tiếng Pháp chiếm những tầng nhìn thấy được, và việc chuyển mã giữa các tầng là thứ thành thục địa phương. Trang trọng là tông mặc định; sự ấm áp hiện ra qua sự thân thuộc. Danh tiếng đi trước mỗi người trong một quốc gia cỡ này.',
    costOfLiving:
      'Giá cả chính là điểm đến: tiền thuê một căn hộ khiêm tốn có thể vượt nguyên một mức lương châu Âu, cà phê chạy theo chuẩn Riviera, đi chợ định giá cho du thuyền, và chế độ thuế dành cho cư dân là cái đối trọng. Mua sắm thường ngày và các thói quen nhảy qua biên giới sang Pháp. Mọi thứ còn lại được canh theo chuẩn của bến cảng.',
    workday:
      'Tuần làm việc theo luật là 39 giờ, dành cho ngân hàng, văn phòng gia đình (family office) và dịch vụ du thuyền trên một sườn đồi đi bộ xuyên trong chưa đến một giờ. Bữa trưa nhanh và kiểu công việc quanh Carré d’Or; đến 6:30 các con phố bắt đầu thở ra khi đám người ngày rời về.',
    evening:
      'Tối của cư dân êm hơn tấm bưu thiếp: một ly aperitif tại Café de Paris hay một bãi ven cảng, rồi ăn tối ở các khu dân cư. Tuần Grand Prix lật ngược mọi thứ — tiếng ồn, du thuyền, và những bữa tiệc trên mái chạy đến khuya.',
    upsides: [
      'Không thuế thu nhập cá nhân cho cư dân — công dân Pháp là ngoại lệ được ghi rõ trong hiệp ước 1963 — một cơ chế gần như không có điểm tương đồng ở châu Âu.',
      'Đường sắt Nice–Ventimiglia chạy xuyên qua công quốc — Riviera và Liguria của Ý chỉ là những chuyến tàu.',
      'Bệnh viện của công quốc cùng các bệnh viện đại học Nice bên cạnh tạo nên một vùng bán kính ngắn với y tế hàng đầu.',
    ],
    downsides: [
      'Định cư đòi hỏi chứng minh tài sản đáng kể hoặc một chủ lao động tại Monaco, và phần lớn người lao động sang công từ Pháp.',
      'Thực chất không có thị trường cho thuê — vài nghìn căn xoay vòng trong một quỹ nhà tí xíu, và cái gì có sẵn cũng định giá theo kiểu đó.',
      'Đời thường cần đến Pháp: siêu thị, sự đa dạng, và phần lớn việc vặt nghĩa là qua biên giới hoặc trả phần phụ trội.',
    ],
  },
  Montenegro: {
    tagline:
      'Vịnh Kotor với mặt nước len giữa những dãy núi dựng đứng, các bãi biển Adriatic và cao nguyên Durmitor hoang sơ — tất cả trong một đất nước nhỏ bé.',
    realityCheck:
      'Đời ven biển chạy bằng mùa du lịch; hành chính chậm và hạ tầng mùa đông hạn chế.',
    culture:
      'Một đất nước nhỏ ôm hai thế giới: các thị trấn tường đá và quán bar biển của bờ Adriatic, cùng các cao nguyên, hẻm núi và tuyết của miền núi phía bắc — quãng đường biển lên núi chỉ tốn một buổi chiều. Mạng lưới gia đình sâu và đầy tự hào, và giao thức tiếp khách nghĩa là ghế tốt nhất, ly rượu tốt nhất, và một lời chúc cho sức khỏe của bạn trước khi hỏi chuyện. Cả nước nhỏ đến mức biển, một cái hồ và một dãy núi cùng vừa vào một thứ Bảy.',
    people:
      'Nhàn nhạt và tự hào dữ dội về quê hương mình — những cuộc trò chuyện về các đức tính của đất nước chỉ phân nửa là đùa. Hiếu khách theo kịch bản Balkan: bạn được cho ăn, được nâng ly, và được nhận nuôi trước khi tối tàn. Ai cũng là anh em họ của người nào đó, và các vấn đề tan vào mạng lưới rất nhanh.',
    costOfLiving:
      'Tính bằng euro và rẻ theo chuẩn Adriatic — ăn ngoài và phần lớn tiền thuê thị trấn thấp hơn mức Croatia, dù vịnh Kotor leo theo cầu ngoại. Vùng biển nhân đôi giá vào mùa; phía bắc yên và rẻ quanh năm. Công việc du lịch theo mùa trả bằng tiền tips.',
    workday:
      'Các văn phòng Podgorica giữ giờ 9:00–5:00, nhưng vùng biển chạy theo mùa: hè là ngày du lịch 12 tiếng, đông là bảo trì và nhịp hành chính thong thả. Ly espresso đầu tiên buổi sáng không thể thương lượng, và thường kiêm luôn buổi gặp đầu tiên.',
    evening:
      'Korzo buổi tối là nhịp tim — các con hẻm tường đá của Kotor và các dải bờ biển nhồi những người dạo bộ không vội. Bữa tối là cá nướng, giông Njeguši, và một ly vranac đỏ; quán bar biển rì rầm đến khuya mùa hè, còn mùa đông chuyển sang các quán tavern và cuối tuần trượt tuyết Kolašin.',
    upsides: [
      'Euro là tiền đang dùng dù không thuộc khu vực euro — ngân hàng và định giá vẫn đơn giản cho người gắn với EU.',
      'Đường sắt Belgrade–Bar luồn qua các hẻm núi và cầu cao trên một trong những hành trình tàu hay nhất châu Âu.',
      'Hẻm núi Tara — thuộc nhóm sâu nhất châu Âu — mở mùa chèo bè xuân trên nước tan băng.',
    ],
    downsides: [
      'Đời ven biển chạy bằng mùa du lịch; hành chính chậm và hạ tầng mùa đông hạn chế.',
      'Ngoài du lịch, bất động sản và quán bar, thị trường việc làm mỏng — sự nghiệp chuyên môn nghĩa là mùa vụ ven biển hoặc một quãng sang công qua biên giới.',
      'Bản đồ đường sắt chỉ có một tuyến; mọi nơi khác nghĩa là xe buýt hay ô tô riêng trên đường núi.',
    ],
  },
  'North Macedonia': {
    tagline:
      'Những điểm nghỉ dưỡng bên hồ và giữa núi non, cùng thủ đô sôi động với mức chi tiêu phải chăng.',
    realityCheck:
      'Biết tiếng địa phương giúp nhiều với hành chính và công việc ngoài các khu trung tâm.',
    culture:
      "Skopje chạy nóng — mùa hè thung lũng thuộc nhóm khắc nghiệt nhất châu Âu — và đất nước dịch chuyển về Ohrid khi thế đó, nơi các bãi biển và nhà thờ Byzantine cùng chung một mặt nước. Mùa thu là nghi lễ 'ajvar': cả các hộ gia đình nướng và hủ hóa ớt cho đến khi bếp nồng mùi món quốc dân đang thành hình. Lịch Chính thống và Hồi giáo chồng lên nhau công khai — hai Lễ Phục sinh và hai Giáng sinh chào nhau trên cùng các con phố.",
    people:
      'Ấm, thẳng, và hào phóng đến mức lỗi — khách được cho ăn trước khi được giới thiệu, và lời mời leo thang nhanh từ một lời chào đầu tiên đến các buổi tiệc gia đình. Hai cộng đồng cùng chia đất nước, và những phép lịch sự thường ngày vượt ranh giới đó dễ hơn chính trị gợi ý. Tiếng Anh khá phổ biến trong giới trẻ thành thị.',
    costOfLiving:
      'Thuộc nhóm góc rẻ nhất Balkan: ăn ngoài, tiền thuê và đời quán cà phê chạy thấp hơn nhiều so với Croatia hay Hy Lạp, và Ohrid chỉ cộng thêm một phần phụ theo mùa. Hàng nhập khẩu và xăng chạy gần mặt bằng phương Tây trên các mức lương rất thấp. Với một thu nhập từ xa, giá trị ở đây khó có nước nào trong lục địa bì được.',
    workday:
      'Skopje giữ giờ 9:00–5:00 với một giờ đầu không vội — cà phê sáng đậm kiểu Thổ không thể thương lượng, thường uống tại một kafana Chợ Cổ. Việc nhà nước, gia công IT và doanh nghiệp gia đình định nhịp, và quãng nghỉ cà phê giữa buổi dài bao nhiêu cũng được.',
    evening:
      'Korzo dọc quảng trường Macedonia và cầu Đá đầy người mỗi tối, kem trên tay. Bữa tối nghĩa là tavče gravče (hầm đậu trong nồi đất) hay kebapi với một chai Skopsko tại kafana, và các ban công quán cà phê giữ khách đến nửa đêm vào hè.',
    upsides: [
      'Hồ Ohrid — hồ UNESCO với các nhà thờ trung cổ sát mép nước — là mặc định mùa hè, một cuối tuần dễ dàng từ thủ đô.',
      'Chèo kayak và leo hang Matka Canyon nằm nửa giờ từ trung tâm Skopje.',
      'Chợ tươi và bữa ăn ngoài rẻ đến mức cả mời khách lẫn được mời đều thành thói quen dễ.',
    ],
    downsides: [
      'Biết tiếng địa phương giúp nhiều với hành chính và công việc ngoài các khu trung tâm.',
      'Sương khói mùa đông đọng trên bồn địa Skopje — một số tối xếp vào nhóm không khí tồi nhất châu Âu.',
      'Nắng nóng hè của thủ đô là một bài toán hạ tầng — các tòa nhà không điều hòa biến tháng 7 thành một kỳ thử thách.',
    ],
  },
  Poland: {
    tagline:
      'Nền kinh tế phục hồi và phát triển mạnh mẽ, di sản lịch sử bền bỉ, những quán ăn bình dân milk bar ấm cúng và cuộc sống tiện nghi với chi phí hợp lý.',
    realityCheck:
      'Chất lượng không khí mùa đông có thể kém đi vì sưởi than ở các thị trấn nhỏ, và chính sách xã hội vẫn bảo thủ hơn Tây Âu.',
    culture:
      "Bàn cơm gia đình là trụ cột của cả tuần: ngày tên ('imieniny') được coi trọng gần như sinh nhật, dịp nghỉ 'Majówka' tháng Năm biến cả nước thành một chuyến đi đường dài, và Ngày Wszystkich Świętych mỗi 1/11 biến nghĩa trang thành biển ánh nến. Câu tục ngữ 'Gość w dom, Bóg w dom' — khách đến là phước đến — được thực hành rất nghiêm túc. Công giáo đặt nhịp lịch năm kể cả với những người chẳng đi lễ.",
    people:
      "Xưng hô đặt lên trước — người lạ luôn là 'Pan', 'Pani' (ngài và bà) cho tới khi cả hai bên nhất trí đổi cách gọi — nhưng sự ấm áp đến rất chân thành, và chủ nhà không bao giờ cho phép khách từ chối thêm phần ăn. Người Ba Lan nói thẳng ý kiến và nhanh tay giúp việc thực tế. Tình bạn nảy nở nhanh và được giữ gìn nghiêm túc.",
    costOfLiving:
      'Nhà vô địch giá trị trong nhóm các nước lớn của châu Âu: tiền nhà, đi lại và đi chợ đều thấp hơn hẳn mức Đức hay Áo, dù trung tâm Warsaw và Kraków leo thang mỗi năm. Wrocław, Poznań và các thành phố vùng cân bằng khá tốt giữa giá cả và chất lượng sống. Văn hóa nhà hàng rẻ đến mức thành thói quen hằng tuần.',
    workday:
      "Văn phòng giữ giờ kỷ luật 8:00–4:00 hay 9:00–5:00, và buổi trưa nghĩa là 'danie dnia' — bữa trưa set súp cộng món chính, một định chế thật thụ của ngày thường. Các hãng công nghệ và tài chính Warsaw chạy tuần hybrid hiện đại; nhịp độ nghiêm túc và mỗi lúc một nhanh.",
    evening:
      'Bữa tối xoay quanh gia đình — pierogi, kotlet schabowy (thịt heo tẩm bột chiên giòn), súp rosół chủ nhật — và những vòng đi bộ giữa sân các dãy chung cư hay dọc kè sông Vistula. Chợ Giáng sinh tháng Mười Hai khiến cả một buổi tối thứ Ba cũng mang sắc lễ hội.',
    upsides: [
      'Đường sắt nhanh nối Warsaw với Kraków dưới ba tiếng, và Gdańsk hay Wrocław cũng nằm trên các tuyến kết nối tốc độ.',
      'Bờ Baltic và vùng hồ Masuria ôm lấy đất nước bằng hai nền văn hóa mùa hè hoàn toàn khác biệt.',
      'Doanh nghiệp nói tiếng Anh ở Warsaw, Kraków và Wrocław tuyển nhân sự quốc tế với lương bản địa đang tăng.',
    ],
    downsides: [
      'Chất lượng không khí mùa đông có thể kém đi vì sưởi than ở các thị trấn nhỏ, và chính sách xã hội vẫn bảo thủ hơn Tây Âu.',
      'Chăm sóc chuyên khoa công luôn kèm hàng đợi — bảo hiểm tư nhân rẻ đến mức đa số người đi làm tự trang bị cho mình.',
      'Giá thuê Warsaw và Kraków tăng nhanh hơn bất cứ đâu trong nước, kéo dãn khoảng cách thủ đô với các tỉnh.',
    ],
  },
  Romania: {
    tagline:
      'Những thị trấn Trung cổ ở Transylvania, vùng hoang dã thuộc dãy Carpathian và một trong những cộng đồng công nghệ phát triển nhanh nhất châu Âu.',
    realityCheck:
      'Đường nông thôn và y tế còn thua Tây Âu; động đất là rủi ro được ghi nhận ở Bucharest.',
    culture:
      "Ấm áp kiểu Latinh-Balkan trên nền móng Transylvania: ngày tên ('ziua numelui') được mừng như sinh nhật, những cabin núi ('cabane') cuối tuần chật kín dân xông pha, và 'țuică' (rượu mận) xuất hiện ngay khi bạn bước qua ngưỡng cửa một gia đình. Làng quê vẫn sống bằng vườn cây, mứt tự làm và các cụ, trong khi Bucharest chạy theo nhịp cà phê có cồn. Lịch Chính thống lặng lẽ chia mùa cho cả năm nông thôn.",
    people:
      'Ấm áp, hóm hỉnh và bắt chuyện tức thì — ý kiến, chuyện cười và cả đời chuyện riêng đến trong lần gặp đầu tiên. Hiếu khách nghĩa là được dọn món ngon nhất của nhà rồi được âu yếm hỏi han về đời bạn. Dưới lớp hài mỉm mai là một thứ lạc quan thật lòng về hướng đi của đất nước.',
    costOfLiving:
      'Rẻ theo kiểu thay đổi cả ngân sách: rau củ chợ, bữa quán và dịch vụ rẻ hơn Tây Âu rất nhiều, các thành phố tỉnh còn rẻ hơn nữa. Giá thuê Bucharest và Cluj leo theo nhu cầu công nghệ. Một mức lương remote khiêm tốn sống sung như một mức lương bản địa hào phóng.',
    workday:
      "Bucharest giữ giờ 9:00–6:00, dịu bớt nhờ văn hóa trưa quán cà phê — 'meniul zilei' gồm súp, món chính và tráng miệng, rẻ hơn một ly cà phê ở phương Tây. Văn phòng IT và dịch vụ chia sẻ chạy giờ linh hoạt, tiếng Anh trước, trong khi cơ quan nhà nước giữ nhịp chậm và nhiều nghi thức.",
    evening:
      'Mùa hè, đêm thuộc về các terase — mici (xúc xích nướng không vỏ) chấm mù tạt, nhấp bia dưới bóng những hàng cây già — và các quán phố cổ chật nếp bạn trẻ. Mùa đông chuyển về nhà với sarmale (bắp cải cuốn) và chuyến dạo mall tất yếu.',
    upsides: [
      "Các lối mòn đánh dấu và nhà nghỉ núi 'cabane' trên Carpathian biến trek chòi sang chòi thành môn thể thao quốc dân, gần mọi thành phố đều với tới.",
      'Fiber tốc độ cao chạy sâu vào tận thôn xóm — tốc độ vùng quê khiến một số nơi Tây Âu phải ngại.',
      'Những làng người Saxon và nhà thờ thành lũy Transylvania, một cảnh quan UNESCO, nằm trong tầm cuối tuần của các thành phố lớn.',
    ],
    downsides: [
      'Đường nông thôn và y tế còn thua Tây Âu; động đất là rủi ro được ghi nhận ở Bucharest.',
      'Giá thuê Bucharest và Cluj tăng vọt khi làng công nghệ lớn lên — cửa sổ giá trị hẹp lại từng năm.',
      'Giấy tờ hành chính vẫn chuộng tờ giấy, con dấu và nhiều chuyến ra quầy — kiên nhẫn trở thành một tiện ích thiết yếu.',
    ],
  },
  Russia: {
    tagline:
      'Lãnh thổ rộng lớn với cảnh quan đa dạng, những đô thị lớn giàu di sản văn hóa và sự khác biệt rõ rệt về khí hậu cũng như lối sống giữa các vùng.',
    realityCheck:
      'Khí hậu, dịch vụ và điều kiện di chuyển chênh lệch rất lớn trên khắp đất nước; hãy tham khảo hướng dẫn chính thức hiện hành.',
    culture:
      "Tiếp khách là một màn diễn: khách được ăn đến mức quá tải, các ly chúc tuân theo một kịch bản không lời, và tiếp chuyện tử tế là môn cạnh tranh. Năm mới chứ không phải Giáng sinh sở hữu mùa cây và quà; 'banya' (nhà tắm hơi) với nghi lễ cành bạch dương là màn reset tuần; kẻ lữ hành ngồi lặng một lát trước chuyến xa để cầu may. Mê tín sống động và dễ mến — nó ấn định lúc nào nên ngồi và góc bàn nào thuộc về bạn.",
    people:
      'Bề ngoài hầm hố — phục vụ không kèm nụ cười, người lạ không có lời vòng vo — nhưng bên dưới là văn hóa trung thành sâu hơn đa số nơi khác: bạn bè nghĩa là cần nhau lúc 3 giờ sáng và người ta vẫn xuất hiện. Đối thoại lao vào chuyện triết học rất nhanh một khi niềm tin hình thành. Lịch sự và ấm áp song hành chẳng mâu thuẫn.',
    costOfLiving:
      'Moscow và Petersburg định giá như đô thị toàn cầu về tiền nhà và ăn ngoài, trong khi thực phẩm, đi lại và vé văn hóa rẻ đến ngỡ ngàng — vé góc trên của một vở ballet đỉnh có khi rẻ hơn vé xem phim ở phương Tây. Các vùng còn rẻ hơn xa cả hai thủ đô. Hàng nhập khẩu là dòng giá thất thường, theo rúp và bản đồ trừng phạt.',
    workday:
      'Giờ chính thức là 9:00–6:00, nhưng chuẩn mực thật kéo dài hơn — ở lại văn phòng Moscow quá 8 giờ tối chẳng có gì lạ. Chuyến đi làm có khi hoành tráng như phim: chui xuống những ga Metro treo đèn chùm qua chặng thang máy sâu, kềnh một cuốn sách hay podcast cho đoạn đường dài xuống đáy.',
    evening:
      'Cuối ngày nghiêng về bên trong nhà: trà với bánh ngọt trên bàn bếp, phim bộ, và vòng đi bộ quanh công viên khu. Cuối tuần thuộc về dacha — gieo trồng tháng Năm, thu hoạch tháng Chín — còn mùa đông thuộc về các sân băng công viên Gorky.',
    upsides: [
      'Bolshoi, Hermitage và các dàn nhạc lớn định giá vé theo tú tiền bản địa — văn hóa hàn lâm thành lệ hằng tuần.',
      'Tàu cao tốc Sapsan nối Moscow và Petersburg chừng bốn tiếng, biến hai thủ đô thành một hành lang.',
      'Tàu nằm liên tỉnh biến những cự ly lục địa thành khả thi — thức dậy cách đó 700 cây số là chuyện thường.',
    ],
    downsides: [
      'Khí hậu, dịch vụ và điều kiện di chuyển chênh lệch rất lớn trên khắp đất nước; hãy tham khảo hướng dẫn chính thức hiện hành.',
      'Thẻ do nước ngoài phát hành không dùng được ở bất kỳ đâu trong nước — đời sống hằng ngày xoay quanh tiền mặt hoặc thẻ Mir phát hành nội địa.',
      'Khoảng cách thuộc tầm lục địa: một chuyến cuối tuần có thể phải băng múi giờ, và lựa chọn thưa dần ngoài các hành lang chính.',
    ],
  },
  'San Marino': {
    tagline:
      'Nền cộng hòa có lịch sử từ thời Trung cổ nằm trên đỉnh núi, với những tòa tháp dựng bên vách đá, nhìn xuống vùng đồi Emilia-Romagna.',
    realityCheck:
      'Giấy phép cư trú giới hạn theo chỉ tiêu, và gần như toàn bộ đời sống thực tế diễn ra qua các thị trấn Ý lân cận.',
    culture:
      "Nền cộng hòa còn tồn tại lâu đời nhất thế giới theo lời kể của chính dân nước này — họ tính từ một người thợ đá tên Marinus ở thế kỷ thứ tư — ngày nay do hai Thống đốc Nhiếp chính đứng đầu, thay nhau mỗi sáu tháng. 'Torta Tre Monti' (bánh wafer lớp lớp đặt tên theo ba tòa tháp) là món tráng miệng quốc gia, nghề in tem là một ngành công nghiệp tí hon, và đời sống Ý chảy vào ra chẳng có ma sát biên giới. Khu trung tâm cổ là một sống núi mọc tháp nhìn xuống đồi Romagna.",
    people:
      'Tự hào, lịch sự kiểu cung cách và quấn chặt theo mạng lưới họ hàng — người Sammarinesi nắm giữ một trong những quốc tịch lâu đời nhất thế giới và đối xử với nó đúng như vậy. Đa số nói cả phương ngữ Romagna lẫn tiếng Ý chuẩn. Dân số nhỏ đến nỗi gia đình nào cũng biết gia đình nào, và tình bạn tính theo thế hệ.',
    costOfLiving:
      'Giá cả là của Ý — chính xác hơn là của Romagna: đi chợ, bữa ăn và dịch vụ ngang với vùng dưới núi, chẳng dính dáng gì hình mẫu thiên đường thuế. Nhà ở mới là cái bẫy; nguồn cung quá ít và phần lớn truyền tay trong các gia đình. Xăng và một số mặt hàng rẻ hơn chút so với mức Ý tương đương.',
    workday:
      'Ngày làm theo khung giờ Ý: sáng đúng giờ, bữa trưa thoải mái dài, với ngân hàng, bán lẻ và du lịch làm ba cột trụ. Nhiều nhân viên vượt đèo lên từ Romagna mỗi sáng, và đến chạng vạng thì các con dốc quanh co cùng cáp treo funivia đã vắng tanh.',
    evening:
      'Đêm yên tĩnh đúng chất đỉnh núi: ly aperitivo ở Piazza della Libertà và đi dạo hoàng hôn dọc tường thành sát vực cạnh Tháp Thứ Nhất. Muốn nhộn nhịp hơn, cáp treo trôi xuống Borgo Maggiore, và những trattoria Rimini chỉ nửa giờ đường.',
    upsides: [
      'Thuế nhẹ hơn Ý trên một số phương diện, đủ để sống thoải mái với mức giá vùng bình thường.',
      'Bãi biển Adriatic Rimini nằm nửa giờ dưới núi, và những hành lang vòm Bologna chỉ hai tiếng lái thẳng.',
      'Tội phạm gần như không tồn tại, và đất nước nhỏ đến mức quan chức tự nghe điện thoại của chính mình.',
    ],
    downsides: [
      'Giấy phép cư trú giới hạn theo chỉ tiêu, và gần như toàn bộ đời sống thực tế diễn ra qua các thị trấn Ý lân cận.',
      'Buổi tối và chủ nhật nghiêm khắc kiểu làng im: cửa hàng đóng sớm và ngọn núi tắt đèn từ chín giờ.',
      'Tìm nhà dựa vào tai nghe miệng chứ không phải bảng đăng tin — căn hộ hiếm khi ra thị trường mở.',
    ],
  },
  Serbia: {
    tagline:
      'Cuộc sống về đêm sôi động suốt ngày đêm trên những con thuyền neo bên sông ở Belgrade, ẩm thực thịnh soạn và chi phí sinh hoạt hợp lý tại các thành phố lớn.',
    realityCheck:
      'Sương mù mùa đông có thể đọng trên Belgrade, và chính trị hội nhập EU làm rối một số kế hoạch dài hạn.',
    culture:
      "'Slava' — ngày thánh của gia đình, mừng bằng nến, bánh nghi lễ và cửa nhà rộng mở — được UNESCO ghi danh và là định chế mạnh nhất lịch năm; đại gia đình luân chuyển qua slava của từng thành viên. 'Inat' (lòng kiêu căng ngang tàng, cố làm ngược chỉ để cứng đầu) là nguyên tắc vận hành quốc gia mà người ta thừa nhận với nụ cười. Chữ Cyrillic và Latin sẻ nhau từng con phố, và mùa thu rang ajvar thơm lừng cả khu dân.",
    people:
      'Nhiệt tình, trung thành, sẵn sàng cãi nhau rồi ôm nhau nhanh hơn — ở đây to tiếng chẳng phải giận. Hiếu khách thấm sâu: gia đình của một người bạn sẽ nhận bạn vào nhà trong vòng vài tuần. Hài đen và tính tự nhận thức là mặc định của trò chuyện, còn chê Belgrade là truyền thống của người Belgrade.',
    costOfLiving:
      'Belgrade giữ nhịp đô thị lớn ở mức giá Balkan: bữa quán, chầu cà phê và đêm chơi ngoài chỉ bằng một phần phương Tây, còn tiền thuê nhà tuy tăng hằng năm vẫn dưới mức các nước cùng vùng. Đi chợ rẻ; hàng nhập định giá kiểu phương Tây. Phép tính thuận nhất với người mang thu nhập từ bên ngoài vào.',
    workday:
      "Belgrade giữ giờ cỡ 9:00–5:00, nhưng giờ bắt đầu thật sự do ly 'domaća kafa' (cà phê nấu tay) đầu tiên quyết định. IT là đầu máy — các hãng dev outsource chạy lịch thân thiện phương Tây, nói tiếng Anh — trong khi cơ quan nhà nước vẫn nhịp chậm và nhiều nghi lễ.",
    evening:
      'Skadarlija và các kafana của nó — quán rượu bohemian lát đá với nhạc tamburica sống — đỡ đầu những đêm kinh điển gồm roštilj (nướng), rakija và ngồi lâu không vội vã. Korzo tối lấp đầy phố Knez Mihailova, và hàng hiên cà phê dọc sông Sava chơi đến khuya.',
    upsides: [
      'Lễ hội EXIT lấp pháo đài Novi Sad bằng dàn nghệ sĩ toàn cầu mỗi tháng Bảy — một trong những lễ hội lớn châu Âu thành lệ thường của dân bản.',
      'Đồi nho Fruška Gora và các tu viện ven Danube cách thủ đô một tiếng, chuẩn bài cho những cuối tuần nhàn.',
      'Các hãng dev outsource tuyển ưu tiên tiếng Anh, với mức lương về sức mua xa hơn hẳn chi phí bản địa.',
    ],
    downsides: [
      'Sương mù mùa đông có thể đọng trên Belgrade, và chính trị hội nhập EU làm rối một số kế hoạch dài hạn.',
      'Giao thông và chỗ đậu xe của Belgrade hỗn loạn vì lỗi thiết kế lâu đời — ô tô ở đây là một cuộc đàm phán hằng ngày.',
      'Lương bản địa thua xa giá hàng nhập: bất cứ thứ gì có thương hiệu, đồ điện hay hàng ngoại đều đeo tem giá phương Tây.',
    ],
  },
  Slovakia: {
    tagline:
      'Những cung đường trekking trên dãy High Tatras, các thị trấn nghỉ dưỡng suối khoáng và những thành phố lịch sử nhỏ gọn với mức sống phải chăng ngay sát Áo.',
    realityCheck:
      'Thị trường việc làm quốc tế nhỏ; vùng nông thôn phía đông thua vùng Bratislava về lương và dịch vụ.',
    culture:
      "Truyền thống dân gian thực sự còn sống: 'fujara' — cây sáo chăn cừu thổi bồi âm được UNESCO ghi danh — vẫn vang ở những lễ hội như Východná, và cuối tuần thuộc về các mảnh vườn 'chata' cùng nhà gỗ gia đình. Văn hóa phô mai cừu trú ngụ sâu trong núi — 'bryndza' là sản phẩm di sản được bảo hộ — còn đi núi là giải trí mặc định chứ chẳng phải thú chơi ngách. Chủ nhật làng quê vẫn chia tuần cho phần lớn đất nước.",
    people:
      'Khiêm tốn, thực tế và giữ mình lúc đầu — sự ấm áp của người Slovak thể hiện qua lời đề nghị giúp và mời ăn chứ không phải lời tuyên bố. Lịch sự tan dần thành hài hước kiểu khô theo thời gian. Tình bạn tích lũy qua hoạt động chung: câu lạc bộ đi núi, căn nhà gỗ, giải thể thao.',
    costOfLiving:
      'Tiền thuê Bratislava thấp hơn Vienna cách một tiếng về phía tây đáng kể, và phần còn lại của đất nước sụt giá mạnh từ đó. Đi chợ, đi lại và dịch vụ đều thấp. Miền đông và các thị trấn tỉnh rẻ hơn thủ đô một cách kịch tính, chênh lệch có khi lên tới một nửa.',
    workday:
      "Bratislava chạy giờ 8:00–4:30, và bữa trưa set 'denné menu' là một định chế — súp cộng món chính vài euro, ăn trên bàn tử tế chứ không phải trên mặt bàn làm việc. Các nhà máy ô tô, trung tâm dịch vụ chia sẻ và văn phòng IT đặt nhịp, và đi làm sang Vienna mỗi ngày là phương án hoàn toàn khả thi.",
    evening:
      'Giờ tan làm mang hình dáng bờ sông: dạo bến Danube hay các ngõ phố cổ, ly pivo trong pivnica, bóng đá trên TV quán rượu. Bữa tối có khi là bryndzové halušky (bánh bột khoai ăn kèm phô mai cừu) — nặng bụng, được yêu, và tốt nhất là đi bộ tiêu sau đó.',
    upsides: [
      'Sân bay, concert và các đường bay của Vienna cách một tiếng về phía tây — một đô thị lớn dùng như hạ tầng.',
      'Dãy hành lang suối khoáng cổ Piešťany cho một cuối tuần chậm rãi ngâm nước nóng đích thực.',
      'Lối mòn đánh dấu, nhà nghỉ núi và xe buýt tới đầu đường mòn biến leo núi chủ nhật thành hệ thống quốc dân vận hành thật.',
    ],
    downsides: [
      'Thị trường việc làm quốc tế nhỏ; vùng nông thôn phía đông thua vùng Bratislava về lương và dịch vụ.',
      'Khối chung cư thời cộng sản chiếm lĩnh nguồn nhà ở — tình trạng mỗi tòa một khác, và chi phí tu sửa đè lên chủ nhà.',
      'Mùa đông miền xuôi xám và ẩm, với mùa cao điểm núi ngắn hơn những cuốn brochure gợi ý.',
    ],
  },
  Slovenia: {
    tagline:
      'Hồ Bled và dãy Alps Julian chỉ cách Ljubljana chưa đầy một giờ — một thủ đô nhỏ gọn, nơi nhịp sống chậm rãi gắn liền với văn hóa quán cà phê.',
    realityCheck:
      'Nhà ở Ljubljana khan hiếm, và tiếng Slovenia cần thiết cho phần lớn việc hành chính và nghề nghiệp.',
    culture:
      "Một quốc gia của những người nuôi ong — ong Carniolan là giống bản địa, Ngày Ong thế giới là sáng kiến của Slovenia, và tổ ong đứng ngay trong vườn nhà thường — và một quốc gia của dân leo núi, với 'pohodništvo' (đi bộ núi) là môn thể thao quốc dân. Rượu vang cực kỳ địa phương, vườn nho gối đầu vào đồi của mỗi vùng. Xã hội nhỏ đến nỗi cựu tổng thống nổi tiếng đạp xe đi làm mà mọi người thấy đó là chuyện thường.",
    people:
      'Lịch sự, dè dặt và thực tế về ngoài trời — lời mời ban đầu thường hướng về lối mòn hơn là phòng khách, và tình bạn chứng minh mình qua sự đáng tin. Người Slovenia âm thầm tự hào và cũng tự trêu về điều đó. Một khi bạn đã vào trong, sự ấm áp là thật và lời giúp là cụ thể.',
    costOfLiving:
      'Mức giá ngang Áo trong khi lương thua xa — góc giàu có nhất cựu Nam Tư cũng là góc đắt nhất. Ljubljana gánh phần premium; các thị trấn tỉnh và miền đông dịu đi. Rau củ chợ và vang địa phương giữ ngân sách ăn uống trong giới hạn, nhưng ăn kiểu Ý ở quảng trường thì trả giá Ý.',
    workday:
      "Ljubljana bắt đầu sớm — tại bàn lúc 8:00, tan 4:00, và thứ Sáu thường tan 2:00, vì nhiều công ty nén tuần vào thứ Hai đến thứ Năm. 'Malica' (bữa trưa được trợ cấp trong giờ làm) là phúc lợi tiêu chuẩn, và ở thành phố cỡ này, đi làm chỉ là một vòng đạp xe.",
    evening:
      'Sau giờ làm là bờ sông Ljubljanica — ly bia hay kava chậm rãi trên bàn ven sông — kèm bữa tối štruklji (bánh cuốn) và thói quen quốc dân trốn về phía Alps Julian, nơi các đầu đường mòn cách chưa đầy một tiếng.',
    upsides: [
      'Lộ trình đánh dấu của Đường núi Slovenia băng qua những sống núi — một xương sống leo núi quốc gia với nhà nghỉ dọc đường.',
      'Bãi biển Adriatic ở Koper cách thủ đô dưới chín mươi phút — tắm biển sau giờ làm là lời hứa địa lý giữ được.',
      'Tư cách EU và đồng euro giữ cho đi lại, ngân hàng và giấy tờ trơn tru với những ai gắn với EU.',
    ],
    downsides: [
      'Nhà ở Ljubljana khan hiếm, và tiếng Slovenia cần thiết cho phần lớn việc hành chính và nghề nghiệp.',
      'Đám đông cuối tuần ở những điểm nổi — bờ hồ Bled, ven biển — cũng chạm tới người dân; sự yên tĩnh đòi hỏi các lối mòn hạng hai.',
      'Đời chơi về đêm chạy chậm và sớm — các chầu ngoài trời vãn nhanh sau chín giờ, và tự phát không phải mặc định.',
    ],
  },
  Sweden: {
    tagline:
      'Lối sống chừng mực theo tinh thần lagom, thiên nhiên quần đảo còn nguyên sơ, những giờ nghỉ cà phê fika và tinh thần đổi mới dựa trên sự bình đẳng.',
    realityCheck:
      'Nhiệt độ đóng băng dưới 0 và giờ ánh sáng ngắn vào mùa đông, cộng thêm hàng đợi dài để chờ thuê căn hộ.',
    culture:
      "Lịch năm có hiến pháp riêng: 'fredagsmys' — tối thứ sáu ấm cúng với taco và tivi — là định chế quốc gia, Midsummer với cột may, cá trích và bài hát snaps vượt trên cả Năm mới, và 'nummerlapp' (phiếu xếp hàng) cai trị mọi quầy bằng sự đồng lòng im lặng. Ánh sáng mùa hè được tiêu ngoài trời với sự nghiêm túc mà mùa đông đòi lại. Rượu chạy qua chuỗi độc quyền nhà nước, nơi giữ giờ thứ Bảy ngắn và đóng cửa nguyên Chủ nhật.",
    people:
      'Tốt bụng, chu đáo và chậm xâm phạm — không gian cá nhân được tôn trọng đến mức việc khởi đầu tiếp xúc gần như là nhiệm vụ của người mới. Sự thẳng thắn trầm tĩnh và mang hình hài đồng thuận; bất đồng đến như một câu hỏi. Tình bạn, một khi đã thành, đáng tin và không drama, xây quanh các hoạt động chung chứ không phải những chuyến ghé tự phát.',
    costOfLiving:
      'Cao nhưng phân bổ đều: đi chợ hợp lý, phương tiện công cộng giá phải, còn tiền thuê, dịch vụ và bữa nhà hàng gánh phần premium. Thuế của chuỗi độc quyền biến rượu thành món mua có kế hoạch. Lương được điều chỉnh theo để cân lại, và nhà nước phúc lợi gỡ hầu hết nỗi lo hóa đơn mà mức giá nơi khác hàm ý.',
    workday:
      "Ngày văn phòng bắt đầu nhẹ nhàng trong khoảng 8:00–9:00, và 'fika' — chầu cà phê bánh xoắn quế chung cả nhóm — chia cắt giữa sáng bằng những buổi nói chuyện phẳng phiu thật sự. Tuần hybrid là tiêu chuẩn, lịch làm việc tôn trọng giờ đón trẻ mẫu giáo, và 5:00 nghĩa là 5:00.",
    evening:
      'Ở nhà là trọng tâm của buổi tối: nấu ăn, phòng gym, hoặc đi bộ và cà phê với một người bạn — thường hẹn trước vài ngày, hiếm khi tự phát. Mùa hè sáng lóa kéo mọi người ra công viên và hàng hiên ven nước; mùa đông tối om biến nhà cửa ấm ánh nến.',
    upsides: [
      "'Allemansrätten' — quyền tự do đi lại — mở gần như toàn bộ đất tư cho cắm trại, hái lượm và tắm hồ với rất ít hạn chế.",
      'Nghỉ thai sản 480 ngày mỗi đứa trẻ, chia giữa hai bố mẹ, là bảo đảm pháp lý định hình lại đời sống làm việc.',
      'Hàng chục nghìn hòn đảo quần đảo Stockholm cách thủ đô một chuyến phà ngắn — cuối tuần hè có địa lý riêng.',
    ],
    downsides: [
      'Nhiệt độ đóng băng dưới 0 và giờ ánh sáng ngắn vào mùa đông, cộng thêm hàng đợi dài để chờ thuê căn hộ.',
      'Đường nghề ngoài các công ty quốc tế thường chững lại nếu không biết tiếng Thụy Điển — họp hành, lộ thăng chức và đời sống công đều chạy bằng tiếng đó.',
      'Giờ của chuỗi độc quyền rượu là một loại thuế kế hoạch: đóng cửa Chủ nhật, thứ Bảy ngắn, và không có chuyện mua gấp vào buổi tối.',
    ],
  },
  Turkey: {
    tagline:
      'Eo biển Bosphorus nối liền hai bờ Âu – Á, văn hóa trà đậm dấu ấn Ottoman, không khí náo nhiệt ở các khu chợ và những bờ biển xanh ngọc.',
    realityCheck:
      'Lạm phát nội tệ cao khiến giá cả hàng ngày khó đoán, và giao thông Istanbul dày đặc.',
    culture:
      "Sự đón tiếp là một kịch bản không có lối thoát — 'Hoş geldiniz' được nói liên tục và nói bằng lòng thật — và kết cấu của ngày mang tính xã hội: 'kahvaltı' (bàn tiệc sáng) dài trôi về phía trưa, 'mahalle' (tổ dân phố) nơi chủ cửa hàng thuộc cả thói quen của bạn, và 'hamam' (nhà tắm hơi) như màn reset tuần. Với đa số dân thành thị, tôn giáo đốt lịch năm nhiều hơn là canh soát hành vi, và mùa Ramadan nhịp ban ngày dịu đi ở một số khu.",
    people:
      'Tò mò, bộc trực và tức thì — người lạ thành bạn đối thoại trong vài phút, và hiếu khách leo thang từ một bàn ăn chung lên bữa cơm nhà nấu mà chẳng báo trước. Niềm tự hào khi đãi khách là thật và còn mang tính thi đua; từ chối là hành vi duy nhất mất lịch sự. Tình bạn nghĩa là được nuốt vào quỹ đạo của cả gia đình.',
    costOfLiving:
      'Rẻ ở tầng đường phố: bữa quán, rau quả, quán cắt tóc và đi lại chỉ bằng một phần các nước châu Âu, còn dịch vụ nội địa thì rẻ nổi tiếng. Đồ điện và ô tô nhập khẩu chịu mức chênh đau đớn, và nhiều căn hộ đô thị báo giá bằng đô la hay euro — lạm phát đã biến định giá ngoại tệ thành chuẩn. Thu nhập ngoại mua được một cuộc sống đáng ao ước; thu nhập theo lira thì cần chiến lược.',
    workday:
      'Tuần thứ Hai–thứ Sáu chạy cỡ 9:00–6:00 trên dòng chảy çay không ngừng — ly hoa tulip xuất hiện cả ngày, và từ chối một ly khó hơn cả công việc. Ở Istanbul, đi làm có thể là chuyến phà Bosphorus thay cho ùn tắc, và tháng Tám vắt kiệt văn phòng suốt nhiều tuần.',
    evening:
      'Tối kéo dài: meze và rakı dưới bóng những hàng cây cổ thụ, vườn trà với những ván backgammon, quán nargile, và bóng đá trên mọi màn hình — nhất là đêm derby. Mùa hè nghĩa là ngồi ven biển đến khuya; mùa đông dời tất cả vào các quán nướng ocakbaşı.',
    upsides: [
      'Bệnh viện tư chuẩn Tây Âu với mức giá kéo bệnh nhân từ khắp châu Âu sang khám chữa.',
      'Hàng không giá rẻ khâu đất nước lại — Istanbul, biển và Cappadocia kết nối nhau với chi phí tí hon.',
      "Chợ 'pazar' đường phố mỗi tuần bán rau quả với giá siêu thị không thể cạnh tranh — đồ tươi là mặc định, không phải xa xỉ.",
    ],
    downsides: [
      'Lạm phát nội tệ cao khiến giá cả hàng ngày khó đoán, và giao thông Istanbul dày đặc.',
      'Tiền thuê ở các đô thị lớn ngày càng neo ngoại tệ, nên chi phí nhà ở có thể trôi độc lập với nền kinh tế bản địa.',
      'Sự chuẩn bị động đất nằm phía sau mọi suy nghĩ và mọi cuộc kiểm định công trình — nó thật sự quyết định người ta chọn sống ở đâu và thế nào.',
    ],
  },
  Ukraine: {
    tagline:
      'Những thành phố giàu dấu ấn lịch sử, đời sống cộng đồng gắn kết và cảnh quan thiên nhiên đa dạng.',
    realityCheck:
      'Điều kiện an ninh bị ảnh hưởng bởi cuộc chiến đang diễn ra; hãy tham khảo hướng dẫn đi lại chính thức hiện hành.',
    culture:
      "Xã hội dân sự tự tái sinh quanh công tác thiện nguyện — các mạng lưới tương trợ chia đồ ăn, chăm người già và gọi vốn máy bay không người lái với sự nhanh gọn đáng kinh ngạc — còn văn hóa thường ngày dựa vào hài đen, những cuộc trò chuyện dài trên bàn bếp, và coi việc giữ nhịp bình thường là một giá trị. 'Borshch', món hầm củ dền được UNESCO ghi danh là di sản Ukraine, là nghi thức của gian bếp hơn là món đặt trong nhà hàng. Tiếng Ukraine đã trỗi dậy trong đời sống hằng ngày như một lựa chọn chủ ý.",
    people:
      'Thẳng, ấm, và khoác giáp bằng sự hài hước — chuyện đi sâu rất nhanh, hiếu khách nài nỉ cả khi tủ đồ không dư dả, và sự bền bỉ vừa được đòi ở mọi người vừa được mọi người trao nhau. Người nước ngoài được đón bằng tò mò và ấm áp thật lòng.',
    costOfLiving:
      'Khiêm tốn theo chuẩn châu Âu nhưng rối thêm vì kinh tế chiến thời: đồ ăn, đi lại và dịch vụ giữ giá thấp, trong khi hàng nhập khẩu, nhiên liệu và một số thị trường nhà ở trôi theo hryvnia và hoàn cảnh. Thu nhập kiếm từ ngoài nước sống rất thoải mái; lương bản địa phải chi tiêu chừng mực. Thẻ và tiền mặt cùng lưu thông thoải mái trong các thành phố.',
    workday:
      'Chiến tranh định hình nhịp làm việc — cảnh báo không kích tạm dừng họp, máy phát vù vù xuyên qua các đợt mất điện — nhưng công việc vẫn tiếp diễn, phần lớn remote hay hybrid, và đúng giờ. Văn phòng Kyiv giữ khung 9:00–6:00; ngành IT, chạy theo hợp đồng phương Tây, thích nghi nhanh nhất.',
    evening:
      'Đời quán cà phê bền bỉ như một hành động nhỏ giữ lấy sự bình thường: hàng hiên Kyiv rộn rã mùa hè, và một ly espresso hay bia thủ công cùng bạn bè vẫn là lệ thường. Mùa đông chuyển bữa tối về nhà — varenyky (bánh bột), trà, và chuyện trò dài trên bàn bếp.',
    upsides: [
      'Diia, ứng dụng nhà nước trong điện thoại, lo giấy tờ, chứng minh thư và một tỉ lệ giấy tờ hành chính đáng kinh ngạc qua mạng.',
      'Chuẩn ưu tiên tiếng Anh của ngành công nghệ khiến hội nhập nghề nghiệp khả thi cho người nước ngoài có chuyên môn, ngay cả bây giờ.',
      'Các mạng thiện nguyện kiêm luôn hạ tầng xã hội — người mới tham gia một mạng sẽ có cộng đồng và tiếng bản địa nhanh.',
    ],
    downsides: [
      'Điều kiện an ninh bị ảnh hưởng bởi cuộc chiến đang diễn ra; hãy tham khảo hướng dẫn đi lại chính thức hiện hành.',
      'Sở hữu ô tô giờ đòi thêm một hợp đồng bảo hiểm rủi ro quân sự bên trên bảo hiểm thường — thêm một dòng chi tiêu tháng trong ngân sách điều chỉnh theo chiến tranh.',
      'Hàng triệu người Ukraine sống nước ngoài vì an toàn, nên sinh nhật, đám cưới và cuộc gọi chủ nhật trải dài qua biên giới — sự vắng mặt là thuế lặng lẽ của đời thường.',
    ],
  },
  'Vatican City': {
    tagline:
      'Quốc gia nhỏ nhất thế giới, đồng thời là trung tâm toàn cầu của Giáo hội Công giáo, nằm trọn trong lòng thành phố Rome.',
    realityCheck:
      'Quốc tịch mang tính chức vụ chứ không tính cư trú: chỉ có giáo sĩ, lính gác và một số công nhân nhất định sống trong tường thành.',
    culture:
      'Một năm ở đây là lịch phụng vụ khoác áo nhà nước: các ngày lễ thánh chính là ngày nghỉ lễ, tân binh Đội cận vệ Thụy Sĩ tuyên thệ mỗi ngày 6/5 kỷ niệm cuộc Cướp phá Rome 1527, và Clericus Cup — giải bóng đá của chủng sinh và nhân viên tòa thánh — cung cấp kịch tính thế tục. Trong tường thành không có siêu thị, không có bệnh viện, không có nhà ở thường; nhà thuốc và bưu điện là hạ tầng công cộng.',
    people:
      'Một nơi làm việc vài trăm người mà cả thế giới dõi theo: giáo sĩ từ mọi lục địa, những người lính gác trẻ đa ngôn ngữ, và nhân viên tòa thánh chào nhau qua nhiều thế hệ phục vụ. Lịch sự theo chuẩn Roman — hình thức mà ấm áp. Không ai ở đây vô danh.',
    costOfLiving:
      'Chiếc ví sống ở Rome — trong tường thành không có thị trường nhà, cửa hàng tạp hóa hay hóa đơn điện nước, nên ngân sách thực tế là ngân sách trung tâm Rome, định giá như một thủ đô châu Âu. Dải giá trung thực: đây là một khu phố của một thành phố lớn gắn thêm một định chế toàn cầu.',
    workday:
      'Khoảng 800 cư dân — phần lớn giáo sĩ cộng thêm Đội cận vệ Thụy Sĩ — giữ ngày làm đo bằng phụng vụ: thánh lễ sáng, giờ làm bàn của tòa thánh, và Angelus buổi trưa. Gần như mọi người khác điểm danh từ Rome, và khi tối xuống, nhà nước bé nhỏ nhất thế giới cũng vắng người.',
    evening:
      "'Buổi tối' ở đây nghĩa là các hành lang vòm rực đèn pha, lính gác trực đêm, và một khoảng lặng nghe được xuyên qua Quảng trường Thánh Peter khi du khách ngày đã lui. Khu vườn từ lâu là đường dạo tối của giáo hoàng; những người còn lại dùng bữa ở Rome.",
    upsides: [
      'Bưu điện Tòa thánh nổi tiếng tin cậy hơn của Ý — dân Rome tự qua biên giới để gửi những thứ quan trọng.',
      'Toàn bộ nguồn cung đô thị của Rome — chợ, bệnh viện, tàu hỏa, nightlife — khởi đầu ngay mép Quảng trường Thánh Peter.',
      'An ninh gần với tuyệt đối nhất mà thế giới hiện đại làm được, ở một nhà nước nhỏ đủ để canh từng góc.',
    ],
    downsides: [
      'Quốc tịch mang tính chức vụ chứ không tính cư trú: chỉ có giáo sĩ, lính gác và một số công nhân nhất định sống trong tường thành.',
      'Không có thị trường cho thuê ở bất kỳ mức giá nào — nhà ở buộc vào chức vụ hay dịch vụ, và đến giáo sĩ cấp cao cũng đi làm từ Rome.',
      'Mọi việc thường nhật đòi rời khỏi nhà nước: đi chợ, trường học và các thói quen thường ngày đều sống ở phía Ý của bức tường.',
    ],
  },
  Greenland: {
    tagline:
      'Những chuyến đi thuyền qua các vịnh hẹp phủ đầy băng ở Bắc Cực, di sản săn bắt của người Inuit, thủ đô nhỏ như một ngôi làng và nhịp sống chịu ảnh hưởng sâu sắc bởi sự thay đổi ánh sáng theo mùa.',
    realityCheck:
      'Một mùa đông những ngày xám ngắn, giá kiểu Đan Mạch cộng thêm trên gần như mọi hàng nhập khẩu, và các thị trấn chỉ nối với nhau bằng đường hàng không và biển.',
    culture:
      'Đời sống chạy theo mùa: hè là mùa tàu — câu bơn ngược lên vịnh, chuyến thuyền gia đình tới những khu định cư bỏ hoang, cả thủ đô xuống nước — còn mùa đông xếp lại mọi thứ quanh bóng tối và nhà thi đấu. Các thị trấn nhỏ đến mức tin tức quốc gia thật sự là tin địa phương, và ngày quốc khánh 21/6 kiêm luôn sinh nhật chung với kaffemik trong mỗi khu phố. Âm nhạc chạy từ rap Greenlandic đến pop Đan Mạch mà không cần xin lỗi ai.',
    people:
      'Kalaallisut là mô liên kết và tiếng Đan Mạch là ngôn ngữ làm việc thứ hai, nên người ngoài học một câu chào là mở được cánh cửa thật. Những cộng đồng vài trăm người biết cả việc của nhau và ra tay giúp — mẻ cá, chiếc xe tuyết hỏng, buổi lễ trưởng thành của một đứa trẻ. Hiếu khách mang tính thực dụng: bạn được cho ăn trước, hỏi chuyện sau, và được nhớ đến vào lần sau thị trấn gặp lại bạn.',
    costOfLiving:
      'Gần như mọi món trên kệ đến bằng tàu hay máy bay, nên đi chợ mang phụ phí nhập khẩu chồng lên mức giá Bắc Âu gốc, và một căn hộ khiêm tốn ở thủ đô nuốt một phần lớn tiền lương — lương công vụ và ngư nghiệp được nâng lên tương xứng, điều giúp người dân hơn là du khách. Nhà ở là nút thắt thật sự: Nuuk thiếu căn hộ mạn tính, và danh sách chờ là bước chuẩn trong mọi lần chuyển đi.',
    workday:
      'Tuần làm chạy theo khuôn Bắc Âu — văn phòng từ 8:00 đến 16:00, toàn thời gian nghĩa là 40 giờ, và những giờ nghỉ cà phê mà ai cũng dừng thật. Mỏ lương của Nuuk nghiêng về việc nhà nước, bệnh viện, nhà máy cá và cửa hàng, và các buổi họp trượt giữa Kalaallisut và tiếng Đan Mạch tùy ai có mặt trong phòng. Thứ Sáu chậm lại thành cà phê và bánh chung từ lâu trước khi kim đồng hồ bảo vậy.',
    evening:
      'Ngày khép sớm và tối xoay quanh nhà, với nhà thi đấu là trung tâm xã hội thật sự — tập bóng ném và bóng đá gánh những tháng tối, và cả gia đình cùng xuất hiện. Mùa hè lật ngược: tàu ra khơi dưới bầu trời chưa từng tối hẳn, và luôn có người dò vịnh tìm cá voi. Những buổi kaffemik cuối tuần — hội trà mở cửa dài cho sinh nhật, lễ trưởng thành và ngày đầu mùa săn — là các cuộc hẹn thật của lịch năm.',
    upsides: [
      'Bạn có thể đi thuyền, ngắm cá voi hoặc thả câu trong tầm mắt căn hộ của mình trên đảo lớn nhất thế giới.',
      'Bảo vệ lao động mạnh và y tế công cộng áp dụng, ở những thị trấn mà chuyến đi xấu nhất là năm phút đi bộ.',
      'Với chừng 57.000 người dọc trọn một bờ biển Bắc Cực, các thị trấn an toàn và nhỏ đủ để cảm thấy thân quen trong vài tuần.',
    ],
    downsides: [
      'Một mùa đông những ngày xám ngắn, giá kiểu Đan Mạch cộng thêm trên gần như mọi hàng nhập khẩu, và các thị trấn chỉ nối với nhau bằng đường hàng không và biển.',
      'Chăm sóc chuyên khoa thường nghĩa là bệnh viện quốc gia ở Nuuk, và nhiều khi tiếp nối bằng chuyến bay y tế sang Đan Mạch, nên khoảng cách là một yếu tố sức khỏe ở các khu định cư.',
      'Giữa nơi làm việc ưu tiên Kalaallisut, giấy tờ bằng ngoại ngữ và hàng chờ nhà ở có thể dài hơn hợp đồng đầu tiên, việc ổn định đòi quyết tâm thật sự.',
    ],
  },
};
