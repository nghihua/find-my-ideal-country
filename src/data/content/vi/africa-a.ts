import type { CountryDossierProse } from '../../countries';

// Vietnamese mirror of content/en/africa-a.ts — Phase 2: translated per
// docs/i18n-plan.md; downsides[0] === realityCheck is enforced by
// scripts/qc-profile-sections.mjs --locale vi.

export const VI_AFRICA_A: Record<string, CountryDossierProse> = {
  Algeria: {
    tagline:
      'Những thành phố ven Địa Trung Hải, sa mạc Sahara mênh mông và dấu tích lịch sử in đậm trên từng con phố.',
    realityCheck:
      'Tiếng Pháp và tiếng Ả Rập đều hữu dụng rộng rãi; quãng đường di chuyển dài và cái nắng có thể vượt sức tưởng tượng.',
    culture:
      'Đời sống thường ngày pha trộn khí chất Địa Trung Hải với nhịp sống sa mạc — ăn couscous sau cầu nguyện thứ Sáu, đám cưới chiếm trọn cả con phố, bóng đá trên mọi màn hình. Di sản Amazigh được ghi nhận chính thức: Tết Yennayer, năm mới của người Amazigh mỗi tháng Giêng, là ngày lễ quốc gia, trong khi làn nhạc raï của Oran và điệu chaabi phố cổ vẫn dẫn dắt các buổi họp mặt gia đình. Tôn giáo hiện diện đậm nhưng mang tính gia đình — thánh đường định ngày, gia đình định giọng.',
    people:
      'Ban đầu dè dặt, gần gũi khi bạn đã thuộc về chốn đó — người Algérie giữ một phép lịch sự trang trọng theo phong cách Pháp và mong bạn chào hỏi tử tế trước khi nói bất cứ việc gì. Khách nước ngoài hiếm đến mức người mới đến luôn nhận được sự tò mò chân thành, và lời mời bữa trưa tại nhà một gia đình nghĩa là bạn đã được nhận vào dòng họ.',
    costOfLiving:
      'Bánh mì, xăng và nhu yếu phẩm được trợ giá nên mặt sàn sinh hoạt rất thấp — chi phí đi lại thuộc hàng rẻ nhất thế giới, còn một bữa ở chợ gần như không tốn đồng nào. Cái khó nằm ở nhà ở, vốn luôn thiếu ở Alger, và mọi thứ nhập khẩu, thứ mà luật hải quan cùng đồng dinar mất giá khiến hàng hóa vừa chênh vừa đắt.',
    workday:
      'Tuần làm việc chạy từ Chủ nhật đến thứ Năm, thứ Sáu là ngày nghỉ chính thức, và các cơ quan nhà nước mở cửa 9:00–5:00. Việc trong khu vực công là trụ cột của nền kinh tế, nên hàng chờ ở bộ, ngân hàng quyết định dáng vẻ nhiều buổi sáng. Vào tháng Ramadan cả ngày lộn ngược — làm việc ít giờ, rồi quán cà phê và thăm gia đình kéo dài đến tận đêm khuya.',
    evening:
      'Hiên quán cà phê gánh vác phần lớn cuộc sống về đêm — trà bạc hà, một ly café serré đặc quánh, bàn cờ và cảnh người qua lại chảy chậm dưới bóng cây phượng. Ở Alger và Oran, cả nhà đi dạo dọc đường ven biển sau bữa tối, tay cầm kem, những đêm hè kéo dài quá nửa đêm.',
    upsides: [
      'Giá xăng và lương thực thiết yếu thuộc hàng rẻ nhất thế giới — di sản của hàng chục năm trợ giá.',
      'Thành phố La Mã như Timgad hay Djemila gần như vắng khách — chiêm ngưỡng cổ tích mà không cần xếp hàng.',
      'Chuyến bay nội địa thu gọn một đất nước cỡ lục địa chỉ trong vài giờ.',
    ],
    downsides: [
      'Tiếng Pháp và tiếng Ả Rập đều hữu dụng rộng rãi; quãng đường di chuyển dài và cái nắng có thể vượt sức tưởng tượng.',
      'Nhà ở là nỗi nhức nhối kinh niên — nhu cầu vượt xa nguồn cung ở các đô thị phía Bắc, còn giá thuê tính theo mức lương của người bản địa.',
      'Luật nhập khẩu và đồng dinar yếu khiến hàng ngoại từ điện thoại đến ô tô vừa đắt vừa kiếm khó.',
    ],
  },
  Benin: {
    tagline:
      'Những thành phố bên bờ Đại Tây Dương, di sản vương triều Dahomey và sắc màu văn hóa rộn ràng.',
    realityCheck:
      'Muốn dùng dịch vụ công thì chủ yếu qua tiếng Pháp; cơ sở hạ tầng không đều giữa các nơi.',
    culture:
      'Vodun ở đây là một tôn giáo còn sống, với ngày lễ quốc gia vào thứ Sáu thứ hai của tháng Giêng và các đợt diễu hành Lễ hội Vodun tại Ouidah — trống, hội mặt nạ, các gia đình cúng kính linh thiêng của mình công khai — làm mốc chính của cả năm. Những vương triều cũ vẫn neo giữ bản sắc, từ hoàng cung Dahomey ở Abomey đến các làng đầm phá miền Nam, còn sự cộng trộn thực dụng giữa nhà thờ, thánh đường và đền thờ khiến đời sống tâm linh nơi này nổi tiếng thoải mái.',
    people:
      'Lễ độ ở đây mềm và đầy đủ thủ tục — lời chào hỏi thăm cả nhà trước đã, rồi mới đến chuyện khác, và khách lạ được đón bằng sự tò mò chứ không phải xa cách. Lời mời đến rất nhanh, và dành thời gian chào hỏi cho tử tế còn quan trọng hơn nói tiếng Pháp thật chuẩn.',
    costOfLiving:
      'Một trong những mức chi phí hiền hơn của Tây Phi: rau quả chợ, cá tươi và phương tiện nội địa rẻ đến mức ngạc nhiên, còn tiền thuê nhà ở Cotonou vẫn vừa phải so với một thủ đô. Hai thứ hút tiền là điện — mất điện thường xuyên nên nhiều nhà chạy máy phát hay pin mặt trời dự phòng — và phần giá cộng thêm trên mọi thứ nhập khẩu.',
    workday:
      'Văn phòng kiểu Pháp — thứ Hai đến thứ Sáu, khoảng 8:00–5:00 với giờ nghỉ trưa dài — và buổi sáng là khung giờ hiệu quả trước khi cái nắng đè lên Cotonou. Phần lớn nền kinh tế chạy qua chợ búa chứ không phải văn phòng: Dantokpa, một trong những khu chợ lớn nhất Tây Phi, định nhịp cả ngày cho người bán lẫn người cung hàng.',
    evening:
      'Dọc phố Cotonou, các lò nướng bốc khói — cá nướng, igname pilée (khoai mài giã nhuyễn) và lon bia La Béninoise lạnh — trong khi chuyện trò cứ kéo dài ở những quán rượu nhỏ khu phố. Xe ôm zémidjan chở mọi người về qua đêm ấm.',
    upsides: [
      'Ngày lễ vodun quốc gia mỗi tháng Giêng, với lễ hội Ouidah làm điểm nhấn, cho lịch năm một mốc văn hóa không nước nào có.',
      'Làng nổi Ganvié và các đầm phá Porto-Novo đưa nhịp sống trên nước yên ắng vào tầm một chuyến đi trong ngày từ thủ đô.',
      'Nhỏ gọn và êm ả so với mặt bằng khu vực — chạy hết đất nước chỉ mất vài giờ ô tô.',
    ],
    downsides: [
      'Muốn dùng dịch vụ công thì chủ yếu qua tiếng Pháp; cơ sở hạ tầng không đều giữa các nơi.',
      'Gió Harmattan mang bụi mù mờ ven biển hàng tuần mỗi mùa khô, còn nắng trưa sắp đặt cả ngày quanh các khoảng bóng mát.',
      'Đi lại giữa các thành phố bằng đường bộ tốn lâu hơn vẽ trên bản đồ — hố gà và trạm gác quyết định tốc độ.',
    ],
  },
  'Burkina Faso': {
    tagline:
      'Miền đất Sahel nắng gió, nhịp trống và sắc màu lễ hội, cùng tình cộng đồng bền chặt.',
    realityCheck:
      'Dùng dịch vụ thì tiếng Pháp có tầm quan trọng; cái nóng và tình hình an ninh khác nhau theo từng nơi.',
    culture:
      'Nghệ thuật chào hỏi là một ngành riêng — một cuộc hội hẹn kiểu Burkinabè hỏi hết sức khỏe, gia đình, mùa vụ trước khi nói chuyện chính — còn nghệ thuật thì là việc quốc gia: FESPACO hai năm một lần biến Ouagadougou thành thủ đô điện ảnh của châu Phi, và các làng nghề vẫn đúc đồng bằng kỹ thuật rút sáp. Thánh đường và nhà thờ sống chung trong cùng thị trấn dễ dàng, dù tình hình an ninh ở các tỉnh vùng ven giờ quyết định người ta đi được xa đến đâu và đi vào lúc nào.',
    people:
      'Thân tình nhưng nằm trong một khung phép tắc nghiêm — nghi thức chào hỏi dài là bắt buộc, bỏ qua nó là vô lễ. Người nước ngoài nắm được các phép tắc ấy sẽ nhanh chóng được rót vào những buổi quây quần trong sân nhà, và những câu hỏi về gia đình của bạn là quan tâm thật, không phải chuyện xã giao.',
    costOfLiving:
      'Nằm trong nhóm chi phí thấp nhất thế giới: đồ chợ, xe ôm, may vá đều giá mềm, và tiền thuê nhà ở Ouagadougou vẫn khiêm tốn kể cả ở những khu phố nhiều cây xanh. Hàng nhập khẩu đi đường bộ dài từ các cảng ven biển, nên xăng, đồ điện tử và thực phẩm đóng gói mang phần chênh nặng nhất.',
    workday:
      'Cái nóng sắp đặt lịch trình — đi làm sớm, nghỉ dài qua những giờ chiều gay gắt nhất rồi quay lại ca mát hơn, theo tuần chuẩn thứ Hai–thứ Sáu. Việc nhà nước và NGO là trụ của ngày làm ở Ouagadougou; ở các vùng xa, tình hình an ninh âm thầm đổi hình dạng những thói quen thường nhật.',
    evening:
      'Ouagadougou lắng dần với dolo, thứ bia kê vẫn được rót từ bầu gọp tại các cabaret — quán nhậu trong sân nhà, thiết chế xã giao thật sự của thành phố. Lò thịt xiên khói nghi ngút dưới ánh đuốc, còn những giờ mát giữa bữa tối và nửa đêm thuộc về khoảng sân và chén trà.',
    upsides: [
      'FESPACO hai năm một lần biến Ouagadougou thành thủ đô điện ảnh của châu Phi, phim chiếu khắp thành phố.',
      'Một nền kinh tế nghề vẫn sống — đúc đồng rút sáp, dệt, thuộc da — giữ chất thủ công vừa rẻ vừa gần gũi.',
      'Chi phí thường nhật chạm gần sàn của cả hành tinh.',
    ],
    downsides: [
      'Dùng dịch vụ thì tiếng Pháp có tầm quan trọng; cái nóng và tình hình an ninh khác nhau theo từng nơi.',
      'Đi xa giờ phải xem tình hình trước và di chuyển ban ngày; một số tuyến đường trên thực tế đã đóng.',
      'Thẻ gần như vô dụng ngoài các khách sạn hạng sang của thủ đô, nên đời sống hàng ngày chạy bằng tiền mặt và kế hoạch cẩn thận.',
    ],
  },
  'Cabo Verde': {
    tagline:
      'Quần đảo Creole giữa Đại Tây Dương, nơi tiếng đàn morna ngân vang, đường núi lửa uốn lượn và gió biển thổi miên man.',
    realityCheck:
      'Hàng nhập khẩu đắt, nước khan hiếm, và chuyện đi lại giữa các đảo phụ thuộc lịch bay hay phà.',
    culture:
      'Mười hòn đảo, một quốc gia Creole: bài hát Kriolu ngân lên trên giấy tờ tiếng Bồ Đào Nha, ngày thánh Công giáo pha nhịp trống châu Phi, và một cộng đồng kiều bào từ Lisbon đến Boston đông ngang dân cư trên đảo. Âm nhạc chính là bản sắc — Cesária Évora đã đưa bờ biển này thành cột mốc của nhạc thế giới, còn funaná theo nhịp accordion và batuque trong vòng tròn phụ nữ vẫn sống ở những tiệc gia đình chứ không phải trên sân khấu.',
    people:
      'Không vội và dễ gần — trên mười hòn đảo, ai cũng chỉ cách ai đó hai người quen, và khách nước ngoài được hòa vào chứ không bị nhìn chằm chằm. Lời mời về nhà, tiệc nướng bãi biển và bữa trưa Chủ nhật dài dằng đến rất nhanh, miễn là bạn theo nhịp nơi đây thay vì xúi nó nhanh lên.',
    costOfLiving:
      'Chi phí nằm ở dải trung bình của khu vực: cá tươi, chợ rau và các tuyến xe buýt nhỏ aluguer làm dịch vụ chuyên chở rẻ thật sự, còn thuê nhà ở Praia vẫn gánh nổi cho một thủ đô. Hóa đơn chỉ leo cao ở những nơi khẩu vị châu Âu định giá — dãy quán ăn, biệt thự có cổng, và mọi thứ dễ hỏng phải bay vào.',
    workday:
      'Nhịp đảo điều khiển tuần thứ Hai–thứ Sáu — văn phòng giờ hành chính ở Praia và Mindelo, nhưng với một độ lỏng mà lịch trình đất liền không bao giờ đạt tới. Du lịch, đánh bắt và kiều hối kéo nền kinh tế, nên phần lớn công việc theo mùa và theo biển hơn là theo đồng hồ.',
    evening:
      'Buổi tối thuộc về morabeza, nghệ thuật ngồi cùng nhau không vội của người Creole: khoảng sân của ai đó, quầy bia bãi biển với ly grogue (rượu mía) hay chai Strela, và morna nhỏ giọng. Cuối tuần, nhạc sống tràn khỏi các quán ở Mindelo cho đến khi nhịp bình minh của đảo tiếp quản.',
    upsides: [
      'Một trong những góc ổn định và an toàn nhất Tây Phi — trộm cắp vặt ít và các kỳ bầu cử trôi qua êm ru.',
      'Các cung đường thung lũng Santo Antão và đỉnh núi lửa Fogo còn hoạt động là leo núi xứng tầm mà không có cảnh đông đúc.',
      'Kriolu cùng tiếng Bồ Đào Nha nghĩa là biết một trong hai ngôn ngữ là đủ xoay xở đời sống hàng ngày.',
    ],
    downsides: [
      'Hàng nhập khẩu đắt, nước khan hiếm, và chuyện đi lại giữa các đảo phụ thuộc lịch bay hay phà.',
      'Nền kinh tế nhỏ và dáng hình du lịch, nên con đường sự nghiệp ngoài khách sạn, viễn thông và khu vực công khá mỏng.',
      'Bụi Harmattan từ Sahara làm mờ bầu trời mùa đông theo từng đợt dài.',
    ],
  },
  "Côte d'Ivoire": {
    tagline:
      'Abidjan sôi động, những bãi biển trải dài bên Đại Tây Dương và nền ẩm thực phong phú, đậm đà.',
    realityCheck:
      'Phần lớn dịch vụ đòi hỏi tiếng Pháp; điều kiện sinh sống khác nhau rõ ở ngoài các trung tâm lớn.',
    culture:
      'Abidjan định nhịp cả nước — một đường trời đầm phá trộn ngân hàng và cần cẩu, mang cảm giác Mỹ Latinh hơn là Tây Phi, gắn với văn hóa ăn uống mà người Ivori xem như bằng chứng quốc gia: canh gà kedjenou, cuối tuần rượu bangui, những ngày Chủ nhật gia đình xoay quanh cơm và nước dùng. Vương cung thánh đường Yamoussoukro tự nhận là nhà thờ lớn nhất hành tinh, trong khi miền Bắc theo Hồi giáo và miền Nam theo Kitô cùng chung sống trong các thành phố một cách hòa nhã, thoải mái.',
    people:
      'Lịch sự trang trọng trước, thân tình rôm rả sau — chào hỏi và cách xưng hô ở đây quan trọng hơn bất cứ nơi nào Tây Phi nói Pháp, và người nước ngoài tôn trọng luật bất thành văn ấy sẽ rất nhanh được kéo vào những bữa trưa dài và đám tiệc của gia đình. Người Ivori nổi tiếng tự giễu chính sự hỗn loạn của mình; tiếng cười là tiền tệ xã giao.',
    costOfLiving:
      'Dải giá đắt nhất khu vực, nhưng tiền đổi lại được sự chỉn chu: trái cây tươi, đồ nướng và taxi vẫn rẻ, còn gánh nặng dồn về nhà ở — các quận Plateau và Cocody đẹp của Abidjan tính giá như một thủ đô hạng nặng, và rượu vang, phô mai, đồ điện tử nhập khẩu mang phần chênh quen thuộc.',
    workday:
      'Abidjan chạy giờ văn phòng thứ Hai–thứ Sáu, nhưng nhịp thật của ngày là dòng xe qua các cầu đầm phá và chuyến trưa maquis — lò nướng ngoài trời bày attiéké (couscous sắn) với cá chiên để nạp năng lượng cho buổi chiều. Tiền ca cao, ngân hàng và viễn thông neo giữ ngày làm, và các buổi họp thì cứ kéo dài.',
    evening:
      'Maquis từ căng tin hóa thành thiết chế sau khi trời tối — bàn nhựa, gà nướng, alloco (chuối chiên), bia lạnh và coupé-décalé vang loa đến quá nửa đêm. Zone 4 và Yopougon là hai quỹ đạo thứ Sáu kinh điển, một bên bóng bẩy, một bên ồn ào đến sung sướng.',
    upsides: [
      'Hệ sinh thái kinh doanh của Abidjan — ngân hàng, viễn thông, hàng không — là dáng hình phát triển nhất giữa Lagos và Dakar.',
      'Vương cung thánh đường Đức Mẹ Hòa Bình ở Yamoussoukro thuộc nhóm nhà thờ lớn nhất thế giới, dễ xếp thành chuyến đi trong ngày.',
      'Những bãi biển dừa Assinie cho Abidjan một bờ biển cuối tuần ngay trong tầm tay.',
    ],
    downsides: [
      'Phần lớn dịch vụ đòi hỏi tiếng Pháp; điều kiện sinh sống khác nhau rõ ở ngoài các trung tâm lớn.',
      'Mùa mưa ở Abidjan dìm ngập cả khu dân cư đều đặn, và hệ thống thoát nước chưa theo kịp xây dựng.',
      'Giấy phép cư trú và thủ tục xe chạy theo nhịp hành chính chậm rãi và thưởng cho ai đi sớm.',
    ],
  },
  Egypt: {
    tagline:
      'Kim tự tháp nghìn năm, hoàng hôn trên dòng Nile, rạn san hô Biển Đỏ và phố phường không biết ngủ.',
    realityCheck:
      'Ồn ào giao thông và chất lượng không khí ở Cairo có thể choáng ngợp, còn luật pháp và chuẩn mực xã hội khá bảo thủ.',
    culture:
      'Cairo là cỗ máy — một siêu đô thị nơi các khối chung cư, mái vòm thánh đường và chảo vệ tinh chồng lên tận đường chân trời, và đời sống gia đình chảy qua lại giữa các nhà hàng xóm. Lịch tôn giáo được sống chứ không trình diễn: tiếng cầu nguyện chia ngày thành nhịp, các moulid — lễ hội thánh Sufi — đổ đầy ánh đèn và trống vào từng khu phố, còn các lễ Copt chạy theo một lịch riêng song hành. Fuul, quầy nước ép tươi và xe đẩy phố nuôi cả thành phố bằng vài xu.',
    people:
      'Dân Cairo nhanh trí với một câu đùa và hào phóng đến mức nổi tiếng — người mới đến sẽ được cho ăn đến quá no, được bênh trong các cuộc tranh luận, và bị hỏi chuyện mẹ bạn ngay trong buổi gặp đầu tiên. Những câu hỏi về việc lấy vợ gả chồng hay công việc đến sớm và là tình cảm, không phải xâm phạm; bị trêu chọc nghĩa là bạn đã được chấp nhận.',
    costOfLiving:
      'Đợt phá giá đã đặt lại mặt bằng vài năm về trước, nên hàng nhập và mọi thứ tính theo ngoại tệ vẫn nhói, trong khi tất cả những gì nội địa rẻ đến đáng kinh ngạc: đi lại, bánh mì, rau quả và sửa chữa chỉ tốn một phần so với phương Tây, và thuê chung cư giá vừa phải ở ngoài các tháp danh giá. Lạm phát đã hạ nhiệt từ đỉnh, dù cơn trôi vẫn chưa dừng.',
    workday:
      'Chủ nhật đến thứ Năm, nghỉ thứ Sáu–thứ Bảy. Văn phòng Cairo mở cửa quanh 9:00 nhưng hay chạy muộn, và chính chuyến đi làm là một công việc bán thời gian riêng — vượt qua thành phố có thể ngốn ba tiếng từ cửa nhà đến cửa cơ quan. Trưa nghĩa là một bát koshary nhanh, món phố được yêu thích, và việc nhà nước vẫn giữ nhịp cho hàng triệu người.',
    evening:
      'Đêm kéo dài, bữa tối rơi vào khoảng 9:00 hay muộn hơn, và ahwa — quán cà phê truyền thống — là phòng khách của buổi tối: shisha, cờ và trà bạc hà trên vỉa hè. Cả nhà đi dạo dọc corniche sông Nile sau khi tối hẳn, còn trong tháng Ramadan cả thành phố đảo sang sống về đêm sau bữa iftar.',
    upsides: [
      'Tàu điện Cairo đưa bạn xuyên thành phố với giá tiền lặt vặt — tuyến điện ngầm đầu tiên châu Phi và vẫn đông đúc nhất.',
      'Bệnh viện, đại học và trường quốc tế biến Cairo thành một căn cứ tiện ích đầy đủ với mức giá của thế giới đang phát triển.',
      'Các chuyến bay ngắn, rẻ nối Cairo với châu Âu, vùng Vịnh và phần còn lại của châu Phi.',
    ],
    downsides: [
      'Ồn ào giao thông và chất lượng không khí ở Cairo có thể choáng ngợp, còn luật pháp và chuẩn mực xã hội khá bảo thủ.',
      'Đồ điện tử nhập và thực phẩm thương hiệu ngoại mang phần chênh giá đắt bỏ ra sau phá giá.',
      'Thủ tục nhà nước — phép cư trú, gia hạn — chạy bằng hàng chờ, con dấu và sự kiên nhẫn cá nhân.',
    ],
  },
  'The Gambia': {
    tagline:
      'Dải đất nhỏ bên Đại Tây Dương, nơi chợ phiên rộn ràng, âm nhạc vang xa và dòng sông Gambia uốn lượn.',
    realityCheck:
      'Cái nóng, mùa mưa và khả năng tiếp cận y tế khác nhau theo từng địa phương.',
    culture:
      'Cả đất nước là một dòng sông: các làng và ruộng đậu phộng trải dọc hai bờ Gambia, và phần lớn đời sống quốc gia — đánh bắt, chuyên chở, kể chuyện — diễn ra trên hay bên bờ nước. Chiếc kora, đàn hạc-lute 21 dây trong tay các griot truyền thế, vẫn neo giữ lễ đặt tên và đám cưới, còn xã hội đa số Hồi giáo chia sẻ lịch của mình với hàng xóm theo Kitô không một chút rạn nứt.',
    people:
      'Vùng Tây Phi nói tiếng Anh có lối đón khách thoải mái nhất — trêu nhau bằng tiếng Anh là tiêu chuẩn, chào hỏi không vội, và khách lạ nhanh chóng được hòa vào đời sống trong sân chung, nhất là ở vùng nội địa, nơi một gương mặt ngoại quốc đáng được dành một ghế và một câu chuyện dài. Cái mác bờ biển cười là khẩu hiệu du lịch, nhưng tính xã giao bên dưới là thật.',
    costOfLiving:
      'Ngoài dải khách sạn du lịch, mọi thứ rẻ đến bất ngờ: thuê nhà trong sân, cá tươi, trái cây và phương tiện nội địa đều giá nhẹ, và chợ Serrekunda nuôi cả gia đình với rất ít tiền. Khu khách sạn Senegambia định giá cho du khách, hàng tạp hóa nhập khẩu đi qua các cảng Sénégal để tới nơi, nên mỗi khi nguồn cung chững lại, giá bật lên ngay.',
    workday:
      'Thứ Hai đến thứ Sáu, khoảng 8:00–4:00, với các cơ quan ở Banjul và vành đai NGO quanh Serrekunda đặt phần lớn nhịp làm việc. Rời thủ đô, buôn bán theo các lumo — những ngày chợ định kỳ sắp đặt cả tuần cho cả một vùng — và những vòng trà attaya làm chậm mọi buổi chiều.',
    evening:
      'Hoàng hôn trôi về phía bantaba — sân hiên có mái nơi đàn ông quây quần quanh trà attaya, tin tức và tranh luận không vội — trong khi domoda (canh đậu phộng) với cơm là cột trụ của các khoảng sân gia đình. Vành đai Senegambia, các quán nhạc sống ngân cho đến khuya.',
    upsides: [
      'Hành chính, tòa án và giáo dục bằng tiếng Anh với một trong những mức giá thấp nhất Tây Phi.',
      'Hàng trăm loài chim trong một đất nước có thể vượt qua trong một ngày — căn cứ của dân mê chim.',
      'Dòng sông chính là đất nước — thuyền đưa bạn đến các làng chài nổi và vườn quốc gia ven sông trong một cuối tuần.',
    ],
    downsides: [
      'Cái nóng, mùa mưa và khả năng tiếp cận y tế khác nhau theo từng địa phương.',
      'Lưới điện không đáng tin ngoài dải khách sạn, và những cúp điện tự sắp đặt kế hoạch buổi tối của bạn.',
      'Rời ven biển, đường nhựa nhường chỗ cho đất laterite khiến quãng đường trở thành thứ tiền tệ thật.',
    ],
  },
  Ghana: {
    tagline:
      'Sắc màu văn hóa Akan, nghệ thuật đường phố sôi động và những thị trấn ven biển đầy sức sống.',
    realityCheck: 'Nắng, mùa mưa và hạ tầng khác nhau theo từng vùng.',
    culture:
      'Truyền thống Asante vẫn trật tự miền Nam: cung Manhyia ở Kumasi vẫn là một triều đình sống, dệt kente là nghệ thuật của hội nghề, còn đám tang là sự kiện xã giao số một — đồ đỏ đen, kèn đồng, những cuối tuần trọn vẹn để tiễn một cuộc đời cho đúng mực. Nhà thờ đầy người vào Chủ nhật, thánh đường chia sẻ cùng các con phố không căng thẳng, và akwaaba (xin chào) là từ người mới đến nghe trước tiên.',
    people:
      'Sự ấm áp là chuẩn mực của khu vực, nhưng nằm trong một lớp vỏ trang trọng — chào hỏi dài, đưa mọi thứ bằng tay phải, chào người lớn tuổi trước. Văn hóa mời tiệc là thật: đám cưới, outdooring (lễ đặt tên), đám tang đều đón khách, và đến tận nơi quan trọng hơn bạn mang gì.',
    costOfLiving:
      'Đời sống chợ thì rẻ: đồ ăn đường phố, rau quả và may vá giá nhẹ, và một gia đình ăn từ các quán khu phố sống tốt với số tiền vừa phải. Dù vậy, những quận xanh mát của Accra cho thuê theo giá thành phố châu Âu, và đồng cedi trượt dài khiến hàng nhập cùng đồ điện tử liên tục được niêm yết lại.',
    workday:
      'Chính thức 8:00–5:00, thứ Hai đến thứ Sáu, dù buổi sáng bắt đầu sớm — waakye (cơm đậu gói lá) là bữa sáng quyền lực mà người ta xếp hàng ở các gánh trước 8:00. Văn hóa công sở trang trọng và kính trọng, chào hỏi trước việc, và các chop bar bày cơm với nước dùng cho bữa trưa.',
    evening:
      'Chop bar và spot — những quán bia-nướng ngoài trời dưới bóng cây — đầy người khi cái nóng tan, với highlife hay gospel trên loa. Thứ Sáu kéo dài nhất: văn phòng đổ về các quán Osu và các mốc ven đường, còn xe buýt trotro chỉ thưa khách sau những chuyến muộn.',
    upsides: [
      'Luật và ngân hàng nói tiếng Anh cùng một hệ sinh thái chuyên môn nghiêm túc khiến Accra là nơi dễ nhất khu vực cho người đến bằng tiếng Anh.',
      'Người thuộc cộng đồng hải ngoại châu Phi có thể xin quyền cư trú tại đây — một con đường định cư thật mà ít nước nào mở.',
      'Sóng Busua cùng đồi và thác vùng Volta là những chuyến cuối tuần, không phải cuộc thám hiểm.',
    ],
    downsides: [
      'Nắng, mùa mưa và hạ tầng khác nhau theo từng vùng.',
      'Mương thoát nước mở và nước đọng biến phòng chống sốt rét thành kỷ luật thường nhật của mỗi gia đình.',
      'Gia hạn giấy phép cư trú xếp hàng sau bộ máy hành chính chậm, nặng giấy tờ.',
    ],
  },
  Guinea: {
    tagline:
      'Từ bờ Đại Tây Dương đến những miền núi cao, nơi âm nhạc truyền đời hòa cùng nhịp sống cộng đồng.',
    realityCheck:
      'Dịch vụ công thường cần tiếng Pháp; cơ sở hạ tầng chênh lệch đáng kể.',
    culture:
      'Tâm hồn đất nước nằm trong các dàn nhạc: nhà nước hậu độc lập từng nuôi những ban nhạc lớn hòa salsa Cuba vào giai điệu Mande, và dòng dõi Bembeya Jazz đến nay vẫn lấp đầy mùa cưới bằng guitar điện và balafon. Cao nguyên Fouta Djallon — tháp nước của Tây Phi — cho miền nội địa một văn hóa chăn nuôi mát mẻ, xanh tươi, hoàn toàn khác với Conakry oi bức, và các griot vẫn kể lại lịch sử gia đình trong mọi buổi lễ.',
    people:
      'Bề ngoài dè dặt, bên trong lịch sự triệt để — lời chào kéo dài bằng tiếng Pháp hay Pulaar, và vị thế được tôn trọng kể cả khi người ta đi dép xỏ ngón. Khách nước ngoài kiên nhẫn ngồi hết các thủ tục sẽ nhận được lòng trung thành thật; được mời đến một lễ đặt tên hay đám cưới nghĩa là cộng đồng đã quyết bạn thuộc về họ.',
    costOfLiving:
      'Giá ở tầng sàn của khu vực: bữa cơm với nước dùng, trái cây và xe ôm chỉ tốn vài nghìn franc, và thuê nhà Conakry dù tăng vẫn rẻ hơn các quận sang của những thủ đô lân cận. Điểm đau là xăng, điện dự phòng và mọi thứ nhập khẩu qua con đường nổi tiếng xấu của Guinea — phần giá chở hàng là chuyện hiển nhiên.',
    workday:
      'Lịch chuẩn thứ Hai–thứ Sáu, nhưng ngày thật được Conakry định hình bằng thứ giao thông khét tiếng — con đường dài duy nhất của bán đảo nghẹt hai lần mỗi ngày, nên đi làm phải đi sớm và về muộn. Việc nhà nước, các văn phòng khai thác mỏ và buôn bán chợ neo nền kinh tế, còn những chén trà attaya ngắt quãng mọi buổi chiều nơi công sở.',
    evening:
      'Lò nướng ven đường rực lên dọc trục chính của bán đảo khi cái nóng ngừng hành hạ, và loa trong các sân nhà tiếp quản — đây là quê nhà của djembé, tiếng trống sống nhảy ra từ nửa số khu compound. Bia Skol lạnh và gnamakoudji (nước gừng cay) giữ dân quán ngồi đến quá nửa đêm.',
    upsides: [
      'Di sản ban nhạc lớn pha salsa — Bembeya Jazz và các hậu duệ — biến mùa cưới thành định chế nhạc sống.',
      'Fouta Djallon có thác nước, hẻm núi và không khí núi mát mẻ trong tầm một ngày đi xe từ thủ đô.',
      'Nền chi phí thấp bậc nhất Tây Phi cho cuộc sống xây trên hàng hóa và dịch vụ nội địa.',
    ],
    downsides: [
      'Dịch vụ công thường cần tiếng Pháp; cơ sở hạ tầng chênh lệch đáng kể.',
      'Mỗi mùa mưa, nước dìm các khu trũng của bán đảo Conakry, và thoát nước gần như không có.',
      'Điện ngoài các quận khá của thủ đô chập chờn, và tốc độ mạng tụt sau cả khu vực.',
    ],
  },
  'Guinea-Bissau': {
    tagline:
      'Quần đảo Bijagós hoang sơ, những vườn điều trĩu quả và nhịp sống Tây Phi thong dong trong tiếng nhạc.',
    realityCheck:
      'Bất ổn chính trị và hạ tầng tối thiểu; tiếng Bồ Đào Nha và Crioulo thống trị đời sống thường ngày.',
    culture:
      'Một thế giới Luso-châu Phi tự có dáng riêng: những ban công thuộc địa bạc màu ở Bissau, Kriolu trên sóng radio, các nghi lễ trưởng thành vẫn cử hành trên quần đảo Bijagós, và hà mã nước lợ gặm cỏ trong vùng nước nông của quần đảo. Các đám rước Công giáo, thứ Sáu của thánh đường và những đền thờ tín ngưỡng bản địa xếp lớp lên nhau thay vì giành nhau, và tâm trạng quốc gia chảy chậm, giàu nhạc, không vội đến mức thành một triết lý.',
    people:
      'Rất ít người nước ngoài chọn ở lại, nên người mới đến là một tò mò thật sự — sự đón nhận ấm nhưng tự phục vụ, và hàng xóm nhận bạn về nhanh, một phần vì phải có ai đó giải thích mọi thứ vận hành thế nào. Hài hước và kiên nhẫn nặng hơn bằng cấp; sự hiện diện, ở cầu cảng hay lễ rửa tội, là thứ biến người xa lạ thành dân địa phương.',
    costOfLiving:
      'Rẻ gần bằng mức tối đa của đời sống ven biển: cá tươi, gạo và trái cây gần như không tốn gì, và thuê nhà Bissau khiêm tốn kể cả ở các quận khá. Nền kinh tế nhập khẩu mỏng đến mức hàng tốt là khan hiếm chứ không chỉ đắt — dân ở đây tranh thủ chất đồ ở Dakar hay Lisbon khi có dịp.',
    workday:
      'Chạy theo nhịp mùa điều — vụ thu hoạch định hình năm hơn bất kỳ lịch văn phòng nào, và giờ làm ở Bissau uốn quanh cái nóng, máy phát và tình trạng lưới điện quốc gia. Chợ phi chính thức, chứ không phải bộ ngành, là nơi phần lớn công việc thật sự diễn ra.',
    evening:
      'Ghế nhựa được kê ra khi cái nóng tắt — gumbe hay reggae từ loa của ai đó, lò nướng phố khói nghi ngút, bia Rocal lạnh hay rượu mía nếu điện còn giữ. Tháng Hai, carnival biến hàng tuần buổi tối thành một bữa tiệc đường phố dài, tiếng Creole-Bồ Đào Nha rôm rả trên không.',
    upsides: [
      'Quần đảo Bijagós — khu dự trữ sinh quyển UNESCO với đảo, rùa và hà mã nước lợ — chỉ cách bờ một chuyến thuyền ngắn.',
      'Mặt sàn chi phí hiếm nơi nào sánh nổi, kèm hải sản Đại Tây Dương.',
      'Một kết cấu xã hội coi thời gian là tài sản chung — không vội, giàu nhạc và thật sự hay giao tiếp.',
    ],
    downsides: [
      'Bất ổn chính trị và hạ tầng tối thiểu; tiếng Bồ Đào Nha và Crioulo thống trị đời sống thường ngày.',
      'Phà và đường sập vì mưa mùa trong nhiều tuần, cô lập cả những vùng lớn.',
      'Ngân hàng mỏng — máy ATM hiếm và thường hết tiền, còn mọi nhu cầu y tế vượt xa mức cơ bản nghĩa là bay sang Dakar.',
    ],
  },
  Liberia: {
    tagline:
      'Dấu ấn những người hồi hương từ châu Mỹ, bờ biển Đại Tây Dương đầy sóng lướt và những cánh rừng đang hồi sinh.',
    realityCheck:
      'Mùa ướt kéo dài, tiện ích mong manh, và chi phí thành phố tính bằng đô la; hãy kiểm tra tình hình hiện tại trước khi lập kế hoạch.',
    culture:
      'Nền cộng hòa lâu đời nhất châu Phi sống bằng một chuyện khởi nguồn: những người định cư gốc Phi-Mỹ được tự do đã viết hiến pháp theo mô hình Mỹ từ năm 1847, đặt tên thủ đô theo một tổng thống Mỹ, và phóng lá quốc kỳ là họ hàng của cờ Mỹ. Di sản ấy hiện ra trong giọng nói, trong những dàn hợp xướng nhà thờ nắm giữ các ngày Chủ nhật, và hipco — dòng rap bản địa thuật lại Monrovia — trong khi lớp sâu hơn của các hội truyền thống bản địa, văn hóa lúa và kể chuyện vẫn chảy bên dưới tất cả.',
    people:
      'Tiếng Anh ở đây khiến sự đồng điệu đến tức thì — giọng nghiêng về Mỹ, thành ngữ hoàn toàn riêng, và người mới đến thấy mình chìm đắm trong câu chuyện chỉ sau vài phút. Lòng hào phóng nhiệt tình và kỳ vọng hai chiều; được coi như người trong nhà nghĩa là bị trông cậy thật sự.',
    costOfLiving:
      'Ở ngoài thủ đô, giá về mức làng quê: cá, sắn và rau chợ chỉ bằng một phần nhỏ so với hàng nhập. Còn ở Monrovia, nền kinh tế nhập khẩu định giá gần một khu ngoại ô Mỹ hơn là các thủ đô lân cận, và gạo — lương thực quốc gia — phần lớn được đưa đi tàu tới, nên giỏ hàng của bạn theo cước vận tải thế giới hơn là mùa vụ nội địa.',
    workday:
      'Buôn bán bằng tiếng Anh — thành ngữ pha Mỹ đặc trưng của Liberia — theo nhịp thứ Hai–thứ Sáu, 8:00–5:00 đại khái, dù cúp điện và lịch bộ ngành giữ mọi thứ mềm dẻo. Các cook shop do phụ nữ điều hành bày cơm trưa với pepper soup — thứ thật sự nuôi ngày làm.',
    evening:
      'Pepper soup cùng chai Club Beer lạnh ở một ki-ốt ven đường là cách gỡ giờ chuẩn, còn những tối bóng đá nhồi các câu lạc bộ xem chung của khu phố. Cuối tuần kéo Monrovia ra các bãi biển dọc đường ven, và quán bar ngân trên máy phát lâu sau khi lưới điện bỏ cuộc đêm đó.',
    upsides: [
      'Tiếng Anh pha giọng Mỹ san phẳng rào cản ngôn ngữ ngay từ ngày đầu.',
      'Điểm sóng point break ở Robertsport biến đất nước này thành một điểm lướt sóng thật sự, tới nơi bằng con đường gập ghềnh dọc bờ.',
      'Hiến pháp thuở lập quốc cùng các thiết chế kiểu Mỹ cho văn hóa pháp lý những dáng quen thuộc.',
    ],
    downsides: [
      'Mùa ướt kéo dài, tiện ích mong manh, và chi phí thành phố tính bằng đô la; hãy kiểm tra tình hình hiện tại trước khi lập kế hoạch.',
      'Đường nhựa hết nhanh ngoài Monrovia — miền nội địa là chuyện mùa khô và xe bốn bánh chủ động.',
      'Y tế vượt xa phòng khám cơ bản nghĩa là bay ra ngoài, nên bảo hiểm và chuẩn bị là điều không thoái thác.',
    ],
  },
  Libya: {
    tagline:
      'Bờ Địa Trung Hải đầy nắng, biển cát Sahara bất tận và những tàn tích cổ đại còn in dấu thời gian.',
    realityCheck:
      'An ninh và dịch vụ công chênh lệch giữa các vùng; hãy tham khảo hướng dẫn đi lại chính thức hiện hành.',
    culture:
      'Đời sống xã hội quay quanh gia đình trên hết mọi thứ — buổi chiều tối thuộc về sân nhà và những bữa cơm chung đông đủ, lòng hiếu khách được coi như một cuộc thi tài, và các thành phố ven Địa Trung Hải vẫn quay mặt ra biển. Trên đất nước này còn có Leptis Magna, một trong những thành phố La Mã còn nguyên vẹn bậc nhất thế giới, còn các mặt hàng thiết yếu được trợ giá khiến chi phí sinh hoạt thường ngày thấp; nhưng các thiết chế phía trên lại thay đổi theo cục diện chính trị.',
    people:
      'Người nước ngoài hiếm đến mức trở thành một sự kiện — hãy chuẩn bị cho sự tò mò dồn dập, những lời mời vào loại hậu hĩnh, và những câu hỏi về gia đình bạn chỉ vài phút sau khi làm quen. Sự riêng tư được giữ kín trong nội bộ gia đình và rộng mở ở bên ngoài; lòng tin được xây qua người quen chung chứ không phải lời giới thiệu lạnh lùng.',
    costOfLiving:
      'Những đặc thù định giá của một quốc gia dầu mỏ: thực phẩm chủ lực, khí đốt và điện nước được trợ giá xuống gần như bằng không khi nguồn cung ổn định, và tiền thuê nhà ngoài các khu tốt nhất của Tripoli vẫn khiêm tốn. Nhưng lương thấp và nền kinh tế tư nhân mỏng, nên bất cứ thứ gì nhập khẩu hay ở tầm khát vọng đều đắt hơn con số chính thức gợi ý — và tiền mặt, chứ không phải thẻ, mới là thứ vận chuyển nền kinh tế.',
    workday:
      'Rời rạc giống như chính đất nước — các cơ quan ở Tripoli và Benghazi giữ lịch khác nhau, đôi khi khác cả ngày nghỉ cuối tuần. Việc làm nhà nước chiếm ưu thế, tháng Ramadan rút giờ hành chính xuống khoảng 10:00–3:00, và xếp hàng xăng cùng cúp điện vẫn định hình dáng vẻ một buổi sáng làm việc.',
    evening:
      'Sau khi trời tối, dải Gargaresh của Tripoli lên ngôi — sân hiên quán cà phê, trà bạc hà, bóng đá trên màn hình lớn, và kem cùng bọn trẻ. Các sảnh cưới sáng đèn vào cuối tuần, và văn hoá cà phê về đêm kéo dài đến tận tiếng cầu kinh sáng.',
    upsides: [
      'Leptis Magna và Sabratha thuộc hàng những di chỉ La Mã vĩ đại nhất thế giới, với gần như không một du khách nào quanh đó.',
      'Khoảng 1.700 km bờ biển Địa Trung Hải được chia sẻ cho rất ít người.',
      'Điện nước và thực phẩm chủ lực được trợ giá giúp một khoản thu nhập khiêm tốn đi xa hơn gần như bất cứ nơi nào ven biển này.',
    ],
    downsides: [
      'An ninh và dịch vụ công chênh lệch giữa các vùng; hãy tham khảo hướng dẫn đi lại chính thức hiện hành.',
      'Ngân hàng vận hành bằng tiền mặt — hạn mức rút tiền và cơn khát thanh khoản khiến một khoản thanh toán đơn giản cũng thành một công việc vặt.',
      'Hành chính dựa vào giấy tờ, sự kiên nhẫn và quan hệ cá nhân; hãy tính thời gian chờ dài cho bất cứ việc chính thức nào.',
    ],
  },
  Mali: {
    tagline:
      'Dòng Niger bồi đắp những nền văn hóa lâu đời, Timbuktu lưu dấu thời hoàng kim thương mại và âm nhạc ngân vang qua nhiều thế hệ.',
    realityCheck:
      'Rủi ro an ninh nghiêm trọng khắp các vùng miền Bắc và miền Trung; hướng dẫn chính thức khuyến cáo tránh hầu hết các chuyến đi.',
    culture:
      "Di sản âm nhạc ở đây thuộc hàng vĩ đại nhất hành tinh: các gia đình 'jeli' (griot) vẫn dẫn dắt các lễ nghi, hát lại hàng thế kỷ lịch sử Mande, và học trò của họ lấp đầy các phòng thu ở Bamako. Đại thánh đường Djenné — tòa nhà gạch bùn lớn nhất thế giới, do cả thị trấn trát lại mỗi năm — làm điểm tựa cho nền thủ công bogolan và đồ đồng. Tình trạng mất an ninh đã đẩy hơi thở văn hoá của cả nước về thủ đô, nơi cuộc sống vẫn ồn ào, hồ hởi và bướng bỉnh sáng tạo.",
    people:
      'Nghi thức chào hỏi đi kèm nghĩa vụ của nó — hỏi thăm từng thành viên gia đình theo đúng thứ tự là tấm vé vào cửa của mọi cuộc trò chuyện, và những ca sĩ jeli sẽ ghi khắc sự hiện diện của bạn nếu bạn có ý nghĩa với ai đó. Lòng hiếu khách với người xa lạ là giá trị cốt lõi; sự tò mò về người ngoài là chân thành, và câu hỏi đến rất nhanh.',
    costOfLiving:
      'Chi phí chạm đáy của khu vực: bữa ăn, xe ôm, thợ may và người giúp việc nhà nằm gần sàn của bảng giá vùng, và tiền thuê nhà ở Bamako vẫn khiêm tốn ngoài những góc ven sông đẹp nhất. Phần chênh tập trung vào xăng dầu và hàng nhập khẩu, những thứ phải đi qua những con đường dài và bất định từ bờ biển.',
    workday:
      "Thứ Hai mở đầu tuần, nhưng nhịp thật của Bamako được định bởi cái nóng, dòng xe moto-taxi và những vòng trà 'attaya' trải dài cả buổi chiều. Hành chính, thương mại và âm nhạc là những ngành thuê chính, và xung đột ở một số vùng trung tâm, miền Bắc lặng lẽ định hình lại thói quen hằng ngày của nhiều gia đình.",
    evening:
      "Khói nướng và tiếng ghi-ta đánh dấu Bamako sau khi trời tối — các quán 'maquis' ngoài trời bày cá capitaine và xiên nướng trong khi các quán bar ven sông đón ban nhạc sống, một trong những thủ đô âm nhạc vĩ đại của Tây Phi đang làm điều mình giỏi nhất. Các vòng trà khởi động lại sau bữa tối, và con đường ven sông đầy người đi dạo khi cái nóng cuối cùng dứt.",
    upsides: [
      'Truyền thống griot còn sống — kora, ngoni và bài ca ngợi — khiến những lễ nghi bình thường trở nên phi thường.',
      'Đại thánh đường Djenné cùng lễ trát lại toàn thị trấn hằng năm là một nghi thức cộng đồng đang diễn ra, không phải hiện vật bảo tàng.',
      'Một trong những mặt bằng chi phí thấp nhất vùng cho một cuộc sống thường ngày giàu văn hoá.',
    ],
    downsides: [
      'Rủi ro an ninh nghiêm trọng khắp các vùng miền Bắc và miền Trung; hướng dẫn chính thức khuyến cáo tránh hầu hết các chuyến đi.',
      'Các tuyến cung ứng thỉnh thoảng siết chặt — xăng và hàng thiết yếu có thể đột ngột khan hiếm ở Bamako khi đường bị gián đoạn.',
      'Điện trả trước và chập chờn, các hộ gia đình lên kế hoạch quanh cúp điện như một việc đương nhiên.',
    ],
  },
  Mauritania: {
    tagline:
      'Từ biển cát Sahara mênh mông đến những cảng cá bên bờ Đại Tây Dương, qua dấu chân lữ hành còn in trên những thị trấn cổ như Chinguetti.',
    realityCheck:
      'Nắng nóng khắc nghiệt, khoảng cách địa lý khổng lồ, và những lo ngại nhân quyền được ghi nhận khiến việc tham khảo hướng dẫn hiện hành là bắt buộc.',
    culture:
      'Một quốc gia Sahara có mặt hướng ra Đại Tây Dương: các gia đình Moor trong tấm boubou bay bổng, truyền thống du mục chăn thả đang tái tổ chức thành đời sống đô thị, và các quy tắc xã giao — lời chào trang trọng, tiếng Hassaniya giàu chất thơ, quyền của khách là tuyệt đối — được mang từ sa mạc vào các dãy chung cư. Hồi giáo định hình nhịp ngày ở mọi nơi, nước cấm rượu chính thức, và sự hào phóng với khách vẫn là vấn đề danh dự chứ không phải lựa chọn.',
    people:
      'Trang trọng trước, hào phóng thật sau — tiếp khách được xem là một nghĩa vụ có quy tắc riêng, và những người ngoài tôn trọng các phép lịch sự sẽ được đón tiếp hậu hĩnh. Hãy chuẩn bị cho những khoảng lặng dài không mang nghĩa gì, những câu hỏi về gia đình mang nghĩa tất cả, và sự kiên nhẫn như một nghĩa vụ chung.',
    costOfLiving:
      'Giá thấp kiểu sa mạc cho những nhu yếu phẩm: cá Đại Tây Dương, chà là và hàng chợ tốn rất ít, và tiền thuê nhà ở Nouakchott khiêm tốn ngoài dải khu ngoại giao. Cái đắt là khoảng cách — hàng nhập khẩu bò trên những tuyến vận tải sa mạc khổng lồ, và hành trình ấy hiện lên trên nhãn giá.',
    workday:
      'Giờ làm việc uốn quanh sa mạc — khoảng 8:00–4:00 ở Nouakchott, mọi thứ chậm lại trong cái nóng gay gắt buổi chiều. Cuối tuần đã được chính phủ thay đổi bằng sắc lệnh hơn một lần trong ký ức gần đây, nên ngay cả người bản địa cũng phải kiểm tra lại lịch, và nghi thức trà ba ly nhịp nhàng cho từng ngày làm việc.',
    evening:
      'Buổi tối mát mẻ thuộc về hiên nhà và lều: cừu nướng, những ly trà bạc hà ba lần rót không dứt, và những cuộc trò chuyện có thể kéo dài hơn cả cú sập điện của máy phát. Con đường bãi biển của Nouakchott trao cho thủ đô cuộc dạo chơi đêm với các quán cà phê và hơi biển.',
    upsides: [
      'Chuyến tàu chở quặng sắt tới Nouadhibou — một trong những chuyến tàu dài và nặng bậc nhất Trái Đất — là một huyền thoại đang vận hành mà dân địa phương thật sự có thể lên xe.',
      "Vườn quốc gia Banc d'Arguin che chở một bờ biển của các loài chim di cư và những làng chài truyền thống, chỉ một quãng lái ngắn dọc bờ biển.",
      'Một trong những nước thưa người bậc nhất Trái Đất — sự trống trải Sahara kèm một cơn gió biển.',
    ],
    downsides: [
      'Nắng nóng khắc nghiệt, khoảng cách địa lý khổng lồ, và những lo ngại nhân quyền được ghi nhận khiến việc tham khảo hướng dẫn hiện hành là bắt buộc.',
      'Nước cấm rượu chính thức, và đời sống xã giao ngoài vòng gia đình khá mỏng với người mới đến.',
      'Chăm sóc y tế chuyên sâu phải bay đi — Dakar hay Casablanca — nên hãy lập kế hoạch và mua bảo hiểm tương ứng.',
    ],
  },
  Morocco: {
    tagline:
      'Những riad tinh xảo sau cánh cửa cổ, lối mòn quanh dãy Atlas, chợ gia vị ngát hương và chén trà bạc hà ấm nồng.',
    realityCheck:
      'Văn hoá mặc cả dai dẳng ở các chợ du lịch, chuẩn mực pháp lý bảo thủ, và nắng nóng mùa hè đáng kể ở các thành phố nội địa.',
    culture:
      'Nhịp sống trong nhà vẫn gói gọn trong medina: những riad có sân trong, bánh mì nướng trong lò gỗ chung, buổi tắm hơi hammam tuần một lần kiêm luôn giờ xã giao, và couscous thứ Sáu sau kinh cầu nguyện như một phong tục gần như hiến định. Nhạc trance Gnawa chạy dọc bờ biển Đại Tây Dương đến Essaouira, các đoàn phim biến những kasbah ở Ouarzazate thành phim trường, và một nền kinh tế nghệ thuật đang hoạt động thật khiến các thành phố lớn sáng tạo chứ không chỉ đẹp.',
    people:
      'Nhanh miệng đùa hơn nhanh mời — đời sống khu phố tiếp nhận người mới qua một ly cà phê chung trên hiên, và lối chiếu cố kiểu trọng khách nghĩa là bạn được cho ăn trước và hỏi sau. Ở các khu du lịch, sự thân thuộc sắc lên thành mặc cả; ở các khu dân cư, nó thật sự là tình làng nghĩa xóm.',
    costOfLiving:
      'Giá trị đáng kinh ngạc so với chất lượng sống: căn hộ trong medina cho thuê với giá phải chăng, tô harira góc đường và bánh msemen chỉ tốn vài đồng xu, và trục tram-tàu qua Casablanca và Rabat vận hành theo giá địa phương. Phần chênh tập trung vào ô tô và đồ điện tử nhập khẩu, cùng bờ biển giá mùa hè.',
    workday:
      "Tuần làm việc thứ Hai–thứ Sáu kiểu châu Âu, hiếm có trong vùng, với các văn phòng pha trộn giấy tờ kiểu Pháp và chuyện phiếm tiếng Darija. Chiều thứ Sáu tạm dừng để cầu nguyện, giờ hành chính dịch chuyển trong tháng Ramadan, và ly 'nous-nous' (nửa cà phê, nửa sữa) trên hiên là điều không thể thiếu bất kể hạn cuối bao cấp.",
    evening:
      'Khi tan tầm, ai cũng chảy về hiên quán — sinh bơ hạnh nhân ở quán nước ép, trà bạc hà ở góc phố, ngồi thư thả nhìn phố bên dưới. Các gia đình đi dạo sau bữa tối, quán cà phê đầy lại trước nửa đêm, và những đêm hè dài đủ cho một vòng thứ hai của mọi thứ.',
    upsides: [
      'Al Boraq, chuyến tàu cao tốc đầu tiên của châu Phi, nối Tangier với Casablanca trong khoảng hai giờ theo giá địa phương.',
      'Sống trong riad medina — nhà sân trong, sân thượng, lò bánh ngay góc — thuê rẻ hơn một căn studio châu Âu.',
      'Buổi tắm hammam hằng tuần là nghi thức hơi nước và chải sạch kèm tin đồn khu phố, với giá bằng một ly cà phê.',
    ],
    downsides: [
      'Văn hoá mặc cả dai dẳng ở các chợ du lịch, chuẩn mực pháp lý bảo thủ, và nắng nóng mùa hè đáng kể ở các thành phố nội địa.',
      'Giấy tờ cư trú đi theo nhịp của riêng nó; gia hạn thưởng cho những người bắt đầu sớm và những buổi sáng kiên nhẫn.',
      'Tiền mặt vẫn cai quản phần lớn giao dịch hằng ngày, và khả năng quẹt thẻ ngoài thành phố hay chuỗi cửa hàng còn thưa thớt.',
    ],
  },
  Niger: {
    tagline:
      'Từ những đồi cát Sahara đến ốc đảo xanh giữa núi Aïr, qua những miền làng mạc bên dòng Niger.',
    realityCheck:
      'Bất ổn sau đảo chính và các vùng xung đột đang hoạt động; phần lớn hướng dẫn chính thức khuyến cáo không nên đi lại.',
    culture:
      'Hai thế giới chung sống trên dải Sahel: những người chăn thả Wodaabe, với lễ hội ve vãn Gerewol mỗi năm một lần sơn những chàng trai thành con công sau mùa mưa, và các thị trấn nông nghiệp Hausa, Zarma, với thành Zinder cổ kiên cố vẫn giữ nghi lễ cung đình. Vườn quốc gia W bổ sung voi và linh dương cho một vùng đất người ngoài hình dung toàn cát. Việc di chuyển giữa các vùng giờ cần tính toán kỹ — cả địa lý lẫn an ninh đều có tiếng nói.',
    people:
      'Người ngoài hiếm hoi nhận được lòng hiếu khách cấp bậc danh dự — khách đến Sahel là khách mặc nhiên, và phép lịch sự của người Zarma, Hausa ở Niamey mở đầu bằng những lời chào dài, không vội. Trang phục kín đáo và sự trang trọng kiên nhẫn mở ra mọi cánh cửa; sự thiếu kiên nhẫn đóng lại tất cả.',
    costOfLiving:
      'Mọi thứ nằm ở đáy bảng giá: kê, gạo, xoài theo mùa và chuyến xe máy tốn rất ít, và tiền thuê nhà Niamey gần sàn của vùng. Hàng nhập khẩu phải đi rất xa mới đến đây và định giá tương ứng — một giỏ hàng tạp hoá nhập khẩu tầm trung có thể đắt hơn cả tiền thuê nhà.',
    workday:
      'Ngày được xây quanh cái nóng: văn phòng bắt đầu sớm, nghỉ giữa trưa, và thường quay lại một ca muộn mát mẻ hơn ở Niamey. Hành chính và các tổ chức viện trợ neo giữ việc làm chính thức, và xung đột ở một số phần của đất nước khiến nhiều thói quen giữ gần nhà.',
    evening:
      "Chiếu và ghế thấp được bưng ra khi cái nóng dần tan, và các góc phố hoá thành những phòng khách ngoài trời — 'attaya' pha đậm, xiên nướng trên than, tiếng radio bóng đá dưới bầu trời sao. Đêm Niamey là phần thưởng thật của ngày, mát mẻ và xã giao sau những buổi chiều vượt quá 40°C.",
    upsides: [
      'Vườn quốc gia W — voi, linh dương, và thảm savanna Tây Phi kinh điển — nằm trên vai phía nam của đất nước.',
      'Phố cổ Zinder gìn giữ kiến trúc Hausa và một toà cung vua mà rất ít người ngoài được mắt tới.',
      'Gerewol, lễ hội ve vãn của người Wodaabe với sơn, nhảy và hát, là truyền thống còn sống cũ hơn mọi đường biên giới.',
    ],
    downsides: [
      'Bất ổn sau đảo chính và các vùng xung đột đang hoạt động; phần lớn hướng dẫn chính thức khuyến cáo không nên đi lại.',
      'Bụi Harmattan phủ kín bầu trời nhiều tuần mỗi mùa đông, gây kích ứng phổi và treo mọi kế hoạch.',
      'Nền kinh tế chính thức hẹp — viện trợ, nông nghiệp và nhà nước — nên lối đi trong khu vực tư nhân rất ít.',
    ],
  },
  Nigeria: {
    tagline:
      'Xứ sở đa sắc màu, nơi nghệ thuật bùng nở, âm nhạc lan tỏa, ẩm thực đậm đà và những đô thị không ngừng chuyển mình.',
    realityCheck:
      'Điều kiện khác nhau đáng kể giữa các bang và thành phố; hãy xem xét thông tin an ninh và hạ tầng địa phương hiện hành.',
    culture:
      'Quy mô là trạng thái của quốc gia này: một gã khổng lồ trẻ của ba nền văn hoá lớn — Hausa, Yoruba, Igbo — cùng hàng trăm nền văn hoá nhỏ hơn, mỗi nền có ẩm thực, lễ hội và thời trang riêng. Nollywood sản xuất phim với tốc độ ít nước nào sánh được, nhà thờ và thánh đường đều kín chỗ, và Lagos vận hành bằng chí tiến thủ, tiếng cười và đồ ăn đường phố từ quầy amala đến đĩa jollof với lời tuyên bố quốc gia về ngai vàng.',
    people:
      'Thẳng thắn, hài hước, tham vọng — người Nigeria trêu chọc chỉ sau vài phút và coi trò chuyện như một môn thể thao tiếp xúc. Người ngoài biết đáp lại chuyện phiếm sẽ được nhận vào hội nhanh chóng; các mạng lưới gia đình, nhà thờ và hội đồng hương gánh phần xã giao nặng nhất, và một lần giới thiệu mở ra phần còn lại.',
    costOfLiving:
      'Lagos định giá như một siêu đô thị trong khi lương địa phương định giá như bất cứ điều gì khác — khoảng cách ấy là cuộc đàm phán hằng ngày. Đồ ăn đường phố, rau quả chợ và người giúp việc vẫn rẻ, nhưng xăng và đi lại đã leo thang mạnh từ khi thời kỳ trợ giá kết thúc, và các quận đảo của thành phố cho thuê giá như một thủ đô thế giới thực thụ. Ngoài các siêu đô thị, chi phí dịu xuống đáng kể.',
    workday:
      "Ở Lagos, ngày được uốn quanh 'go-slow' — tình trạng kẹt xe khét tiếng của thành phố — với những người đi làm nghiêm túc rời nhà trước 6:00 sáng để vượt cầu, và giờ làm việc (danh nghĩa 8:00–5:00) được xây lại quanh những gì con đường cho phép. Tiếng ù của máy phát đỡ mọi nơi làm việc, và bữa trưa là một chuyến sang buka (quán ăn vỉa hè) cho cơm và nước sốt.",
    evening:
      "Các điểm bán suya làm ăn sung mãn với thịt bò nướng gia vị sau khi trời tối, vườn bia và lounge afrobeats lấp đầy quỹ đạo cuối tuần, và máy phát giữ cả dãy phố sáng đèn khi lưới điện đầu hàng. Ở Lagos, thứ Năm đã cảm giác như thứ Sáu, và 'detty December' biến cuối năm thành một bữa tiệc dài bất tận.",
    upsides: [
      'Hệ sinh thái chuyên môn nói tiếng Anh lớn nhất châu Phi — truyền thông, tài chính, công nghệ, và một ngành giải trí xuất khẩu văn hoá ra khắp thế giới.',
      'Ba nền ẩm thực vùng miền riêng biệt — Hausa, Yoruba, Igbo — khiến bản đồ món ăn trở thành lý do để đi lại trong cùng một đất nước.',
      'Chuyến bay thẳng và mạng lưới kiều bào khổng lồ giữ đất nước nối chặt với London, Mỹ và Dubai.',
    ],
    downsides: [
      'Điều kiện khác nhau đáng kể giữa các bang và thành phố; hãy xem xét thông tin an ninh và hạ tầng địa phương hiện hành.',
      'Chi phí xăng và đi lại định giá lại ngân sách thường xuyên, khi giá xăng sau trợ giá lan vào mọi thứ.',
      'Lagos ngập trong mùa mưa, và hệ thống thoát nước của siêu đô thị chưa từng được xây cho những cơn bão của thế kỷ này.',
    ],
  },
  Senegal: {
    tagline:
      'Bờ biển Đại Tây Dương lộng gió, âm nhạc rộn ràng và tinh thần teranga nồng hậu.',
    realityCheck:
      'Muốn dùng các dịch vụ thì tiếng Pháp quan trọng; nắng nóng và mùa mưa khác nhau theo vùng.',
    culture:
      "Trên thực tế, đây là một nền cộng hoà Sufi: Grand Magal của hội anh em Mouride lấp đầy thánh đô Touba với hàng triệu hành khách mỗi năm, và sự dung hoà tôn giáo dễ dãi là niềm tự hào quốc gia thầm lặng. Tiếng Wolof là ngôn ngữ chung của chợ và của những câu chuyện cười, các gia đình 'géwël' (griot) vẫn hát gia phả trong các lễ nghi, và những phòng thu Dakar đã xuất khẩu nhạc nền của vùng này hàng chục năm.",
    people:
      'Sự hoà nhập là mặc định — lời mời dùng bữa, dự lễ đặt tên, hay vào sân nhà bà ngoại đến trong vòng vài ngày, và tiếng Wolof hài hước thưởng cho bất kỳ ai thử ngôn ngữ này. Lịch sự trang trọng bằng tiếng Pháp mở các cánh cửa; từ chối món ăn đóng lại chúng.',
    costOfLiving:
      'Cá, nông sản và đi lại địa phương rẻ; nhà cửa là trung tâm của ngân sách. Tiền thuê ở trung tâm Dakar cao so với vùng — định giá cho các đại sứ quán và tổ chức quốc tế — trong khi phần còn lại của đất nước dịu hơn rõ rệt, và rượu vang, phô mai, đồ điện tử nhập khẩu trả cước vận chuyển đầy đủ.',
    workday:
      "'Attaya' — trà bạc hà pha trong ba vòng chậm rãi, đắng trước, ngọt sau — nhịp nhàng cho ngày làm việc thứ Hai–thứ Sáu, và 'teranga' (luật hiếu khách) biến mỗi nơi làm việc thành nơi xã giao. Kẹt xe trên corniche Dakar đặt tâm trạng cho chuyến đi làm cả sáng lẫn chiều.",
    evening:
      'Những ghế dài đầy lên ở góc phố sau khi trời tối cho một vòng attaya nữa, bữa tối sân nhà ceebu jën (cơm cá), và bóng đá trên màn hình gần nhất. Các quán cà phê ngoài trời và sân nhà gia đình trao đổi tin tức của ngày, và cuối tuần các club mbalax bốc lửa quá nửa đêm.',
    upsides: [
      'Grand Magal của Touba, một trong những cuộc hành hương thường niên lớn nhất châu Phi, khiến cả đất nước hướng về tâm linh suốt một tuần.',
      'Lịch sử của Île de Gorée và những bãi nước hồng Lac Rose chỉ là những chuyến đi ngắn từ thủ đô.',
      'Một thói quen dân chủ dài lâu và văn hoá báo chí nghiêm túc khiến đời sống công dân dễ đọc hơn thường lệ.',
    ],
    downsides: [
      'Muốn dùng các dịch vụ thì tiếng Pháp quan trọng; nắng nóng và mùa mưa khác nhau theo vùng.',
      'Tiền thuê Dakar định giá như một thủ đô cấp vùng châu Âu trong khi lương địa phương thì không.',
      'Những chuyến giấy tờ hành chính — giấy phép, chứng chỉ, gia hạn — xếp chồng con dấu và sự kiên nhẫn đều nhau.',
    ],
  },
  'Sierra Leone': {
    tagline:
      'Di sản Creole của Freetown, những bãi biển rợp bóng cọ và sức sống nghệ thuật đang trỗi dậy.',
    realityCheck:
      'Gián đoạn mùa mưa, độ tin cậy nguồn điện, và cần tiếng Krio hay tiếng Anh cho đời sống thường ngày trọn vẹn.',
    culture:
      'Freetown neo giữ cả câu chuyện: được thành lập thập niên 1790 làm nhà cho những người nô lệ được giải phóng, tiếng Krio của nó vẫn mang giọng của thời khai sinh, và các nhà thờ cùng thánh đường chia sẻ ngày lễ thánh lẫn góc phố. Văn hoá Krio đặt tông xã giao cho thủ đô, các tỉnh vận hành theo truyền thống Temne và Mende, và âm thanh bubu kèn tre dội qua mọi buổi lễ hội. Những ngọn núi xanh của bán đảo đổ thẳng ra Đại Tây Dương — hiếm thủ đô nào sánh được.',
    people:
      'Sự hóm hỉnh Krio khiến Freetown dễ làm quen — chuyện phiếm liên tục, biệt danh đến nhanh, và người ngoài được gói vào đời sống khu sân chung gần như không nghi thức. Vùng sâu, chào từng người lớn tuổi và nhận chiếc ghế, và ngôi làng là của bạn.',
    costOfLiving:
      'Rẻ đúng nghĩa: nông sản chợ, cá tươi và quầy nướng ven đường tốn rất ít, và tiền thuê Freetown khiêm tốn ngoài các khu biệt thự trên đồi. Đồ điện tử nhập khẩu và xăng mang mức chênh thật, và khu siêu thị nhỏ định giá theo lương của các tổ chức NGO.',
    workday:
      "Nơi làm việc vận hành bằng 'ataya' — trà đậm, nhiều bọt, rót theo vòng, ba ly mỗi lượt — với nhịp thứ Hai–thứ Sáu khởi đầu sớm. Chức nhà nước, NGO và thương mại chợ gánh nền kinh tế, và ngày văn phòng được xây quanh một quãng trưa nghỉ dài dòng hậu hĩnh.",
    evening:
      "Các quán 'poyo' — chòi rượu cọ ghế dài kèm một chiếc radio — là thiết chế buổi tối, và những ngọn đồi bán đảo Freetown giữ rượu tươi không dứt. Quầy nướng ven đường bán canh tiêu và cá, và các quán bar bãi biển Lumley kéo đám đông cuối tuần xuống cát.",
    upsides: [
      'Bãi cát trắng River Number Two, tựa thẳng vào rừng mưa, chỉ cách trung tâm Freetown một giờ lái.',
      'Trung tâm cứu hộ tinh tinh Tacugama tổ chức những chuyến trek vào khu rừng bảo tồn của bán đảo.',
      'Pháo đài thương gia nô lệ Bunce Island, đứng giữa rừng ven sông, là di sản ở dạng nguyên sơ nhất.',
    ],
    downsides: [
      'Gián đoạn mùa mưa, độ tin cậy nguồn điện, và cần tiếng Krio hay tiếng Anh cho đời sống thường ngày trọn vẹn.',
      'Đường nhựa dừng ở bán đảo — đi lại vào các tỉnh là phép tính mùa khô.',
      'Tiền mặt và diesel tổ chức đời sống hằng ngày; thanh toán quẹt thẻ hầu như không tồn tại ngoài vài trung tâm thương mại của Freetown.',
    ],
  },
  Togo: {
    tagline:
      'Phố thị ven biển rộn ràng, những khu chợ đầy sắc màu và cảnh sắc đổi thay từ nam chí bắc.',
    realityCheck:
      'Các dịch vụ công chủ yếu chạy bằng tiếng Pháp; nắng nóng và mùa mưa khác nhau theo vùng.',
    culture:
      "Dải đất mảnh gánh khối văn hoá khổng lồ: trống Ewe và các đền vodun ở phía nam, truyền thống khởi lễ Kabye ở phía bắc, và những tháp nhà Koutammakou — tổ ấm đất kiên cố nằm trong danh sách UNESCO — vắt qua biên giới Benin. Lomé từng đứng đầu thương mại vải hoa in sáp qua những 'nữ hoàng Nana Benz', và di sản ấy vẫn giữ cho thủ đô niềm tự hào về may đo, văn hoá chợ và phong cách.",
    people:
      'Lễ độ của người Ewe chậm rãi và ấm áp — lời chào có ý nghĩa quan trọng, chuyện trò là một nghệ thuật, và người ngoài được đón bằng sự tò mò lịch thiệp. Lời mời đến đám tang, lễ mùa của nhà thờ, hay lễ đặt tên là lời chào đón thật sự, và quy mô gọn của thủ đô khiến việc xuất hiện trở nên dễ dàng.',
    costOfLiving:
      'Rẻ ở đáy và vừa phải ở đỉnh: bữa ăn địa phương, nông sản và taxi vẫn rẻ, và tiền thuê Lomé vẫn hợp lý cho một thủ đô. Đồ điện tử, ô tô và xăng mang mức chênh ven biển thường thấy, và cúp điện bổ sung một dòng dự phòng năng lượng vào nhiều ngân sách gia đình.',
    workday:
      "Lịch tuần kiểu Pháp, thứ Hai đến thứ Sáu, với buổi sáng gánh phần việc thật trước khi chiều ẩm làm mọi thứ chậm lại. Cảng, phosphat và Grand Marché của Lomé thống trị nền kinh tế, và các quán ăn kiểu 'maquis' bày những bữa trưa cơm sốt.",
    evening:
      "Đại lộ 13 Tháng Giêng đầy người đi dạo khi gió biển cuối cùng cập bến, và các 'buvette' ven đường rót bia Flag và rượu cọ dưới dây đèn treo. Những đêm cuối tuần trôi về các quán bar ngoài trời trên đường ven biển, không vội và ồn ào đều nhau.",
    upsides: [
      'Những tháp nhà kiên cố Koutammakou, một cảnh quan sống nằm trong danh sách UNESCO, chỉ là một chuyến đi trong nước.',
      'Đường bãi biển của Lomé và di sản vải in sáp Nana Benz trao cho thủ đô cả phong cách lẫn câu chuyện.',
      'Hình dáng hẹp của đất nước đặt bờ biển, núi và thảo nguyên trong quãng lái một ngày của nhau.',
    ],
    downsides: [
      'Các dịch vụ công chủ yếu chạy bằng tiếng Pháp; nắng nóng và mùa mưa khác nhau theo vùng.',
      'Hành chính đi giấy tờ trước — hãy trọn cả buổi sáng cho những giao dịch đơn giản.',
      'Thị trường việc làm chính thức nhỏ và dồn về Lomé; sự nghiệp ngoài cảng, NGO và nhà nước cần sự khéo léo.',
    ],
  },
  Tunisia: {
    tagline:
      'Bờ Địa Trung Hải ngập nắng, những phố cổ nhuốm màu thời gian và nhịp cà phê thong dong.”',
    realityCheck:
      'Tiếng Ả Rập và tiếng Pháp hữu dụng trong đời sống thường ngày; nắng nóng và áp lực nguồn nước thay đổi theo mùa.',
    culture:
      "Chồng lớp đến mức chóng mặt: Carthage thời Punic dưới những biệt thự La Mã, medina Ả Rập sau những mặt tiền Pháp, và harissa — thứ tương ớt trên mọi bàn ăn — cạnh 'machmoum', những bó hoa nhài người bán luồn qua cửa ô tô trong các buổi tối mùa hè. Những con phố xanh-trắng của Sidi Bou Said và hàng thế kỷ ngõ hẹp của medina Tunis trao cho thủ đô một kết cấu thường ngày hiếm thành phố còn giữ, và couscous cá neo giữ bàn cơm gia đình ngày Chủ Nhật.",
    people:
      'Trực diện kiểu Địa Trung Hải trong khung trang trọng — người Tunisia sửa tiếng Pháp của bạn vui vẻ, tranh luận bóng đá nghiêm túc, và rộng mở cửa nhà một khi lần làm quen đầu đã qua. Những phép lịch sự nhỏ — lời chào, bàn tay phải, lời từ chối đầu tiên lịch sự — là đồng tiền của sự tôn trọng.',
    costOfLiving:
      'Nút giá cao nhất Maghreb, vẫn khiêm tốn theo thước đo châu Âu: chợ địa phương, bữa trưa brik và bánh mì kẹp, và tiền thuê ven biển ngoài mùa cao điểm tháng 7–8 tốn ít, trong khi ô tô, đồ điện tử và thương hiệu nhập khẩu mang thuế quan nặng. Sống ven biển ở đây là một món hời thật ngoài những tuần du lịch.',
    workday:
      "Tuần làm việc chạy thứ Hai–thứ Sáu — cuối tuần thứ Bảy–Chủ Nhật khá lạ chỉ cách Algeria một dải đất — và ngày tách theo mùa: văn phòng mở sớm, nghỉ trưa dài (thường là nguyên khung 12:00–2:00), rồi quay lại buổi chiều mát hơn. Bữa trưa là một 'fricassé' nhanh hay bánh mì kẹp từ quán cà phê góc phố.",
    evening:
      'Espresso trên hiên Đại lộ Habib Bourguiba là điểm dừng đầu tiên của buổi tối — shisha với một số người, bóng đá với số khác — trước khi các gia đình lái dọc corniche ra La Marsa cho kem và gió biển. Những đêm hè kéo dài quá nửa đêm dọc toàn bộ bờ biển.',
    upsides: [
      'Di tích Carthage nằm ngay trong một ngoại ô của Tunis — cổ đại trên tuyến tàu đi làm.',
      'Medina Tunis, nằm trong danh sách UNESCO và vẫn sống động, là đời sống thường ngày chứ không phải khu bảo tàng.',
      'Những bãi cát trắng dài ven Địa Trung Hải vẫn tắm được và vắng người ngoài những tuần du lịch cao điểm.',
    ],
    downsides: [
      'Tiếng Ả Rập và tiếng Pháp hữu dụng trong đời sống thường ngày; nắng nóng và áp lực nguồn nước thay đổi theo mùa.',
      'Dinar là đồng tiền đóng — chuyển tiền về nước có nghĩa là giấy tờ, nên kỷ luật tiền mặt rất quan trọng.',
      'Hành chính vẫn mê con dấu của mình; giấy cư trú, giấy phép và điện nước thưởng cho những buổi sáng kiên nhẫn.',
    ],
  },
};
