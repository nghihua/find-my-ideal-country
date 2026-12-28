import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/caribbean.ts, Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_CARIBBEAN: Record<string, CountryDossierProse> = {
  'Antigua and Barbuda': {
    tagline:
      'Đảo nhỏ nhiều thuyền buồm, gặp nhau phải chào hỏi trước và Chủ nhật hàng quán nghỉ gần hết.',
    realityCheck:
      'Thường xuyên đối mặt với nguy cơ bão, giá hàng nhập khẩu cao và tình trạng hạn chế sử dụng nước vào mùa khô trên các đảo nhỏ.',
    culture:
      "Ở đây, lời chào luôn đi trước mọi giao dịch (một câu 'chào buổi sáng' tử tế là điều mở đầu khi đến quầy dịch vụ, xếp hàng ở ngân hàng hay lên xe buýt; bỏ qua lời chào dễ bị xem là lạnh nhạt. Nhà thờ định hình nhịp sống trong tuần, với các dàn hợp xướng Anh giáo và Giám Lý giữ vai trò quan trọng trong những buổi lễ Chủ nhật. Mùa Carnival vào mùa hè kỷ niệm ngày giải phóng nô lệ bằng các buổi biểu diễn calypso và những đoàn diễu hành hóa trang trên phố. Ngoài những dịp đó, mọi việc diễn ra theo nhịp chậm rãi đặc trưng của các đảo nhỏ) điều người dân xem là nét riêng chứ không phải khuyết điểm.",
    people:
      'Cộng đồng nhỏ đến mức người mới đến chỉ mất vài tuần để trở thành gương mặt quen, tiếng lành tiếng dữ lan nhanh hơn cả bước chân bạn. Người dân lịch sự và thích trêu đùa khi đã qua lời chào xã giao ban đầu. Những lời mời thường đến từ nhà thờ, nơi làm việc hoặc một người hàng xóm có thuyền. Người ngoài được đón tiếp nồng hậu, nhất là khi họ chịu hòa vào nhịp sống chậm rãi của đảo.',
    costOfLiving:
      'Rau quả địa phương và cá vừa đánh bắt giúp chi phí ăn uống khá dễ chịu. Ngược lại, hàng đóng gói, đồ uống đóng chai và máy móc đều phải vận chuyển bằng tàu container nên giá thường cao. Tiền thuê nhà là khoản chênh lệch lớn nhất: căn hộ bình dân ở xa bờ biển có giá tương đối thấp, trong khi nhà quanh bến du thuyền và các khu nghỉ dưỡng ven biển thuộc phân khúc đắt đỏ. Điện, nước và xăng dầu cũng có giá cao do nền kinh tế phụ thuộc nhiều vào hàng nhập khẩu.',
    workday:
      "Phần lớn việc làm đến từ ngành du lịch và khu vực công. Các ca làm tại resort gần Dickenson Bay và Jolly Harbour thường bắt đầu từ 7:00 sáng, trong khi văn phòng ở St John's làm việc khoảng 8:00–16:30 rồi nhanh chóng vắng người. Từ tháng 12 đến mùa xuân, mùa thuyền buồm ở English Harbour bước vào cao điểm, đặc biệt trong tuần lễ Antigua Sailing Week vào cuối tháng 4. Các bến du thuyền, dịch vụ cho thuê thuyền và nhà hàng quanh Nelson's Dockyard đều nhộn nhịp hơn, kéo theo nhiều việc làm và ngày làm việc dài hơn.",
    evening:
      'Sau giờ làm, nhiều người ghé các quán rum bình dân để uống một chai Wadadli ướp lạnh, chơi domino trên chiếc bàn cũ và nghe tường thuật cricket qua radio. Chiều Chủ nhật, điểm hẹn là bữa tiệc tại đài quan sát Shirley Heights phía trên English Harbour: thịt nướng, trống thép, rum punch và cả sườn đồi cùng ngắm mặt trời khuất sau những chiếc thuyền.',
    upsides: [
      'Các chuyến bay thẳng từ London, New York và Toronto giúp việc đi lại giữa đảo với Bắc Mỹ và châu Âu chỉ cần một chặng bay.',
      'Chương trình đầu tư lấy quốc tịch của nước này thuộc nhóm có chi phí dễ tiếp cận hơn trong khu vực, mở ra lựa chọn sở hữu quốc tịch thứ hai.',
      'Cricket có truyền thống lâu đời, hòn đảo là quê hương của Sir Vivian Richards, và sân vận động mang tên ông vẫn tổ chức các trận đấu quốc tế.',
    ],
    downsides: [
      'Thường xuyên đối mặt với nguy cơ bão, giá hàng nhập khẩu cao và tình trạng hạn chế sử dụng nước vào mùa khô trên các đảo nhỏ.',
      'Gần như bắt buộc phải có ô tô: ngoài thủ đô, mạng lưới xe buýt rất thưa thớt, trong khi bảo hiểm và chi phí sửa chữa xe khá tốn kém.',
      'Thời gian giải quyết việc vặt khá hạn hẹp: ngân hàng đóng cửa từ giữa buổi chiều, nhiều cửa hàng ngừng hoạt động vào đầu buổi tối và hầu hết hoạt động kinh doanh gần như dừng hẳn vào Chủ nhật.',
    ],
  },
  Bahamas: {
    tagline:
      'Không đánh thuế thu nhập cá nhân, bay sang Miami chưa tới một giờ nhưng tiền điện và đồ nhập rất đắt.',
    realityCheck:
      'Mùa bão, giá hàng nhập khẩu cao và việc vận chuyển giữa các đảo thuộc nhóm Family Islands là những thách thức thường trực.',
    culture:
      'Nhà thờ giữ vai trò trung tâm trong ngày Chủ nhật ở khắp nơi (từ Baptist, Anh giáo đến truyền thống nhạc phúc âm (gospel) lâu đời) và phần lớn hoạt động kinh doanh cũng tạm dừng để tôn trọng ngày lễ. Junkanoo là sự kiện lớn còn lại trong năm: sau nhiều tháng chuẩn bị trang phục và đạo cụ trong các xưởng, những đoàn diễu hành đổ ra đường vào sáng Boxing Day và ngày đầu năm mới, làm rung chuyển trung tâm Nassau từ lúc bình minh. Ở các đảo thuộc nhóm Family Islands, nhịp sống chậm lại theo kiểu làng quê, nơi hội chợ gây quỹ của nhà thờ có thể trở thành sự kiện xã hội đáng chú ý nhất mùa.',
    people:
      'Du khách đã quá quen thuộc với nơi này (một nửa nền kinh tế phục vụ ngành du lịch) nên chuyện trò xã giao diễn ra tự nhiên và người ngoài dễ hòa nhập mà không cần nghi thức đặc biệt. Các mối quan hệ trong nhà thờ thường là cầu nối để làm quen, và lời mời dự một buổi sinh hoạt Chủ nhật mới thực sự là dấu hiệu cho thấy bạn được đón nhận. Ở các đảo thuộc Family Islands, sự hiếu khách kín đáo hơn nhưng cũng gần gũi và chân thành hơn.',
    costOfLiving:
      'Phần lớn hàng tạp hóa trong siêu thị được nhập từ Florida, chủ yếu qua Miami, nên giá cả tương đương Mỹ cộng thêm chi phí vận chuyển. Cá tươi mua ở bến cảng và nông sản bán ven đường giúp giảm bớt hóa đơn thực phẩm. Giá thuê nhà có sự phân hóa: căn hộ bình dân ở Nassau thường nằm trong phân khúc trung bình, nhà trên các đảo thuộc Family Islands có thể rẻ hơn, còn bất động sản sát mặt nước nhanh chóng trở nên đắt đỏ.',
    workday:
      'Văn phòng chính quyền ở Nassau thường làm việc theo giờ hành chính trong tuần. Ngành du lịch lại bắt đầu sớm hơn nhiều: nhân viên khách sạn và resort thường vào ca từ 6:00 hoặc 7:00 sáng để chuẩn bị đón khách ăn sáng. Trên các đảo thuộc Family Islands, lịch sinh hoạt trong tuần vẫn phụ thuộc nhiều vào ngày tàu thư và phà cập bến.',
    evening:
      'Khu Fish Fry ở Arawak Cay (dãy quán ăn bằng gỗ nằm phía tây trung tâm Nassau) thu hút đông người sau giờ làm. Thực khách đến đây để thưởng thức ốc xà cừ chiên giòn, gỏi ốc xà cừ và sky juice (thức uống pha từ gin, nước dừa và sữa đặc). Từ cuối tháng 12, các buổi tập Junkanoo biến những tối trong tuần thành những buổi diễn tập trống và kèn náo nhiệt trên đường phố, chuẩn bị cho các cuộc diễu hành Boxing Day.',
    upsides: [
      'Không có thuế thu nhập cá nhân, thay vào đó, chính phủ thu thuế gián tiếp thông qua VAT và thuế nhập khẩu.',
      'Miami cách chưa đầy một giờ bay, khiến những chuyến đi nghỉ cuối tuần sang Mỹ trở thành lựa chọn thực tế và thường xuyên.',
      'Bất động sản trên các đảo thuộc Family Islands mang đến cơ hội sống ven biển trong cộng đồng quy mô làng quê, với mức giá mà Nassau và các đảo tập trung resort hiếm khi có được.',
    ],
    downsides: [
      'Mùa bão, giá hàng nhập khẩu cao và việc vận chuyển giữa các đảo thuộc nhóm Family Islands là những thách thức thường trực.',
      'Giá điện thuộc hàng cao nhất khu vực, việc làm mát nhà cửa trong suốt mùa hè có thể chiếm một khoản đáng kể trong ngân sách, khiến nhiều gia đình phải hạn chế sử dụng điều hòa.',
      'Hoạt động kinh doanh gần như ngừng hẳn vào Chủ nhật: ngoài nhà thờ, rất ít nơi mở cửa. Nếu bỏ lỡ buổi đi chợ thứ Bảy, bạn có thể phải chờ đến thứ Hai.',
    ],
  },
  Barbados: {
    tagline:
      'Tác phong chỉn chu kiểu Anh, xe buýt chạy đều khắp đảo và tối thứ Sáu ai cũng đổ ra chợ cá Oistins.',
    realityCheck:
      'Chi phí nhập khẩu, nguy cơ bão và nhịp du lịch theo mùa định hình cả giá cả lẫn dòng người.',
    culture:
      'Bản sắc Bajan có nét riêng: sự trang trọng theo phong cách Anh từ thời thuộc địa hòa quyện với cốt cách Caribbean không thể nhầm lẫn, thể hiện từ thói quen lái xe bên trái đến những cách xưng hô kính trọng vẫn được dùng hằng ngày. Lễ hội Crop Over diễn ra vào mỗi mùa hè: nhiều tuần biểu diễn calypso và hội chợ thủ công nối tiếp nhau, trước khi khép lại bằng cuộc diễu hành Grand Kadooment vào thứ Hai đầu tiên của tháng 8. Giữa các mùa lễ hội, Landship (một hội nhóm biểu diễn vũ điệu mô phỏng hải quân Hoàng gia Anh xưa) vẫn duy trì các buổi tập theo nhịp trống của ban nhạc tuk.',
    people:
      'Sự trang trọng đến trước, rồi mới đến khiếu hài hước: người Bajan luôn giữ phép lịch sự, nhưng khi đã thân thiết, họ thường tung ra những câu đùa sắc sảo, khô khan và rất nhanh trí. Hòn đảo đã đón tiếp người ngoài đủ lâu để không còn dễ bị gây ấn tượng, điều này thể hiện qua phong thái thoải mái hơn là lạnh lùng. Tình bạn thường hình thành qua công việc, nhà thờ và các hoạt động thể thao cuối tuần. Một lời mời đến ăn trưa cùng gia đình vào Chủ nhật mới là dấu hiệu chào đón chân thành.',
    costOfLiving:
      'Giá cả thuộc nhóm cao trong khu vực: tiền thuê nhà thường được niêm yết bằng USD, còn hóa đơn đi chợ chịu mức phụ phí vận chuyển tương tự những hòn đảo phụ thuộc vào hàng nhập khẩu khác. Tuy nhiên, vẫn có cách tiết kiệm: nông sản mua ở chợ và cá tươi giúp duy trì những bữa ăn tự nấu với chi phí hợp lý. Ô tô, điện nước và các tiện nghi nhập khẩu khiến lối sống đầy đủ tiện nghi dễ chạm đến ngưỡng chi tiêu cao nhất.',
    workday:
      'Văn phòng ở Bridgetown mang phong cách làm việc trang trọng kiểu Anh, thường hoạt động khoảng 8:30–16:30, sử dụng cách xưng hô lịch sự và dành giờ nghỉ trưa cho một chiếc bánh mì kẹp cá chuồn chiên (flying-fish cutter) làm từ bánh mì muối. Chính quyền, du lịch và tài chính quốc tế là những ngành chủ lực, với lịch làm việc thông thường từ thứ Hai đến thứ Sáu.',
    evening:
      'Tối thứ Sáu là dịp đến Oistins Fish Fry, cả vùng duyên hải phía nam đổ về các quầy nướng ven vịnh của thị trấn chài để thưởng thức cá mahi, bánh mì nui đút lò, rum punch và nhảy múa giữa các gian hàng. Những tối còn lại trong tuần thường giản dị hơn: ngồi ở quán rum, chơi domino và nhâm nhi một chai Banks ướp lạnh.',
    upsides: [
      'Xe buýt công cộng có mức vé đồng nhất và chạy khắp đảo, một điều khá hiếm ở vùng Caribbean.',
      'Các chuyến bay thẳng đến London, Toronto và bờ Đông nước Mỹ giúp hòn đảo có mạng lưới kết nối quốc tế tốt hơn nhiều nơi khác cùng quy mô.',
      'Dịch vụ chăm sóc sức khỏe thông thường có chất lượng đáng tin cậy so với mặt bằng khu vực, với một bệnh viện công lớn ở Bridgetown cùng mạng lưới phòng khám tư nhân rộng khắp.',
    ],
    downsides: [
      'Chi phí nhập khẩu, nguy cơ bão và nhịp du lịch theo mùa định hình cả giá cả lẫn dòng người.',
      'Thị trường nhà thuê dài hạn phải cạnh tranh với ngành du lịch biệt thự: cùng một căn nhà ven biển có thể đem lại doanh thu cao hơn nếu cho khách du lịch thuê theo tuần, khiến nguồn cung cho người thuê quanh năm bị thu hẹp.',
      'Giờ cao điểm trên đường cao tốc ABC và các tuyến đường ven biển có thể biến những quãng đường ngắn thành hành trình kéo dài, ở cả hai khung giờ cao điểm sáng và chiều.',
    ],
  },
  Cuba: {
    tagline:
      'Phố cổ lúc nào cũng có nhạc, hàng xóm hay hỗ trợ nhau nhưng điện nước và mạng thường thiếu.',
    realityCheck:
      'Nguồn hàng hóa cùng khả năng tiếp cận các phương thức thanh toán và dịch vụ có thể bị hạn chế.',
    culture:
      'Tình trạng khan hiếm là thực tế thường ngày: người dân phải xếp hàng, kệ hàng có thể trống trơn và bữa ăn thường được xoay xở từ những gì sẵn có. Dù vậy, các khu dân cư vẫn có đời sống cộng đồng vô cùng gắn bó: cửa nhà thường mở, người lớn tuổi luôn được chào hỏi trước, còn một ly cà phê sữa tại quầy nhỏ bên cửa sổ vẫn là nghi thức bình dị. Âm nhạc hiện diện như một phần thiết yếu của đời sống cộng đồng, từ các chương trình đào tạo miễn phí tại nhạc viện đến nhóm tứ tấu tập luyện cách đó vài căn nhà. Những ván domino thường là cách người dân phân định thắng thua trong các cuộc tranh luận ngoài hiên.',
    people:
      "Người Cuba đối mặt với khó khăn bằng sự dí dỏm gần như một nghệ thuật biểu diễn: câu chuyện thường nhanh, ấm áp và hào phóng, ngay cả khi mọi người chẳng có nhiều thứ để chia sẻ. 'Resolver' (xoay xở, tìm cách giải quyết vấn đề bằng những gì đang có) vừa là một động từ vừa được xem như triết lý sống của cả đất nước. Khách đến nhà thường được mời ăn trước khi bị hỏi han. Người nước ngoài chịu khó thử nói tiếng Tây Ban Nha thường được đón nhận bằng sự tò mò và kiên nhẫn.",
    costOfLiving:
      'Hai mặt bằng giá cùng tồn tại: hàng hóa ở chợ peso và dịch vụ nhà nước vẫn khá rẻ, trong khi các cửa hàng tư nhân niêm yết bằng USD và dịch vụ hướng đến khách du lịch có mức giá tương đương những hòn đảo đắt đỏ hơn trong khu vực. Người mới đến thường phải chi tiêu chủ yếu theo mặt bằng giá USD, nên ngân sách của cư dân nước ngoài thường nằm ở nửa trên của dải chi phí. Ngành du lịch vận hành theo giá ngoại tệ, còn nền kinh tế dựa trên đồng peso đòi hỏi người dân phải kiên nhẫn xoay xở.',
    workday:
      'Việc làm trong khu vực nhà nước vẫn là nguồn thu nhập chính của nhiều người, với tuần làm việc 44 giờ theo luật định và ca làm thường kéo dài từ 8:00 đến 17:00. Một số nơi còn làm thêm sáng thứ Bảy cách tuần. Lương trả bằng peso khá thấp, nên ngày làm việc thường đan xen với việc xếp hàng tại bodega (cửa hàng phân phối hàng thiết yếu), xoay xở sử dụng sổ phân phối nhu yếu phẩm libreta và trông cậy vào tiền người thân ở nước ngoài gửi về. Trong khi đó, các hoạt động kinh doanh tư nhân có giấy phép như quán cà phê, dịch vụ sửa chữa và cho thuê phòng ngày càng phổ biến.',
    evening:
      'Đi dạo dọc bờ kè Malecón là một hoạt động buổi tối quen thuộc: gia đình, các cặp đôi, tiếng guitar và những quầy kem giá rẻ cùng xuất hiện lúc hoàng hôn. Sau đó, mọi người có thể ghé quảng trường hoặc nhà văn hóa âm nhạc casa de la música để nghe biểu diễn son và trova, ngồi ở hiên nhà chuyền tay nhau một chai rum, hoặc xếp hàng trước tiệm bánh khi tin tức về một mẻ bánh mới vừa ra lò lan khắp khu phố.',
    upsides: [
      'Hệ thống chăm sóc sức khỏe ban đầu được tổ chức theo từng khu dân cư, với các phòng khám bác sĩ gia đình nằm trong khoảng cách đi bộ, dù tình trạng thiếu thốn nguồn lực vẫn gây áp lực lớn.',
      'Tỷ lệ biết chữ gần như phổ cập và văn hóa đọc vẫn rất phát triển, thể hiện qua hội chợ sách đường phố, thư viện khu dân cư và đông đảo người dân có thói quen đọc sách.',
      'Các khu phố mang kiến trúc thuộc địa ở Old Havana và Camagüey được UNESCO công nhận là Di sản Thế giới, đồng thời vẫn là những khu dân cư đang sinh sống chứ không chỉ là điểm tham quan thu vé.',
    ],
    downsides: [
      'Nguồn hàng hóa cùng khả năng tiếp cận các phương thức thanh toán và dịch vụ có thể bị hạn chế.',
      'Tình trạng mất điện thường kéo dài và xảy ra không báo trước. Vì máy bơm nước cũng cần điện để hoạt động, lịch cắt điện trên thực tế có thể quyết định cả thời điểm người dân có nước sử dụng.',
      'Internet tại nhà còn khan hiếm, chậm và đắt đỏ; phần lớn hoạt động trực tuyến vẫn tập trung tại các điểm Wi-Fi công cộng hoặc phụ thuộc vào những lần nạp thêm dữ liệu di động.',
    ],
  },
  Dominica: {
    tagline:
      'Ít du lịch ồn ào, rừng mưa rậm sát đường làng và cuối tuần các gia đình rủ nhau lên suối nấu ăn.',
    realityCheck:
      'Công cuộc tái thiết sau bão vẫn tiếp diễn, dịch vụ y tế còn hạn chế và lịch phà phụ thuộc vào thời tiết.',
    culture:
      'Đời sống làng quê là trung tâm của mọi sinh hoạt: nhiều thế hệ sống chung trong một sân nhà, vườn tược cung cấp rau quả cho cả hàng xóm, và một lời chào tử tế đôi khi có giá trị hơn tiền bạc. Lãnh thổ Kalinago ở bờ đông vẫn là vùng đất duy nhất tại Caribbean do cộng đồng bản địa tự quản, với tù trưởng và hội đồng riêng tiếp tục hoạt động. Y học dân gian bằng cây cỏ (sử dụng lá, vỏ cây và rễ để chữa bệnh) vẫn là một tri thức sống được truyền dạy trong gia đình thay vì trường lớp.',
    people:
      'Cách trò chuyện ở đây mang sự thẳng thắn của người làm nông: thời tiết, tình trạng đường sá và chuyện ai trồng được loại cây gì mới là những tin tức đáng bàn. Người dân lịch sự nhưng không vội vàng, còn người mới đến đủ hiếm để trở thành đề tài thú vị. Lời mời thường đến qua nhà thờ, các hội nhóm trong làng, hoặc đơn giản là khi bạn tình cờ có mặt gần đó đúng lúc một món ăn ngon đang được nấu.',
    costOfLiving:
      'Chi phí sinh hoạt thuộc nhóm thấp trong vùng Caribbean: nông sản mua trực tiếp từ nông trại và các quầy hàng ven đường giúp ăn uống khá rẻ, tiền thuê nhà ngoài Roseau tương đối thấp, còn hóa đơn điện nước thường trong tầm kiểm soát. Đổi lại, hàng bán lẻ nhập khẩu như thực phẩm đóng gói, vật liệu kim khí và ô tô chịu phụ phí vận chuyển rất cao. Nguồn nhà ở cũng hạn chế đến mức những căn tốt thường được tìm thấy nhờ người quen giới thiệu hơn là qua quảng cáo.',
    workday:
      'Nông nghiệp và du lịch sinh thái quyết định nhịp làm việc: nông dân ở vùng đồi bắt đầu ngày mới trước bình minh, hướng dẫn viên và nhân viên khách sạn tại Roseau hay Portsmouth làm việc theo lịch của du khách, còn văn phòng chính quyền thường hoạt động ổn định từ 8:00 đến 16:00. Những người bán hàng ở chợ Roseau đã có mặt từ tờ mờ sáng để bày dasheen, lá nguyệt quế và các thanh cacao.',
    evening:
      'Cuối tuần thường dành cho những chuyến đi đến sông suối: các gia đình mang nồi và bếp than lên thượng nguồn để cùng nấu một bữa ăn ngoài trời (món cơm nấu chung với đậu và thịt muối) rồi ngâm mình trong những hồ nước tự nhiên ven sông. Các buổi tối trong tuần yên tĩnh hơn, thường xoay quanh những ván domino ở quán rum, những cuộc trò chuyện ngoài hiên và các buổi lễ nhà thờ Chủ nhật.',
    upsides: [
      'Đường mòn quốc gia Waitukubuli nối bờ biển với các đỉnh núi, chạy dọc chiều dài hòn đảo. Người đi bộ có thể bắt đầu hành trình nhiều ngày ngay từ những con đường làng.',
      'Cá nhà táng sinh sống ở vùng biển sâu ngoài khơi quanh năm, và Dominica đã đưa việc bảo vệ loài cá voi này thành một cam kết cấp quốc gia.',
      'Các tuyến phà nối Dominica với hai đảo Guadeloupe và Martinique thuộc Pháp, giúp người dân dễ dàng tiếp cận một vùng Caribbean mang đậm văn hóa Pháp và Creole chỉ trong một ngày di chuyển bằng thuyền.',
    ],
    downsides: [
      'Công cuộc tái thiết sau bão vẫn tiếp diễn, dịch vụ y tế còn hạn chế và lịch phà phụ thuộc vào thời tiết.',
      'Mưa lớn có thể khiến đường qua thung lũng bị phong tỏa hàng giờ. Địa hình tạo nên vẻ đẹp của hòn đảo cũng đồng thời khiến hệ thống giao thông dễ bị gián đoạn.',
      'Thị trường bán lẻ khá nghèo nàn: chỉ một số ít nhà nhập khẩu có thể nắm gần như toàn bộ nguồn cung của từng nhóm hàng, nên mua sắm thường đòi hỏi kiên nhẫn và phải có phương án dự phòng.',
    ],
  },
  'Dominican Republic': {
    tagline:
      'Phố xá nhộn nhịp, tối đến người dân hay ngồi chơi domino trước tiệm tạp hóa và cuối tuần kéo nhau ra biển đông nghịt.',
    realityCheck:
      'Nắng nóng, mùa bão và khả năng tiếp cận dịch vụ khác nhau tùy từng khu vực.',
    culture:
      "Gia đình là trung tâm của nhịp sống trong tuần: những bữa trưa Chủ nhật kéo dài, mạng lưới cha mẹ đỡ đầu gắn bó và lịch lễ hội của cả Công giáo lẫn Tin Lành khiến hầu như tháng nào cũng có dịp kỷ niệm. Santiago duy trì bản sắc vùng cao nguyên riêng, tự chủ và tự hào về điều đó, trong khi Santo Domingo vận hành với nhịp độ hối hả của một thủ đô. Mangú (chuối xanh luộc nghiền nhuyễn) ăn cùng trứng và xúc xích salami là món ăn sáng tiêu biểu của đất nước. Đến tháng Hai, lễ hội Carnival biến đường phố thành những cuộc diễu hành của các nhân vật diablos cojuelos đeo mặt nạ, còn gọi là 'quỷ què'.",
    people:
      "Lời chào thường đi kèm cử chỉ thân mật: một cái bắt tay hoặc hôn má diễn ra trước mọi chuyện khác, và người lạ có thể được gọi là 'mi hermano' (anh em) chỉ sau năm phút trò chuyện. Người Dominican thể hiện sự ấm áp rất rõ ràng: bạn có thể được mời ăn đến hai lần và người ta thực sự mong bạn nhận lời ít nhất một lần. Giọng địa phương vùng Cibao cùng niềm tự hào của người dân nơi đây thường trở thành đề tài trêu đùa trên toàn quốc, và chính người Cibao cũng rất thích những câu đùa đó.",
    costOfLiving:
      'Đây là một trong những nơi có chi phí sinh hoạt dễ chịu hơn trong khu vực. Ngoài các khu nghỉ dưỡng trọn gói ven biển, tiền thuê nhà tính bằng peso thường khá phải chăng và một bữa trưa tại quán ăn bình dân trong khu phố chỉ tốn một phần nhỏ so với giá ở khu khách sạn. Ngược lại, ô tô nhập khẩu, đồ điện tử và thực phẩm từ các thương hiệu quốc tế chịu phụ phí nhập khẩu đáng kể. Giá thuê nhà ở Santo Domingo cũng chênh lệch mạnh giữa các khu vực: những khu dân cư dễ sống và có tiện ích tốt trong thủ đô thường đắt hơn nhiều so với các thành phố cấp tỉnh như Santiago.',
    workday:
      'Văn phòng thường làm việc từ thứ Hai đến thứ Sáu, khoảng 8:00–17:00, với giờ nghỉ trưa thực sự. Nhiều người ăn la bandera (cơm, đậu và thịt hầm) tại quán ăn bình dân trong khu phố hoặc gọi giao tận văn phòng. Colmado là trung tâm sinh hoạt của mỗi barrio: cửa hàng tạp hóa ở góc phố có thể bán cà phê buổi sáng cho khách quen ghi nợ, luôn có bia Presidente ướp lạnh và đồng thời là nơi cập nhật tin tức trong khu.',
    evening:
      'Từ khoảng 19:00, những chiếc ghế nhựa trước các colmado bắt đầu kín người. Bia Presidente đọng hơi lạnh trong xô đá, quân domino đập xuống mặt bàn bê tông và tiếng bachata vang lên từ loa. Cuối tuần thường kéo dài với bóng chày, merengue và những món ăn đường phố bán khuya như bánh yaniqueque hay bánh mì kẹp chimi.',
    upsides: [
      'Zona Colonial ở Santo Domingo là khu phố do người châu Âu xây dựng lâu đời nhất tại châu Mỹ, nhưng đến nay vẫn là một khu dân cư sinh hoạt bình thường chứ không chỉ là một di tích bảo tàng.',
      'Dominican Republic có mạng lưới kết nối hàng không thuộc nhóm tốt nhất Caribbean, với các chuyến bay ngắn và thường xuyên đến New York, Miami và Madrid.',
      'Giải bóng chày mùa đông biến cả những sân vận động ở thị trấn nhỏ thành điểm hẹn cộng đồng hằng tuần trong suốt mùa giải.',
    ],
    downsides: [
      'Nắng nóng, mùa bão và khả năng tiếp cận dịch vụ khác nhau tùy từng khu vực.',
      'Điện lưới thường xuyên bị gián đoạn đến mức bộ lưu điện và máy phát điện đã trở thành thiết bị quen thuộc trong nhiều gia đình. Cần tính cả chi phí này vào ngân sách nhà ở.',
      'Vào thứ Sáu và Chủ nhật, dòng xe đổ về các bãi biển khiến những tuyến cao tốc rời thủ đô thường xuyên ùn tắc. Vì vậy, lên kế hoạch đi chơi cuối tuần cũng đồng nghĩa với việc phải tính trước giờ khởi hành.',
    ],
  },
  Grenada: {
    tagline:
      'Thị trấn nhỏ yên ả, bếp nhà nào cũng có vị nhục đậu khấu và người dân nói chuyện rất nhẹ nhàng.',
    realityCheck:
      "Vị trí tương đối biệt lập, chi phí nhập khẩu cao và việc vận chuyển dễ bị ảnh hưởng trong mùa bão; lịch học của trường đại học cũng tác động đến nhịp sống St George's.",
    culture:
      'Nhục đậu khấu có mặt trong đủ loại món ăn và thức uống (từ kem, punch đến trà buổi tối) như một phần di sản gia vị được mang từ những ngọn đồi vào căn bếp thường ngày. Cacao trồng trên đảo cũng nuôi dưỡng một ngành sô-cô-la thủ công từ hạt đến thành phẩm. Những cơ sở chế biến nhỏ tự lên men và sản xuất các thanh sô-cô-la được bày bán tại các quầy chợ thứ Bảy. Nhà thờ ở từng giáo xứ tổ chức phần lớn hoạt động cộng đồng, các mục sư thường nhớ tên từng giáo dân và đời sống thị trấn vẫn giữ quy mô gần gũi.',
    people:
      'Người dân có cách nói chuyện nhẹ nhàng so với mặt bằng Caribbean, nhưng không vì thế mà kém thân thiện. Sự lịch thiệp được coi là điều đương nhiên, cũng như sự kiên nhẫn trong giao tiếp. Hầu như ai cũng có quan hệ quen biết với một người mà bạn biết, khiến danh tiếng trở thành tài sản chung của cộng đồng và sự tử tế là cách xây dựng quan hệ hiệu quả. Người mới đến thường được chào đón qua nhà thờ, những lần đưa đón con đi học hoặc người hàng xóm nhất quyết dúi thêm vài quả xoài vào tay bạn.',
    costOfLiving:
      'Gia vị, nông sản và cá tươi có giá thực sự rẻ khi mua trực tiếp từ nguồn, còn vé xe minibus đi lại quanh đảo chỉ tốn một khoản nhỏ. Ngược lại, hàng đóng gói và máy móc phải gánh chi phí vận chuyển cao, sau đó còn cộng thêm phần chênh lệch của người bán lẻ. Điện nước cũng tương đối đắt. Giá thuê nhà dao động từ những căn nhà bình dân trong làng đến các khu vực đắt đỏ hơn quanh bến cảng và những vịnh ở bờ nam.',
    workday:
      "Hoạt động kinh tế ở St George's tập trung quanh khu cảng Carenage và chợ, với các công việc trong chính quyền, du lịch và thương mại thường diễn ra từ 8:00 đến 16:30. Ở vùng nông thôn, nhịp buổi sáng vẫn gắn với mùa vụ nhục đậu khấu: các đồn điền gia vị và nông trại nhỏ nằm trên đồi, hạt cacao được phơi trên những khay gỗ, và hình quả nhục đậu khấu trên quốc kỳ là biểu tượng hoàn toàn có chủ ý.",
    evening:
      'Vào thứ Sáu, thị trấn Gouyave biến thành một dãy quầy nướng kéo dài dọc phố. Cá mao tiên, ốc xà cừ lambi, quả breadfruit và các ban nhạc địa phương thu hút người dân từ khắp bờ tây đến dự sự kiện Fish Friday. Chủ nhật là dịp nấu oil-down: món hầm gồm quả breadfruit, thịt muối và nước cốt dừa được nấu liu riu trên bếp ngoài sân, trong khi hàng xóm lần lượt ghé qua.',
    upsides: [
      'Bãi biển Grand Anse trải dài với dải cát trắng, tạo nên một khu vực ven biển gần thủ đô yên bình, thích hợp để bơi lội và có nhiều quán ăn bình dân.',
      'Hồ miệng núi lửa Grand Etang cùng những chú khỉ mona nằm cách thị trấn khoảng nửa giờ lái xe, giữa khung cảnh rừng mưa nhiệt đới.',
      'Lễ hội Carnival Spicemas vào tháng 8 duy trì truyền thống jab-jab (những màn hóa trang thành quỷ) trong một trong những lễ hội đường phố đặc sắc nhất khu vực.',
    ],
    downsides: [
      "Vị trí tương đối biệt lập, chi phí nhập khẩu cao và việc vận chuyển dễ bị ảnh hưởng trong mùa bão; lịch học của trường đại học cũng tác động đến nhịp sống St George's.",
      'Nhiều cơ sở kinh doanh hoạt động theo giờ đặc trưng của đảo nhỏ: đóng cửa sớm và thứ Bảy thường chỉ làm việc nửa ngày. Nếu lỡ một khung giờ giải quyết việc cần thiết, bạn có thể phải chờ đến lần mở cửa tiếp theo.',
      'Những trường hợp bệnh nặng thường cần chuyển bệnh nhân bằng máy bay đến Trinidad, Barbados hoặc Miami, vì vậy việc dự trù phương án này là một phần quan trọng khi sinh sống lâu dài tại đảo.',
    ],
  },
  Haiti: {
    tagline:
      'Người dân thẳng thắn và giàu bản sắc nhưng sinh hoạt hằng ngày gặp nhiều khó khăn vì an ninh bất ổn.',
    realityCheck:
      'Tình hình an ninh, cơ sở hạ tầng và khả năng tiếp cận dịch vụ y tế khác biệt rất lớn giữa các khu vực; cần tham khảo khuyến cáo chính thức mới nhất.',
    culture:
      'Giữa vô vàn khó khăn, một nền văn hóa đặc sắc vẫn được gìn giữ. Tiếng Kreyòl hiện diện trong đời sống đường phố, trong khi tiếng Pháp chủ yếu được dùng trong giấy tờ và thủ tục hành chính. Sinh hoạt gia đình thường xoay quanh lakou, khoảng sân chung nơi đại gia đình cùng quây quần. Vodou vẫn là một tôn giáo sống động với trống, lời ca và những nghi lễ mang tính bổn phận, được thực hành công khai song song với việc tôn kính các vị thánh Công giáo. Những nghề thủ công truyền thống như điêu khắc từ thùng dầu kim loại được gò đập và làm cờ trang trí bằng kim sa vẫn được thực hiện thủ công, tiếp nối một truyền thống lâu đời hơn mọi cuộc khủng hoảng.',
    people:
      'Người Haiti thẳng thắn, dí dỏm và đặc biệt coi trọng phẩm giá. Lòng hiếu khách vẫn được duy trì ngay cả trong thời kỳ khó khăn, bởi việc mời khách một bữa ăn được xem là điều không thể thiếu. Sự thân thiện thường đi cùng tính bộc trực: người ta sẵn sàng nói thẳng suy nghĩ của mình. Chỉ cần cố gắng giao tiếp bằng tiếng Kreyòl, bạn đã có thể mở ra những cánh cửa mà phép lịch sự hình thức khó lòng làm được.',
    costOfLiving:
      'Ở các thị trấn ngoài thủ đô, chi phí sinh hoạt đôi khi thấp đến bất ngờ: nông sản ở chợ, thức ăn đường phố và tiền thuê nhà đều thuộc nhóm rẻ trong khu vực. Tuy nhiên, giá cả hiện biến động mạnh tùy vào tình hình nguồn cung. Hàng nhập khẩu như nhiên liệu, gas nấu ăn, thuốc men và thực phẩm đóng gói có thể khan hiếm hoặc đột ngột tăng giá, khiến việc quản lý ngân sách trở thành công việc phải tính toán hằng tuần.',
    workday:
      'Tình hình an ninh ở Port-au-Prince hiện ảnh hưởng đến lịch sinh hoạt không kém gì giờ giấc làm việc: các chuyến đi thường được sắp xếp vào ban ngày, xe tap-tap (taxi ghép sơn màu sặc sỡ) chạy trên những tuyến đường chính, còn các khu chợ như Croix-des-Bossales tập trung hoạt động mua bán từ sáng sớm. Giờ hành chính từ thứ Hai đến thứ Sáu vẫn tồn tại, nhưng phần lớn người dân kiếm sống qua các sạp hàng ở chợ, xe ôm và cửa hàng nhỏ.',
    evening:
      'Tại thủ đô, người dân thường hoàn tất việc riêng và các chuyến thăm hỏi trước khi trời tối, còn những buổi gặp gỡ xã hội chủ yếu diễn ra trong nhà hoặc tại các khu phố quen thuộc. Ở những nơi khác, các quán rum với những ván domino vẫn là một phần bình thường của buổi tối. Trong mùa Chay, các đoàn nhạc rara với kèn, trống và kèn tre tràn ra đường phố vào ban đêm.',
    upsides: [
      'Pháo đài Citadelle Laferrière đồ sộ, được xây dựng bởi nhà nước cộng hòa da đen tự do đầu tiên trên thế giới, vẫn sừng sững trên những đỉnh núi phía bắc và là một di tích mang ý nghĩa quốc gia.',
      'Không nơi nào khác ở châu Mỹ duy trì được ngôn ngữ, tôn giáo và nghệ thuật thị giác có nguồn gốc châu Phi một cách liên tục và giữ vai trò trung tâm trong đời sống thường ngày như tại Haiti.',
      'Nhịp sống thường nhật ở các tỉnh vẫn được duy trì với ngày họp chợ, những buổi lễ nhà thờ Chủ nhật và các trận bóng đá trên bất kỳ khoảng đất bằng nào, đó là những nếp sinh hoạt mà phần lớn người dân vẫn bám víu.',
    ],
    downsides: [
      'Tình hình an ninh, cơ sở hạ tầng và khả năng tiếp cận dịch vụ y tế khác biệt rất lớn giữa các khu vực; cần tham khảo khuyến cáo chính thức mới nhất.',
      'Nguồn điện từ lưới quốc gia không ổn định, ngay cả ở những nơi đã có điện. Vì vậy, máy phát điện phải hoạt động liên tục tại các khu nhà và cơ sở kinh doanh có đủ khả năng chi trả nhiên liệu.',
      'Tình trạng xếp hàng mua nhiên liệu và gas nấu ăn có thể tái diễn bất cứ lúc nào mà không báo trước. Những hộ gia đình có điều kiện thường duy trì bồn chứa và nguồn dự trữ để phòng khi thiếu hụt.',
    ],
  },
  Jamaica: {
    tagline:
      'Quê hương nhạc reggae, người dân ăn nói lém lỉnh, đồ nướng jerk cay nồng nhưng cần chọn kỹ khu phố để ở.',
    realityCheck:
      'Tình hình tội phạm khác biệt rõ rệt giữa các khu phố; cần chú ý đến an ninh nơi ở và tham khảo hướng dẫn địa phương mới nhất.',
    culture:
      'Âm nhạc là một phần thiết yếu của đời sống thường ngày: ska và rocksteady đã tạo nên nhịp điệu mà cả thế giới học theo, và hòn đảo chưa bao giờ ngừng chơi thứ âm nhạc ấy. Rastafari ảnh hưởng đến đời sống thực tế vượt xa những biểu tượng bên ngoài, từ cách nấu ital (sử dụng thực phẩm tự nhiên, ít qua chế biến) đến nhịp sinh hoạt có chủ ý và việc giữ ngày Sabát của một số gia đình. Văn hóa nhà thờ cũng sâu đậm không kém: người dân thực sự diện trang phục đẹp nhất vào Chủ nhật, còn các buổi tập hát gospel thường diễn ra giữa tuần.',
    people:
      "Trò chuyện dí dỏm là một phần bản sắc quốc gia: những câu đùa đến rất nhanh, trêu chọc là cách thể hiện tình cảm, còn sự im lặng trong một nhóm thường khiến mọi người nghĩ rằng có chuyện không ổn. Sự thân thiện thường đến ngay từ đầu, nhưng niềm tin phải được xây dựng bằng sự nhất quán trong hành động. 'Irie' (mọi thứ đều ổn, bình yên) là lời chúc quen thuộc, và sống đúng với tinh thần đó cũng là một kỳ vọng thực sự trong cộng đồng.",
    costOfLiving:
      'Ngoài những khu nghỉ dưỡng khép kín, chi phí sinh hoạt khá phải chăng: nông sản ở chợ rẻ, một bữa ăn đường phố đầy đủ chỉ tốn khoảng 100 nghìn ₫ và phương tiện đi lại địa phương có giá thấp. Ngược lại, thực phẩm nhập khẩu, hàng hiệu và xăng dầu chịu phụ phí vận chuyển cao. Một căn hộ tử tế tại Kingston, có hệ thống an ninh đáng tin cậy, thường nằm ở nửa trên của dải giá thuê nhà.',
    workday:
      "Các văn phòng ở Kingston thường làm việc khoảng 8:30–16:30. Bữa trưa có thể là gà hầm sốt nâu cùng cơm nấu đậu tại quán ăn bình dân, và thường có một quầy bán bánh patty trong khoảng cách đi bộ. Phần lớn hoạt động kiếm sống diễn ra trong khu vực kinh tế phi chính thức và theo lịch riêng: từ sạp chợ, taxi chạy tuyến cố định, quầy nướng jerk đến cửa hàng nhỏ. Ở những nơi này, câu 'soon come' (sẽ sớm thôi) không hẳn là lời thoái thác, mà gần như là một cách xác định thời gian.",
    evening:
      'Các quán rượu ven đường thường đông người chơi domino (tiếng quân thắng đập xuống bàn gần như trở thành một nhịp trống) bên cạnh những chai Red Stripe, Dragon Stout hoặc một ly rum trắng nhỏ. Cuối tuần dành cho các buổi tiệc dancehall trên đường phố và những dàn âm thanh công suất lớn đặt ở bãi đất trống, trong khi các quầy nướng jerk vẫn đỏ lửa đến khi đám đông thưa dần.',
    upsides: [
      'Reggae được UNESCO công nhận là di sản văn hóa phi vật thể, còn Kingston vẫn là trung tâm của những phòng thu, bảo tàng và cửa hàng đĩa đã góp phần tạo nên dòng nhạc này.',
      'Ẩm thực Jamaica có bản sắc rất riêng: từ bữa sáng ackee ăn cùng cá muối đến nước ép mãng cầu xiêm bán ở các quầy trái cây, tất cả đều thể hiện niềm tự hào về ẩm thực địa phương.',
      'Các chuyến bay thẳng hằng ngày đến New York, Toronto và London giúp những tuyến bay phục vụ cộng đồng người Jamaica ở nước ngoài luôn nhộn nhịp, đồng thời duy trì mức giá cạnh tranh.',
    ],
    downsides: [
      'Tình hình tội phạm khác biệt rõ rệt giữa các khu phố; cần chú ý đến an ninh nơi ở và tham khảo hướng dẫn địa phương mới nhất.',
      'Thực phẩm và hàng hóa nhập khẩu trong siêu thị khá đắt: đồ đóng gói, thực phẩm thương hiệu quốc tế và xăng dầu đều chịu chi phí vận chuyển bằng container.',
      'Từ tháng 6 đến tháng 11, người dân trên khắp đảo phải thường xuyên theo dõi đường đi của các cơn bão; gia cố cửa chớp và trữ nước là những việc chuẩn bị định kỳ hằng năm.',
    ],
  },
  'Saint Kitts and Nevis': {
    tagline:
      'Hai đảo nhỏ gần nhau đến mức ai cũng quen mặt, nhịp sống chậm rãi và đi lại phụ thuộc chuyến phà.',
    realityCheck:
      'Việc vận chuyển và cung ứng trên các đảo nhỏ có nhiều hạn chế, mùa bão gây gián đoạn và dịch vụ y tế chuyên sâu còn thiếu.',
    culture:
      'Hai hòn đảo, hai tính cách: St. Kitts chủ yếu dựa vào việc làm trong chính quyền và ngành du lịch, trong khi Nevis gìn giữ một bản sắc riêng chậm rãi, khép kín và rất tự hào về điều đó. Lễ hội Culturama vào mùa hè ở Nevis duy trì truyền thống hóa trang có nguồn gốc châu Phi, thường diễn ra quanh dịp kỷ niệm giải phóng nô lệ. Nhà thờ vẫn định hình nhịp sinh hoạt trong tuần ở cả hai đảo, và một lời mời tham dự hoạt động ngày Chủ nhật thường là sự kiện xã hội quan trọng nhất trong tuần.',
    people:
      'Các mối quan hệ trong nhà thờ thường là cầu nối để mọi người làm quen. Liên bang nhỏ đến mức người mới đến chỉ cần khoảng một tháng để trở thành gương mặt quen thuộc. Người dân lịch sự, thích trêu đùa và sẵn lòng chỉ đường, kể chuyện trong vùng hay chia sẻ xoài từ vườn nhà. Người Nevis và người Kittitian đều rất vui vẻ giải thích vì sao hòn đảo của mình mới là nơi đáng sống hơn.',
    costOfLiving:
      'Nông sản và cá tươi có giá tương đối hợp lý, trong khi hàng đóng gói và máy móc phải vận chuyển bằng container nên thường đắt đỏ. Căn hộ ở Basseterre nằm trong phân khúc giá trung bình; tiền thuê nhà ở Nevis thường thấp hơn một chút, còn nhà tại các khu biệt thự nghỉ dưỡng thuộc nhóm đắt nhất. Điện nước và xăng nhập khẩu cũng có giá cao.',
    workday:
      'Ngành mía đường chấm dứt hoạt động vào năm 2005, khiến nhịp sống gắn với các đồn điền trước đây dần nhường chỗ cho công việc trong chính quyền và lĩnh vực bán lẻ ở Basseterre. Văn phòng và cửa hàng thường hoạt động khoảng 8:00–16:00, trong khi các khu resort trên bán đảo phía đông nam tạo thêm việc làm trong ngành du lịch. Tuyến đường sắt từng phục vụ vận chuyển mía nay được sử dụng cho các chuyến tàu tham quan, chạy trên chính đường ray cũ.',
    evening:
      "Tối thứ Sáu, nhiều người đi từ Basseterre đến khu Strip ở Frigate Bay, dãy quán bar ven biển với tôm hùm nướng, nhạc soca và món 'Ting with a Sting' (rum địa phương pha soda bưởi). Chủ nhật yên tĩnh hơn, thường có món hầm goat-water sau buổi lễ nhà thờ, các trận cricket trên TV và những buổi sum họp trong sân nhà.",
    upsides: [
      "Pháo đài Brimstone Hill, được mệnh danh là 'Gibraltar của Tây Ấn' và xây dựng từ thế kỷ 18, là công trình quân sự được UNESCO công nhận, có tầm nhìn rộng ra cảng và rất đáng ghé thăm trong một buổi chiều thong thả.",
      'Liên bang này vận hành chương trình đầu tư lấy quốc tịch đầu tiên trong khu vực, bắt đầu từ năm 1984.',
      'Suối nước nóng Bath ở Nevis đã thu hút người đến ngâm mình từ thế kỷ 18, và đến nay việc tắm suối vẫn là một hoạt động quen thuộc của người dân địa phương.',
    ],
    downsides: [
      'Việc vận chuyển và cung ứng trên các đảo nhỏ có nhiều hạn chế, mùa bão gây gián đoạn và dịch vụ y tế chuyên sâu còn thiếu.',
      'Cơ hội nghề nghiệp khá hạn hẹp: chính quyền, du lịch, ngân hàng và y tế là những lĩnh vực chủ đạo, còn người muốn theo đuổi những con đường sự nghiệp chuyên sâu hoặc tham vọng hơn thường phải rời đảo.',
      'Chuyến phà qua eo biển giữa St. Kitts và Nevis có thể bị hủy khi biển động, vì vậy mọi kế hoạch di chuyển giữa hai đảo đều phải tính đến khả năng thời tiết gây gián đoạn.',
    ],
  },
  'Saint Lucia': {
    tagline:
      'Đường đèo quanh co sát núi lửa, người dân nói xen tiếng Anh với Kwéyòl và tối thứ Sáu có tiệc đường phố ồn ã.',
    realityCheck:
      'Giá hàng nhập khẩu cao, nguy cơ bão và những con đường quanh co khiến việc đi lại, mua sắm và giải quyết công việc hằng ngày mất nhiều thời gian.',
    culture:
      'Từng nhiều lần đổi chủ giữa Anh và Pháp, hòn đảo mang dấu ấn sâu đậm của cả hai nền văn hóa: tiếng Anh được dùng trong công sở, còn tiếng Kwéyòl (ngôn ngữ Creole có nguồn gốc từ tiếng Pháp) là ngôn ngữ giao tiếp quen thuộc ở chợ và trong những câu tục ngữ dân gian. Tháng Di sản Creole diễn ra trong tháng 10 và khép lại bằng Jounen Kwéyòl vào Chủ nhật cuối tháng, với trang phục vải madras kẻ ô, tiếng trống và những bàn tiệc dài. Hai hội hoa lâu đời La Rose và La Marguerite vẫn duy trì những ngày lễ riêng, với âm nhạc và trang phục satin.',
    people:
      'Người dân thường chuyển qua lại giữa tiếng Anh và Kwéyòl ngay giữa câu chuyện, và sự thân thiện trong cả hai ngôn ngữ gần như là điều hiển nhiên. Các ngôi làng nổi tiếng vì cách đón tiếp cởi mở; thủ đô có nhịp sống nhanh hơn nhưng vẫn dễ gần. Chỉ cần ghé lại vài lần, bạn có thể nhanh chóng được mời đến một bữa ăn bên sông hoặc buổi gây quỹ của nhà thờ.',
    costOfLiving:
      'Mua rau củ và trái cây ở chợ giúp việc nấu ăn tại nhà khá tiết kiệm, nhưng hàng nhập khẩu như nhiên liệu, thực phẩm đóng gói và ô tô thường có giá cao do thuế và chi phí vận chuyển. Giá thuê nhà dao động từ những khu dân cư bình dân ở Castries đến các biệt thự và bến du thuyền đắt đỏ ở phía bắc. Xe buýt mini chạy trên các tuyến đường chính, giá vé chỉ vài đồng.',
    workday:
      'Du lịch quyết định nhịp làm việc của hòn đảo: nhân viên khách sạn và các tour thuyền quanh Castries, Rodney Bay và Soufrière thường bắt đầu ca từ sớm, trong khi công sở nhà nước làm việc theo giờ hành chính thông thường. Xe tải chở chuối vẫn đi qua những con đường quanh co từ các thung lũng trồng chuối, vì vậy người làm nông thường bắt đầu ngày mới trước cả khi xe buýt chạy.',
    evening:
      'Tối thứ Sáu là dịp xuống phố vui chơi: Gros Islet cấm xe trên các tuyến phố, biến nơi đây thành không gian tiệc ngoài trời với cá nướng, quán rum, DJ và nhạc trống thép kéo dài đến khuya. Cùng tối đó, Anse La Raye tổ chức tiệc cá nướng có không khí yên ả hơn. Những buổi tối bình thường thường xoay quanh một quán rum địa phương: uống bia Piton, chơi domino và trò chuyện mãi không dứt.',
    upsides: [
      'Marigot Bay vẫn là một trong những vịnh trú bão nổi tiếng ở vùng Caribbean. Vịnh nước được rừng ngập mặn bao quanh này cũng là điểm tụ họp cuối tuần của cộng đồng đi thuyền.',
      'Các bể tắm bùn ở Soufrière vẫn mở cửa đón người dân vào những buổi chiều bình thường, một khu spa tự nhiên được hình thành nhờ hoạt động của núi lửa.',
      'Vẹt St Lucia, loài chim đặc hữu từng đứng bên bờ tuyệt chủng, đã phục hồi và hiện là quốc điểu. Bạn có thể bắt gặp chúng trên những tán cây trong rừng mưa.',
    ],
    downsides: [
      'Giá hàng nhập khẩu cao, nguy cơ bão và những con đường quanh co khiến việc đi lại, mua sắm và giải quyết công việc hằng ngày mất nhiều thời gian.',
      'Các dịch vụ chuyên môn chủ yếu tập trung ở Castries và phía bắc đảo. Nếu sống tại Soufrière hoặc Vieux Fort, một cuộc hẹn khám chuyên khoa hay việc cần giải quyết ở trung tâm có thể ngốn trọn một ngày.',
      'Vào mùa hè, rong biển Sargassum có thể trôi dạt vào các bãi biển phía đón gió, phủ kín bờ cát suốt nhiều tuần và để lại mùi khó chịu dọc cả bờ đông.',
    ],
  },
  'Saint Vincent and the Grenadines': {
    tagline:
      'Đảo cảng mộc mạc không kiểu cách, nhiều hòn đảo nhỏ quanh vùng và đi đâu cũng phải canh giờ phà chạy.',
    realityCheck:
      'Các đợt phun trào núi lửa từng buộc cư dân ở phía bắc đảo phải sơ tán, còn việc di chuyển bằng phà chi phối gần như mọi hoạt động trên quần đảo.',
    culture:
      'Di sản Garifuna là một phần cốt lõi trong bản sắc quốc gia. Đây là quê hương của người Black Carib, và con cháu họ vẫn gìn giữ ngôn ngữ, nghệ thuật đánh trống cùng truyền thống ẩm thực tại các ngôi làng phía bắc. Cây bánh mì che bóng cho nhiều khoảng sân; món bánh mì nướng ăn kèm cá jack chiên là món quen thuộc trong bữa ăn Chủ nhật. Kingstown vẫn mang dáng dấp của một thành phố cảng lao động, nhộn nhịp và không kiểu cách, trong khi các đảo Grenadines ở phía nam là trung tâm của đời sống thuyền buồm trong vùng.',
    people:
      'Tinh thần cộng đồng được đặt lên hàng đầu trong cách người dân đối đãi với nhau: sẵn lòng giúp xách đồ, nhường một chỗ ngồi dưới bóng râm hay kể vanh vách lịch sử địa phương trong chuyến đi thuyền. Nhà thờ và các mạng lưới ngư dân là hai đầu mối quan trọng của đời sống xã hội; người mới đến thường được kết nối với cả hai chỉ sau một mùa. Niềm tự hào về sức sống bền bỉ của hòn đảo (bất chấp bão tố, núi lửa phun trào và nhiều biến cố khác) thường nhanh chóng trở thành chủ đề trò chuyện.',
    costOfLiving:
      'Những mảnh vườn và cây ăn trái trong sân giúp giảm đáng kể chi phí thực phẩm. Bánh mì từ vườn nhà hàng xóm đôi khi chỉ cần đổi lại một chút ân tình, trong khi hàng nhập khẩu và xăng dầu phải gánh thêm chi phí vận chuyển. Giá thuê nhà ở Kingstown tương đối vừa phải, còn các đảo Grenadines phía nam đắt đỏ hơn và phần lớn hàng hóa phải được chở đến bằng thuyền.',
    workday:
      'Kingstown đủ nhỏ để người đi làm có thể đến cơ quan nhà nước, ngân hàng hay khu chợ bằng cách đi bộ hoặc đi xe buýt mini. Công sở thường làm việc khoảng 8:00–16:00, với giờ nghỉ trưa đủ để thưởng thức một bữa ăn nóng nấu tại chỗ. Ở các thung lũng trồng chuối thuộc vùng Mesopotamia, người làm nông bắt đầu ngày mới sớm hơn. Trong khi đó, hoạt động phà và dịch vụ thuyền buồm tại Bequia vận hành theo lịch trình riêng.',
    evening:
      'Những buổi tối ở quán rum địa phương thường có khói đồ nướng, bia Hairoun và những ván domino, đưa nhịp sống trong tuần dần đến thứ Sáu. Đến giữa tháng 12, người dân bước vào mùa lễ hội Nine Mornings: bắt đầu từ ngày 16, họ thức dậy khoảng 4 giờ sáng để tắm biển, xem hòa nhạc đường phố và thưởng thức nước sorrel cùng bia gừng, rồi vẫn đi làm như thường lệ.',
    upsides: [
      'Công viên biển Tobago Cays bảo vệ năm đảo nhỏ không có người ở cùng những vùng nước nông phủ cỏ biển, nơi người dân địa phương xem như một quần đảo nghỉ cuối tuần của riêng mình.',
      'Đường mòn lên núi lửa La Soufrière bắt đầu từ vùng đất nông nghiệp, xuyên qua rừng mây rồi dẫn đến vành miệng núi lửa vẫn còn bốc hơi nóng. Đây là một trong những chuyến đi bộ nửa ngày ấn tượng nhất khu vực.',
      'Các đảo Grenadines vẫn duy trì đời sống cảng biển thực thụ, với thợ đóng thuyền, dịch vụ cho thuê thuyền và phà, thay vì chỉ phát triển thành những bờ biển nghỉ dưỡng.',
    ],
    downsides: [
      'Các đợt phun trào núi lửa từng buộc cư dân ở phía bắc đảo phải sơ tán, còn việc di chuyển bằng phà chi phối gần như mọi hoạt động trên quần đảo.',
      'Hàng hóa bán lẻ không đa dạng. Một hoặc hai nhà nhập khẩu đôi khi là nguồn cung duy nhất cho cả một nhóm sản phẩm, nên hàng hết có thể phải chờ nhiều tuần mới có lại.',
      'Cơ hội nghề nghiệp trong khu vực tư nhân khá ít. Nền kinh tế chủ yếu dựa vào việc làm nhà nước, nông nghiệp, đánh bắt cá và hoạt động thương mại tại cảng.',
    ],
  },
  'Trinidad and Tobago': {
    tagline:
      'Kinh tế mạnh về dầu khí, đồ ăn đường phố phong phú và người dân hay tụ tập trò chuyện tới khuya.',
    realityCheck:
      'Chi phí sinh hoạt và mức độ an toàn khác nhau đáng kể giữa hai đảo cũng như giữa các khu phố; nên tham khảo thông tin và khuyến cáo tại địa phương.',
    culture:
      'Carnival là sự kiện định hình lịch sinh hoạt cả năm, nhưng chiều sâu văn hóa của đất nước còn nằm ở di sản song hành của nhiều cộng đồng. Truyền thống Indo-Trinidadian hiện diện rõ trong lịch lễ hội quốc gia: Divali là ngày nghỉ chính thức, còn các đoàn rước Hosay với tiếng trống dẫn đầu đi qua khu St. James vào tháng Muharram, bên cạnh những hoạt động kỷ niệm ngày bãi bỏ chế độ nô lệ. Pelau (món cơm nấu cùng thịt gà và đậu pigeon peas trong một nồi, tạo màu caramel đặc trưng) là món ăn quen thuộc trong những ngày đi biển. Tobago, hòn đảo có nhịp sống chậm rãi hơn, vẫn duy trì tiệc đường phố Sunday School ở Buccoo, kéo dài đến tận sáng thứ Hai.',
    people:
      'Với người Trini, trò chuyện cũng là một nghệ thuật. Những buổi tụ họp hiếm khi có giờ kết thúc cố định, và việc ngồi tán gẫu đến quá nửa đêm là điều đáng tự hào. Hài hước ở đây nhanh nhạy, nhiều tầng nghĩa và thường xuyên chuyển qua lại giữa tiếng Anh với tiếng Creole Trinbagonian. Người mới đến thường được chào đón trước hết bằng đồ ăn. Tình bạn giữa người Indo-Trinidadian và Afro-Trinidadian hình thành tự nhiên ở nơi làm việc, trường học và những buổi tụ tập tại nhà nghỉ ven biển.',
    costOfLiving:
      'Trong nhóm các đảo được đề cập, đây là một trong những nơi có mức giá thuộc hàng cao nhất khu vực, dù thực phẩm địa phương và các chợ nông sản giúp giảm bớt chi phí. Hàng tạp hóa nhập khẩu và sản phẩm có thương hiệu thường đắt đỏ. Các vùng ngoại ô phía tây Port of Spain có giá nhà ở chạm mức cao nhất, trong khi khu vực phía đông có tiền thuê thấp hơn nhưng đổi lại là quãng đường đi làm dài hơn.',
    workday:
      'Port of Spain có nhịp đi làm từ thứ Hai đến thứ Sáu rất rõ nét: công sở thường hoạt động khoảng 8:00–16:30, trong khi xe cộ ùn ứ dọc Hành lang Đông–Tây vào giờ cao điểm. Trên đường đến chỗ làm, nhiều người ghé mua doubles (món đậu gà nấu cà ri kẹp giữa hai miếng bánh bara chiên) để ăn sáng. Việc làm trong ngành năng lượng và khu vực nhà nước chiếm phần lớn thị trường lao động có thu nhập tốt. Đến mùa Carnival, đặc biệt là hai ngày thứ Hai và thứ Ba ngay trước Thứ Tư Lễ Tro, năng suất làm việc thường nhường chỗ cho các buổi tiệc fete và việc chuẩn bị trang phục diễu hành.',
    evening:
      'Liming (nghệ thuật tụ tập thong thả, không cần hẹn giờ kết thúc) là một phần đặc trưng trong đời sống địa phương. Người ta thường gặp nhau ở quán rum, dọc khu phố Ariapita Avenue hoặc trên hiên nhà ai đó với một lon bia Carib. Các xe bán doubles vẫn đông khách sau giờ làm, còn vào mùa Carnival, những buổi tụ tập thường chỉ thực sự bắt đầu sau nửa đêm.',
    upsides: [
      'Nền kinh tế dầu khí tạo nền tảng cho thị trường việc làm có mức độ công nghiệp hóa cao nhất vùng Caribbean, với cơ hội trong các ngành năng lượng, tài chính, sản xuất và một khu vực tư nhân phát triển thực chất.',
      'Ẩm thực địa phương kết hợp ảnh hưởng từ Ấn Độ, châu Phi, Trung Quốc và cộng đồng Syria-Lebanon trong một nền văn hóa đồ ăn đường phố đặc sắc, khó tìm thấy nơi nào khác trong khu vực.',
      'Cơ sở St. Augustine của Đại học Tây Ấn là trung tâm quan trọng, góp phần duy trì đời sống học thuật và văn hóa ngay trên đảo.',
    ],
    downsides: [
      'Chi phí sinh hoạt và mức độ an toàn khác nhau đáng kể giữa hai đảo cũng như giữa các khu phố; nên tham khảo thông tin và khuyến cáo tại địa phương.',
      'Vào mùa mưa, những tuyến phố thấp trũng ở Port of Spain thường xuyên bị ngập. Người dân đã quen với tình trạng này đến mức xem nó như một phần bình thường của cuộc sống.',
      'Ở nhiều khu vực, nước máy được cấp theo lịch không ổn định. Vì vậy, bồn chứa nước trên mái nhà là trang bị phổ biến trong các hộ gia đình.',
    ],
  },
  'Puerto Rico': {
    tagline:
      'Dùng đô la Mỹ nhưng nhịp sống kiểu Latinh, cuối tuần người dân nhảy salsa ngoài quảng trường nhưng điện hay cúp.',
    realityCheck:
      'Tình trạng mất điện tái diễn, mùa bão vào mỗi mùa thu và tỷ lệ tội phạm ở các khu đô thị cao hơn đáng kể so với đất liền Mỹ.',
    culture:
      'Old San Juan là một trong những thành phố thuộc địa dễ khám phá nhất vùng Caribbean bằng cách đi bộ: những bức tường pháo đài màu pastel, con đường lát đá cuội xanh và các pháo đài có thể tự do tham quan lúc hoàng hôn. Nhưng sức sống văn hóa sâu xa hơn của hòn đảo nằm ở âm nhạc: salsa hình thành tại đây trước khi được New York phát triển thêm, còn reggaetón ra đời ngay tại Puerto Rico. Mỗi thị trấn đều có lễ hội tôn vinh vị thánh bảo trợ riêng; trong dịp này, đường phố được dành trọn cả cuối tuần cho các quầy hàng, âm nhạc và món thịt heo quay. Mùa Giáng sinh kéo dài từ tháng 11 đến Ngày Ba Vua vào tháng 1.',
    people:
      'Sự nồng hậu kiểu Boricua thường thể hiện ngay từ lần gặp đầu: bạn có thể được mời ăn trước cả khi người ta hỏi han, nhanh chóng được kéo vào bàn domino và được mọi người nhiệt tình chỉnh sửa tiếng Tây Ban Nha trong lúc trò chuyện. Gia đình là nền tảng của đời sống xã hội: Chủ nhật có thể là bữa lechón (thịt heo quay) trên núi hoặc một ngày đi biển với đủ ba thế hệ. Ai cũng sẵn lòng giới thiệu quán ăn ven đường yêu thích của mình. Bản sắc Puerto Rico được thể hiện đầy tự hào và cũng mang ý nghĩa chính trị: người dân vừa là công dân Mỹ, vừa tự nhận mình là người Puerto Rico.',
    costOfLiving:
      'Mặt bằng giá nhìn chung gần với đất liền Mỹ. Đồng đô la Mỹ là đơn vị tiền tệ chính thức; các cửa hàng bán sỉ và ứng dụng giao hàng đều hoạt động bình thường. Tuy nhiên, tiền điện và thực phẩm nhập khẩu khá đắt. Giá thuê nhà chênh lệch lớn tùy khu vực: Condado và Ocean Park có mức giá tương đương các thành phố lớn của Mỹ, trong khi Caguas và Bayamón vẫn tương đối phải chăng. Làn sóng người từ đất liền Mỹ chuyển đến trong những năm gần đây cũng đẩy giá nhà ở các khu được ưa chuộng lên cao hơn nữa.',
    workday:
      'Tuần làm việc vận hành theo lịch kiểu Mỹ: công sở và cơ quan nhà nước thường làm việc từ 8:00 đến 17:00, trong khi giao thông giờ cao điểm ùn tắc trên các tuyến cao tốc dẫn vào San Juan. Thị trường việc làm chủ yếu dựa vào khu vực nhà nước, các nhà máy dược phẩm và ngành du lịch. Bữa trưa có thể là một ly café con leche (cà phê sữa) cùng bánh mì pan sobao tại quán quen. Trong các cuộc họp, mọi người chuyển đổi linh hoạt giữa tiếng Tây Ban Nha và tiếng Anh mà không cần báo trước.',
    evening:
      'Từ thứ Năm đến Chủ nhật, khu La Placita ở Santurce chuyển mình từ chợ nông sản thành sàn nhảy salsa ngoài trời. Các quán bar ở Old San Juan cũng thường mở cửa và nhộn nhịp đến muộn hơn thói quen phổ biến ở đất liền Mỹ. Những buổi tối bình thường giản dị hơn: chơi domino ở một chinchorro (quán ăn, quán nhậu địa phương), mua piragua (món đá bào chan si-rô) cho bọn trẻ hoặc ra biển ngắm hoàng hôn. Trong các khu vườn, tiếng ếch coquí bắt đầu vang lên thành dàn đồng ca mỗi đêm, gần như đúng giờ.',
    upsides: [
      'Với công dân Mỹ, chuyển đến Puerto Rico được xem là chuyển nơi cư trú trong nội địa Mỹ: không cần visa hay làm thủ tục hải quan, đồng thời vẫn sử dụng đồng đô la, hệ thống ngân hàng và các gói điện thoại như trước.',
      'El Yunque là khu rừng mưa nhiệt đới duy nhất thuộc hệ thống rừng quốc gia Mỹ, cách các thị trấn ven biển chưa đến một giờ lái xe.',
      'Quanh Puerto Rico có ba vịnh phát quang sinh học nổi tiếng với ánh sáng rực rỡ. Nổi bật nhất là Mosquito Bay trên đảo Vieques.',
    ],
    downsides: [
      'Tình trạng mất điện tái diễn, mùa bão vào mỗi mùa thu và tỷ lệ tội phạm ở các khu đô thị cao hơn đáng kể so với đất liền Mỹ.',
      'Lưới điện vẫn mong manh đến mức máy phát điện dự phòng và thiết bị bảo vệ chống sốc điện là vật dụng quen thuộc trong nhiều hộ gia đình. Ngay cả một cơn bão đi ngang qua cũng có thể khiến cả khu ngoại ô mất điện.',
      'Giá thuê nhà tại những khu ven biển được người mới chuyển đến ưa chuộng đã tăng nhanh hơn nhiều so với thu nhập của cư dân địa phương. Đây là một vấn đề mà bất kỳ ai chuyển đến sinh sống cũng sẽ phải đối mặt.',
    ],
  },
};
