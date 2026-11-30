import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/europe-a.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_EUROPE_A: Record<string, CountryDossierProse> = {
  Albania: {
    tagline:
      'Những bãi biển Riviera, thị trấn cổ với kiến trúc đá từ thời Ottoman và sự hiếu khách nồng hậu đặc trưng của vùng Balkan.',
    realityCheck:
      'Ngoài các thành phố, tiền mặt vẫn là phương thức thanh toán phổ biến; chất lượng điện và đường sá không đồng đều, còn mưa mùa đông có thể khiến việc đi lại chậm trễ.',
    culture:
      'Nền văn hóa giao thoa giữa Địa Trung Hải và Balkan, nơi mâm cơm gia đình được coi trọng hơn mọi thiết chế: byrek (bánh filo nhân mặn) là món ăn sáng quen thuộc, phép tắc tiếp khách được xem là điều thiêng liêng, và những thập kỷ tự cô lập chỉ mới kết thúc cách đây không lâu, khiến sự cởi mở với người ngoài vẫn còn nguyên nét chân thành, chưa bị bào mòn. Người Hồi giáo, Chính thống giáo và Công giáo sống cạnh nhau, kết hôn khác đạo một cách tự nhiên; lịch sinh hoạt xoay quanh ngày lễ các thánh và những bữa trưa Chủ nhật kéo dài.',
    people:
      "Sự nhiệt tình của người dân có thể khiến người mới đến bất ngờ: bạn sẽ được mời ngồi vào bàn ngay lập tức, được nâng ly chúc mừng, và chẳng mấy chốc có thể tìm được một người họ hàng giúp giải quyết vấn đề bạn đang gặp phải. 'Besa' — truyền thống giữ lời hứa lâu đời — vẫn là nền tảng của những cam kết giữa người với người. Ai cũng muốn thể hiện sự hào phóng, còn chuyện ôm thù dai không phải nét thường thấy ở đây.",
    costOfLiving:
      'Khá rẻ so với mặt bằng châu Âu: nông sản ở chợ, bữa ăn nhà hàng và dịch vụ cắt tóc chỉ bằng một phần nhỏ giá ở Tây Âu; tiền thuê nhà ngoài trung tâm Tirana cũng tương đối dễ chịu. Hàng nhập khẩu và nhiên liệu đắt hơn, trong khi mức lương trong nước thấp khiến người dân vẫn phải chật vật. Giá thuê ven biển tăng mạnh vào mỗi mùa hè.',
    workday:
      'Buổi sáng thường bắt đầu bằng một ly macchiato trên sân hiên — lên lịch việc gì trước 10 giờ cũng khá lạc quan. Giờ làm việc thường từ 9:00 đến 17:00, bữa trưa là khoảng nghỉ thực sự, còn buổi cà phê chiều được xem như một phần thiết yếu của nhịp sống chứ không phải biểu hiện lười biếng. Ở Tirana, du lịch và các doanh nghiệp gia đình góp phần định hình nhịp làm việc.',
    evening:
      "Sau bữa tối, 'xhiro' — thói quen đi dạo buổi tối của cả thị trấn — đưa các gia đình ra khắp đại lộ, vòng qua tòa Pyramid và những bàn cà phê ở Blloku. Bữa tối có thể là fergesë (ớt nướng với phô mai) hoặc qofte nướng, kèm một ly raki; các quán trên sân hiên vẫn đông khách sau 10 giờ đêm.",
    upsides: [
      'Dãy Albanian Alps quanh Theth và Valbona có những cung đường trekking đầy thử thách cùng nhà nghỉ trong các ngôi làng đá, chỉ cách bờ biển vài giờ đi đường.',
      'Phà chạy qua đêm từ Durrës nối thẳng đến Bari, từ đó dễ dàng tiếp cận mạng lưới đường sắt Ý.',
      'Quán cà phê, nhà hàng và chợ nông sản có giá rất phải chăng, giúp người có thu nhập khiêm tốn vẫn duy trì được đời sống xã hội phong phú.',
    ],
    downsides: [
      'Ngoài các thành phố, tiền mặt vẫn là phương thức thanh toán phổ biến; chất lượng điện và đường sá không đồng đều, còn mưa mùa đông có thể khiến việc đi lại chậm trễ.',
      'Các thủ tục chính thức thường cần đến quan hệ cá nhân hơn là những quy trình minh bạch, thuận tiện — điều có thể dễ chịu cho đến khi chính bạn cần giải quyết giấy tờ.',
      "Đường sắt chở khách rất hạn chế, nên đi lại giữa các thành phố chủ yếu bằng 'furgon' (xe minivan ghép khách) trên những cung đường quanh co, cộng thêm cảnh ùn tắc ở Tirana.",
    ],
  },
  Andorra: {
    tagline:
      'Vi quốc gia miễn thuế nằm giữa dãy Pyrenees, với các khu trượt tuyết, đường mòn đi bộ và nhịp sống miền núi yên bình, ngăn nắp.',
    realityCheck:
      'Giấy phép cư trú yêu cầu khoản ký quỹ hoặc bằng chứng thu nhập, và phần lớn hoạt động tập trung ở hai thị trấn nằm trong thung lũng.',
    culture:
      "Hiến pháp Andorra có những nét đặc biệt hiếm thấy: tổng thống Pháp và một giám mục Catalan cùng giữ chức đồng thân vương, còn đất nước được chia thành bảy 'parròquies' (đơn vị hành chính tương đương giáo xứ), hình thành từ trước khi phần lớn quốc gia hiện đại ra đời. Tiếng Catalan là ngôn ngữ chính thức, được sử dụng song song với tiếng Tây Ban Nha và tiếng Pháp. Khi tuyết phủ kín các đèo núi, món 'escudella' (món hầm thịt và đậu gà nấu chậm) lại xuất hiện trên bếp gia đình. Cuộc sống ở đây ngăn nắp, gắn với các doanh nghiệp gia đình và yên tĩnh theo chủ ý.",
    people:
      'Người Andorra bản địa là thiểu số ngay trên đất nước mình — cộng đồng người Tây Ban Nha, Bồ Đào Nha và Pháp đông hơn họ — nên xã hội đã quen với việc đón nhận người mới đến. Phép lịch sự mang phong thái miền núi: khách bước vào cửa hàng thường được chào hỏi, còn các mối quan hệ cần nhiều mùa để vun đắp chứ không chỉ vài tuần. Những người sinh ra và lớn lên tại đây ở thế hệ thứ hai, dù có nguồn gốc nào, đều được xem đơn giản là người Andorra.',
    costOfLiving:
      'Nhờ chính sách thuế thấp và nền kinh tế bán lẻ phát triển, đồ điện tử, nhiên liệu và mỹ phẩm thường rẻ hơn Pháp và Tây Ban Nha; giá thực phẩm gần với mức ở Tây Ban Nha. Tuy nhiên, nhà ở là vấn đề lớn: nguồn cung ít, giá thuê tại các thị trấn trượt tuyết cao, và nhu cầu theo mùa càng khiến thị trường căng thẳng. Vé cáp treo và thiết bị trượt tuyết cũng là những khoản chi mùa đông dễ bị bỏ sót trong ngân sách.',
    workday:
      'Nền kinh tế nhỏ gọn với nhịp đi làm của một quốc gia vùng núi: văn phòng thường hoạt động khoảng 9:00–18:00, trong môi trường sử dụng song ngữ Tây Ban Nha–Catalan; ngân hàng, bán lẻ và ngành trượt tuyết quyết định phần lớn lịch làm việc. Ngành bán lẻ và du lịch điều chỉnh giờ theo cuối tuần và mùa vụ — nhiều người vẫn làm việc vào thứ Bảy.',
    evening:
      'Đêm thường kết thúc sớm ở đất nước miền núi này: các khu dân cư yên ắng từ khoảng 9 giờ tối, và bữa tối gia đình là nếp sinh hoạt phổ biến. Ngoại lệ là Caldea, khu spa nước nóng với kiến trúc tháp kính tại Escaldes-Engordany, nơi nhiều người đến thư giãn sau khi trời tối vào mùa đông.',
    upsides: [
      'Người dân thuộc nhóm có tuổi thọ cao nhất thế giới, với đi bộ đường dài và trượt tuyết là hoạt động thường nhật chứ không phải những thú vui phải lên kế hoạch riêng.',
      'Thuế thấp giúp đồ điện tử, mỹ phẩm và nhiên liệu rẻ hơn đáng kể so với hai nước láng giềng Pháp và Tây Ban Nha.',
      'Các sườn núi trượt tuyết, điểm xuất phát đường mòn và hồ nước nóng đều cách hầu hết các khu dân cư chỉ một quãng lái xe ngắn.',
    ],
    downsides: [
      'Giấy phép cư trú yêu cầu khoản ký quỹ hoặc bằng chứng thu nhập, và phần lớn hoạt động tập trung ở hai thị trấn nằm trong thung lũng.',
      'Gần như cần có ô tô: đường núi vào mùa đông khá khắc nghiệt, còn xe buýt thưa dần khi ra khỏi các thung lũng chính.',
      'Thị trường việc làm khá hạn hẹp, chủ yếu xoay quanh vận hành khu trượt tuyết, bán lẻ, ngân hàng và dịch vụ lưu trú — ngoài những lĩnh vực này không có nhiều lựa chọn.',
    ],
  },
  Austria: {
    tagline:
      'Vẻ thanh lịch cổ điển của di sản đế chế, những thung lũng Alps được gìn giữ chỉn chu và chất lượng sống hàng đầu.',
    realityCheck:
      'Cửa hàng đóng cửa nghiêm ngặt vào Chủ nhật, quy định giờ yên tĩnh (Ruhezeit) khá khắt khe, và chi phí ăn uống cùng dịch vụ cao.',
    culture:
      "Các nghi thức xã hội định hình đời sống hằng ngày: lời chào 'Grüß Gott' vang lên ở hầu hết các quầy giao dịch, mùa vũ hội biến mùa đông Vienna thành chuỗi sự kiện trang trọng, và phần lớn cư dân thủ đô sống trong nhà ở xã hội hoặc nhà thuê được trợ giá nhờ chương trình 'Gemeindebau' có lịch sử hơn một thế kỷ. Cuối tuần lên núi mới là hoạt động được mong chờ nhất — từ mùa xuân đến mùa thu, các chuyến tàu đầy người mang theo đồ leo núi. Nhạc cổ điển ở đây gần như một tiện ích công cộng, với giá vé hướng đến cư dân chứ không chỉ khách du lịch.",
    people:
      "Ban đầu khá nghiêm trang, nhưng khi đã thân thì rất gắn bó: những lần gặp đầu thường lịch sự và có chút giữ khoảng cách; tình bạn chân chính hình thành chậm, nhưng một khi đã có thì bền lâu. 'Grant' của người Vienna — thói quen càu nhàu nơi công cộng được nâng thành nghệ thuật — thường thể hiện sự thoải mái hơn là ác ý. Được mời đến nhà riêng là một dấu mốc quan trọng của sự thân thiết.",
    costOfLiving:
      'Danh tiếng đắt đỏ là có cơ sở, đặc biệt khi ăn nhà hàng hoặc sử dụng dịch vụ: một món chính hay một giờ làm của thợ chuyên nghiệp đều có giá đáng kể. Tuy vậy, hệ thống nhà ở đô thị lâu đời của Vienna giúp tiền thuê dễ chịu hơn London, Paris hay Zurich. Thực phẩm ở các siêu thị giá rẻ vẫn khá hợp túi tiền, và giao thông công cộng thuận tiện đến mức có thể sống không cần ô tô. Những chuyến nghỉ dưỡng trên núi mới là khoản khiến ngân sách tăng lên âm thầm.',
    workday:
      "Vienna có giờ làm khá nghiêm túc, thường từ 9:00 đến 17:30, với giờ nghỉ trưa lúc 12:00 được tuân thủ đúng giờ. Nhân viên tranh thủ các suất 'Mittagsmenü' (thực đơn trưa giá ưu đãi) và thực sự rời văn phòng để ăn. Cấp bậc công việc được coi trọng, chức danh thường được sử dụng, nhưng hết giờ là hết giờ — ở lại muộn không phải điều được đánh giá cao.",
    evening:
      'Buổi tối thường dành cho nấu ăn tại nhà hoặc ghé quán Heuriger trong khu phố — quán phục vụ rượu vang địa phương — nơi một bình Grüner Veltliner cùng đĩa thịt nguội có thể kéo dài cả buổi. Trong thành phố, người ta có thể thưởng thức một ly Melange tại quán cà phê lâu đời hoặc thong thả đi bộ quanh đại lộ Ring để khép lại ngày.',
    upsides: [
      'Phần lớn cư dân Vienna sống trong nhà ở do thành phố xây dựng hoặc trợ cấp, giúp tiền thuê được kiểm soát bằng chính sách thay vì phụ thuộc hoàn toàn vào biến động thị trường.',
      'Nước máy Vienna được dẫn bằng trọng lực từ các vùng thu nước suối trên dãy Alps qua hệ thống đường ống núi có lịch sử lâu đời.',
      'Tuyến đường sắt Semmering được UNESCO công nhận cùng tuyến hiện đại giúp các điểm xuất phát trekking trên núi nằm trong khoảng một giờ di chuyển từ thủ đô.',
    ],
    downsides: [
      'Cửa hàng đóng cửa nghiêm ngặt vào Chủ nhật, quy định giờ yên tĩnh (Ruhezeit) khá khắt khe, và chi phí ăn uống cùng dịch vụ cao.',
      'Sự trang trọng trong giao tiếp khiến việc hòa nhập mất thời gian: các nhóm bạn thường hình thành từ thời đi học, gia đình hoặc đồng nghiệp lâu năm, nên người mới có thể phải chờ nhiều năm mới được đón nhận.',
      'Mùa đông Vienna thường xám xịt, ẩm ướt và phủ sương mù — khác xa khung cảnh núi Alps như tranh cách đó khoảng hai giờ về phía tây.',
    ],
  },
  Belarus: {
    tagline:
      'Những đại lộ rộng lớn mang dấu ấn thời Xô viết, rừng nguyên sinh và đời sống công cộng ngăn nắp, ít phiền toái.',
    realityCheck:
      'Đàn áp chính trị và các lệnh trừng phạt khiến đời sống thường nhật bị cô lập; quy định nhập cảnh thay đổi thường xuyên và cần tham khảo hướng dẫn chính thức mới nhất.',
    culture:
      'Đời sống công cộng sạch sẽ và đúng giờ đến mức gần như hoàn hảo — sân ga metro không một hạt bụi, mọi thứ vận hành theo lịch — trong khi màu sắc của cuộc sống nằm ở không gian riêng: những câu chuyện bên bàn bếp, cuối tuần vào rừng và thói quen đi xem sân khấu, chứ không chỉ vào dịp đặc biệt. Lịch sinh hoạt kết hợp cả hai truyền thống, với Giáng sinh Chính thống giáo ngày 7 tháng 1 là ngày nghỉ bên cạnh dịp đón năm mới. Tiếng Nga chiếm ưu thế trong giao tiếp hằng ngày, còn tiếng Belarus hiện diện trong đời sống chính thức và trên biển hiệu.',
    people:
      'Người dân thường dè dặt và tôn trọng quy tắc nơi công cộng, nhưng một lời mời về nhà có thể làm thay đổi hoàn toàn không khí — sự hiếu khách thể hiện qua việc liên tục mời ăn và rót trà cho đến khi khách không thể từ chối thêm. Tình bạn một khi đã hình thành thường kéo dài hàng chục năm. Khi đã thân, họ có thể bày tỏ quan điểm rất thẳng thắn; riêng chuyện chính trị thì thường được giữ im lặng ở mọi nơi.',
    costOfLiving:
      'Chi phí nhìn chung thấp: thực phẩm, giao thông và tiện ích chỉ bằng một phần nhỏ so với mức ở Tây Âu, còn tiền thuê nhà ngoài trung tâm Minsk khá vừa phải. Vấn đề nằm ở nguồn cung hơn là giá cả — nhiều thương hiệu nhập khẩu, thiết bị điện tử và hàng chất lượng cao khó tìm hoặc bị bán với giá đội lên. Lương trong nước thấp, nhưng chi phí cho các nhu cầu cơ bản cũng thấp tương ứng.',
    workday:
      'Nhà nước vẫn giữ vai trò trung tâm trong nhịp sống: các bộ ngành, nhà máy và doanh nghiệp lớn thường vận hành theo ca 8:00–17:00 đúng giờ, còn metro Minsk đông khách theo lịch quen thuộc. Giờ nghỉ trưa chủ yếu để ăn uống nhanh, không kéo dài; tại nhiều thị trấn, đời sống hằng ngày vẫn xoay quanh doanh nghiệp quốc doanh lớn nhất địa phương.',
    evening:
      'Uống trà bên bàn bếp, đi dạo trên đại lộ Độc lập hoặc qua công viên Gorky, rồi ăn draniki (bánh khoai tây) — buổi tối thường gắn với sinh hoạt trong nhà. Cuối tuần là dịp về dacha (nhà nghỉ ngoại ô), vào rừng và hái nấm, quả mọng khi đúng mùa.',
    upsides: [
      'Khu bảo tồn Belovezhskaya Pushcha là nơi sinh sống của đàn bò rừng châu Âu giữa những khu rừng cổ xưa bậc nhất lục địa, cách Minsk vài giờ di chuyển.',
      'Vé opera, ballet và kịch được trợ giá đến mức người dân ở nhiều mức thu nhập vẫn có thể duy trì lịch thưởng thức nghệ thuật quanh năm.',
      'Metro, xe buýt và xe điện ở Minsk có mạng lưới rộng, hoạt động đúng giờ và giá rẻ, khiến ô tô thực sự không phải phương tiện bắt buộc.',
    ],
    downsides: [
      'Đàn áp chính trị và các lệnh trừng phạt khiến đời sống thường nhật bị cô lập; quy định nhập cảnh thay đổi thường xuyên và cần tham khảo hướng dẫn chính thức mới nhất.',
      'Tác động của các lệnh trừng phạt thể hiện rõ trên kệ hàng: nhiều thương hiệu phương Tây, phụ tùng và hàng nhập khẩu trở nên khan hiếm, đắt đỏ hoặc hoàn toàn không còn.',
      'Nền kinh tế chịu sự chi phối mạnh của nhà nước, nên doanh nghiệp tư nhân và công ty nước ngoài không nhiều — thị trường việc làm chủ yếu vận hành theo một mô hình duy nhất.',
    ],
  },
  Belgium: {
    tagline:
      'Những quảng trường thị trấn thời Trung cổ, bia thủ công đẳng cấp thế giới, nghệ thuật làm sô-cô-la tinh xảo và vị trí ngay trung tâm châu Âu.',
    realityCheck:
      'Thuế thu nhập cá nhân cao và mùa thu đông thường xuyên xám xịt, mưa gió.',
    culture:
      "Đời sống hằng ngày được định hình bởi một câu hỏi mà nhiều quốc gia khác chẳng mấy khi phải đặt ra: bạn đang ở vùng ngôn ngữ nào? Flanders, Wallonia và Brussels song ngữ đều có hệ thống cửa hàng, chính trị và trường học riêng; chỉ cần vượt qua ranh giới ngôn ngữ, không khí của cả con phố cũng có thể thay đổi. Mùa hè thuộc về 'kermis' — những hội chợ làng chiếm trọn quảng trường — còn cuối tuần thường hướng ra bờ biển để thưởng thức 'moules-frites' (hến ăn kèm khoai tây chiên).",
    people:
      'Khiêm tốn, thực tế và không thích phô trương; người Bỉ thường thích tranh luận quanh bàn ăn hơn là xã giao qua loa, và sẵn sàng nêu quan điểm khi bạn đã ngồi cùng bàn. Lòng trung thành là giá trị xã hội quan trọng: họ thường duy trì những nhóm bạn nhỏ nhưng bền chặt, thay vì quen biết rộng. Được nuôi dạy trong môi trường đa ngôn ngữ, họ chuyển đổi ngôn ngữ và cách giao tiếp rất tự nhiên.',
    costOfLiving:
      'Chi phí cao nhưng khác biệt theo khu vực: tiền thuê nhà ở Brussels và Antwerp khá nặng, món chính tại nhà hàng có giá ngang các thành phố đắt đỏ ở Tây Âu, và một buổi tối đi chơi có thể tiêu tốn nhanh chóng. Thực phẩm là điểm cân bằng — siêu thị thông thường có giá khá hợp lý — còn mạng lưới đường sắt dày đặc giúp nhiều người không cần ô tô. Dịch vụ và công thợ vẫn có giá cao.',
    workday:
      "Tuần làm việc 38 giờ là chuẩn pháp lý và phần lớn được tuân thủ, dù các cuộc họp tìm kiếm đồng thuận đôi khi kéo dài. Giờ làm thường khoảng 8:30–17:00; bữa trưa là một chiếc 'broodje' (bánh mì kẹp) hoặc suất ăn căng tin nhanh gọn. Thứ Sáu kết thúc bằng 'vrijdagmiddagborrel' — buổi uống bia chiều mở màn cho cuối tuần.",
    evening:
      "Khoai tây chiên mua ở 'frietkot' (quầy chiên nhỏ), ăn cùng mayonnaise tại bàn dã ngoại, là cách khép lại một ngày rất điển hình. Buổi tối thường chuyển sang các quán cà phê kiểu nâu — nội thất gỗ tối, trò chuyện vừa đủ nghe và mỗi lần thưởng thức một ly bia ngon — còn sáng Chủ nhật dành cho những phiên chợ gia đình.",
    upsides: [
      'Một trong những mạng lưới đường sắt dày đặc nhất châu Âu giúp Antwerp, Ghent và bờ biển nằm trong khoảng một giờ đi lại từ nhiều nơi làm việc.',
      'Brussels nằm ở vị trí giao điểm của châu Âu: Paris, Amsterdam, Cologne và London đều có thể đến bằng tàu cao tốc trong một chuyến đi ngắn ngày.',
      "Lễ hội 'Gentse Feesten' kéo dài mười ngày ở Ghent cùng lịch sự kiện dày đặc mang đến đời sống văn hóa phong phú của một thành phố lớn, với mức giá dễ chịu hơn Paris.",
    ],
    downsides: [
      'Thuế thu nhập cá nhân cao và mùa thu đông thường xuyên xám xịt, mưa gió.',
      'Thủ tục tại chính quyền địa phương (commune) nổi tiếng chậm chạp — đăng ký cư trú hoặc gia hạn giấy phép có thể kéo dài nhiều tháng với những lần đến quầy liên tiếp.',
      'Ranh giới ngôn ngữ ảnh hưởng trực tiếp đến cơ hội việc làm: nhiều vị trí yêu cầu tiếng Hà Lan hoặc tiếng Pháp, và nếu sống ở vùng không phù hợp với ngôn ngữ của mình, cơ hội có thể bị thu hẹp đáng kể.',
    ],
  },
  'Bosnia and Herzegovina': {
    tagline:
      'Những thung lũng núi, thị trấn cổ và văn hóa quán cà phê sôi nổi, gắn kết cộng đồng.',
    realityCheck:
      'Chất lượng không khí mùa đông có thể xấu đi ở một số thung lũng đô thị.',
    culture:
      "Những thung lũng miền núi có các thành phố nhỏ nơi ba tôn giáo cùng hiện diện — tháp minaret, tháp chuông nhà thờ và một giáo đường Do Thái cổ cùng nằm trên đường chân trời — với nhịp sống xoay quanh những bữa ăn dài và các cuộc trò chuyện còn dài hơn. 'Sevdah', dòng nhạc dân gian man mác buồn ra đời tại Sarajevo thời Ottoman, là âm thanh đặc trưng của nền văn hóa này: chậm rãi, da diết và hay nhất khi được nghe trực tiếp. Hai thực thể hành chính có ranh giới đan xen trên bản đồ, vì vậy thủ tục giấy tờ có thể khác nhau tùy bạn đang ở phần nào của đất nước.",
    people:
      'Người dân hào phóng và dành nhiều thời gian cho tình cảm: khách thường được mời ăn đến no quá mức, còn cuộc trò chuyện nhanh chóng trở nên sâu sắc — chỉ vài phút sau khi gặp, bạn có thể đã được hỏi về gia đình và cuộc sống riêng. Hài hước đen là cách người địa phương đối diện với khó khăn, và họ sử dụng nó rất điêu luyện. Những người ngoài biết sống chậm lại thường được đón nhận một cách tự nhiên, không cần nghi thức cầu kỳ.',
    costOfLiving:
      'Đây là một trong những nơi có chi phí sinh hoạt dễ chịu hơn cả ở châu Âu: bữa ăn tại quán, nông sản và tiền thuê nhà ngoài trung tâm Sarajevo chỉ bằng một phần nhỏ so với Croatia bên kia biên giới. Hàng nhập khẩu thường bị đội giá, còn mức lương trung bình rất thấp. Đồng mark chuyển đổi được neo vào euro, giúp giá cả tương đối ổn định.',
    workday:
      'Buổi sáng bắt đầu thong thả: một chiếc burek (bánh filo nhân thịt) cùng sữa chua trên đường đi làm, rồi ly cà phê đầu tiên dành cho chuyện trò. Văn phòng thường làm việc khoảng 8:00–16:00, và khoảng nghỉ cà phê kiểu Bosnia chậm rãi được xem là một phần của ngày làm việc, chứ không phải thời gian bị lấy mất khỏi công việc.',
    evening:
      'Korzo — cuộc dạo bộ buổi tối — mới là hoạt động chính: mọi người đi dọc Ferhadija hoặc len qua những con phố ở Baščaršija khi trời dịu mát. Bữa tối thường là ćevapi ăn cùng hành sống và bánh somun, sau đó là một ly cà phê có thể kéo dài đến gần nửa đêm.',
    upsides: [
      'Chèo bè vượt thác trên sông Neretva và Tara mang lại trải nghiệm ngang tầm các chuyến đi vùng Alps, nhưng chi phí thuê hướng dẫn và thiết bị thấp hơn nhiều.',
      'Liên hoan phim Sarajevo vào tháng 8 đưa điện ảnh quốc tế đến khắp thành phố và là sự kiện văn hóa nổi bật nhất trong năm.',
      'Tu viện dervish ở Blagaj, nằm cạnh cửa hang nơi dòng sông chảy ra, cùng cây cầu Mostar được phục dựng đều có thể dễ dàng ghé thăm từ hai thành phố lớn.',
    ],
    downsides: [
      'Chất lượng không khí mùa đông có thể xấu đi ở một số thung lũng đô thị.',
      'Làn sóng di cư đã khiến lực lượng lao động trẻ ở nhiều nơi suy giảm; các thị trấn có vẻ già hơn thực tế, và việc tìm dịch vụ chuyên môn đôi khi mất nhiều thời gian.',
      'Mạng lưới đường sắt rất hạn chế, còn đường bộ quanh co; đi giữa các thành phố thường phải chấp nhận những chuyến xe buýt chậm hoặc tự lái xe khá lâu.',
    ],
  },
  Bulgaria: {
    tagline:
      'Những bãi biển bên bờ Biển Đen, các thung lũng trồng hoa hồng và nho làm vang, cùng chi phí sinh hoạt tại các thành phố lớn thuộc hàng thấp nhất châu Âu.',
    realityCheck:
      'Hành chính chậm chạp, mùa đông đồng bằng xám xịt, và dân số già hoá ngoài Sofia và Plovdiv.',
    culture:
      "Ngày 1 tháng 3 là dịp đón 'Martenitsa' — những sợi chỉ đỏ trắng buộc vào cổ tay hoặc cành cây để cầu mong mùa xuân đến sớm — còn ngày 24 tháng 5 tôn vinh chính bảng chữ cái Cyrillic bằng các cuộc diễu hành của học sinh. Vi khuẩn tạo nên sữa chua truyền thống của Bulgaria mang tên đất nước này, một niềm tự hào âm thầm. Điệu múa dân gian 'Horo' xuất hiện trong hầu hết các đám cưới, và những ngọn núi là điểm hẹn cuối tuần quen thuộc của bất kỳ ai có sẵn giày trekking.",
    people:
      'Ban đầu khá dè dặt, sau đó mới ấm áp: người Bulgaria cần một chút thời gian để cởi mở, nhưng khi đã thân thiện thì sự hiếu khách có thể khiến bạn bất ngờ — kể cả việc liên tục mời ăn dù bạn chẳng hề đói. Cách gật đầu và lắc đầu trái với thông lệ ở nhiều nước — gật có thể mang nghĩa không — khiến người mới đến dễ nhầm ít nhất một lần. Tình bạn ở đây thường rất bền và gắn bó sâu sắc.',
    costOfLiving:
      'Một trong những nơi có chi phí sinh hoạt tại đô thị thấp nhất EU: bữa ăn nhà hàng, vé giao thông và tiền thuê nhà ở Sofia chỉ bằng một phần nhỏ so với các thủ đô Tây Âu; thị trấn nhỏ còn rẻ hơn nữa. Hàng nhập khẩu và ô tô là ngoại lệ, bởi giá thường theo mặt bằng phương Tây trong khi lương địa phương thấp hơn nhiều. Các khu nghỉ dưỡng trên núi vẫn có giá phải chăng ngoài những tuần cao điểm trượt tuyết.',
    workday:
      "Văn phòng ở Sofia thường làm việc từ 9:00 đến 18:00. Buổi sáng bắt đầu bằng banitsa (bánh pastry nhân phô mai) mua ở cửa lò bánh, ăn khi còn nóng tại bàn làm việc. Bữa trưa thường là 'biznes menyu' — suất ăn gồm súp, món chính và tráng miệng với giá chỉ bằng một chiếc sandwich ở Tây Âu — được tranh thủ trong khoảng 12:30 đến 14:00.",
    evening:
      'Buổi tối thường bắt đầu hơi muộn: một ly rakia cùng salad shopska trước món chính, rồi đi dạo trên đại lộ Vitosha hoặc vòng quanh công viên Borisova gradina. Mùa hè, các quán sân hiên vẫn nhộn nhịp sau nửa đêm; mùa đông, mọi người tụ tập trong các mehana (quán ăn truyền thống) với thịt nướng và nhạc dân gian.',
    upsides: [
      'Núi Vitosha nằm ngay rìa phía nam của mạng lưới xe buýt Sofia, giúp người dân có thể lên những cung đường trekking vùng núi chỉ trong khoảng một giờ từ thành phố.',
      'Plovdiv — từng là Thủ đô Văn hóa châu Âu năm 2019 — kết hợp nhà hát La Mã cổ và những con phố thời Ottoman trong một khu phố cổ dễ đi bộ.',
      'Các bãi biển Biển Đen ở Varna và Burgas vẫn có giá phải chăng và ít đông đúc vào tháng 6 và tháng 9.',
    ],
    downsides: [
      'Hành chính chậm chạp, mùa đông đồng bằng xám xịt, và dân số già hoá ngoài Sofia và Plovdiv.',
      'Sofia nằm trong một lòng chảo thung lũng, khiến hiện tượng nghịch nhiệt mùa đông giữ khói bụi phủ kín thành phố suốt nhiều ngày.',
      'Hệ thống y tế công thường có thời gian chờ dài, nên bảo hiểm tư nhân và tự chi trả cho dịch vụ chăm sóc là lựa chọn phổ biến trên thực tế.',
    ],
  },
  Croatia: {
    tagline:
      'Làn nước Adriatic trong vắt, những cung điện ven biển mang kiến trúc Venice, văn hóa cà phê thư thái và hàng nghìn hòn đảo.',
    realityCheck:
      'Các thị trấn ven biển tĩnh lặng và dịch vụ đóng cửa suốt mùa đông thấp điểm, còn lương nội địa vẫn thấp.',
    culture:
      'Croatia là đất nước có bản sắc vùng miền rõ nét: sự thư thái của vùng duyên hải Dalmatia, nhịp sống nhanh gọn ở miền lục địa và truyền thống làng quê Slavonia — mỗi vùng đều có khẩu vị ẩm thực và giọng địa phương riêng. Việc làm dầu ô-liu và rượu vang trong gia đình vẫn là hoạt động thường nhật, chứ không chỉ để trưng bày di sản: tháng 10 là mùa thu hoạch, tháng 11 là mùa ép. Lịch Công giáo định hình cả năm, với ngày lễ các thánh cũng trở thành dịp hội làng dọc khắp bờ biển.',
    people:
      'Người Croatia thẳng thắn, dí dỏm và thường nhanh chóng bày tỏ quan điểm — người Dalmatia đặc biệt thích trêu đùa qua lại như một cách thể hiện sự thân thiện. Sự hiếu khách có những quy tắc riêng: bạn sẽ được mời thưởng thức những gì ngon nhất trong nhà, và lời từ chối thường khó được chấp nhận. Một người quen gặp vào mùa hè mà quay lại vào mùa đông có thể đã được xem như người nhà.',
    costOfLiving:
      'Chi phí ở mức trung bình theo tiêu chuẩn EU, nhưng có thêm phần chênh lệch do du lịch: tiền thuê nhà và hóa đơn nhà hàng tại Split, Dubrovnik tăng mạnh vào tháng 7 và tháng 8, trong khi Zagreb và các thành phố nội địa rẻ hơn đáng kể quanh năm. Thực phẩm có giá hợp lý; sống trên đảo phát sinh thêm chi phí phà và hàng hóa nhập vào. Euro được đưa vào sử dụng năm 2023, giúp chấm dứt việc phải quy đổi kuna trong đầu.',
    workday:
      'Ngày làm việc thường bắt đầu bằng một ly kava (cà phê) có thể kéo dài cả tiếng — không ai vội vàng với ly đầu tiên, và nhiều quyết định quan trọng thực ra được bàn tại đây. Văn phòng thường làm việc từ 8:00–16:00 hoặc 9:00–17:00, còn các thị trấn ven biển điều chỉnh nhịp sống theo mùa du lịch hè.',
    evening:
      "Sau giờ làm là 'fjaka' — nghệ thuật tận hưởng sự nhàn nhã theo phong cách Dalmatia — rồi đến korzo, cuộc dạo bộ buổi tối: mọi người đi dọc Riva ở Split hoặc bờ biển Zadar trước bữa tối. Cá nướng ăn cùng cải cầu vồng và khoai tây là món quen thuộc, còn uống cà phê lúc 9 giờ tối hoàn toàn bình thường.",
    upsides: [
      'Việc gia nhập khu vực đồng euro và Schengen từ tháng 1 năm 2023 giúp giảm đáng kể thời gian chờ ở biên giới và những bất tiện về đổi tiền khi đi lại trong EU.',
      'Các lối đi lát ván quanh hồ Plitvice cùng nhiều vườn quốc gia nằm trong tầm chuyến đi cuối tuần từ cả hai thành phố lớn.',
      'Từ tháng 10 đến tháng 5, vùng Adriatic vào mùa thấp điểm, cho phép cư dân tận hưởng chính bờ biển ấy với mức giá địa phương.',
    ],
    downsides: [
      'Các thị trấn ven biển tĩnh lặng và dịch vụ đóng cửa suốt mùa đông thấp điểm, còn lương nội địa vẫn thấp.',
      'Tháng 7 và tháng 8, giá cả ven biển có thể tăng gấp đôi — từ nhà hàng, chỗ đậu xe đến phòng nghỉ đều chuyển sang mức giá dành cho khách du lịch gần như chỉ sau một đêm.',
      'Cơ quan hành chính vẫn yêu cầu chữ ký và đến trực tiếp quầy; những việc mà phần còn lại của châu Âu xử lý trực tuyến đôi khi vẫn cần công chứng viên.',
    ],
  },
  Cyprus: {
    tagline:
      'Cuộc sống trên hòn đảo ngập nắng, nơi văn hóa của cộng đồng người Síp gốc Hy Lạp và gốc Thổ Nhĩ Kỳ cùng tồn tại, bên cạnh môi trường thuế thấp hấp dẫn doanh nghiệp.',
    realityCheck:
      'Một hòn đảo chia đôi: dịch vụ, bất động sản và di chuyển khác nhau giữa nam và bắc; mùa hè dữ dội.',
    culture:
      "Lái xe bên trái, xếp hàng theo phong cách Anh và giao dịch bằng tiếng Anh — di sản thuộc địa ảnh hưởng đến đời sống hằng ngày nhiều hơn phần lớn cư dân nhận ra. Phương ngữ Hy Lạp của người Síp có âm điệu riêng, còn các 'kafeneia' (quán cà phê truyền thống) ở làng quê vẫn là nơi thế hệ lớn tuổi tụ họp và bàn chuyện cộng đồng. 'Siga siga' — cứ từ từ — không chỉ là một câu nói mà gần như là triết lý sống; cái nóng từ tháng 5 đến tháng 10 càng khiến nhịp sống ấy trở nên tất yếu.",
    people:
      'Người dân hoạt ngôn, thân thiện và có mạng lưới quan hệ rộng đến mức gần như ai cũng biết họ hàng của người khác. Một lời giới thiệu trực tiếp thường đáng tin hơn bất kỳ trang đánh giá nào. Gia đình là trung tâm của đời sống, và khi đã quen biết, lời mời thường đến rất nhanh. Hiếu khách còn thể hiện qua việc nhất quyết mời bạn ăn thêm, như một niềm tự hào.',
    costOfLiving:
      'Chi phí trên đảo khá cao: thực phẩm đắt hơn Hy Lạp đại lục, nhiên liệu có giá cao, còn tiền thuê nhà ở Limassol đã tăng lên mức thuộc hàng đắt đỏ nhất châu Âu. Ăn ngoài vẫn khá phải chăng tại các quán taverna bình dân, nhưng sẽ tốn kém hơn nhiều ở khu bến du thuyền. Cơ cấu lương và thuế thấp giúp cư dân bù đắp phần nào chi phí này.',
    workday:
      'Các chuẩn mực chịu ảnh hưởng Anh vẫn phổ biến: tiếng Anh là ngôn ngữ kinh doanh mặc định, cuộc họp thường bắt đầu đúng giờ, và cơ quan công quyền mở cửa sớm — nhiều nơi từ 7:30 đến 8:30 — rồi đóng cửa vào giữa buổi chiều. Khu vực tư nhân thường làm việc lâu hơn, với điều hòa chống lại cái nóng kéo dài từ tháng 5 đến tháng 10.',
    evening:
      'Bữa tối tại taverna là điểm nhấn của buổi tối — những đĩa meze phong phú, halloumi nướng và cá dưới giàn nho, kéo dài hai đến ba giờ trong không khí thong thả. Mùa hè có thêm những buổi bơi lúc hoàng hôn và đi dạo ven biển ở Limassol, Larnaca; mùa đông là bóng đá trên TV quán cùng một ly Commandaria.',
    upsides: [
      'Tiếng Anh được sử dụng rộng rãi — hợp đồng, bệnh viện và cơ quan nhà nước đều có thể làm việc thuận tiện bằng ngôn ngữ này.',
      'Thuế doanh nghiệp 12,5% giúp thị trường việc làm chuyên môn và startup có tính quốc tế cao hơn đáng kể.',
      'Mùa bơi kéo dài từ tháng 5 đến tận tháng 11, khiến bãi biển trở thành lựa chọn sau giờ làm ngày thường chứ không chỉ dành cho kỳ nghỉ.',
    ],
    downsides: [
      'Một hòn đảo chia đôi: dịch vụ, bất động sản và di chuyển khác nhau giữa nam và bắc; mùa hè dữ dội.',
      'Không có đường sắt, còn mạng lưới xe buýt thưa dần khi ra khỏi các thành phố chính — cuộc sống trên đảo phụ thuộc vào ô tô, và tình trạng giao thông phản ánh rõ điều đó.',
      'Hạn hán kéo dài cùng sự phụ thuộc vào nước khử muối khiến nguồn nước trở thành vấn đề thực sự; các biện pháp hạn chế có thể được áp dụng trong mùa hè khô hạn.',
    ],
  },
  'Czech Republic': {
    tagline:
      'Những ngọn tháp Gothic như bước ra từ truyện cổ tích, truyền thống bia pilsner nổi tiếng, phố cổ thuận tiện cho việc đi bộ và vị trí ngay trung tâm châu Âu.',
    realityCheck:
      'Tiếng Séc nổi tiếng khó với người nước ngoài, và giấy tờ hành chính thường chậm.',
    culture:
      "Nếp sống gia đình Bohemia pha chút chất sân khấu: truyền thống cá chép Giáng sinh từng khiến nhiều gia đình giữ cá sống trong bồn tắm trước ngày lễ; việc đi hái nấm cuối tuần được xem nghiêm túc như một môn thể thao; còn văn hóa 'chata' (nhà nghỉ ở vùng quê) khiến Prague vắng người vào mỗi thứ Sáu. Nghệ thuật múa rối, óc hài hước phi lý và nhạc cổ điển đều ăn sâu vào bản sắc văn hóa. Tôn giáo ít ảnh hưởng đến đời sống thường nhật — lịch làm việc và sinh hoạt gần như hoàn toàn thế tục.",
    people:
      'Người Séc thường dè dặt, hài hước khô khan và không thích sự khoa trương; họ đánh giá sự chân thành qua việc bạn không cố thể hiện quá nhiều. Những câu chuyện xã giao thường ngắn gọn, còn tình bạn hình thành từ từ qua các bữa ăn chung và những chuyến đi bộ. Người Séc thường xuyên tự trào về chính đất nước mình; nếu bạn có thể cùng tham gia những lời bình luận châm biếm ấy, bạn đã tiến được nửa chặng đường để hòa nhập.',
    costOfLiving:
      'Giá cả ở trung tâm Prague đã tiệm cận mức Tây Âu, nhưng vé giao thông, thực phẩm và sinh hoạt ở những khu phố cách trung tâm một quãng vẫn khá vừa túi tiền. Tiền thuê nhà là vấn đề lớn — khu lõi thành phố có giá theo nhu cầu du lịch và nguồn căn hộ cho thuê hạn chế. Brno cùng các thành phố vùng rẻ hơn thủ đô rõ rệt.',
    workday:
      "Giờ làm phổ biến là 8:00–16:30 hoặc 9:00–17:00; tàu điện đưa mọi người đi lại thuận tiện, còn làm thêm giờ không phải điều được khuyến khích. 'Denní menu' là nét đặc trưng của ngày làm việc: nhà hàng phục vụ thực đơn trưa cố định gồm súp và món chính, thường từ 11:00 đến 14:00, và nhiều văn phòng gần như vắng người đúng vào khung giờ ấy.",
    evening:
      "Sau giờ làm, ghé quán pub trong khu phố hoặc vườn bia ('letní zahrádka') uống một ly pivo gần như là thói quen cộng đồng. Bữa tối thường có goulash ăn cùng knedlíky (bánh bột mì hấp) hoặc schnitzel, rồi buổi tối khép lại khá sớm nếu so với các nước Nam Âu.",
    upsides: [
      'Vé giao thông năm ở Prague bao gồm tàu điện, metro, xe buýt và cả đường sắt leo núi Petřín, với chi phí thấp hơn số tiền nhiều người châu Âu trả cho một tháng đi lại.',
      'Tàu hỏa kết nối Prague với Berlin, Vienna, Kraków và Budapest chỉ trong vài giờ — khiến Czech Republic trở thành điểm giao thông thuận tiện của Trung Âu.',
      'Những hẻm núi đá sa thạch ở Bohemian Switzerland và các khu rừng Šumava đều nằm trong tầm chuyến đi cuối tuần bằng tàu từ thủ đô.',
    ],
    downsides: [
      'Tiếng Séc nổi tiếng khó với người nước ngoài, và giấy tờ hành chính thường chậm.',
      'Thị trường thuê nhà ở Prague khan hiếm và thường kèm phí môi giới cao; căn hộ tốt được thuê rất nhanh, còn giá ở trung tâm chịu ảnh hưởng mạnh của nhu cầu du lịch.',
      'Các cửa hàng nhỏ và dịch vụ ở ngoài đô thị vẫn thường ưu tiên tiền mặt hơn mức mà những người mới quen thanh toán bằng thẻ có thể mong đợi.',
    ],
  },
  Denmark: {
    tagline:
      'Không khí ấm cúng theo tinh thần hygge, mạng lưới đường cao tốc dành cho xe đạp hàng đầu thế giới, thiết kế đặc trưng Đan Mạch và mức độ tin cậy xã hội rất cao.',
    realityCheck:
      'Mùa đông tối tăm và nhiều gió, cạnh tranh nhà ở gay gắt tại Copenhagen, và chi phí ăn uống bên ngoài đắt đỏ.',
    culture:
      "Văn hóa đề cao sự đồng thuận và không khuyến khích thái độ tự cho mình là hơn người: 'Janteloven' — luật Jante, một quy tắc bất thành văn không khuyến khích ai tỏ ra vượt trội — khiến việc khoe khoang dễ bị xã hội đánh giá không hay. Tháng 12 là mùa 'julefrokost', những bữa tiệc trưa Giáng sinh nối tiếp nhau với cá trích, rượu snaps và các bài phát biểu; còn mùa hè dồn cả năm gặp gỡ, giao lưu vào sáu tuần ngập ánh sáng. Cửa nhà để mở, xe nôi đậu bên ngoài quán cà phê và xe đạp không khóa là những cảnh thường ngày, chứ không phải chuyện hiếm để kể lại.",
    people:
      'Thân thiện nhưng vẫn có những ranh giới xã hội nhất định: người Đan Mạch dễ làm quen nhưng không dễ trở thành bạn thân. Các mối quan hệ từ thời thơ ấu và những nhóm sinh hoạt câu lạc bộ thường bền vững suốt đời, còn lịch hẹn có thể kín trước hàng tuần. Họ thẳng thắn một cách nhẹ nhàng nhưng chân thành; khi nói không, họ không cần vòng vo hay tìm cách xoa dịu. Một khi đã được xem là người trong nhóm, bạn có thể nhận được sự gắn bó kéo dài hàng chục năm.',
    costOfLiving:
      'Mức giá đắt đỏ là có thật: món chính ở nhà hàng, taxi và hầu hết các dịch vụ đều có giá rất cao, trong khi cuộc cạnh tranh nhà ở tại Copenhagen vô cùng gay gắt. Thực phẩm ở các siêu thị bình dân vẫn có giá tương đối phải chăng, và phần lớn người dân không cần ô tô nhờ xe đạp cùng phương tiện công cộng đáp ứng hầu hết nhu cầu đi lại. Thuế được dùng để chi trả cho y tế, chăm sóc trẻ em và giáo dục, không phải trả thêm hóa đơn riêng.',
    workday:
      "Tuần làm việc tiêu chuẩn là 37 giờ và các văn phòng thực sự tôn trọng giới hạn đó: nhân viên thường có mặt lúc 8:30 và ra về lúc 4:30. Bữa trưa là đồ ăn tự mang theo 'madpakke' hoặc bánh mì lúa mạch đen ở căng tin. Phân cấp nơi công sở gần như không đáng kể, và nhiều nhóm khép lại tuần làm việc bằng món bánh ngọt thứ Sáu.",
    evening:
      "Buổi tối thường xoay quanh 'foreningsliv' — đời sống câu lạc bộ với các hoạt động thể thao có tổ chức, hướng đạo và tình nguyện, vốn có thể chiếm khá nhiều thời gian của các bậc cha mẹ — hoặc những giờ phút hygge thư thái tại nhà. Mùa hè, các hồ bơi ngoài trời ở khu cảng Islands Brygge đông kín người đến bơi sau giờ làm.",
    upsides: [
      "'Flexicurity' — cơ chế tuyển dụng linh hoạt đi kèm mạng lưới an sinh xã hội vững chắc — giúp việc chuyển việc và khởi nghiệp bớt căng thẳng, rủi ro.",
      'Tuyến kết nối Øresund giúp bạn đi tàu từ trung tâm Copenhagen đến Malmö và miền nam Thụy Điển chỉ trong khoảng ba mươi lăm phút.',
      'Mùa hè, trời vẫn sáng sau 10 giờ tối, khiến người dân đổ ra các bờ sông, công viên và những bữa tiệc ngoài vườn cho đến khi mùa hè kết thúc.',
    ],
    downsides: [
      'Mùa đông tối tăm và nhiều gió, cạnh tranh nhà ở gay gắt tại Copenhagen, và chi phí ăn uống bên ngoài đắt đỏ.',
      'Kết bạn thân khi đã trưởng thành là một quá trình chậm chạp: những nhóm bạn từ trường học và câu lạc bộ thường gắn bó suốt đời, ít khi mở rộng, nên người mới có thể phải chờ nhiều năm mới nhận được một lời mời thực sự.',
      'Ô tô chịu thuế rất nặng: phí đăng ký có thể khiến giá xe tăng gấp đôi hoặc gấp ba, buộc đất nước duy trì lối sống ưu tiên xe đạp dù bạn có thích hay không.',
    ],
  },
  Estonia: {
    tagline:
      'Chính phủ tiên phong trong số hóa dịch vụ công, khu phố cổ Tallinn từ thời Trung cổ và những cánh rừng thông bạt ngàn bên bờ Baltic.',
    realityCheck:
      'Mùa đông tối dài, thị trường nhỏ xoay quanh Tallinn, và tiếng Estonia hay tiếng Nga cần cho một số thủ tục hành chính.',
    culture:
      "Estonia là đất nước của những người yêu ca hát: các lễ hội 'Laulupidu', từng góp phần chấm dứt chế độ Xô viết, vẫn thu hút hàng chục nghìn người cùng cất tiếng hát tại một khán đài ngoài trời được xây dựng riêng cho sự kiện này. Hát hợp xướng vẫn là một thú vui phổ biến, chứ không phải hoạt động chỉ dành cho một nhóm nhỏ. Truyền thống tắm sauna bằng khói được UNESCO ghi danh vẫn được gìn giữ ở vùng đông nam, còn các đầm lầy Soomaa là nơi lý tưởng để đi bộ bằng giày tuyết qua những cảnh quan gần như chưa bị con người tác động. Hơn một nửa diện tích đất nước được bao phủ bởi rừng, và người Estonia thường xuyên tìm đến những khu rừng ấy.",
    people:
      'Ấm áp một cách kín đáo và không thích những cuộc trò chuyện vô thưởng vô phạt: người Estonia nói thẳng điều mình nghĩ, ít bắt chuyện xã giao về thời tiết và xem sự im lặng trong cuộc trò chuyện là điều tự nhiên, không hề khó xử. Họ thể hiện tình bạn qua những việc cùng làm — một chuyến đi bộ xuyên đầm lầy, một địa điểm câu cá quen thuộc hay lời mời đến nghỉ tại căn nhà gỗ. Người ngoài biết tôn trọng sự dè dặt của họ thường sẽ thấy họ cởi mở khá nhanh.',
    costOfLiving:
      'Là nước đắt đỏ nhất trong ba quốc gia Baltic, nhưng Estonia vẫn rẻ hơn đáng kể so với các nước Bắc Âu bên kia biển. Tiền thuê nhà và thực phẩm ở Tallinn cao hơn Riga và Vilnius, nhưng mức lương cũng cao hơn. Rượu chịu thuế khá nặng. Các hoạt động cuối tuần chủ yếu là khám phá rừng, đầm lầy và bờ biển — những nơi hầu như không tốn phí, góp phần giúp ngân sách sinh hoạt thực tế dễ thở hơn so với mặt bằng giá cả.',
    workday:
      "Cuộc sống hằng ngày gần như không gặp trở ngại nhờ các dịch vụ số: nộp thuế, lấy đơn thuốc và xử lý giấy tờ đều có thể hoàn thành trong vài phút. Tuy vậy, giờ làm việc văn phòng vẫn khá truyền thống, khoảng 9:00–18:00, với một bữa trưa nóng tử tế, thường là món đặc biệt trong ngày 'päevapraad'. Ngành công nghệ và startup tại Tallinn có xu hướng làm việc linh hoạt, hỗ trợ làm từ xa và sử dụng tiếng Anh phổ biến.",
    evening:
      'Mùa hè, ánh sáng ban ngày kéo dài khiến các sân hiên quán cà phê đông khách đến tận nửa đêm. Mùa đông, mọi người chuyển vào trong nhà để đi sauna, chơi board game và nấu ăn. Những người ưa thử thách còn duy trì thói quen quanh năm: ngâm mình trong làn nước lạnh ở Pirita hoặc một hồ giữa rừng, rồi vào sauna làm ấm cơ thể.',
    upsides: [
      'Chương trình e-Residency cho phép người không cư trú thành lập và điều hành một công ty đăng ký tại EU hoàn toàn trực tuyến thông qua hạ tầng số của Estonia.',
      'Phà Tallinn–Helsinki mất khoảng hai giờ, giúp bạn dễ dàng đến thủ đô Phần Lan cho một chuyến đi cuối tuần.',
      'Những khu rừng ven biển và công viên quanh các trang viên ở Lahemaa cách thủ đô chưa đến một giờ lái xe.',
    ],
    downsides: [
      'Mùa đông tối dài, thị trường nhỏ xoay quanh Tallinn, và tiếng Estonia hay tiếng Nga cần cho một số thủ tục hành chính.',
      'Muốn tiếp cận dịch vụ y tế chuyên sâu thường phải có giấy chuyển tuyến và chờ đợi lâu. Các dịch vụ tốt nhất tập trung ở Tallinn và Tartu, còn những trường hợp không khẩn cấp thường phải xếp hàng.',
      'Chủ nhật yên ắng đến lạ thường: cửa hàng đóng cửa sớm, và bên ngoài hai thành phố lớn, lựa chọn vui chơi cuối tuần chủ yếu chỉ còn rừng và nhà.',
    ],
  },
  Finland: {
    tagline:
      'Quốc gia thường xuyên đứng đầu bảng xếp hạng hạnh phúc, văn hóa sauna đặc sắc, những cánh rừng phương Bắc nguyên sơ và nhịp sống thanh bình.',
    realityCheck:
      'Những mùa đông Bắc Âu dài và giá lạnh, giao tiếp hướng nội với small talk hiếm hoi, và thuế rượu cao.',
    culture:
      "'Sisu' — từ không có cách dịch tương đương, diễn tả ý chí bền bỉ và khả năng chịu đựng đến cùng — là một phần cốt lõi trong bản sắc Phần Lan. Lịch sinh hoạt trong năm cũng phản ánh điều đó: giữa mùa hè, mọi người đến 'mökki' (nhà nghỉ ven hồ) để bơi lội, đốt lửa trại và chịu trận với muỗi; còn tháng 12 là mùa của nến và những bữa tiệc 'pikkujoulu'. Đáng ngạc nhiên là tango cũng thực sự được người Phần Lan yêu thích, đến mức có cả lễ hội mùa hè riêng. Không quốc gia nào có mức tiêu thụ cà phê bình quân đầu người cao hơn Phần Lan.",
    people:
      'Sự ấm áp được thể hiện qua hành động thay vì lời nói — lời mời đến nhà nghỉ ven hồ, chia sẻ địa điểm câu cá yêu thích hay lặng lẽ rót thêm đồ uống cho ai đó mà không cần hỏi. Để trở thành bạn của một người Phần Lan không phải chuyện dễ, nhưng một khi đã vượt qua được khoảng cách ban đầu, tình bạn thường rất bền chặt. Việc ở một mình nơi công cộng được tôn trọng như quyền riêng tư chính đáng, chứ không bị xem là điều bất thường.',
    costOfLiving:
      'Helsinki thuộc nhóm thành phố có chi phí ăn uống và dịch vụ đắt đỏ nhất, dù tiền thuê nhà vẫn thấp hơn Stockholm và Copenhagen; giá cả cũng giảm dần khi đi về phía bắc. Các khu chợ đồ cũ là một phần quen thuộc của đời sống thường ngày, chứ không phải thú vui của một nhóm nhỏ. Phần lớn hoạt động cuối tuần — đi hồ, vào rừng hay nghỉ tại nhà gỗ — đều hoàn toàn miễn phí.',
    workday:
      'Ngày làm việc thường bắt đầu sớm và kết thúc sớm: thời lượng tiêu chuẩn khoảng 7,5 giờ, thường từ 8:00 đến 16:00. Bữa trưa tại căng tin công ty được trợ giá là một điều đáng quý trong đời sống Phần Lan: một bữa nóng đủ ba món chỉ với khoảng 100 nghìn ₫. Các nhóm làm việc ít phân cấp, chuyện xã giao không nhiều và các cuộc họp thường ngắn gọn.',
    evening:
      "Đi sauna vào buổi tối gần như là thói quen hằng ngày, dù ở nhà hay tại nhà tắm công cộng, thường sau đó là xúc xích 'saunamakkara' nướng và một ly bia. Mùa hè có những buổi bơi hồ dưới ánh sáng gần như bất tận; mùa đông là thời gian dành cho nến, ghế sofa và những buổi tối đi ngủ sớm.",
    upsides: [
      "'Jokamiehenoikeus' — quyền tiếp cận thiên nhiên của mọi người — cho phép bạn cắm trại, đi bộ đường dài và hái lượm trên gần như mọi loại đất, kể cả đất tư nhân, miễn là tuân thủ một số giới hạn nhất định.",
      'Nhiều nghiên cứu quốc tế liên tục xếp không khí Phần Lan vào nhóm trong lành nhất thế giới.',
      'Luật quy định thời gian nghỉ hè khá dài, và tháng 7 thể hiện điều đó rõ nhất: văn phòng vắng người suốt nhiều tuần mà chẳng ai thấy cần phải xin lỗi.',
    ],
    downsides: [
      'Những mùa đông Bắc Âu dài và giá lạnh, giao tiếp hướng nội với small talk hiếm hoi, và thuế rượu cao.',
      'Hầu hết công việc bên ngoài ngành công nghệ quốc tế đều sử dụng tiếng Phần Lan, vì vậy học ngôn ngữ này là điều cần thiết nếu bạn muốn gắn bó lâu dài.',
      'Ngoài Helsinki, khoảng cách giữa các địa điểm rất xa và dịch vụ thưa thớt. Muốn tiếp cận các dịch vụ chuyên khoa, gần như bất kể lĩnh vực nào, có thể bạn sẽ phải đi về phía nam.',
    ],
  },
  Hungary: {
    tagline:
      'Văn hóa quán cà phê lâu đời và sang trọng ở Budapest, các nhà tắm khoáng nóng và vùng trồng nho làm vang dọc thung lũng sông với chi phí thuộc hàng thấp nhất EU.',
    realityCheck:
      'Một số quyền tự do dân sự và tự do báo chí bị chính sách chính phủ làm nguội lạnh; muốn xử lý giấy tờ thì tiếng Hungary là bắt buộc.',
    culture:
      "Tiếng Hungary có nguồn gốc và cấu trúc hoàn toàn khác biệt so với các ngôn ngữ xung quanh, góp phần hình thành một nền văn hóa chuộng chơi chữ, thuộc thơ và tranh luận như một thú vui. 'Pálinka' (rượu mạnh chưng cất từ trái cây) là thức uống quen thuộc trong những dịp nâng ly chúc mừng; gulyás là món ăn thường có trong bữa cơm gia đình, chứ không chỉ là món được đưa vào thực đơn để chiều khách du lịch. Các nhóm múa dân gian vẫn là những tổ chức sinh hoạt cộng đồng thực thụ. Tính cách chung của người dân có phần thiên về hài hước đen tối; than thở cũng được xem như một nghệ thuật trò chuyện và được thực hành đầy tự hào.",
    people:
      'Hóm hỉnh, thích tranh luận và hiếu khách theo lối truyền thống: khách đến nhà thường được chủ nhà liên tục mời ăn thêm, còn lời mời dùng bữa tối đồng nghĩa với việc dành hàng giờ bên nhau chứ không phải chỉ ghé qua vài phút. Sự ấm áp thường đi kèm một chút mỉa mai. Bi quan gần như trở thành một cách nói chuyện chung, thay vì chỉ là tâm trạng cá nhân; còn khi lòng tin đã được xây dựng, mối quan hệ thường sâu sắc và chân thành.',
    costOfLiving:
      'Hungary là lựa chọn có chi phí hợp lý ở Trung Âu: thực phẩm tại các khu chợ, phương tiện công cộng và hầu hết dịch vụ đều rẻ hơn Vienna, thành phố nằm cách đó chỉ một giờ về phía tây, rất nhiều. Giá thuê nhà ở Budapest tăng theo nhu cầu nhưng vẫn thấp hơn Tây Âu, còn các tỉnh có chi phí rẻ hơn đáng kể. Đồng forint biến động khiến hàng điện tử và ô tô nhập khẩu trở nên đắt đỏ so với mức lương trong nước.',
    workday:
      "Các văn phòng ở Budapest thường làm việc từ 9:00 đến 17:00, còn giờ nghỉ trưa là thời điểm của 'napi menü' — suất ăn trưa theo thực đơn cố định được viết trên bảng, thường gồm một món súp và một món chính, giúp các nhà hàng trong thành phố luôn đông khách vào buổi trưa. Khu vực công có quy mô lớn và môi trường làm việc khá hình thức; trong khi đó, các văn phòng startup và công nghệ tại thủ đô thường linh hoạt hơn, với tiếng Anh là ngôn ngữ làm việc chính.",
    evening:
      'Các ruin bar là nét đặc trưng của đời sống về đêm Budapest: sân trong phủ đầy graffiti của Szimpla Kert thu hút cả người địa phương lẫn du khách. Tuy nhiên, nhiều buổi tối lại giản dị hơn: ăn một chiếc bánh lángos hoặc dùng bữa ở nhà, rồi đi dạo dọc sông Danube. Tháng 12, các khu chợ Giáng sinh có thêm rượu vang nóng.',
    upsides: [
      'Các thị trấn ven hồ và những ngọn đồi trồng nho quanh hồ Balaton chỉ cách thủ đô một chuyến tàu thuận tiện, rất thích hợp cho những kỳ nghỉ cuối tuần mùa hè.',
      'Vé xem opera và hòa nhạc có giá chỉ bằng một phần nhỏ so với các thủ đô Tây Âu, khiến một đêm thưởng thức âm nhạc trực tiếp giữa tuần trở thành hoạt động giải trí bình thường.',
      'Vùng khúc quanh sông Danube — với những cung đường tham quan lâu đài quanh Visegrád và các con phố nghệ sĩ ở Szentendre — biến một ngày thứ Bảy rảnh rỗi thành chuyến đi chơi trọn vẹn.',
    ],
    downsides: [
      'Một số quyền tự do dân sự và tự do báo chí bị chính sách chính phủ làm nguội lạnh; muốn xử lý giấy tờ thì tiếng Hungary là bắt buộc.',
      'Hệ thống y tế công thiếu kinh phí. Danh sách chờ kéo dài khiến nhiều người đi làm phải mua thêm bảo hiểm y tế tư nhân.',
      'Vào mùa đông, hiện tượng nghịch nhiệt có thể khiến lớp khói bụi bị giữ lại trên khu vực lòng chảo Budapest nhiều ngày liền, làm chất lượng không khí kém hơn các thủ đô Tây Âu.',
    ],
  },
  Iceland: {
    tagline:
      'Những suối nước nóng địa nhiệt, hiện tượng mặt trời lúc nửa đêm, bãi biển cát đen và cảnh quan núi lửa kỳ vĩ như ngoài hành tinh.',
    realityCheck:
      'Chi phí thực phẩm, đi chợ và ăn uống bên ngoài thuộc hàng đắt đỏ nhất thế giới, thời tiết gió giật mạnh khó lường, và cuộc sống phụ thuộc nhiều vào ô tô.',
    culture:
      "Lịch sinh hoạt trong năm được quyết định bởi ánh sáng ban ngày: mùa hè, buổi tối dường như kéo dài bất tận, còn tháng 12 chỉ có vài giờ ánh sáng xám nhạt như ngọc trai. Người Iceland thích tự tạo từ mới thay vì vay mượn từ ngôn ngữ khác — 'sími' có nghĩa là điện thoại — và những bữa tiệc 'þorrablót' giữa mùa đông khôi phục các món ăn lên men có từ thời Viking, được mọi người thưởng thức với sự hào hứng thực sự. Xã hội nhỏ đến mức mỗi người chỉ cách người khác vài mối quan hệ quen biết, và đời sống thường ngày cũng phản ánh sự gần gũi ấy.",
    people:
      'Thẳng thắn đến mức đôi khi có vẻ cộc lốc, và thân mật đến mức gần như ai cũng gọi nhau bằng tên riêng, từ thủ tướng trở xuống. Thứ bậc xã hội hầu như không thể hiện trong cách giới thiệu, và mọi người thường đi thẳng vào vấn đề thay vì mở đầu bằng chuyện thời tiết. Sự hào phóng thường được thể hiện qua những hành động thiết thực hơn là nghi thức xã giao.',
    costOfLiving:
      'Hàng hóa nhập khẩu phải chịu thêm chi phí vận chuyển đáng kể, khiến hóa đơn đi chợ có thể làm người mới đến bất ngờ. Chuỗi siêu thị giá rẻ Bónus là lựa chọn quen thuộc của những người muốn tiết kiệm, còn hệ thống sưởi địa nhiệt giúp hóa đơn tiện ích dễ chịu hơn dự kiến. Tự nấu ăn ở nhà là cách chính để người dân kiểm soát chi phí; ăn nhà hàng được xem như một dịp đặc biệt. Mức lương cũng được điều chỉnh để phù hợp với chi phí sinh hoạt cao, nhờ đó người dân địa phương ít chịu áp lực hơn du khách.',
    workday:
      'Một ngày làm việc thông thường bắt đầu lúc 8:00 và kết thúc lúc 17:00 hoặc sớm hơn; các thử nghiệm tuần làm việc bốn ngày tại thủ đô từng thu hút sự chú ý của truyền thông quốc tế. Người lao động thực sự sử dụng ngày nghỉ phép của mình. Địa điểm gặp gỡ sau giờ làm quen thuộc nhất là bể bơi trong khu phố: ngâm mình trong bồn nước nóng và thong thả trò chuyện được nhiều người Iceland ưa thích hơn văn hóa quán bar.',
    evening:
      "Buổi tối thường xoay quanh những bồn nước nóng tại bể bơi, bữa cơm gia đình và thói quen đi xem phim rất được người dân yêu thích. Ánh sáng mùa hè cho phép mọi người đi dạo lúc nửa đêm hoặc chơi golf muộn; mùa đông là thời gian đọc sách dưới ánh nến trong dịp 'jólabókaflóð' — mùa sách Giáng sinh.",
    upsides: [
      'Hệ thống sưởi khu vực bằng năng lượng địa nhiệt giúp hóa đơn tiện ích mùa đông chỉ bằng một phần nhỏ so với mức người ta có thể hình dung ở vĩ độ này.',
      'Tuyến đường Ring Road nối các núi lửa, sông băng và thác nước trên khắp hòn đảo thành một cung đường ô tô khép kín, thường được người dân khám phá trong những kỳ nghỉ cuối tuần dài.',
      'Hầu như ai cũng thông thạo tiếng Anh, giúp việc làm việc và giao tiếp xã hội trở nên thuận tiện ngay từ ngày đầu tiên.',
    ],
    downsides: [
      'Chi phí thực phẩm, đi chợ và ăn uống bên ngoài thuộc hàng đắt đỏ nhất thế giới, thời tiết gió giật mạnh khó lường, và cuộc sống phụ thuộc nhiều vào ô tô.',
      'Xã hội nhỏ đến mức gần như không thể giữ được sự riêng tư: chủ nhà, sếp và nha sĩ của bạn có thể ở chung nhóm chat, và dường như ai cũng biết chuyện của người khác.',
      'Gần như mọi thứ đều cần đặt trước: nhà thuê, bàn nhà hàng và các chuyến đi có thể phải lên kế hoạch trước nhiều tháng, trong khi lượng khách tăng mạnh vào mùa hè khiến ngay cả những việc vặt ở trung tâm thành phố cũng trở nên phức tạp.',
    ],
  },
  Ireland: {
    tagline:
      'Văn hóa vui chơi, chuyện trò rôm rả được gọi là craic, sự hiếu khách chân thành, những vách đá xanh hùng vĩ và ngành công nghệ phát triển mạnh.',
    realityCheck:
      'Khủng hoảng nhà ở nghiêm trọng tại Dublin và Cork với giá thuê cực đắt, cộng thêm mưa phùn dai dẳng và trời âm u triền miên.',
    culture:
      'Trò chuyện gần như là một nghệ thuật quốc gia: thời tiết là câu mở đầu, thể thao là chủ đề tiếp theo, và chỉ sau vài lượt trao đổi thì hầu như không còn chủ đề nào bị xem là cấm kỵ. Lịch sinh hoạt cộng đồng xoay quanh các tổ chức địa phương: câu lạc bộ GAA phụ trách huấn luyện thể thao cho thanh thiếu niên, các đợt xổ số gây quỹ và phần lớn hoạt động xã hội trong giáo xứ, tất cả đều dựa vào công sức tình nguyện. Kỳ thi Leaving Cert biến mùa thi thành một sự kiện được cả nước quan tâm, đến mức có cả chương trình tường thuật trên đài phát thanh. Mùa hè là mùa của hàng loạt lễ hội địa phương, và thị trấn nào cũng tin lễ hội của mình mới là hay nhất.',
    people:
      "Sự ấm áp thường thể hiện ngay trong năm phút đầu tiên. Những cuộc trò chuyện xã giao ở đây rất chân thành, và người lạ sẵn sàng bắt chuyện tại trạm xe buýt mà không hề ngần ngại. 'Slagging' — kiểu trêu chọc thân mật, đầy thiện ý — là ngôn ngữ của tình bạn: nếu người địa phương trêu bạn, thường có nghĩa là họ đang chào đón bạn. Dễ dàng trò chuyện không đồng nghĩa với việc bạn lập tức được bước vào vòng thân thiết của ai đó, nhưng ít nhất quãng thời gian chờ đợi sẽ khá vui vẻ.",
    costOfLiving:
      'Thực phẩm, nhiên liệu và bia đều đắt nhưng vẫn có thể xoay xở; nhà ở mới là khoản khiến mọi ngân sách mất cân đối. Giá thuê tại Dublin cao đến mức ngay cả người có mức lương khá cũng khó sống ở khu vực gần nơi làm việc. Chi phí giảm nhanh khi ra khỏi thủ đô. Hóa đơn sưởi ấm một ngôi nhà nông thôn cũ cũng có thể khiến người mới đến bất ngờ vào mùa đông.',
    workday:
      "Các văn phòng công nghệ và tài chính tại Dublin thường làm việc theo mô hình kết hợp, trong khung giờ 9:00–17:30. Nhiều cuộc họp có vẻ hoàn toàn có thể thay bằng email, trong khi việc pha trà cho cả nhóm theo lượt lại là một thông lệ gần như bất khả xâm phạm — đến lượt mà bỏ qua sẽ bị mọi người để ý. Ngoài thủ đô, 'carvery lunch' — bữa trưa với món thịt quay trong quán rượu — vẫn là nét quen thuộc mỗi thứ Sáu.",
    evening:
      "Quán rượu giống như phần mở rộng của phòng khách gia đình: một buổi nhạc truyền thống có thể tự phát diễn ra vào bất kỳ tối nào, góc phòng nhỏ 'snug' luôn có khách quen, và tối thứ Năm thường mang không khí như tối thứ Sáu. Cuối tuần xoay quanh các trận đấu GAA — môn hurling và bóng đá Gaelic — với câu lạc bộ địa phương là trung tâm sinh hoạt xã hội của thị trấn.",
    upsides: [
      'Đây là quốc gia duy nhất trong EU mà tiếng Anh là ngôn ngữ chính trong đời sống hằng ngày. Sau Brexit, Ireland trở thành điểm đến tự nhiên cho những người muốn sinh sống và làm việc chủ yếu bằng tiếng Anh.',
      'Mạng lưới câu lạc bộ GAA mang đến cho người mới một con đường nhanh chóng để hòa nhập cộng đồng: các hoạt động huấn luyện, tình nguyện và trại hè có thể giúp những gia đình mới trở thành một phần của địa phương chỉ trong vài tuần.',
      'Những chuyến đi cuối tuần dọc tuyến Wild Atlantic Way đưa bạn đến các bãi biển lướt sóng, thị trấn cảng và những buổi biểu diễn âm nhạc thân mật, tất cả đều nằm trong tầm lái xe một ngày thứ Bảy từ các thành phố lớn.',
    ],
    downsides: [
      'Khủng hoảng nhà ở nghiêm trọng tại Dublin và Cork với giá thuê cực đắt, cộng thêm mưa phùn dai dẳng và trời âm u triền miên.',
      'Hệ thống y tế công dựa vào danh sách chờ: việc khám chuyên khoa có thể phải chờ nhiều tháng, và bảo hiểm tư nhân gần như là điều cần thiết đối với nhiều người đang đi làm.',
      'Ngoài Dublin, mạng lưới giao thông công cộng thưa thớt hơn đáng kể. Sống ở nông thôn thường đồng nghĩa với việc phải sở hữu ô tô và di chuyển những quãng đường dài.',
    ],
  },
  Kosovo: {
    tagline:
      'Quốc gia trẻ nhất châu Âu, với không khí quán cà phê trẻ trung ở Pristina, những thị trấn miền núi mang dấu ấn Ottoman và các hẻm núi hoang sơ.',
    realityCheck:
      'Việc được công nhận một phần gây rắc rối cho một số hộ chiếu, thị thực và chuyến bay; điện và bộ máy hành chính vẫn thất thường.',
    culture:
      "Kosovo có dân số trẻ nhất châu Âu với khoảng cách rất lớn so với các nước còn lại — độ tuổi trung vị chỉ khoảng ba mươi — và sức trẻ ấy có thể cảm nhận rõ trên đường phố Pristina. Gia đình là trung tâm của mọi hoạt động, còn mùa hè là thời điểm cộng đồng người Kosovo ở nước ngoài trở về quê, khiến đường sá tràn ngập ô tô mang biển số Đức và Thụy Sĩ, đồng thời dân số nhiều thị trấn tăng gấp đôi. 'Fli', món bánh nhiều lớp được nướng hàng giờ dưới lớp than hồng, là món ăn không thể thiếu trong các dịp lễ; sự hào phóng quanh bàn ăn vừa chân thành vừa có phần thi đua.",
    people:
      'Trẻ trung, thoải mái và thành thạo nhiều ngôn ngữ nước ngoài. Tiếng Anh khá phổ biến ở nhóm dưới bốn mươi tuổi, còn lòng hiếu khách là điều người dân thực sự tự hào. Khách đến nhà thường được mời ăn đến no căng, và các mối quan hệ quen biết nhanh chóng được kết nối thông qua mạng lưới gia đình. Ảnh hưởng của cộng đồng kiều bào khiến nhiều người có thể sống thành thạo trong hai nền văn hóa cùng lúc.',
    costOfLiving:
      'Kosovo có mặt bằng giá thuộc hàng thấp nhất châu Âu: tiền thuê nhà, bữa ăn ngoài và những buổi tối đi chơi chỉ tốn một phần nhỏ so với các nước láng giềng, nên ngay cả mức thu nhập khiêm tốn theo tiêu chuẩn phương Tây cũng có sức mua khá lớn. Hàng nhập khẩu thường có giá cao hơn, trong khi mức lương trong nước thuộc nhóm thấp nhất lục địa. Đồng euro được sử dụng trong các giao dịch hằng ngày, giúp việc theo dõi và so sánh giá cả khá dễ dàng.',
    workday:
      "Pristina gần như vận hành bằng espresso: ngày mới bắt đầu với một ly 'makjato' dọc đại lộ Nënë Tereza, và tách cà phê đầu tiên thường kiêm luôn buổi trao đổi kế hoạch. Các văn phòng thường làm việc khoảng 9:00–17:00, với nhịp độ chịu ảnh hưởng của khu vực công có quy mô lớn, các tổ chức quốc tế và doanh nghiệp gia đình.",
    evening:
      "Vào những buổi tối ấm áp, dường như cả thành phố đều ra ngoài đi dạo. Tuyến phố đi bộ 'korzo' trên đại lộ nhộn nhịp với các quầy kem và bàn cà phê đến tận nửa đêm. Mùa hè là mùa cưới, với tiệc mừng diễn ra vài đêm mỗi tuần; đến mùa đông, mọi người chuyển các buổi gặp gỡ vào nhà, quây quần bên cà phê và baklava.",
    upsides: [
      'Hẻm núi Rugova phía trên Peja mở ra những cung đường leo núi vùng Alps, các tuyến leo núi via ferrata và những điểm tắm suối, tất cả đều nằm trong phạm vi một giờ di chuyển từ thủ đô.',
      'Chi phí cho những buổi tối đi chơi thấp đến mức người dân có thể duy trì lịch giao lưu dày đặc bằng mức lương địa phương mà không quá áp lực.',
      'Dân số thuộc hàng trẻ nhất châu Âu giúp nhịp sống trong nước luôn sôi động: quán cà phê mới, lễ hội và các doanh nghiệp nhỏ liên tục xuất hiện.',
    ],
    downsides: [
      'Việc được công nhận một phần gây rắc rối cho một số hộ chiếu, thị thực và chuyến bay; điện và bộ máy hành chính vẫn thất thường.',
      'Muốn đi ra ngoài khu vực thường phải nối chuyến qua các thủ đô lân cận, do số lượng chuyến bay thẳng và tuyến kết nối còn hạn chế.',
      'Vào mùa đông, thời tiết lạnh cùng việc nhiều hộ gia đình đốt nhiên liệu để sưởi ấm khiến ô nhiễm không khí tích tụ trên Pristina.',
    ],
  },
  Latvia: {
    tagline:
      'Những bãi biển Baltic với cát vàng ánh hổ phách, kiến trúc Art Nouveau ở Riga và những miền quê yên tĩnh thoang thoảng hương thông, nơi nhịp sống chậm rãi.',
    realityCheck:
      'Mùa đông dài và tối, thị trường lao động dồn về Riga; biết tiếng Latvia hay tiếng Nga giúp nhiều khi cần dịch vụ.',
    culture:
      "Ca hát là một phần cốt lõi trong bản sắc quốc gia: Lễ hội Ca múa tổ chức năm năm một lần, thu hút hàng chục nghìn người mặc trang phục truyền thống đến khán đài ngoài trời ven sông. Kho tàng dân ca 'dainas' — gồm hàng nghìn bài thơ dân gian ngắn, mỗi bài có bốn câu — là một di sản quý giá của đất nước. Các phong tục đón ngày hạ chí có từ trước khi Latvia theo Cơ Đốc giáo từ rất lâu, và những biểu tượng cổ vẫn xuất hiện trên đủ thứ vật dụng, từ găng tay đến tiền giấy. 'Riga Black Balsam', loại rượu mùi thảo mộc có vị đắng, thường góp mặt trong những lời chúc rượu pha chút đùa vui.",
    people:
      'Điềm đạm, kín đáo và chuẩn mực: người Latvia thường chỉ lên tiếng khi có điều thực sự muốn nói và coi trọng những lần giới thiệu, làm quen. Sự dè dặt đặc trưng vùng Baltic cần thời gian dài mới tan biến, tính bằng mùa chứ không chỉ vài lần gặp gỡ; một lời mời đến dùng bữa cùng gia đình mới là dấu mốc quan trọng. Khi lòng tin đã được xây dựng, khiếu hài hước khô khan của họ mới dần bộc lộ.',
    costOfLiving:
      'Tiền thuê nhà và thực phẩm rẻ hơn Tallinn, còn các khu vực khác trong nước có chi phí thấp hơn thủ đô đáng kể. Hàng nhập khẩu và ăn uống bên ngoài thường có mức giá gần với Tây Âu. Ở nông thôn, các hoạt động cuối tuần thường xoay quanh trang trại của bạn bè, nên chi phí vui chơi gần như bằng không.',
    workday:
      "Riga duy trì giờ làm việc khá nghiêm túc, thường từ 8:00 hoặc 9:00 đến 17:00, với một bữa trưa nóng tử tế vào giữa ngày — 'dienas piedāvājums', tức suất ăn cố định trong ngày. Việc làm tập trung chủ yếu ở các lĩnh vực ngân hàng, logistics và công nghệ thông tin tại thủ đô; trong khi đó, các nhóm công nghệ làm việc từ xa ngay từ đầu ngày càng phổ biến.",
    evening:
      'Buổi tối thường diễn ra nhẹ nhàng: đi dạo trong công viên Bastejkalns hoặc dọc sông Daugava, uống bia tại một quán rượu dưới tầng hầm ở khu phố cổ, rồi trở về nhà ăn tối. Giữa mùa hè, dịp Jāņi là ngoại lệ lớn: cả nước đổ về vùng nông thôn để đốt lửa trại, ăn phô mai hạt thì là và thức trắng đêm.',
    upsides: [
      'Khu nghỉ dưỡng bãi biển Jūrmala với bãi cát trắng chỉ cách trung tâm Riga nửa giờ đi tàu, nên việc tắm biển Baltic trước bữa tối hoàn toàn khả thi.',
      'Năm nhà chứa khí cầu Zeppelin được cải tạo thành khu Chợ Trung tâm, nơi có một trong những chợ thực phẩm hoạt động hằng ngày nổi tiếng nhất châu Âu với mức giá phù hợp với người dân địa phương.',
      'Một nửa diện tích đất nước là rừng và bờ biển, đều mở cửa cho công chúng, phần lớn vắng vẻ và hiếm khi cách bạn quá một giờ di chuyển.',
    ],
    downsides: [
      'Mùa đông dài và tối, thị trường lao động dồn về Riga; biết tiếng Latvia hay tiếng Nga giúp nhiều khi cần dịch vụ.',
      'Vùng nông thôn đang mất dần dân số: các ngôi làng mất đi người trẻ, khi họ chuyển đến Riga hoặc ra nước ngoài tìm việc, khiến các dịch vụ tại địa phương ngày càng thưa thớt.',
      'Tàu và xe buýt liên tỉnh không có nhiều chuyến, nên sống ngoài thủ đô thường đồng nghĩa với việc phải có ô tô.',
    ],
  },
  Liechtenstein: {
    tagline:
      'Công quốc giàu có giữa dãy Alps, nổi bật với những lâu đài, ngành ngân hàng và các cung đường đi bộ giữa Thụy Sĩ và Áo.',
    realityCheck:
      'Nhà ở và giấy phép cư trú đều khan hiếm, và nhiều nhu cầu thiết thực phải tràn sang Áo hoặc Thụy Sĩ.',
    culture:
      "Công quốc này vận hành gần giống một doanh nghiệp gia đình: lâu đài của thân vương nằm trên sườn đồi nhìn xuống Vaduz, cứ khoảng bảy cư dân lại có một công ty đăng ký tại đây, và sự giàu có của đất nước góp phần duy trì một nhịp sống yên bình, ngăn nắp đến từng chi tiết. 'Käsknöpfle' — món bánh bột mì viên nấu với phô mai và phủ hành phi — là món ăn mang lại cảm giác ấm cúng quen thuộc của người dân. Tiếng Đức là ngôn ngữ chính thức, franc Thụy Sĩ là đơn vị tiền tệ, và bạn có thể lái xe băng qua toàn bộ đất nước chỉ trong khoảng nửa giờ.",
    people:
      'Kín đáo, đúng giờ và tử tế một cách nhẹ nhàng: người dân chào hỏi trang trọng, danh tiếng của mỗi người được biết đến trong cộng đồng, và dường như ai cũng biết họ của người khác. Người mới được đón tiếp lịch sự nhưng cần thời gian để thực sự hòa nhập. Một phần ba lực lượng lao động đi làm hằng ngày từ các quốc gia láng giềng, vì vậy đời sống cộng đồng không khép kín như vẻ ngoài ban đầu.',
    costOfLiving:
      'Giá cả tính bằng franc Thụy Sĩ đi kèm mức lương tương đương Thụy Sĩ đối với người làm việc tại địa phương: thực phẩm, bữa ăn và dịch vụ có giá gần bằng Zurich, dù việc sang biên giới mua sắm có thể giúp tiết kiệm. Ăn ngoài đắt đến mức phần lớn người dân chủ yếu tự nấu ăn tại nhà. Mức chi phí này có thể cân đối nếu bạn có việc làm tại đây, nhưng sẽ rất nặng nề nếu phải sống bằng tiền tiết kiệm.',
    workday:
      'Một phần lớn lực lượng lao động hằng ngày đi qua biên giới từ Áo và Thụy Sĩ để đến làm việc, từ nhân viên ngân hàng đến kỹ sư của Hilti, theo khung giờ nghiêm túc 8:00–17:00 tại Vaduz hoặc Schaan. Nền kinh tế công quốc chủ yếu dựa vào tài chính và ngành sản xuất chính xác, sử dụng tiếng Đức và duy trì phong cách làm việc trang trọng tương đương Thụy Sĩ.',
    evening:
      'Cả nước gần như ngừng hoạt động sau 18 giờ: các ngôi làng trở nên yên ắng từ khoảng 21 giờ, còn buổi tối thường dành cho bữa cơm gia đình, những chuyến đi bộ đường dài trên các ngọn đồi phía trên thung lũng Rhine vào mùa hè và món fondue vào mùa đông. Một buổi thử rượu tại xưởng rượu Hofkellerei của thân vương gần như là hoạt động sôi động nhất mà bạn có thể mong đợi cho một buổi tối đi chơi.',
    upsides: [
      'Các tuyến đường đi bộ đường dài bắt đầu ngay rìa hầu hết các ngôi làng, và toàn bộ mạng lưới đường mòn của công quốc đều có thể tiếp cận bằng cách đi bộ từ khu vực đáy thung lũng Rhine.',
      'Tội phạm gần như không tồn tại, và trẻ em có thể tự đi bộ đến trường qua những ngôi làng nơi mọi người đều nhận ra chúng.',
      'Mức lương tương đương Thụy Sĩ, trong khi quãng đường đi làm và nhịp sống thường ngày vẫn mang quy mô của một ngôi làng nhỏ.',
    ],
    downsides: [
      'Nhà ở và giấy phép cư trú đều khan hiếm, và nhiều nhu cầu thiết thực phải tràn sang Áo hoặc Thụy Sĩ.',
      'Công quốc không có sân bay riêng; Zurich là đầu mối hàng không lớn gần nhất, còn lịch hoạt động văn hóa quá ít ỏi nên muốn tận hưởng một buổi tối sôi động kiểu thành phố lớn thường phải qua biên giới.',
      'Mùa đông, sương mù có thể bao phủ thung lũng Rhine suốt nhiều tuần, che khuất ánh sáng vùng Alps vốn là một trong những điều thu hút mọi người đến đây.',
    ],
  },
  Lithuania: {
    tagline:
      'Kiến trúc Baroque ở Vilnius, ngành công nghệ tài chính (fintech) phát triển nhanh và những vùng hồ xen rừng rộng lớn, đủ để dành trọn những ngày cuối tuần khám phá.',
    realityCheck:
      'Đông lạnh và tối kéo dài, nông thôn co rút; dịch vụ và việc làm tụ về Vilnius và Kaunas.',
    culture:
      "Bóng rổ là niềm đam mê chung của cả nước: những đêm thi đấu EuroLeague tại Kaunas khiến nhà thi đấu Žalgiris chật kín người hâm mộ, chẳng khác nào một thánh đường. Bữa tối đêm Giáng sinh tuân theo truyền thống 'Kūčios' với đúng mười hai món ăn. Món 'šaltibarščiai' màu hồng, ăn lạnh (súp củ dền) là đặc sản mùa hè, còn những ngày cuối tuần bên hồ hoặc trong vườn là cách thư giãn quen thuộc. Các đống lửa đêm giữa mùa hè và những chuyến đi hái nấm vào mùa thu cũng là một phần trong lịch sinh hoạt của gia đình.",
    people:
      'Kín đáo nơi công cộng nhưng sôi nổi quanh bàn ăn: người Lithuania có thể cần vài lần gặp gỡ mới trở nên cởi mở, nhưng một khi đã thân thiết, họ thường duy trì tình bạn và lòng trung thành trong nhiều thập kỷ. Họ nói thẳng mà không cần lựa lời cho nhẹ nhàng, và than phiền về thời tiết là một cách để tạo sự gắn kết. Lòng hiếu khách được thể hiện qua đồ ăn: nếu khách rời khỏi bàn ăn của một gia đình Lithuania mà vẫn còn đói, chủ nhà sẽ xem đó là thiếu sót của mình, chứ không phải lỗi của khách.',
    costOfLiving:
      'Giá cả tại Vilnius đã tăng lên trong những năm kinh tế bùng nổ, và khu trung tâm hiện có mức chi phí tương xứng với một thủ đô. Tuy nhiên, thực phẩm, phương tiện công cộng và sinh hoạt tại các tỉnh vẫn tương đối phải chăng; một bữa trưa nóng ở căng tin khu phố cũng chưa đắt. Các thành phố vùng có chi phí thấp hơn thủ đô đáng kể. Với người có thu nhập trung bình, Lithuania là một trong những nơi có mức sống tương xứng với chi phí tốt nhất châu Âu.',
    workday:
      "Các văn phòng tại Vilnius thường làm việc từ 8:30 đến 17:30, trong đó fintech là động lực tăng trưởng chính. Các startup ở thủ đô thường có giờ làm linh hoạt và sử dụng tiếng Anh làm ngôn ngữ làm việc chủ yếu. Bữa trưa thường là suất ăn cố định 'dienos pietūs', có giá phải chăng đến mức bạn không nhất thiết phải tự nấu vào giữa ngày; trong khi đó, khu vực công vẫn duy trì giờ giấc nghiêm ngặt hơn.",
    evening:
      'Những buổi tối mùa hè thường dành cho bia trên ban công, đi dạo dọc bờ sông qua khu phố cổ và tiệc nướng tại các khu vườn được phân lô để người dân canh tác. Mùa đông tối tăm là lúc người ta tìm đến món cepelinai (bánh khoai tây nhân thịt) và sauna. Thứ Sáu thường kết thúc bằng một bữa tối dài tại nhà ông bà.',
    upsides: [
      'Cảnh quan đồi cát của bán đảo Curonian Spit — dải đất được UNESCO công nhận và có thể đến bằng phà — là điểm đến tuyệt vời cho một kỳ nghỉ cuối tuần mùa hè.',
      'Vilnius nằm trong nhóm thủ đô xanh nhất châu Âu, với các công viên ngay trong thành phố và những cánh rừng ở khu vực ven đô.',
      'Hồ và các địa điểm bơi lội rải rác khắp vùng nông thôn, nhiều nơi gần đến mức bạn có thể ghé tắm vào buổi tối như một thói quen thường ngày, chứ không cần lên kế hoạch cho một chuyến đi riêng.',
    ],
    downsides: [
      'Đông lạnh và tối kéo dài, nông thôn co rút; dịch vụ và việc làm tụ về Vilnius và Kaunas.',
      'Giá thuê nhà tại Vilnius tăng nhanh cùng với đà phát triển kinh tế của thành phố, khiến khoảng cách giá cả giữa thủ đô và nông thôn ngày càng lớn qua từng năm.',
      'Hàng nhập khẩu, đồ điện tử và nhiên liệu có mức giá tương đương Tây Âu, trong khi tiền lương địa phương thấp hơn đáng kể so với Tây Âu.',
    ],
  },
  Luxembourg: {
    tagline:
      'Thủ đô đa ngôn ngữ với ngành tài chính phát triển, nép mình giữa những thung lũng xanh và lâu đài cổ; phương tiện giao thông công cộng miễn phí trên toàn quốc.',
    realityCheck:
      'Nhà ở khan hiếm và đắt đỏ, trong khi phần lớn người lao động đi làm từ bên kia biên giới Pháp, Bỉ hoặc Đức.',
    culture:
      "Về cơ bản, đây là một thủ đô được bao quanh bởi những ngôi làng có lâu đài, nhưng lịch lễ hội của Đại công quốc vẫn dành chỗ cho 'Schueberfouer' — hội chợ khổng lồ có từ năm 1340, chiếm trọn quảng trường Glacis trong ba tuần mỗi mùa hè. Ba ngôn ngữ hành chính cùng được sử dụng trong giấy tờ, còn bản sắc dân tộc vẫn hiện diện đầy tự tin nhưng kín đáo phía sau những tòa nhà kính của ngành ngân hàng. Bữa trưa Chủ nhật bên gia đình trong khu vườn ở làng quê là một phần quan trọng gắn kết cộng đồng.",
    people:
      'Lịch thiệp, quốc tế và có phần dè dặt — tỷ lệ cư dân sinh ra ở nước ngoài thuộc hàng cao nhất châu Âu, nên người mới đến không phải điều gì xa lạ. Tình bạn thường hình thành qua công việc, câu lạc bộ và con cái hơn là những cuộc gặp tình cờ. Tiếng Luxembourgish, ngôn ngữ quốc gia, là cánh cửa dẫn vào cộng đồng bản địa; chỉ cần biết vài câu cũng có thể nhận được sự nồng hậu chân thành.',
    costOfLiving:
      'Mức lương thuộc hàng cao nhất EU, nhưng giá cả cũng chẳng kém cạnh: nhà ở trung tâm và ăn uống tại nhà hàng đều rất đắt, trong khi thực phẩm có giá dễ chịu hơn. Một thói quen phổ biến của cư dân là sang Pháp hoặc Đức mua sắm ở siêu thị. Nhiên liệu rẻ đến mức người dân các nước láng giềng cũng sang đây đổ xăng. Mức chi tiêu cao vẫn có thể cân đối được nhờ mặt bằng lương tối thiểu rất cao.',
    workday:
      'Môi trường làm việc đa ngôn ngữ: tiếng Pháp trong văn bản hành chính, tiếng Luxembourgish ở hành lang văn phòng và tiếng Anh trong ngành công nghệ, với giờ làm khoảng 8:00–17:30 và giờ nghỉ trưa đúng nghĩa. Ngân hàng, quỹ đầu tư và các cơ quan EU định hình nhịp làm việc, còn hệ thống tàu hỏa miễn phí toàn quốc giúp việc đi lại trở nên nhẹ nhàng hơn.',
    evening:
      'Sau giờ làm, các sân hiên ven sông ở khu Grund, phía dưới khu phố cổ, thường đông khách uống rượu và trò chuyện. Tuy nhiên, phần lớn mọi người vẫn lái xe về nhà ở các ngôi làng để ăn tối. Cuối tuần dành cho những chuyến đi bộ cùng gia đình qua mê cung đá ở Mullerthal và những buổi dã ngoại bên các thung lũng rải rác lâu đài.',
    upsides: [
      'Các cơ quan EU, quỹ đầu tư và ngành tài chính phát triển dày đặc tạo nên thị trường việc làm đa dạng cho người nói tiếng Anh, Pháp và Đức.',
      'Cuối tuần có thể khám phá ba quốc gia: những vườn nho vùng Moselle, dãy Ardennes và các thị trấn ven sông của Đức đều nằm trong phạm vi một giờ di chuyển.',
      'Mức độ an toàn đặc biệt cao đối với một trung tâm tài chính — tội phạm bạo lực hiếm gặp và đường phố vẫn yên bình về đêm.',
    ],
    downsides: [
      'Nhà ở khan hiếm và đắt đỏ, trong khi phần lớn người lao động đi làm từ bên kia biên giới Pháp, Bỉ hoặc Đức.',
      'Đời sống văn hóa khá trầm lắng so với mức độ giàu có phô bày — không khí sinh hoạt giống một thị trấn cỡ vừa, nhưng chi phí lại ngang tầm thủ đô.',
      'Nếu không biết tiếng Pháp, Đức hoặc Luxembourgish, cơ hội phát triển nghề nghiệp sẽ bị hạn chế bên ngoài các công ty quốc tế.',
    ],
  },
  Malta: {
    tagline:
      'Quần đảo Địa Trung Hải sử dụng tiếng Anh rộng rãi, nổi bật với mùa lễ hội làng festa, các điểm lặn biển và cộng đồng người nước ngoài sinh sống đông đảo.',
    realityCheck:
      'Đây là một trong những quốc gia có mật độ dân số cao nhất châu Âu: mùa hè đông đúc, nhà ở khan hiếm và tiếng ồn từ các công trình xây dựng kéo dài theo mùa.',
    culture:
      'Một quần đảo Công giáo nơi đời sống làng quê vẫn xoay quanh giáo xứ — lịch lễ hội, trường học và nhịp sinh hoạt ngày Chủ nhật đều chịu ảnh hưởng của nhà thờ. Tiếng Malta, ngôn ngữ Semitic duy nhất ở châu Âu, sử dụng chữ Latinh để ghi lại những từ có gốc Ả Rập, đồng thời chịu ảnh hưởng sâu sắc từ tiếng Ý. Quần đảo nhỏ đến mức từ hầu như bất cứ đâu cũng chỉ mất vài phút để ra biển; điều này ảnh hưởng đến kế hoạch cuối tuần, thị trường bất động sản và cả tính cách cư dân. Biển hiệu tiếng Anh hiện diện khắp nơi.',
    people:
      'Cởi mở, ấm áp và nói chuyện sôi nổi theo cách thân tình — mọi người có thể bắt chuyện ngay giữa câu, hàng xóm thường biết khá nhiều chuyện của nhau, còn lòng hiếu khách thể hiện qua việc tự nhiên mời khách dùng bữa. Tiếng Anh giúp người mới dễ dàng hòa nhập ngay từ ngày đầu. Mạng lưới gia đình đóng vai trò quan trọng trong đời sống thực tế; dường như vấn đề nào cũng có một người anh họ có thể giúp đỡ.',
    costOfLiving:
      "Chi phí sinh hoạt trên đảo có những đặc thù riêng: thực phẩm thường đắt hơn so với phần lớn châu Âu lục địa, còn giá thuê nhà tại khu vực từ Sliema đến St Julian's đã tăng mạnh do nhu cầu làm việc từ xa. Tiệm bánh trong khu phố và các món ăn địa phương vẫn có giá phải chăng; hàng nhập khẩu và những địa điểm sát bờ biển thì đắt hơn tương xứng. Vào mùa hè, tiền điện còn tăng thêm do nhu cầu sử dụng điều hòa.",
    workday:
      'Tiếng Anh là ngôn ngữ làm việc phổ biến — các công ty trò chơi trực tuyến (iGaming), tài chính và du lịch định hình nhịp kinh tế — với giờ làm khoảng 8:30–17:00. Giữa buổi sáng thường có giờ nghỉ uống trà và ăn bánh pastizzi, một thói quen quen thuộc đến mức chẳng ai cần thắc mắc. Quãng đường đi làm ngắn theo tiêu chuẩn châu Âu, nhưng mật độ dân cư cao khiến việc di chuyển vẫn có thể chậm chạp.',
    evening:
      'Mùa hè là mùa của các lễ hội festa — những dịp lễ của giáo xứ với pháo hoa và ban nhạc kèn đồng, đủ sức làm đảo lộn kế hoạch của cả những tối trong tuần. Người dân còn thích dạo biển ở Sliema và bơi từ các mỏm đá ven bờ. Một bữa tối mang tính truyền thống thường là fenkata, món thỏ hầm với rượu vang, được thưởng thức thong thả bên chiếc bàn trong một ngôi nhà nông thôn.',
    upsides: [
      'Tiếng Anh là ngôn ngữ chính thức — tòa án, bệnh viện và các cơ quan chính phủ đều sử dụng tiếng Anh như một ngôn ngữ làm việc thông thường.',
      'Có thể tắm biển từ tháng 4 đến tận tháng 11, và phần lớn thị trấn đều có bãi biển đá trong khoảng cách đi bộ.',
      'Cả nước nhỏ đến mức có thể lái xe từ đầu này sang đầu kia trong khoảng nửa giờ, bao gồm cả sân bay, vách đá và bãi biển.',
    ],
    downsides: [
      'Đây là một trong những quốc gia có mật độ dân số cao nhất châu Âu: mùa hè đông đúc, nhà ở khan hiếm và tiếng ồn từ các công trình xây dựng kéo dài theo mùa.',
      'Mật độ ô tô thuộc hàng cao nhất châu Âu, trong khi đường sá được xây dựng từ thời giao thông còn thưa thớt — tắc nghẽn là vấn đề thường trực chứ không chỉ xuất hiện vào giờ cao điểm.',
      'Cảm giác ngột ngạt vì sống trên đảo là điều có thật ở một nơi nhỏ như thế này: muốn thực sự đổi không khí, bạn thường phải ra sân bay và đi một chuyến bay.',
    ],
  },
  Moldova: {
    tagline:
      'Một trong những vùng ít được du khách ghé thăm nhất châu Âu, với những ngôi làng bên tu viện, hầm rượu vang quy mô khổng lồ và nhịp sống nông thôn thong thả.',
    realityCheck:
      'Moldova vẫn là một trong những nền kinh tế nghèo nhất châu Âu; chi phí năng lượng, tình trạng di cư và việc sử dụng tiếng Romania hoặc tiếng Nga đều ảnh hưởng rõ rệt đến đời sống hằng ngày.',
    culture:
      "Văn hóa làng quê hiện diện rõ nét trong đời sống quốc gia: lòng hiếu khách nồng hậu đến mức khách được mời dự tiệc tại nhà, những sợi chỉ đỏ trắng 'Mărțișor' được buộc vào ngày 1 tháng 3, và các ngày lễ Chính thống giáo vẫn định hình nhịp sống nông thôn quanh năm. Tiếng Romania và tiếng Nga cùng được sử dụng, phản ánh sự khác biệt giữa các thế hệ và vùng miền. Những vách đá vôi ở Orheiul Vechi, nơi có các tu viện ẩn tu được xây dựng trong vách đá phía trên dòng sông, là một biểu tượng đặc trưng của cảnh quan đất nước.",
    people:
      'Người dân thuộc nhóm cởi mở và hiếu khách nhất châu Âu — chỉ cần mới quen biết, bạn đã có thể được mời đến nhà, nơi bàn ăn nhanh chóng được dọn đầy những món ngon sẵn có. Họ cũng thường hỏi khá thẳng thắn về cuộc sống riêng của bạn ngay trong vài phút đầu gặp gỡ. Người dưới 40 tuổi ngày càng sử dụng tiếng Anh nhiều hơn và thường giao tiếp chủ yếu bằng tiếng Romania, trong khi tiếng Nga vẫn là cầu nối giữa các thế hệ.',
    costOfLiving:
      'Chi phí sinh hoạt thuộc hàng thấp nhất châu Âu: rau củ ở chợ, bánh mì, bữa ăn tại nhà hàng và tiền thuê nhà đều rẻ đến mức nhiều nơi khác trên lục địa khó hình dung. Một căn hộ ở Chisinau có giá thuê thấp theo hầu hết mọi tiêu chuẩn. Ngược lại, hàng nhập khẩu và nhiên liệu thường đắt hơn tương đối. Nếu có thu nhập từ công việc từ xa hoặc ngành công nghệ thông tin, bạn có thể tận hưởng sức mua rất cao.',
    workday:
      'Chisinau là một trong những thủ đô có chi phí sinh hoạt thấp nhất châu Âu, và nhịp làm việc cũng phản ánh điều đó: giờ hành chính thường từ 9:00 đến 18:00, với khu vực công lớn, ngành nông nghiệp và lĩnh vực công nghệ thông tin tuy còn nhỏ nhưng đang phát triển. Giờ nghỉ trưa đủ dài để thưởng thức mămăligă (món bột ngô nấu đặc) ăn cùng phô mai hoặc một chiếc bánh plăcintă mua ở chợ.',
    evening:
      'Buổi tối thường xoay quanh căn bếp gia đình và rượu vang tự làm — một tỷ lệ đáng kể các hộ gia đình tự sản xuất và đóng chai rượu vang của riêng mình. Khách đến chơi thường được đưa xuống những hầm rượu khổng lồ ở Cricova hoặc Mileștii Mici để tham gia những buổi nâng ly kéo dài bất tận. Những buổi tối bình thường thường khép lại nhẹ nhàng bên tách trà và những câu chuyện trò.',
    upsides: [
      'Tu viện trong hang động và thung lũng sông ở Orheiul Vechi tạo nên một chuyến tham quan nửa ngày ngoạn mục từ thủ đô với chi phí gần như bằng không.',
      'Những điền trang rượu vang như Purcari sản xuất các loại rượu đạt chất lượng quốc tế với mức giá địa phương, cách thủ đô khoảng một giờ về phía nam.',
      'Ngành công nghệ thông tin tuy nhỏ ở Chisinau nhưng phát triển vượt xa mặt bằng thu nhập chung của đất nước, với các công việc ưu tiên tiếng Anh và mức lương tốt so với thị trường địa phương.',
    ],
    downsides: [
      'Moldova vẫn là một trong những nền kinh tế nghèo nhất châu Âu; chi phí năng lượng, tình trạng di cư và việc sử dụng tiếng Romania hoặc tiếng Nga đều ảnh hưởng rõ rệt đến đời sống hằng ngày.',
      "Đường sá giữa các thị trấn thường chắp vá và di chuyển chậm; xe minibus chạy chung tuyến 'marshrutka' là phương tiện phổ biến cho các chuyến đi liên tỉnh.",
      'Ngoài thủ đô, tiền mặt vẫn là phương thức thanh toán mặc định — khả năng thanh toán bằng thẻ giảm nhanh ở các thị trấn nhỏ.',
    ],
  },
  Monaco: {
    tagline:
      'Sự xa hoa đặc trưng của Địa Trung Hải, từ những bến cảng sang trọng đến đường đua Formula 1 trên phố, trong một quốc gia nhỏ nổi tiếng về an ninh.',
    realityCheck:
      'Muốn định cư phải chứng minh có tài sản đáng kể hoặc có việc làm tại Monaco, trong khi phần lớn người lao động đi làm từ Pháp.',
    culture:
      "Quốc gia nằm trên sườn đồi này vận hành gần giống một câu lạc bộ tư nhân: cung điện của Thân vương trên 'Le Rocher' (Tảng Đá) nhìn xuống bến cảng đầy những siêu du thuyền, nhà hát opera vẫn duy trì mùa biểu diễn đều đặn, và mọi thứ luôn được chăm chút bóng bẩy đến từng chi tiết. Người Monégasque bản địa — một cộng đồng nhỏ có phương ngữ gốc Liguria riêng — vẫn gìn giữ những truyền thống mà phần lớn du khách không nhận ra bên dưới vẻ hào nhoáng. Đời sống ở đây trang trọng, gắn bó với biển và an toàn đến mức đôi khi có phần đơn điệu.",
    people:
      'Lịch thiệp, kín đáo và phân tầng xã hội rõ rệt — các gia đình Monégasque, cư dân quốc tế và lực lượng lao động nói tiếng Pháp tạo thành những nhóm xã hội dễ nhận thấy. Khả năng chuyển đổi cách giao tiếp giữa các nhóm này là một kỹ năng cần thiết trong đời sống địa phương. Sự trang trọng là chuẩn mực, còn sự ấm áp thường chỉ thể hiện khi đã trở nên thân thiết. Trong một quốc gia nhỏ như thế này, danh tiếng của mỗi người thường được biết đến trước cả khi họ xuất hiện.',
    costOfLiving:
      'Giá cả đắt đỏ chính là một phần bản chất của nơi này: tiền thuê một căn hộ khiêm tốn cũng có thể vượt quá toàn bộ mức lương ở nhiều nước châu Âu, cà phê có giá ngang các điểm nghỉ dưỡng cao cấp trên Riviera, còn thực phẩm được định giá theo sức mua của giới siêu giàu. Chế độ thuế ưu đãi dành cho cư dân là yếu tố bù đắp phần nào. Người dân thường sang Pháp để mua sắm và giải quyết các nhu cầu sinh hoạt thông thường. Những dịch vụ và tiện ích còn lại đều được định giá theo tiêu chuẩn xa hoa của bến cảng.',
    workday:
      "Theo luật, tuần làm việc kéo dài 39 giờ, chủ yếu trong các lĩnh vực ngân hàng, văn phòng quản lý tài sản gia đình (family office) và dịch vụ du thuyền. Toàn bộ công quốc nằm trên sườn đồi đủ nhỏ để đi bộ xuyên qua trong chưa đầy một giờ. Bữa trưa thường diễn ra nhanh gọn, mang tính công việc quanh khu Carré d'Or; đến khoảng 18:30, đường phố bắt đầu thưa dần khi những người đến làm việc ban ngày trở về nhà.",
    evening:
      'Buổi tối của cư dân yên tĩnh hơn nhiều so với hình ảnh hào nhoáng trên bưu thiếp: một ly khai vị tại Café de Paris hoặc sân hiên bên cảng, sau đó là bữa tối ở khu dân cư. Tuần lễ đua Grand Prix lại hoàn toàn khác — tiếng động cơ, du thuyền và những bữa tiệc trên sân thượng kéo dài đến khuya.',
    upsides: [
      'Cư dân không phải nộp thuế thu nhập cá nhân — ngoại lệ đáng chú ý là công dân Pháp theo hiệp ước năm 1963 — một cơ chế gần như không có tiền lệ tương đương ở châu Âu.',
      'Tuyến đường sắt Nice–Ventimiglia chạy qua công quốc, giúp dễ dàng đi đến vùng Riviera của Pháp và vùng Liguria của Ý bằng tàu hỏa.',
      'Bệnh viện của công quốc cùng các bệnh viện đại học ở Nice gần đó mang đến dịch vụ y tế chất lượng cao trong phạm vi di chuyển ngắn.',
    ],
    downsides: [
      'Muốn định cư phải chứng minh có tài sản đáng kể hoặc có việc làm tại Monaco, trong khi phần lớn người lao động đi làm từ Pháp.',
      'Thị trường cho thuê nhà gần như không có nguồn cung thực sự — chỉ vài nghìn căn hộ được giao dịch trong một thị trường rất nhỏ, và bất cứ căn nào có sẵn cũng đều có giá cực cao.',
      'Đời sống thường nhật phụ thuộc nhiều vào Pháp: muốn mua sắm ở siêu thị, tìm nhiều lựa chọn hàng hóa hay giải quyết phần lớn việc vặt, bạn phải qua biên giới hoặc chấp nhận trả giá cao tại Monaco.',
    ],
  },
  Montenegro: {
    tagline:
      'Vịnh Kotor với mặt nước len giữa những dãy núi dựng đứng, các bãi biển Adriatic và cao nguyên Durmitor hoang sơ — tất cả trong một đất nước nhỏ bé.',
    realityCheck:
      'Đời sống ven biển phụ thuộc vào mùa du lịch; thủ tục hành chính chậm chạp và cơ sở hạ tầng phục vụ mùa đông còn hạn chế.',
    culture:
      'Một đất nước nhỏ nhưng có hai thế giới riêng: những thị trấn có tường thành và quán bar ven biển ở bờ Adriatic, cùng các cao nguyên, hẻm núi và núi tuyết ở miền bắc — chỉ mất một buổi chiều lái xe để đi từ biển lên vùng núi. Mạng lưới gia đình rất gắn bó và là niềm tự hào của người dân. Khi tiếp khách, chủ nhà thường dành cho khách chỗ ngồi tốt nhất, rót ly rượu ngon nhất và nâng ly chúc sức khỏe trước khi bắt đầu trò chuyện. Đất nước nhỏ đến mức bạn có thể dành cùng một ngày thứ Bảy để ghé biển, hồ và cả một dãy núi.',
    people:
      'Thoải mái, dễ gần và vô cùng tự hào về quê hương — những cuộc trò chuyện ca ngợi đất nước đôi khi có chút đùa vui, nhưng phần lớn đều xuất phát từ sự tự hào chân thành. Lòng hiếu khách mang đậm phong cách Balkan: đến cuối buổi tối, bạn sẽ được mời ăn uống, cùng nâng ly và được đón nhận như người nhà. Ai cũng có quan hệ họ hàng hoặc quen biết với ai đó, nên nhiều vấn đề được giải quyết nhanh chóng nhờ mạng lưới quan hệ.',
    costOfLiving:
      'Sử dụng đồng euro và có chi phí phải chăng theo tiêu chuẩn vùng Adriatic — ăn uống bên ngoài và tiền thuê nhà ở phần lớn các thị trấn thấp hơn Croatia, dù giá bất động sản quanh vịnh Kotor đang tăng theo nhu cầu của người nước ngoài. Giá cả ven biển có thể tăng gấp đôi vào mùa du lịch, trong khi miền bắc vẫn yên tĩnh và rẻ quanh năm. Công việc du lịch theo mùa thường có thêm thu nhập từ tiền boa.',
    workday:
      'Các văn phòng ở Podgorica thường làm việc từ 9:00 đến 17:00, nhưng khu vực ven biển vận hành theo mùa du lịch: mùa hè có những ngày làm việc 12 tiếng trong ngành dịch vụ, còn mùa đông chủ yếu là bảo trì và nhịp hành chính chậm rãi. Ly espresso đầu tiên vào buổi sáng gần như là điều bắt buộc, và thường cũng chính là cuộc gặp công việc đầu tiên trong ngày.',
    evening:
      "Những buổi dạo phố buổi tối, hay 'korzo', là nhịp sống đặc trưng — các con hẻm trong tường thành Kotor và những lối đi dạo ven biển luôn có người thong thả tản bộ. Bữa tối thường có cá nướng, thịt nguội hun khói Njeguši và một ly vang đỏ vranac. Mùa hè, các quán bar ven biển nhộn nhịp đến khuya; mùa đông, người dân chuyển sang những quán rượu ấm cúng và các chuyến đi trượt tuyết cuối tuần ở Kolašin.",
    upsides: [
      'Đồng euro được sử dụng làm tiền tệ dù Montenegro không thuộc khu vực đồng euro — việc giao dịch ngân hàng và định giá trở nên đơn giản hơn với người có liên hệ tài chính với EU.',
      'Tuyến đường sắt Belgrade–Bar xuyên qua những hẻm núi và cầu cạn, là một trong những hành trình tàu hỏa đẹp nhất châu Âu.',
      'Hẻm núi sông Tara — thuộc nhóm sâu nhất châu Âu — có mùa chèo bè vượt thác vào mùa xuân nhờ lượng nước từ tuyết tan.',
    ],
    downsides: [
      'Đời sống ven biển phụ thuộc vào mùa du lịch; thủ tục hành chính chậm chạp và cơ sở hạ tầng phục vụ mùa đông còn hạn chế.',
      'Ngoài du lịch, bất động sản và dịch vụ ăn uống, thị trường việc làm khá hạn hẹp — muốn phát triển sự nghiệp chuyên môn thường phải dựa vào công việc theo mùa ở vùng biển hoặc đi làm qua biên giới.',
      'Mạng lưới đường sắt chỉ có một tuyến; muốn đến hầu hết những nơi khác phải đi xe buýt hoặc tự lái xe trên các cung đường núi.',
    ],
  },
  'North Macedonia': {
    tagline:
      'Những điểm nghỉ dưỡng bên hồ và giữa núi non, cùng thủ đô sôi động với mức chi tiêu phải chăng.',
    realityCheck:
      'Biết tiếng địa phương sẽ giúp ích đáng kể khi làm thủ tục hành chính và tìm việc bên ngoài các khu vực trung tâm.',
    culture:
      'Skopje có mùa hè nóng gay gắt — thung lũng nơi thành phố tọa lạc thuộc nhóm những nơi có mùa hè khắc nghiệt nhất châu Âu — nên khi thời tiết nóng lên, người dân thường tìm đến Ohrid, nơi bãi biển và những nhà thờ Byzantine cùng soi bóng xuống mặt hồ. Mùa thu là mùa của nghi thức làm ajvar: cả gia đình cùng nướng ớt và đóng hũ bảo quản, khiến căn bếp ngập mùi món ăn đặc trưng của đất nước. Lịch lễ Chính thống giáo và Hồi giáo cùng hiện diện công khai — các dịp Lễ Phục sinh và Giáng sinh của hai cộng đồng diễn ra trên cùng những con phố.',
    people:
      'Ấm áp, thẳng thắn và hào phóng đến mức đôi khi hơi quá đà — khách thường được mời ăn trước cả khi được giới thiệu, còn lời mời có thể nhanh chóng chuyển từ một cuộc gặp xã giao sang các buổi sum họp gia đình. Hai cộng đồng cùng chung sống trong đất nước, và những phép lịch sự thường ngày vượt qua ranh giới cộng đồng dễ dàng hơn nhiều so với những gì tình hình chính trị có thể khiến người ngoài hình dung. Tiếng Anh khá phổ biến trong giới trẻ ở thành thị.',
    costOfLiving:
      'Đây là một trong những nơi có chi phí thấp nhất vùng Balkan: bữa ăn nhà hàng, tiền thuê nhà và sinh hoạt quán cà phê đều rẻ hơn nhiều so với Croatia hay Hy Lạp; riêng Ohrid chỉ đắt hơn vào mùa du lịch. Hàng nhập khẩu và nhiên liệu lại có giá gần với mặt bằng Tây Âu, trong khi mức lương trong nước rất thấp. Nếu có thu nhập từ công việc từ xa, sức mua của bạn sẽ thuộc hàng tốt nhất châu Âu.',
    workday:
      'Các văn phòng ở Skopje thường làm việc từ 9:00 đến 17:00, với giờ đầu ngày khá thong thả. Cà phê sáng đậm kiểu Thổ Nhĩ Kỳ là thói quen khó bỏ, thường được thưởng thức tại một quán kafana ở khu Chợ Cổ. Việc làm trong khu vực nhà nước, gia công công nghệ thông tin và các doanh nghiệp gia đình định hình nhịp kinh tế; giờ nghỉ uống cà phê giữa buổi có thể kéo dài tùy thích.',
    evening:
      'Lối đi dạo korzo quanh Quảng trường Macedonia và Cầu Đá luôn đông người mỗi tối, nhiều người vừa đi vừa ăn kem. Bữa tối thường là tavče gravče (món đậu hầm trong nồi đất) hoặc kebapi ăn cùng bia Skopsko tại một quán kafana. Vào mùa hè, các sân hiên quán cà phê luôn kín khách đến tận nửa đêm.',
    upsides: [
      'Hồ Ohrid — di sản UNESCO với những nhà thờ thời Trung cổ nằm sát mép nước — là điểm đến mùa hè quen thuộc, rất thuận tiện cho một chuyến đi cuối tuần từ thủ đô.',
      'Hẻm núi Matka với các hoạt động chèo kayak và khám phá hang động chỉ cách trung tâm Skopje khoảng nửa giờ.',
      'Chợ thực phẩm tươi và bữa ăn bên ngoài có giá rẻ đến mức việc mời khách đến nhà hay nhận lời mời của người khác đều trở thành những thói quen dễ dàng.',
    ],
    downsides: [
      'Biết tiếng địa phương sẽ giúp ích đáng kể khi làm thủ tục hành chính và tìm việc bên ngoài các khu vực trung tâm.',
      'Khói bụi mùa đông thường đọng lại trong lòng chảo Skopje — có những ngày chất lượng không khí thuộc hàng tệ nhất châu Âu.',
      'Nắng nóng mùa hè ở thủ đô cũng là một vấn đề về hạ tầng — những tòa nhà không có điều hòa có thể biến tháng 7 thành một thử thách sức chịu đựng.',
    ],
  },
  Poland: {
    tagline:
      'Nền kinh tế phục hồi và phát triển mạnh mẽ, di sản lịch sử bền bỉ, những quán ăn bình dân milk bar ấm cúng và cuộc sống tiện nghi với chi phí hợp lý.',
    realityCheck:
      'Chất lượng không khí mùa đông có thể kém đi vì sưởi than ở các thị trấn nhỏ, và chính sách xã hội vẫn bảo thủ hơn Tây Âu.',
    culture:
      "Bữa cơm gia đình là trọng tâm của đời sống hằng tuần: ngày lễ tên thánh ('imieniny') được tổ chức gần quan trọng như sinh nhật, kỳ nghỉ 'Majówka' vào tháng Năm khiến nhiều người lên đường cho những chuyến du lịch xuyên quốc gia, còn Ngày Các Thánh vào ngày 1 tháng 11 biến nghĩa trang thành biển nến lung linh. Câu tục ngữ 'Gość w dom, Bóg w dom' — khách đến nhà là Chúa đến nhà — được người Ba Lan thực hành đúng nghĩa. Công giáo vẫn định hình nhịp sinh hoạt trong năm, kể cả với những người không thường xuyên đi lễ.",
    people:
      "Cách xưng hô trang trọng được đặt lên hàng đầu — người lạ thường được gọi là 'Pan' hoặc 'Pani' (ông/bà) cho đến khi cả hai bên đồng ý chuyển sang cách gọi thân mật hơn. Tuy vậy, sự ấm áp và chân thành thường đến rất tự nhiên, còn chủ nhà sẽ khó lòng chấp nhận việc khách từ chối món ăn được mời thêm. Người Ba Lan thẳng thắn khi bày tỏ quan điểm và sẵn sàng giúp đỡ những việc thiết thực. Tình bạn có thể hình thành nhanh chóng và thường được trân trọng lâu dài.",
    costOfLiving:
      'Ba Lan là một trong những lựa chọn có giá trị tốt nhất trong nhóm các quốc gia lớn ở châu Âu: tiền thuê nhà, giao thông công cộng và thực phẩm đều rẻ hơn đáng kể so với Đức hay Áo, dù giá ở trung tâm Warsaw và Kraków tăng đều mỗi năm. Wrocław, Poznań và các thành phố khu vực mang lại sự cân bằng tốt giữa chi phí và chất lượng sống. Ăn uống tại nhà hàng đủ rẻ để trở thành thói quen hằng tuần.',
    workday:
      "Các văn phòng thường làm việc theo giờ giấc khá kỷ luật, từ 8:00–16:00 hoặc 9:00–17:00. Bữa trưa thường có 'danie dnia' — suất ăn trong ngày gồm súp và món chính, một nét sinh hoạt quen thuộc của dân văn phòng. Các công ty công nghệ và tài chính ở Warsaw áp dụng mô hình làm việc kết hợp hiện đại; môi trường làm việc nghiêm túc và nhịp độ ngày càng nhanh.",
    evening:
      'Bữa tối thường xoay quanh gia đình với pierogi, kotlet schabowy (thịt heo tẩm bột chiên) và súp rosół vào Chủ nhật. Sau đó, mọi người có thể đi dạo quanh sân trong các khu chung cư hoặc dọc những lối đi ven sông Vistula. Các khu chợ Giáng sinh vào tháng Mười Hai khiến ngay cả một buổi tối thứ Ba bình thường cũng trở nên rộn ràng không khí lễ hội.',
    upsides: [
      'Các tuyến tàu nhanh nối Warsaw và Kraków trong chưa đầy ba giờ; Gdańsk và Wrocław cũng có kết nối đường sắt thuận tiện.',
      'Bờ biển Baltic và vùng hồ Masuria mang đến hai kiểu nghỉ hè hoàn toàn khác nhau ở hai đầu đất nước.',
      'Các trung tâm doanh nghiệp sử dụng tiếng Anh tại Warsaw, Kraków và Wrocław tuyển dụng nhân sự quốc tế với mức lương trong nước ngày càng tăng.',
    ],
    downsides: [
      'Chất lượng không khí mùa đông có thể kém đi vì sưởi than ở các thị trấn nhỏ, và chính sách xã hội vẫn bảo thủ hơn Tây Âu.',
      'Dịch vụ khám chuyên khoa trong hệ thống y tế công thường phải chờ lâu — bảo hiểm y tế tư nhân đủ rẻ để phần lớn người đi làm lựa chọn mua thêm.',
      'Giá thuê nhà ở Warsaw và Kraków tăng nhanh hơn các khu vực khác trong nước, khiến khoảng cách chi phí giữa thủ đô và các tỉnh ngày càng lớn.',
    ],
  },
  Romania: {
    tagline:
      'Những thị trấn Trung cổ ở Transylvania, vùng hoang dã thuộc dãy Carpathian và một trong những cộng đồng công nghệ phát triển nhanh nhất châu Âu.',
    realityCheck:
      'Đường sá nông thôn và dịch vụ y tế còn kém xa Tây Âu; động đất là một rủi ro đã được ghi nhận tại Bucharest.',
    culture:
      "Sự ấm áp kiểu Latinh-Balkan trên nền văn hóa Transylvania: ngày lễ tên thánh ('ziua numelui') được tổ chức như sinh nhật, các nhà nghỉ trên núi ('cabane') đông kín người đi bộ đường dài vào cuối tuần, và rượu mận chưng cất 'țuică' thường được mời ngay khi bạn bước qua ngưỡng cửa một gia đình. Đời sống làng quê vẫn xoay quanh vườn cây ăn trái, các món bảo quản tự làm và ông bà trong gia đình, trong khi Bucharest vận hành với nhịp sống hối hả. Lịch lễ Chính thống giáo âm thầm định hình nhịp sinh hoạt nông thôn quanh năm.",
    people:
      'Ấm áp, hóm hỉnh và dễ dàng bắt chuyện — quan điểm cá nhân, chuyện cười và những câu chuyện đời tư có thể xuất hiện ngay trong lần gặp đầu tiên. Lòng hiếu khách thể hiện qua việc đãi khách những món ngon nhất trong nhà, đồng thời thân tình hỏi han về cuộc sống của họ. Ẩn dưới khiếu hài hước có phần bi quan là niềm lạc quan chân thành về tương lai đất nước.',
    costOfLiving:
      'Chi phí thấp đến mức có thể làm thay đổi hoàn toàn cách bạn phân bổ ngân sách: rau củ ở chợ, bữa ăn nhà hàng và các dịch vụ đều rẻ hơn nhiều so với Tây Âu, còn các thành phố tỉnh lẻ thậm chí còn rẻ hơn nữa. Giá thuê nhà ở Bucharest và Cluj đang tăng theo nhu cầu từ ngành công nghệ. Với một mức thu nhập từ xa khiêm tốn, bạn vẫn có thể sống rất thoải mái so với mặt bằng địa phương.',
    workday:
      "Giờ làm việc ở Bucharest thường từ 9:00 đến 18:00, nhưng phần nào được cân bằng nhờ văn hóa ăn trưa tại quán cà phê khá phát triển. Suất ăn trong ngày 'meniul zilei' gồm súp, món chính và bánh ngọt tráng miệng, đôi khi còn rẻ hơn một ly cà phê ở Tây Âu. Các văn phòng công nghệ thông tin và dịch vụ dùng chung thường có lịch làm việc linh hoạt, ưu tiên tiếng Anh, trong khi cơ quan nhà nước vẫn duy trì nhịp làm việc chậm và nhiều nghi thức hơn.",
    evening:
      "Mùa hè, buổi tối thường diễn ra ở các sân hiên ngoài trời 'terase' — nơi mọi người thưởng thức mici (xúc xích nướng không vỏ) với mù tạt và bia dưới những hàng cây đoạn. Các quán bar ở khu phố cổ cũng đông kín giới trẻ. Mùa đông, mọi người thường ở nhà ăn sarmale (bắp cải cuộn nhân thịt) hoặc đi dạo trong trung tâm thương mại, một hoạt động gần như không thể thiếu.",
    upsides: [
      "Những con đường mòn có biển chỉ dẫn và nhà nghỉ trên núi 'cabane' ở dãy Carpathian khiến các chuyến đi bộ đường dài từ nhà nghỉ này sang nhà nghỉ khác trở thành hoạt động phổ biến, với điểm xuất phát thuận tiện từ hầu hết các thành phố.",
      'Internet cáp quang tốc độ cao phủ rộng khắp đất nước — tốc độ mạng ở nhiều vùng nông thôn còn vượt trội so với một số khu vực tại Tây Âu.',
      'Những ngôi làng của người Saxon Transylvania và các nhà thờ kiên cố thuộc cảnh quan di sản UNESCO đều nằm trong tầm một chuyến đi cuối tuần từ các thành phố lớn.',
    ],
    downsides: [
      'Đường sá nông thôn và dịch vụ y tế còn kém xa Tây Âu; động đất là một rủi ro đã được ghi nhận tại Bucharest.',
      'Giá thuê nhà ở Bucharest và Cluj tăng nhanh cùng sự phát triển của ngành công nghệ, khiến lợi thế chi phí sinh hoạt ngày càng thu hẹp.',
      'Thủ tục hành chính vẫn chuộng hồ sơ giấy, con dấu và nhiều lần đến trực tiếp cơ quan — bạn cần chuẩn bị sẵn sự kiên nhẫn.',
    ],
  },
  Russia: {
    tagline:
      'Lãnh thổ rộng lớn với cảnh quan đa dạng, những đô thị lớn giàu di sản văn hóa và sự khác biệt rõ rệt về khí hậu cũng như lối sống giữa các vùng.',
    realityCheck:
      'Khí hậu, dịch vụ và điều kiện đi lại khác biệt rất lớn giữa các vùng trên cả nước; hãy tham khảo hướng dẫn chính thức mới nhất trước khi lên kế hoạch.',
    culture:
      "Lòng hiếu khách ở đây được thể hiện rất nhiệt tình: khách được mời ăn đến no căng, các lời chúc rượu tuân theo những quy tắc bất thành văn, và khả năng tiếp đãi chu đáo gần như là một nghệ thuật để thể hiện. Năm mới, chứ không phải Giáng sinh, mới là dịp chính của mùa cây thông và quà tặng mùa đông. Nghi thức tắm hơi 'banya' với cành bạch dương là cách thư giãn và phục hồi sức lực hằng tuần. Trước những chuyến đi xa, nhiều người còn ngồi yên một lát để cầu may. Những tập tục mê tín vẫn tồn tại một cách thân thuộc — chúng có thể quyết định khi nào nên ngồi xuống và góc nào trên bàn là chỗ của bạn.",
    people:
      'Ấn tượng ban đầu có thể khá lạnh lùng — nhân viên phục vụ không nhất thiết mỉm cười, người lạ thường không nói những câu xã giao cho có — nhưng phía sau vẻ ngoài ấy là một văn hóa coi trọng lòng trung thành sâu sắc. Tình bạn có nghĩa là sẵn sàng có mặt khi người khác cần, kể cả lúc 3 giờ sáng. Khi đã có lòng tin, cuộc trò chuyện có thể nhanh chóng chuyển sang những chủ đề triết học. Sự trang trọng và ấm áp cùng tồn tại mà không hề mâu thuẫn.',
    costOfLiving:
      'Moscow và Saint Petersburg có giá thuê nhà và ăn uống ngang tầm các đô thị lớn trên thế giới, trong khi thực phẩm, giao thông công cộng và vé tham quan văn hóa vẫn rẻ đến bất ngờ — một chỗ ngồi ở khu vực cao của nhà hát ballet hàng đầu đôi khi còn rẻ hơn vé xem phim ở Tây Âu. Các vùng khác có chi phí thấp hơn đáng kể so với cả hai thủ đô. Hàng nhập khẩu là khoản chi biến động mạnh, phụ thuộc vào tỷ giá đồng rúp và các lệnh trừng phạt quốc tế.',
    workday:
      'Giờ làm việc chính thức thường là 9:00–18:00, nhưng trên thực tế nhiều người làm muộn hơn — ở lại văn phòng tại Moscow sau 20:00 không phải chuyện hiếm. Việc đi làm đôi khi cũng giống một cảnh phim: xuống những thang cuốn sâu hun hút để đến các ga tàu điện ngầm lộng lẫy với đèn chùm, tranh thủ đọc sách hoặc nghe podcast trong suốt quãng đường di chuyển dài.',
    evening:
      'Buổi tối thường thiên về sinh hoạt trong nhà: uống trà và ăn bánh ngọt bên bàn bếp, xem phim bộ rồi đi dạo quanh công viên trong khu phố. Cuối tuần thường dành cho nhà nghỉ ngoại ô dacha — trồng trọt vào tháng Năm và thu hoạch vào tháng Chín — còn mùa đông là thời điểm các sân trượt băng ở công viên Gorky nhộn nhịp.',
    upsides: [
      'Nhà hát Bolshoi, bảo tàng Hermitage và các dàn nhạc giao hưởng lớn có giá vé phù hợp với túi tiền người dân địa phương — thưởng thức nghệ thuật hàn lâm có thể trở thành thói quen hằng tuần.',
      'Tàu cao tốc Sapsan nối Moscow và Saint Petersburg trong khoảng bốn giờ, giúp hai thủ đô trở thành một hành lang di chuyển thuận tiện.',
      'Các chuyến tàu giường nằm đường dài giúp việc đi qua những khoảng cách khổng lồ trở nên dễ dàng hơn — thức dậy ở một thành phố cách nơi khởi hành 700 km là chuyện bình thường.',
    ],
    downsides: [
      'Khí hậu, dịch vụ và điều kiện đi lại khác biệt rất lớn giữa các vùng trên cả nước; hãy tham khảo hướng dẫn chính thức mới nhất trước khi lên kế hoạch.',
      'Thẻ thanh toán do ngân hàng nước ngoài phát hành không hoạt động tại Nga — đời sống hằng ngày chủ yếu dựa vào tiền mặt hoặc thẻ Mir do ngân hàng trong nước phát hành.',
      'Khoảng cách giữa các địa điểm có quy mô lục địa: một chuyến đi cuối tuần đôi khi phải vượt qua nhiều múi giờ, còn lựa chọn di chuyển ngày càng hạn chế khi rời xa các tuyến đường chính.',
    ],
  },
  'San Marino': {
    tagline:
      'Nền cộng hòa có lịch sử từ thời Trung cổ nằm trên đỉnh núi, với những tòa tháp dựng bên vách đá, nhìn xuống vùng đồi Emilia-Romagna.',
    realityCheck:
      'Giấy phép cư trú bị giới hạn theo chỉ tiêu, và gần như mọi nhu cầu sinh hoạt thực tế đều được đáp ứng thông qua các thị trấn lân cận của Ý.',
    culture:
      "Theo cách người dân tự hào kể lại, đây là nền cộng hòa còn tồn tại lâu đời nhất thế giới — lịch sử được tính từ một người thợ đá tên Marinus vào thế kỷ thứ tư. Ngày nay, đất nước được điều hành bởi hai Thống đốc Nhiếp chính, thay phiên nhau sau mỗi sáu tháng. 'Torta Tre Monti' (bánh wafer nhiều lớp đặt tên theo ba tòa tháp) là món tráng miệng đặc trưng của quốc gia, ngành sản xuất tem tuy nhỏ nhưng có vai trò đáng kể, còn đời sống thường nhật gắn bó chặt chẽ với nước Ý mà hầu như không gặp trở ngại về biên giới. Khu phố cổ nằm trên một dãy núi với những tòa tháp nhìn xuống vùng đồi Romagna.",
    people:
      'Tự hào về bản sắc, lịch thiệp và gắn bó chặt chẽ với mạng lưới gia đình — người Sammarinese coi trọng quốc tịch lâu đời của mình và xem đó là một phần quan trọng trong bản sắc. Phần lớn cư dân sử dụng cả phương ngữ Romagna lẫn tiếng Ý chuẩn. Dân số nhỏ đến mức các gia đình hầu như đều biết nhau, còn tình bạn thường được duy trì qua nhiều thế hệ.',
    costOfLiving:
      'Giá cả mang mặt bằng của nước Ý, cụ thể là vùng Romagna: thực phẩm, bữa ăn và các dịch vụ có mức giá tương tự khu vực bên dưới ngọn núi, chứ không phải kiểu đắt đỏ của một thiên đường thuế. Nhà ở mới là vấn đề khó khăn; nguồn cung rất ít và phần lớn được chuyển nhượng trong nội bộ các gia đình. Nhiên liệu và một số mặt hàng có giá thấp hơn đôi chút so với mặt bằng chung ở Ý.',
    workday:
      'Nhịp làm việc theo giờ giấc kiểu Ý: buổi sáng bắt đầu đúng giờ, bữa trưa kéo dài đầy đủ, còn ngân hàng, bán lẻ và du lịch là những ngành chủ lực. Nhiều nhân viên đi làm hằng ngày từ vùng Romagna bên dưới lên núi. Đến đầu buổi tối, những con đường quanh co và tuyến cáp treo funivia thường vắng khách.',
    evening:
      'Buổi tối trên đỉnh núi yên tĩnh và thanh bình: người dân thưởng thức aperitivo ở Piazza della Libertà rồi đi dạo ngắm hoàng hôn dọc những bức tường thành sát vách đá gần Tháp Thứ Nhất. Nếu muốn một buổi tối sôi động hơn, bạn có thể đi cáp treo xuống Borgo Maggiore hoặc ghé các quán trattoria ở Rimini, cách đó chỉ nửa giờ.',
    upsides: [
      'Thuế suất thấp hơn Ý ở một số lĩnh vực giúp cư dân có thể sống thoải mái với mức giá sinh hoạt thông thường của khu vực.',
      'Các bãi biển Adriatic ở Rimini chỉ cách chân núi nửa giờ, còn những dãy hành lang mái vòm ở Bologna có thể đến bằng ô tô trong khoảng hai giờ.',
      'Tội phạm gần như không đáng kể, và quy mô nhỏ của quốc gia khiến người dân có thể dễ dàng liên hệ trực tiếp với các quan chức.',
    ],
    downsides: [
      'Giấy phép cư trú bị giới hạn theo chỉ tiêu, và gần như mọi nhu cầu sinh hoạt thực tế đều được đáp ứng thông qua các thị trấn lân cận của Ý.',
      'Buổi tối và ngày Chủ nhật yên ắng như ở một ngôi làng nhỏ: cửa hàng đóng cửa sớm và trên núi gần như tắt hết đèn từ 21:00.',
      'Muốn tìm nhà thường phải nhờ người quen giới thiệu thay vì tìm trên các trang đăng tin — căn hộ hiếm khi được đưa ra thị trường cho thuê hoặc mua bán công khai.',
    ],
  },
  Serbia: {
    tagline:
      'Cuộc sống về đêm sôi động suốt ngày đêm trên những con thuyền neo bên sông ở Belgrade, ẩm thực thịnh soạn và chi phí sinh hoạt hợp lý tại các thành phố lớn.',
    realityCheck:
      'Khói bụi mùa đông có thể bao phủ Belgrade, còn những bất ổn xoay quanh tiến trình hội nhập EU khiến một số kế hoạch dài hạn trở nên khó lường.',
    culture:
      "'Slava' — ngày lễ vị thánh bảo hộ của gia đình, được tổ chức bằng nến, bánh nghi lễ và việc mở cửa đón khách — đã được UNESCO ghi danh và là một trong những truyền thống quan trọng nhất trong năm; các thành viên đại gia đình lần lượt tổ chức ngày slava của riêng mình. 'Inat' (tinh thần ngang bướng, quyết làm ngược chỉ để thể hiện sự bất phục) được xem như một nét tính cách quốc gia và thường được nhắc đến với sự hài hước. Chữ Cyrillic và Latin cùng xuất hiện trên khắp các con phố, còn mùa thu, hương ớt nướng làm ajvar lan khắp các khu dân cư.",
    people:
      'Giàu cảm xúc, trung thành, dễ tranh luận nhưng cũng nhanh chóng làm hòa — ở đây, nói lớn tiếng không có nghĩa là đang tức giận. Lòng hiếu khách rất sâu đậm: chỉ sau vài tuần, gia đình một người bạn có thể xem bạn như người nhà. Hài hước đen và khả năng tự giễu là những nét quen thuộc trong trò chuyện; riêng việc than phiền về Belgrade gần như đã trở thành truyền thống của người dân thành phố.',
    costOfLiving:
      'Belgrade mang đến nhịp sống đô thị lớn với mức giá kiểu Balkan: ăn nhà hàng, ngồi cà phê và vui chơi buổi tối rẻ hơn nhiều so với các thủ đô Tây Âu. Tiền thuê nhà vẫn thấp hơn nhiều thành phố trong khu vực, dù tăng đều mỗi năm. Thực phẩm trong nước có giá phải chăng, nhưng hàng nhập khẩu thường đắt ngang Tây Âu. Mức sống đặc biệt dễ chịu với người có thu nhập từ nước ngoài.',
    workday:
      "Giờ làm việc ở Belgrade thường quanh mức 9:00–17:00, nhưng ngày làm việc thực sự bắt đầu sau tách 'domaća kafa' (cà phê pha trên bếp) đầu tiên. Công nghệ thông tin là động lực chính của nền kinh tế: các công ty gia công phần mềm thường làm việc theo giờ thuận tiện cho khách hàng phương Tây và sử dụng tiếng Anh, trong khi cơ quan nhà nước vẫn vận hành chậm rãi, nặng tính thủ tục.",
    evening:
      'Những quán kafana ở Skadarlija — các quán rượu mang phong cách bohemian, nằm trên những con phố lát đá và có nhạc tamburica biểu diễn trực tiếp — là điểm hẹn cho những buổi tối truyền thống với roštilj (đồ nướng), rakija và những cuộc vui kéo dài thong thả. Phố Knez Mihailova đông người đi dạo vào buổi tối, còn các quán cà phê ven sông Sava mở cửa đến khuya.',
    upsides: [
      'Lễ hội EXIT đưa dàn nghệ sĩ quốc tế đến biểu diễn tại pháo đài Novi Sad vào tháng Bảy hằng năm — một trong những lễ hội âm nhạc lớn của châu Âu, đồng thời là sự kiện quen thuộc với người dân địa phương.',
      'Những ngọn đồi trồng nho ở Fruška Gora và các tu viện ven sông Danube chỉ cách thủ đô khoảng một giờ, rất thuận tiện cho những chuyến đi cuối tuần.',
      'Các công ty gia công phần mềm thường tuyển dụng với tiếng Anh là ngôn ngữ làm việc chính; mức lương có thể mang lại sức mua đáng kể so với chi phí sinh hoạt địa phương.',
    ],
    downsides: [
      'Khói bụi mùa đông có thể bao phủ Belgrade, còn những bất ổn xoay quanh tiến trình hội nhập EU khiến một số kế hoạch dài hạn trở nên khó lường.',
      'Giao thông và chỗ đậu xe ở Belgrade hỗn loạn do quy hoạch đô thị tồn tại nhiều bất cập từ lâu — sở hữu ô tô đồng nghĩa với việc phải xoay xở mỗi ngày.',
      'Lương trong nước không theo kịp giá hàng nhập khẩu: đồ có thương hiệu, thiết bị điện tử và hàng ngoại thường mang mức giá tương đương Tây Âu.',
    ],
  },
  Slovakia: {
    tagline:
      'Những cung đường trekking trên dãy High Tatras, các thị trấn nghỉ dưỡng suối khoáng và những thành phố lịch sử nhỏ gọn với mức sống phải chăng ngay sát Áo.',
    realityCheck:
      'Thị trường việc làm quốc tế khá nhỏ; khu vực nông thôn phía đông có mức lương và chất lượng dịch vụ thấp hơn vùng Bratislava.',
    culture:
      "Truyền thống dân gian vẫn hiện diện sống động: 'fujara' — loại sáo chăn cừu tạo âm bội, được UNESCO ghi danh — vẫn vang lên tại những lễ hội như Východná, còn cuối tuần thường dành cho những mảnh vườn 'chata' và nhà nghỉ nhỏ của gia đình. Văn hóa phô mai cừu có vị trí đặc biệt ở các vùng núi — 'bryndza' là sản phẩm truyền thống được bảo hộ — và đi bộ đường dài là hoạt động giải trí phổ biến, chứ không phải thú vui của một nhóm nhỏ. Ở nhiều vùng, sinh hoạt ngày Chủ nhật tại làng quê vẫn định hình nhịp sống cả tuần.",
    people:
      'Ban đầu khá khiêm tốn, thực tế và kín đáo — người Slovakia thể hiện sự ấm áp bằng cách giúp đỡ và mời bạn dùng bữa hơn là nói những lời hoa mỹ. Theo thời gian, sự dè dặt nhường chỗ cho lối hài hước khô khan. Tình bạn thường hình thành qua những hoạt động chung như câu lạc bộ leo núi, những kỳ nghỉ ở nhà nghỉ gia đình hay các giải đấu thể thao.',
    costOfLiving:
      'Tiền thuê nhà ở Bratislava thấp hơn đáng kể so với Vienna, cách đó khoảng một giờ về phía tây; càng đi xa thủ đô, chi phí sinh hoạt càng giảm. Thực phẩm, giao thông công cộng và các dịch vụ đều tương đối rẻ. Miền đông và những thị trấn tỉnh lẻ có chi phí thấp hơn Bratislava rất nhiều.',
    workday:
      "Ở Bratislava, giờ làm việc thường từ 8:00 đến 16:30. Bữa trưa theo suất 'denné menu' là một nét sinh hoạt quen thuộc: chỉ khoảng 100 nghìn ₫ cho một phần súp và món chính, được ăn đàng hoàng tại bàn thay vì ngay trên bàn làm việc. Các nhà máy ô tô, trung tâm dịch vụ dùng chung và văn phòng công nghệ thông tin là những lĩnh vực định hình nhịp làm việc. Việc đi làm hằng ngày sang Vienna cũng là lựa chọn thực tế.",
    evening:
      'Buổi tối sau giờ làm thường gắn với những không gian ven sông: đi dạo dọc bờ Danube hoặc qua các con phố trong khu phố cổ, uống một ly pivo tại quán pivnica và xem bóng đá trên màn hình quán rượu. Bữa tối có thể là bryndzové halušky (bánh bột khoai tây ăn kèm phô mai cừu) — món ăn đậm đà, chắc bụng và rất được yêu thích, nhưng ăn xong có lẽ nên đi bộ một vòng.',
    upsides: [
      'Sân bay Vienna, các buổi hòa nhạc và mạng lưới đường bay quốc tế chỉ cách khoảng một giờ về phía tây — bạn có thể tận dụng tiện ích của một đô thị lớn mà không cần sống ở đó.',
      'Những dãy hành lang tắm khoáng cổ kính tại Piešťany là điểm đến lý tưởng cho một cuối tuần thư thả với trải nghiệm ngâm mình trong suối nước nóng.',
      'Hệ thống đường mòn có biển chỉ dẫn, nhà nghỉ trên núi và xe buýt đến các điểm xuất phát giúp việc đi bộ đường dài vào Chủ nhật trở thành hoạt động dễ tiếp cận trên khắp cả nước.',
    ],
    downsides: [
      'Thị trường việc làm quốc tế khá nhỏ; khu vực nông thôn phía đông có mức lương và chất lượng dịch vụ thấp hơn vùng Bratislava.',
      'Các khu chung cư xây từ thời cộng sản chiếm tỷ trọng lớn trong nguồn cung nhà ở — chất lượng mỗi tòa nhà khác nhau đáng kể, và chủ sở hữu thường phải tự gánh chi phí cải tạo.',
      'Mùa đông ở vùng đồng bằng thường âm u và ẩm ướt; mùa có thể tận hưởng khung cảnh núi Alps đẹp như bưu thiếp ngắn hơn nhiều so với những gì tài liệu du lịch gợi ra.',
    ],
  },
  Slovenia: {
    tagline:
      'Hồ Bled và dãy Alps Julian chỉ cách Ljubljana chưa đầy một giờ — một thủ đô nhỏ gọn, nơi nhịp sống chậm rãi gắn liền với văn hóa quán cà phê.',
    realityCheck:
      'Nhà ở tại Ljubljana khan hiếm, và tiếng Slovenia là yêu cầu cần thiết trong phần lớn công việc hành chính cũng như các vị trí chuyên môn.',
    culture:
      "Đây là đất nước của những người nuôi ong — ong mật Carniolan có nguồn gốc bản địa, Ngày Ong Thế giới là sáng kiến của Slovenia, và tổ ong có mặt ngay trong những khu vườn bình thường — đồng thời cũng là đất nước của những người mê đi bộ đường dài, với 'pohodništvo' (đi bộ đường núi) là hoạt động giải trí phổ biến nhất. Rượu vang mang đậm tính địa phương, với những vườn nho trải khắp các vùng đồi. Xã hội nhỏ đến mức một cựu tổng thống từng nổi tiếng vì đạp xe đi làm, và người dân xem đó là chuyện hết sức bình thường.",
    people:
      'Lịch sự, kín đáo và thực tế, đặc biệt trong các hoạt động ngoài trời — những lời mời đầu tiên thường là cùng đi bộ trên đường mòn hơn là đến nhà chơi, còn tình bạn được thể hiện qua sự đáng tin cậy. Người Slovenia có niềm tự hào thầm lặng và cũng không ngại tự trêu mình về điều đó. Một khi đã trở nên thân thiết, bạn sẽ nhận được sự ấm áp chân thành và sự giúp đỡ thiết thực.',
    costOfLiving:
      'Giá cả gần ngang Áo trong khi mức lương thấp hơn — vùng có mức sống cao nhất trong số các nước thuộc Nam Tư cũ cũng là nơi đắt đỏ nhất. Ljubljana có chi phí cao hơn hẳn, còn các thị trấn tỉnh lẻ và khu vực phía đông dễ chịu hơn. Rau củ mua ở chợ và rượu vang địa phương giúp ngân sách ăn uống không quá căng thẳng, nhưng ăn uống kiểu Ý tại các quảng trường thì phải trả mức giá tương đương ở Ý.',
    workday:
      "Ljubljana bắt đầu ngày làm việc khá sớm — có mặt tại bàn lúc 8:00, tan làm lúc 16:00 và thường kết thúc từ 14:00 vào thứ Sáu, vì nhiều công ty bố trí phần lớn công việc trong khoảng thứ Hai đến thứ Năm. 'Malica' (bữa trưa được trợ cấp trong ngày làm việc) là phúc lợi phổ biến, và trong một thành phố nhỏ như thế này, đi làm bằng xe đạp là chuyện bình thường.",
    evening:
      'Sau giờ làm, người dân thường tìm đến bờ sông Ljubljanica để nhâm nhi bia hoặc cà phê kava tại những chiếc bàn ven sông. Bữa tối có thể có štruklji (món bột cuộn nhân), và nhiều người có thói quen tìm về phía dãy Alps Julian để đi bộ đường dài — các điểm xuất phát của những cung đường núi chỉ cách thành phố chưa đầy một giờ.',
    upsides: [
      'Tuyến Đường mòn Núi Slovenia có biển chỉ dẫn băng qua các dãy núi của đất nước, tạo thành một mạng lưới leo núi xuyên suốt với các nhà nghỉ trên núi dọc đường.',
      'Bờ biển Adriatic tại Koper cách thủ đô chưa đến 90 phút — việc đi tắm biển sau giờ làm hoàn toàn khả thi về mặt khoảng cách.',
      'Tư cách thành viên EU và khu vực đồng euro giúp việc đi lại, giao dịch ngân hàng và xử lý giấy tờ thuận tiện hơn đối với những người có liên hệ với EU.',
    ],
    downsides: [
      'Nhà ở tại Ljubljana khan hiếm, và tiếng Slovenia là yêu cầu cần thiết trong phần lớn công việc hành chính cũng như các vị trí chuyên môn.',
      'Cuối tuần, những điểm du lịch nổi tiếng như bờ hồ Bled và vùng ven biển thường đông đúc, gây bất tiện cả cho cư dân địa phương; muốn tìm sự yên tĩnh, bạn thường phải chọn những cung đường ít nổi tiếng hơn.',
      'Đời sống xã hội khá trầm lắng và kết thúc sớm — các hoạt động vui chơi bên ngoài thường thưa dần sau 21:00, còn những cuộc hẹn ngẫu hứng không phải điều phổ biến.',
    ],
  },
  Sweden: {
    tagline:
      'Lối sống chừng mực theo tinh thần lagom, thiên nhiên quần đảo còn nguyên sơ, những giờ nghỉ cà phê fika và tinh thần đổi mới dựa trên sự bình đẳng.',
    realityCheck:
      'Nhiệt độ có thể xuống dưới 0°C và thời gian có ánh sáng ban ngày rất ngắn vào mùa đông, trong khi việc tìm thuê căn hộ thường phải chờ đợi lâu.',
    culture:
      "Lịch sinh hoạt trong năm gần như có hiến pháp riêng: 'fredagsmys' — tối thứ Sáu ấm cúng với taco và tivi — là một truyền thống quốc gia; lễ Midsummer với cây nêu, cá trích và những bài hát khi uống rượu snaps còn được coi trọng hơn cả Tết Dương lịch. 'Nummerlapp' (phiếu lấy số thứ tự) hiện diện ở hầu hết các quầy dịch vụ, và mọi người lặng lẽ tuân theo trật tự xếp hàng. Người Thụy Điển tận dụng ánh sáng mùa hè để hoạt động ngoài trời hết mình, như thể bù đắp cho những tháng mùa đông u ám. Rượu bia được bán qua hệ thống cửa hàng độc quyền của nhà nước, vốn có giờ mở cửa ngắn vào thứ Bảy và đóng cửa hoàn toàn vào Chủ nhật.",
    people:
      'Tốt bụng, chu đáo và ít khi chủ động xen vào chuyện người khác — không gian riêng tư được tôn trọng đến mức người mới thường phải tự mình bắt chuyện trước. Sự thẳng thắn được thể hiện nhẹ nhàng và hướng đến đồng thuận; ngay cả khi bất đồng, người ta cũng thường mở lời bằng một câu hỏi. Một khi đã hình thành, tình bạn thường bền vững, ít drama và được vun đắp qua các hoạt động chung hơn là những chuyến ghé thăm bất chợt.',
    costOfLiving:
      'Chi phí sinh hoạt cao nhưng tương đối đồng đều giữa các khoản: thực phẩm có giá khá hợp lý, giao thông công cộng đáng tiền, trong khi tiền thuê nhà, dịch vụ và ăn uống tại nhà hàng đắt đỏ hơn. Thuế và cơ chế độc quyền bán rượu khiến việc mua đồ uống có cồn thường phải được tính toán trước. Mức lương nhìn chung tương xứng với chi phí, còn hệ thống phúc lợi xã hội giúp giảm bớt nhiều gánh nặng tài chính mà mức giá cao có thể gây ra.',
    workday:
      "Ngày làm việc tại văn phòng thường bắt đầu thong thả trong khoảng 8:00–9:00. 'Fika' — giờ nghỉ uống cà phê và ăn bánh quế cùng đồng nghiệp — là một phần quen thuộc của buổi sáng, với không khí trao đổi cởi mở và bình đẳng giữa các cấp bậc. Làm việc kết hợp tại văn phòng và ở nhà đã trở nên phổ biến; lịch làm việc thường tính đến giờ đón con ở trường mẫu giáo, và 17:00 thực sự là giờ kết thúc công việc.",
    evening:
      'Buổi tối thường dành cho gia đình và những hoạt động tại nhà: nấu ăn, đến phòng gym hoặc đi dạo uống cà phê với bạn bè — những cuộc hẹn thường được lên kế hoạch trước vài ngày, hiếm khi diễn ra ngẫu hứng. Vào mùa hè, trời sáng lâu khiến mọi người đổ ra công viên và các quán ven mặt nước; mùa đông tối sớm khiến nhà cửa trở nên ấm cúng với ánh nến.',
    upsides: [
      "'Allemansrätten' — quyền tiếp cận thiên nhiên — cho phép mọi người đi bộ, cắm trại, hái lượm và bơi ở hồ trên gần như mọi vùng đất, kể cả đất tư nhân, với một số quy định hạn chế.",
      'Chế độ nghỉ phép dành cho cha mẹ kéo dài tổng cộng 480 ngày cho mỗi con, được chia sẻ giữa hai phụ huynh theo quy định pháp luật và có ảnh hưởng lớn đến cách tổ chức đời sống công việc.',
      'Quần đảo Stockholm với hàng chục nghìn hòn đảo chỉ cách thủ đô một chuyến phà ngắn — mùa hè mở ra vô số lựa chọn cho những chuyến đi cuối tuần.',
    ],
    downsides: [
      'Nhiệt độ có thể xuống dưới 0°C và thời gian có ánh sáng ban ngày rất ngắn vào mùa đông, trong khi việc tìm thuê căn hộ thường phải chờ đợi lâu.',
      'Cơ hội phát triển nghề nghiệp ngoài các công ty quốc tế thường bị hạn chế nếu không biết tiếng Thụy Điển — các cuộc họp, cơ hội thăng tiến và phần lớn hoạt động xã hội đều sử dụng ngôn ngữ này.',
      'Giờ hoạt động của hệ thống cửa hàng độc quyền bán rượu đòi hỏi phải lên kế hoạch trước: đóng cửa Chủ nhật, mở cửa trong thời gian ngắn vào thứ Bảy và không thể mua thêm vào buổi tối.',
    ],
  },
  Turkey: {
    tagline:
      'Eo biển Bosphorus nối liền hai bờ Âu – Á, văn hóa trà đậm dấu ấn Ottoman, không khí náo nhiệt ở các khu chợ và những bờ biển xanh ngọc.',
    realityCheck:
      'Lạm phát nội tệ cao khiến giá cả hàng ngày biến động khó lường, trong khi giao thông ở Istanbul thường xuyên ùn tắc nghiêm trọng.',
    culture:
      "Lòng hiếu khách được thể hiện theo những quy tắc gần như không thể từ chối — câu 'Hoş geldiniz' (chào mừng quý khách) được nói thường xuyên và xuất phát từ sự chân thành. Nhịp sống hằng ngày xoay quanh các hoạt động cộng đồng: bữa sáng 'kahvaltı' thịnh soạn kéo dài đến gần trưa, khu dân cư 'mahalle' nơi chủ cửa hàng dần thuộc lòng thói quen của bạn, và 'hamam' (nhà tắm kiểu Thổ Nhĩ Kỳ) như một cách thư giãn, phục hồi năng lượng mỗi tuần. Với phần lớn cư dân đô thị, tôn giáo định hình lịch sinh hoạt nhiều hơn là kiểm soát hành vi; trong tháng Ramadan, nhịp sống ban ngày tại một số khu vực trở nên chậm rãi hơn.",
    people:
      'Tò mò, giàu biểu cảm và cởi mở — người lạ có thể nhanh chóng trở thành bạn trò chuyện chỉ sau vài phút. Lòng hiếu khách đôi khi được đẩy xa hơn dự tính: từ chia sẻ một bàn ăn đến lời mời về nhà dùng bữa do gia chủ tự nấu. Người Thổ Nhĩ Kỳ thực sự tự hào về khả năng tiếp đãi khách, thậm chí còn muốn làm tốt hơn người khác; từ chối lời mời ăn uống mới là điều dễ bị xem là bất lịch sự. Tình bạn thường đồng nghĩa với việc bạn được chào đón vào vòng sinh hoạt của cả gia đình.',
    costOfLiving:
      'Những khoản chi tiêu thường ngày khá rẻ: ăn uống ở quán bình dân, mua rau quả, cắt tóc và đi lại chỉ tốn một phần nhỏ so với các nước châu Âu; dịch vụ trong nước cũng nổi tiếng là phải chăng. Ngược lại, thiết bị điện tử và ô tô nhập khẩu chịu mức giá đội lên rất cao. Tiền thuê nhà tại nhiều đô thị thường được niêm yết bằng đô la hoặc euro — lạm phát đã khiến việc định giá bằng ngoại tệ trở nên phổ biến. Người có thu nhập từ nước ngoài có thể tận hưởng mức sống rất thoải mái, trong khi người nhận lương bằng đồng lira phải tính toán chi tiêu kỹ lưỡng.',
    workday:
      'Tuần làm việc từ thứ Hai đến thứ Sáu thường kéo dài khoảng 9:00–18:00, với những tách çay (trà) xuất hiện liên tục trong ngày. Trà thường được phục vụ trong những chiếc ly thủy tinh hình hoa tulip, và từ chối một lời mời uống trà đôi khi còn khó hơn cả hoàn thành công việc. Ở Istanbul, bạn có thể đi phà qua eo biển Bosphorus để đến chỗ làm thay vì mắc kẹt trong dòng xe cộ. Đến tháng Tám, nhiều văn phòng vắng người trong vài tuần do kỳ nghỉ hè.',
    evening:
      'Buổi tối thường kéo dài với các món meze và rượu rakı dưới bóng cây, những khu vườn trà có bàn chơi cờ backgammon, quán cà phê nargile và bóng đá trên khắp các màn hình — đặc biệt sôi động vào những đêm derby. Mùa hè là những buổi ngồi ven biển đến khuya; mùa đông, mọi người chuyển vào các quán nướng ocakbaşı ấm cúng.',
    upsides: [
      'Các bệnh viện tư nhân cung cấp dịch vụ chăm sóc đạt tiêu chuẩn Tây Âu với mức giá hấp dẫn, thu hút bệnh nhân từ nhiều nước châu Âu đến khám chữa bệnh.',
      'Các hãng hàng không giá rẻ kết nối nhiều vùng trong nước — việc di chuyển giữa Istanbul, các khu nghỉ dưỡng ven biển và Cappadocia tương đối dễ dàng với chi phí thấp.',
      "Những khu chợ đường phố 'pazar' họp hằng tuần bán rau quả với mức giá mà siêu thị khó cạnh tranh — thực phẩm tươi là lựa chọn phổ biến chứ không phải món hàng xa xỉ.",
    ],
    downsides: [
      'Lạm phát nội tệ cao khiến giá cả hàng ngày biến động khó lường, trong khi giao thông ở Istanbul thường xuyên ùn tắc nghiêm trọng.',
      'Tiền thuê nhà tại các thành phố lớn ngày càng được neo theo ngoại tệ, khiến chi phí nhà ở có thể tăng hoặc giảm độc lập với tình hình kinh tế trong nước.',
      'Nguy cơ động đất luôn hiện diện trong suy nghĩ của người dân và được cân nhắc trong mỗi lần kiểm tra công trình — yếu tố này thực sự ảnh hưởng đến việc họ lựa chọn nơi ở và cách sinh sống.',
    ],
  },
  Ukraine: {
    tagline:
      'Những thành phố giàu dấu ấn lịch sử, đời sống cộng đồng gắn kết và cảnh quan thiên nhiên đa dạng.',
    realityCheck:
      'Tình hình an ninh chịu ảnh hưởng trực tiếp từ cuộc chiến đang diễn ra; hãy tham khảo hướng dẫn đi lại chính thức mới nhất trước khi lên kế hoạch.',
    culture:
      "Xã hội dân sự đã tái tổ chức mạnh mẽ quanh hoạt động tình nguyện — các mạng lưới tương trợ nhanh chóng phân phát thực phẩm, chăm sóc người cao tuổi và gây quỹ mua máy bay không người lái. Văn hóa thường ngày gắn với lối hài hước đen, những cuộc trò chuyện dài bên bàn bếp và quan niệm rằng duy trì nhịp sống bình thường cũng là một giá trị đáng bảo vệ. 'Borshch', món canh củ dền đã được UNESCO ghi danh là di sản văn hóa Ukraine, là món ăn quen thuộc trong gia đình hơn là một món thường gọi ở nhà hàng. Tiếng Ukraine ngày càng được sử dụng rộng rãi trong đời sống hằng ngày như một lựa chọn có chủ ý.",
    people:
      'Thẳng thắn, ấm áp và luôn có khiếu hài hước như một lớp áo giáp — mọi người dễ đi vào những cuộc trò chuyện sâu sắc, lòng hiếu khách vẫn được thể hiện ngay cả khi gia đình không dư dả, và sự kiên cường vừa là điều mỗi người mong đợi ở người khác, vừa là điều họ sẵn sàng trao cho nhau. Người nước ngoài thường được đón tiếp bằng sự tò mò và thiện chí chân thành.',
    costOfLiving:
      'Chi phí sinh hoạt tương đối thấp theo tiêu chuẩn châu Âu, nhưng nền kinh tế thời chiến khiến tình hình phức tạp hơn: thực phẩm, giao thông và dịch vụ vẫn rẻ, trong khi hàng nhập khẩu, nhiên liệu và một số thị trường nhà ở biến động theo tỷ giá hryvnia và tình hình thực tế. Người có thu nhập từ nước ngoài có thể sống rất thoải mái; người nhận lương trong nước phải cân nhắc chi tiêu kỹ hơn. Tại các thành phố, thanh toán bằng thẻ và tiền mặt đều thuận tiện.',
    workday:
      'Chiến tranh ảnh hưởng trực tiếp đến nhịp làm việc — các cuộc họp có thể phải tạm dừng khi còi báo động không kích vang lên, máy phát điện hoạt động trong những đợt mất điện — nhưng công việc vẫn tiếp tục, phần lớn theo hình thức từ xa hoặc kết hợp, với tác phong đúng giờ. Các văn phòng ở Kyiv thường làm việc từ 9:00 đến 18:00; ngành công nghệ thông tin, vốn phục vụ nhiều khách hàng phương Tây, là lĩnh vực thích nghi nhanh nhất.',
    evening:
      'Sinh hoạt tại các quán cà phê vẫn được duy trì như một cách nhỏ bé để giữ nhịp sống bình thường: vào mùa hè, các quán có sân hiên ở Kyiv luôn rộn ràng, còn việc uống espresso hoặc bia thủ công cùng bạn bè vào buổi tối vẫn là thói quen quen thuộc. Mùa đông, mọi người thường chuyển bữa tối về nhà với varenyky (bánh bột nhồi nhân), trà và những cuộc trò chuyện kéo dài bên bàn bếp.',
    upsides: [
      'Diia, ứng dụng chính phủ trên điện thoại, cho phép xử lý giấy tờ, giấy tờ tùy thân và một phần đáng kể thủ tục hành chính trực tuyến.',
      'Ngành công nghệ có môi trường làm việc ưu tiên tiếng Anh, giúp những người nước ngoài có chuyên môn phù hợp vẫn có cơ hội hòa nhập nghề nghiệp, ngay cả trong bối cảnh hiện tại.',
      'Các mạng lưới tình nguyện cũng đóng vai trò như hạ tầng kết nối cộng đồng — người mới tham gia thường nhanh chóng tìm được bạn bè và làm quen với ngôn ngữ, đời sống địa phương.',
    ],
    downsides: [
      'Tình hình an ninh chịu ảnh hưởng trực tiếp từ cuộc chiến đang diễn ra; hãy tham khảo hướng dẫn đi lại chính thức mới nhất trước khi lên kế hoạch.',
      'Việc sở hữu ô tô hiện có thể phát sinh thêm khoản bảo hiểm rủi ro chiến tranh bên cạnh bảo hiểm thông thường — một khoản chi phí định kỳ cần tính đến trong ngân sách thời chiến.',
      'Hàng triệu người Ukraine đang sống ở nước ngoài để bảo đảm an toàn, khiến sinh nhật, đám cưới và những cuộc gọi Chủ nhật thường diễn ra giữa các múi giờ, biên giới — sự vắng mặt của người thân đã trở thành một gánh nặng âm thầm trong đời sống hằng ngày.',
    ],
  },
  'Vatican City': {
    tagline:
      'Quốc gia nhỏ nhất thế giới, đồng thời là trung tâm toàn cầu của Giáo hội Công giáo, nằm trọn trong lòng thành phố Rome.',
    realityCheck:
      'Quốc tịch gắn với chức vụ chứ không phải quyền cư trú thông thường: chỉ giáo sĩ, lính gác và một số nhân viên nhất định mới sinh sống bên trong tường thành.',
    culture:
      'Lịch trong năm là lịch phụng vụ được tổ chức theo khuôn khổ của một nhà nước: các ngày lễ tôn giáo cũng là ngày nghỉ chính thức; tân binh Đội cận vệ Thụy Sĩ tuyên thệ vào ngày 6/5 hằng năm, kỷ niệm cuộc cướp phá Rome năm 1527; còn Clericus Cup — giải bóng đá dành cho chủng sinh và nhân viên Giáo triều — mang đến những màn tranh tài thể thao hiếm hoi. Bên trong tường thành không có siêu thị, bệnh viện hay nhà ở thông thường; nhà thuốc và bưu điện là những dịch vụ công cộng thiết yếu.',
    people:
      'Đây là nơi làm việc chỉ có vài trăm người nhưng luôn nằm trong tầm quan sát của cả thế giới: giáo sĩ đến từ mọi châu lục, những lính gác trẻ thông thạo nhiều ngôn ngữ và nhân viên Giáo triều đã phục vụ qua nhiều thế hệ. Phép lịch sự ở đây trang trọng nhưng vẫn ấm áp theo phong cách Rome. Không ai có thể sống ẩn danh.',
    costOfLiving:
      'Chi tiêu thực tế diễn ra ở Rome — bên trong tường thành không có thị trường nhà ở, cửa hàng tạp hóa hay hóa đơn tiện ích sinh hoạt thông thường. Vì vậy, ngân sách cần tính theo mặt bằng giá của khu trung tâm Rome, vốn tương đương các thủ đô lớn ở châu Âu. Nói cho đúng, đây là một khu vực nhỏ thuộc một thành phố lớn, nơi đặt trụ sở của một tổ chức có tầm ảnh hưởng toàn cầu.',
    workday:
      'Khoảng 800 cư dân — chủ yếu là giáo sĩ và thành viên Đội cận vệ Thụy Sĩ — có nhịp sinh hoạt gắn với phụng vụ: thánh lễ buổi sáng, giờ làm việc tại các cơ quan Giáo triều và kinh cầu Angelus vào buổi trưa. Hầu hết những người còn lại đến làm việc từ Rome, khiến quốc gia nhỏ nhất thế giới gần như vắng người vào mỗi buổi tối.',
    evening:
      'Buổi tối ở đây là những dãy hành lang có mái vòm được chiếu sáng rực rỡ, lính gác trực đêm và sự tĩnh lặng bao trùm Quảng trường Thánh Phêrô sau khi khách tham quan đã rời đi. Các khu vườn Vatican từ lâu là nơi giáo hoàng đi dạo vào buổi tối; những người khác thường trở về Rome để dùng bữa.',
    upsides: [
      'Bưu điện Vatican nổi tiếng là đáng tin cậy hơn bưu điện Italy — chính người dân Rome đôi khi cũng sang đây gửi những bưu phẩm quan trọng.',
      'Toàn bộ hệ thống tiện ích đô thị của Rome — chợ, bệnh viện, tàu hỏa và đời sống giải trí — đều bắt đầu ngay bên ngoài Quảng trường Thánh Phêrô.',
      'Mức độ an ninh gần với tuyệt đối theo tiêu chuẩn thế giới hiện đại, trong một nhà nước nhỏ đến mức lực lượng an ninh có thể kiểm soát mọi góc phố.',
    ],
    downsides: [
      'Quốc tịch gắn với chức vụ chứ không phải quyền cư trú thông thường: chỉ giáo sĩ, lính gác và một số nhân viên nhất định mới sinh sống bên trong tường thành.',
      'Không tồn tại thị trường cho thuê nhà ở, bất kể mức giá — chỗ ở gắn liền với chức vụ hoặc công việc phục vụ, và ngay cả nhiều giáo sĩ cấp cao cũng đi làm từ Rome.',
      'Mọi nhu cầu sinh hoạt thường ngày đều đòi hỏi phải ra khỏi lãnh thổ Vatican: mua thực phẩm, đi học và các hoạt động thường nhật đều diễn ra ở phía Italy bên kia bức tường.',
    ],
  },
  Greenland: {
    tagline:
      'Những chuyến đi thuyền qua các vịnh hẹp phủ đầy băng ở Bắc Cực, di sản săn bắt của người Inuit, thủ đô nhỏ như một ngôi làng và nhịp sống chịu ảnh hưởng sâu sắc bởi sự thay đổi ánh sáng theo mùa.',
    realityCheck:
      'Mùa đông có những ngày ngắn và âm u, gần như mọi mặt hàng nhập khẩu đều có giá cao hơn mặt bằng Đan Mạch, còn các thị trấn chỉ kết nối với nhau bằng đường hàng không và đường biển.',
    culture:
      'Đời sống vận hành theo mùa: mùa hè là thời gian dành cho thuyền bè — câu cá bơn trên các vịnh hẹp, những chuyến đi thuyền cùng gia đình đến các khu định cư bỏ hoang, và cả thủ đô cũng hướng ra mặt nước. Mùa đông lại buộc mọi hoạt động xoay quanh bóng tối và nhà thi đấu thể thao. Các thị trấn nhỏ đến mức tin tức quốc gia cũng mang tính địa phương rất rõ, còn ngày Quốc khánh 21/6 đồng thời là dịp mọi người cùng mừng vui với những buổi kaffemik tại từng khu dân cư. Âm nhạc trải dài từ rap Greenlandic đến nhạc pop Đan Mạch mà không cần phân biệt hay biện minh.',
    people:
      'Tiếng Kalaallisut là sợi dây kết nối cộng đồng, còn tiếng Đan Mạch là ngôn ngữ làm việc thứ hai; vì vậy, người ngoài chỉ cần học một câu chào cũng có thể mở ra những mối quan hệ chân thành. Trong các cộng đồng chỉ vài trăm người, mọi người đều biết chuyện của nhau và sẵn sàng giúp đỡ — từ chia sẻ mẻ cá, sửa chiếc xe trượt tuyết bị hỏng đến dự lễ trưởng thành của con cái. Lòng hiếu khách rất thực tế: khách được mời ăn trước, trò chuyện sau, và được nhớ mặt vào lần tiếp theo khi cả thị trấn gặp lại.',
    costOfLiving:
      'Gần như mọi mặt hàng trên kệ đều được vận chuyển bằng tàu hoặc máy bay, khiến giá thực phẩm phải cộng thêm chi phí nhập khẩu trên nền giá vốn đã cao của Bắc Âu. Một căn hộ khiêm tốn tại thủ đô cũng có thể chiếm phần lớn tiền lương. Mức lương trong khu vực công và ngành đánh bắt cá được điều chỉnh tương đối cao để bù đắp, có lợi cho cư dân địa phương hơn là du khách. Nút thắt lớn nhất thực sự là nhà ở: Nuuk thường xuyên thiếu căn hộ, và việc phải chờ trong danh sách đăng ký là chuyện bình thường khi chuyển đến đây.',
    workday:
      'Tuần làm việc theo khuôn mẫu Bắc Âu — văn phòng thường mở cửa từ 8:00 đến 16:00, làm việc toàn thời gian tương đương 40 giờ mỗi tuần, và mọi người thực sự nghỉ giữa giờ để uống cà phê. Nguồn việc làm và thu nhập ở Nuuk chủ yếu đến từ cơ quan chính phủ, bệnh viện, nhà máy chế biến cá và các cửa hàng. Ngôn ngữ trong các cuộc họp thay đổi giữa Kalaallisut và tiếng Đan Mạch tùy theo thành phần tham dự. Đến thứ Sáu, nhịp làm việc chậm lại, mọi người thường cùng uống cà phê và ăn bánh từ trước khi hết giờ làm.',
    evening:
      'Buổi tối thường bắt đầu sớm và chủ yếu dành cho gia đình, với nhà thi đấu thể thao là trung tâm sinh hoạt cộng đồng thực sự — các buổi tập bóng ném và bóng đá giúp mọi người duy trì hoạt động trong những tháng mùa đông tối tăm, và cả gia đình thường cùng đến xem. Mùa hè thì hoàn toàn khác: thuyền bè ra khơi dưới bầu trời không bao giờ tối hẳn, và lúc nào cũng có người quan sát mặt vịnh để tìm cá voi. Những buổi kaffemik cuối tuần — các buổi tụ họp mở cửa đón khách, uống cà phê kéo dài nhân dịp sinh nhật, lễ trưởng thành hay ngày đầu mùa săn bắt — mới là những cuộc hẹn thực sự định hình lịch sinh hoạt trong năm.',
    upsides: [
      'Bạn có thể đi thuyền, ngắm cá voi hoặc thả câu ngay trong tầm mắt căn hộ của mình trên hòn đảo lớn nhất thế giới.',
      'Người lao động được bảo vệ bởi các quy định lao động chặt chẽ và hệ thống y tế công cộng; tại nhiều thị trấn, quãng đường đi làm tệ nhất cũng chỉ là năm phút đi bộ.',
      'Với khoảng 57.000 người sống dọc bờ biển Bắc Cực rộng lớn, các thị trấn tương đối an toàn và nhỏ gọn, đủ để bạn cảm thấy quen thuộc với cộng đồng chỉ sau vài tuần.',
    ],
    downsides: [
      'Mùa đông có những ngày ngắn và âm u, gần như mọi mặt hàng nhập khẩu đều có giá cao hơn mặt bằng Đan Mạch, còn các thị trấn chỉ kết nối với nhau bằng đường hàng không và đường biển.',
      'Việc khám chữa bệnh chuyên khoa thường đòi hỏi phải đến bệnh viện tuyến quốc gia ở Nuuk, thậm chí nhiều trường hợp còn cần chuyến bay y tế tiếp tục sang Đan Mạch; vì vậy, khoảng cách địa lý ảnh hưởng trực tiếp đến khả năng tiếp cận dịch vụ y tế tại các khu định cư xa.',
      'Việc ổn định cuộc sống đòi hỏi cam kết thực sự: nhiều nơi làm việc ưu tiên tiếng Kalaallisut, giấy tờ có thể sử dụng ngôn ngữ thứ hai, còn thời gian chờ nhà ở đôi khi kéo dài hơn cả hợp đồng lao động đầu tiên của bạn.',
    ],
  },
};
