import type { UIStrings } from './en';

// Vietnamese UI dictionary, Phase 1 complete: every key translated.
// Key set and order must stay identical to en.ts (enforced by
// scripts/qc-i18n.mjs, since Vite strips types without checking them at
// build time).

export const vi: UIStrings = {
  'layout.title': 'Tui đi đâu: Bản đồ tương tác về lối sống và cơ hội định cư',
  'layout.description':
    'So sánh 200 quốc gia để tìm nơi sống phù hợp với bạn. Khám phá bản đồ thế giới tương tác, làm trắc nghiệm lối sống và tìm hiểu thông tin thực tế về cuộc sống và định cư tại từng điểm đến.',
  'header.brand.title': 'Tui đi đâu',
  'header.brand.subtitle':
    'Khám phá cuộc sống và cơ hội định cư trên khắp thế giới',
  'header.resetZoom': 'Đặt lại mức thu phóng bản đồ',
  'header.searchLabel': 'Tìm quốc gia hoặc điểm đến',
  'header.searchPlaceholder': 'Nhập tên quốc gia...',
  'header.langSwitch': 'Đổi ngôn ngữ',
  'header.countryGuides': 'Hồ sơ các nước',
  'header.blog': 'Blog',
  'header.about': 'Giới thiệu',
  'panel.regionFallback': 'Khu vực',
  'panel.titleFallback': 'Tên quốc gia',
  'panel.taglineFallback': 'Đôi nét về cuộc sống ở đây',
  'panel.closeTitle': 'Đóng bảng thông tin',
  'panel.metricCost': 'Chi phí (1 người)',
  'panel.metricWorkLife': 'Cân bằng công việc và cuộc sống',
  'panel.metricSafety': 'Mức độ an toàn',
  'panel.metricCostBasis':
    'Ước tính cho một người: căn hộ một phòng ngủ khiêm tốn ngoài trung tâm, đồ ăn địa phương, giao thông công cộng.',
  'panel.metricCostNote': 'Ở một mình · 1PN · ăn uống bình dân',
  'quiz.fab': 'Tui hợp ở đâu?',
  'quiz.modalTitle': 'Tui hợp ở đâu?',
  'quiz.modalSubtitle': 'Khám phá nơi sống lý tưởng trong hơn 170 điểm đến',
  'quiz.closeTitle': 'Đóng',
  'quiz.subtitleStage': 'Phần {stage}: {stageName} • Câu {n}/{total}',
  'quiz.skipFilter': 'Bỏ qua tiêu chí này',
  'quiz.prevQuestion': 'Câu hỏi trước',
  'quiz.nextQuestion': 'Câu tiếp theo',
  'quiz.seeResults': 'Xem kết quả',
  'quiz.continueSelections': 'Tiếp tục',
  'quiz.skipPractical': 'Bỏ qua các câu hỏi không bắt buộc',
  'quiz.resultSubtitle': 'Những điểm đến phù hợp với bạn',
  'quiz.emptyFilters':
    'Không tìm thấy điểm đến nào phù hợp với các tiêu chí bạn đã chọn. Hãy làm lại trắc nghiệm và nới lỏng một vài điều kiện loại trừ.',
  'quiz.followTitle': 'Kết quả đã sẵn sàng',
  'quiz.followBody':
    'Follow mình để nhận update khi mình cải thiện website này, cũng như khi mình làm những trang hay ho khác nhé 🫶. Mình sẽ còn update thêm thông tin về du học, học bổng các nước, cơ hội đi làm,... nữa.',
  'quiz.followThreads': 'Follow Threads',
  'quiz.followInstagram': 'Follow Instagram',
  'quiz.scrollDownCue': 'Cuộn xuống để xem kết quả của bạn',
  'quiz.relaxedNoteTitle': 'Kết quả gần đúng nhất',
  'quiz.relaxedNote':
    'Không có điểm đến nào đáp ứng mọi điều kiện bạn muốn, nên mình đã bỏ bớt các yêu cầu sau đây: {items}.',
  'quiz.relaxed.safety': 'An toàn từ 7.5/10 trở lên',
  'quiz.relaxed.transit': 'Sống không cần ô tô',
  'quiz.relaxed.budget': 'Chi phí sống',
  'quiz.relaxed.timezone': 'Múi giờ',
  'quiz.relaxed.continent': 'Châu lục',
  'quiz.matchPercent': 'Mức độ phù hợp: {percent}%',
  'quiz.youShouldLiveIn': 'Có vẻ {name} là nơi dành cho bạn!',
  'quiz.monthlyBudget': 'Chi phí sống (tháng)',
  'quiz.workLife': 'Cân bằng công việc và cuộc sống',
  'quiz.safetyScore': 'Điểm an toàn',
  'quiz.weatherIn': 'Thời tiết điển hình tại {name}',
  'quiz.weatherNote':
    'Khoảng nhiệt độ theo mùa chỉ mang tính ước tính; thời tiết thực tế thay đổi tùy khu vực, độ cao và mùa.',
  'quiz.whyFits': 'Vì sao {name} phù hợp với bạn:',
  'quiz.balancedFallback':
    'Chất lượng sống cân bằng, đáp ứng những ưu tiên của bạn',
  'quiz.fromProfile': 'Thông tin từ hồ sơ {name}:',
  'quiz.profileHighlights': 'Những điểm nổi bật',
  'quiz.realityCheckTitle': 'Điều cần cân nhắc:',
  'quiz.realityCheckFallback':
    'Biết tiếng địa phương và kiên nhẫn khi làm thủ tục giấy tờ sẽ là lợi thế.',
  'quiz.exploreOnMap': 'Đọc thông tin chi tiết về {name}',
  'quiz.runnerUp': 'Lựa chọn thứ hai: {name} ({percent}%)',
  'quiz.wildcard': 'Ứng viên bất ngờ: {name} ({percent}%)',
  'quiz.flaggedTitle':
    'Cũng rất phù hợp, nhưng không đạt một tiêu chí bắt buộc',
  'quiz.safetyFlaggedLine':
    'Không đạt tiêu chuẩn an toàn (Điểm an toàn: {value})',
  'quiz.compareTopTwo': 'So sánh hai lựa chọn hàng đầu',
  'quiz.downloadCard': 'Tải thẻ kết quả trắc nghiệm',
  'quiz.exploreAllMatches': 'Xem tất cả điểm đến phù hợp trên bản đồ',
  'quiz.comparisonTitle': '{a} và {b}',
  'quiz.comparisonFactor': 'Tiêu chí',
  'quiz.rowMonthlyCost': 'Chi phí sinh hoạt',
  'quiz.rowTransit': 'Giao thông công cộng',
  'quiz.rowSundayRhythm': 'Nhịp sống ngày Chủ nhật',
  'quiz.rowTypicalWeather': 'Thời tiết điển hình',
  'quiz.rowHealthcare': 'Dịch vụ y tế',
  'quiz.rowVisaRoute': 'Các diện visa và định cư',
  'quiz.rowTaxProfile': 'Chính sách thuế',
  'quiz.rowTapWater': 'Nước máy',
  'quiz.rowAirQuality': 'Chất lượng không khí',
  'quiz.rowNaturalHazards': 'Rủi ro thiên tai',
  'quiz.rowTradeOff': 'Điểm phải đánh đổi',
  'quiz.rowRealityCheck': 'Điều cần biết trước khi chuyển đến',
  'quiz.comparisonNote':
    'Thông tin chỉ mang tính tham khảo ở cấp quốc gia. Điều kiện xin visa, chính sách thuế, khả năng tiếp cận dịch vụ y tế và các yếu tố môi trường còn tùy thuộc vào hoàn cảnh cá nhân và địa điểm cụ thể. Hãy kiểm tra thông tin mới nhất cho trường hợp của bạn và nơi bạn định đến.',
  'quiz.sourceN': 'Nguồn {n}',
  'quiz.visaResidency': 'Đã có quyền cư trú (không tính điểm)',
  'quiz.visaNotAnswered': 'Chưa trả lời',
  'quiz.visaStatus.available': 'có diện chính thức',
  'quiz.visaStatus.limited': 'có diện bị hạn chế',
  'quiz.visaStatus.unknown': 'chưa được xác nhận trong đợt đối soát này',
  'quiz.shareHeading': 'ĐIỂM ĐẾN PHÙ HỢP VỚI TÔI',
  'quiz.sharePersonaLine': 'Phong cách sống: {persona}',
  'quiz.persona.carFree': 'Người sống ở thành phố không cần ô tô',
  'quiz.persona.streetLife': 'Người thích khám phá nhịp sống đường phố',
  'quiz.persona.globalCitizen': 'Công dân toàn cầu',
  'quiz.jewelleryNote':
    'Bạn đang tìm những món trang sức vintage xinh xắn? Ghé xem',
  'quiz.jewelleryLink': 'Hikaru Kako trên Instagram',
  'quiz.retake': 'Làm lại trắc nghiệm',
  'quiz.randomCountry': 'Thử một quốc gia ngẫu nhiên',
  'reason.budget.lean':
    'Chi phí rất phải chăng (dưới 21 triệu ₫/tháng), sống thoải mái',
  'reason.budget.moderate': 'Chi phí sinh hoạt vừa phải ({cost})',
  'reason.budget.premium': 'Dịch vụ công chất lượng cao, hạ tầng hiện đại',
  'reason.rights.lgbtq': 'Pháp luật bảo vệ và xã hội cởi mở với người LGBTQ+',
  'reason.rights.gender': 'Bảo vệ bình đẳng giới chặt chẽ theo pháp luật',
  'reason.rights.expression': 'Bảo vệ mạnh mẽ cho tự do ngôn luận và báo chí',
  'reason.rights.religious':
    'Tự do đầy đủ theo bất kỳ tôn giáo nào hoặc không theo',
  'reason.rights.racialEthnic':
    'Luật chống phân biệt đối xử mạnh mẽ cho nhóm thiểu số',
  'reason.rights.reproductive':
    'Tiếp cận đầy đủ dịch vụ chăm sóc sức khỏe sinh sản',
  'reason.transit.walkableRail':
    'Giao thông công cộng phát triển, đi bộ thuận tiện',
  'reason.transit.motorbike': 'Xe máy phổ biến, di chuyển linh hoạt',
  'reason.transit.car': 'Đường cao tốc rộng rãi, thuận tiện đi ô tô',
  'reason.convenience.high':
    'Cửa hàng mở cửa 24/7, giao hàng nhanh, dịch vụ giá hợp lý',
  'reason.convenience.diy':
    'Văn hóa tự phục vụ, tôn trọng thời gian nghỉ ngơi của nhân viên',
  'reason.weekend.vibrant': 'Mua sắm, ăn uống và vui chơi nhộn nhịp suốt tuần',
  'reason.weekend.quiet': 'Cuối tuần yên tĩnh, buổi tối thanh bình',
  'reason.climate.tropical':
    'Nắng ấm quanh năm, thích hợp với lối sống ngoài trời',
  'reason.climate.fourSeasons':
    'Bốn mùa rõ rệt, mùa thu se lạnh, mùa đông có tuyết',
  'reason.climate.mildCoastal': 'Khí hậu ven biển ôn hòa, gió biển mát mẻ',
  'reason.religion.secular': 'Xã hội thế tục, ít áp lực tôn giáo',
  'reason.religion.tradition':
    'Truyền thống văn hóa phong phú, nhiều lễ hội, ít ràng buộc tôn giáo',
  'reason.religion.prominent':
    'Đời sống tâm linh sôi động, nhiều cơ sở tôn giáo',
  'reason.openness.cosmopolitan':
    'Xã hội đa văn hóa, tiếng Anh phổ biến, dễ hòa nhập',
  'reason.openness.reserved':
    'Dễ trải nghiệm đời sống bản địa, nhưng ít tiện ích dành cho người nước ngoài',
  'reason.fabric.woven5':
    'Cộng đồng gắn bó, người dân thân thiện và hiếu khách',
  'reason.fabric.woven4': 'Môi trường thân thiện, dễ kết nối với hàng xóm',
  'reason.fabric.balanced3':
    'Cư xử lịch sự, thân thiện vừa phải và tôn trọng riêng tư',
  'reason.fabric.private1': 'Văn hóa coi trọng không gian riêng và sự riêng tư',
  'reason.fabric.private2':
    'Người dân lịch sự, kín đáo, ít hỏi chuyện riêng tư',
  'reason.density.bustling':
    'Đô thị đông đúc, nhộn nhịp, đường phố đầy sức sống',
  'reason.density.spacious':
    'Không gian rộng rãi, ít đông đúc, nhiều cảnh quan yên bình',
  'reason.career.nomadRemote':
    'Có visa dành cho người làm việc từ xa; vẫn cần đáp ứng điều kiện',
  'reason.career.nomadLimited':
    'Có visa làm việc từ xa nhưng điều kiện hạn chế; cần kiểm tra yêu cầu thu nhập và thời gian lưu trú',
  'reason.career.corporate':
    'Trung tâm của các tập đoàn quốc tế, nhiều cơ hội việc làm lương cao',
  'reason.priority.safety':
    'Mức độ an toàn cá nhân hàng đầu thế giới (Điểm an toàn: {value})',
  'reason.priority.foodie':
    'Ẩm thực phong phú, nổi tiếng với nhiều món ăn đặc sắc',
  'reason.priority.wlb':
    'Cân bằng công việc và cuộc sống tốt, thời gian nghỉ ngơi được bảo đảm ({value})',
  'reason.priority.nature':
    'Dễ dàng tiếp cận núi non, bờ biển và vườn quốc gia tuyệt đẹp',
  'reason.priority.warmth': 'Cộng đồng gắn bó, hàng xóm dễ trở thành bạn bè',
  'reason.visa.available':
    'Có diện visa chính thức khớp với hướng đi bạn chọn (vẫn cần đáp ứng điều kiện hồ sơ)',
  'reason.visa.limited':
    'Có diện visa cho hướng đi này nhưng giới hạn đối tượng, chỉ tiêu hoặc điều kiện xét duyệt',
  'reason.visa.passportClosed':
    'Chương trình Working Holiday chưa áp dụng cho hộ chiếu bạn chọn',
  'reason.visa.tooOld':
    'Độ tuổi của bạn vượt mức trần của chương trình Working Holiday tại đây',
  'reason.visa.underAge':
    'Độ tuổi của bạn chưa đủ mức tối thiểu của chương trình Working Holiday',
  'reason.visa.incomeShort':
    'Thu nhập của bạn thấp hơn mức sàn yêu cầu của diện visa làm việc từ xa',
  'reason.visa.closed':
    'Nước này hiện không có diện visa bạn chọn',
  'reason.visa.noPrAccrual':
    'Visa làm việc từ xa không được tính năm lên thường trú (PR); muốn ở lâu dài cần đổi sang diện khác',
  'reason.visa.prClear':
    'Lộ trình lên thường trú (PR) rõ ràng theo mốc năm hoặc hệ thống tính điểm',
  'reason.visa.prSelective':
    'Lộ trình thường trú (PR) xét chọn rất gắt hoặc bị giới hạn chỉ tiêu',
  'reason.visa.noDualCitizenship':
    'Khi nhập tịch bắt buộc phải từ bỏ quốc tịch cũ theo luật sở tại',
  'reason.visa.restrictedDualCitizenship':
    'Chính sách giữ hai quốc tịch hạn chế, chỉ áp dụng cho một vài ngoại lệ hẹp',
  'reason.visa.languageGate':
    'Xin thường trú (PR) hoặc nhập tịch đòi chứng chỉ ngoại ngữ cao hơn mức bạn chọn',
  'reason.visa.spouseOpen':
    'Vợ/chồng đi kèm diện tay nghề thường được cấp quyền đi làm tự do',
  'reason.visa.spouseConditional':
    'Vợ/chồng đi kèm muốn đi làm phải xin giấy phép riêng hoặc đáp ứng điều kiện',
  'reason.visa.spouseClosed':
    'Diện chính thường không cho bảo lãnh người đi kèm hoặc không cho đi làm tại chỗ',
  'evidence.costOfLiving': 'Chi phí sinh hoạt',
  'evidence.eveningRhythm': 'Nhịp sống buổi tối',
  'evidence.people': 'Con người',
  'evidence.workday': 'Nhịp sống ngày thường',
  'tradeoff.similarCost': 'Chi phí tương đương',
  'tradeoff.costTier': '{low} có chi phí thấp hơn, còn {high} đắt hơn',
  'tradeoff.bothTransit': 'Cả hai đều có {transit}',
  'tradeoff.transitPair': '{a}: {transitA}; {b}: {transitB}',

  // Quiz fit panel (dossier card comparing a country against the saved quiz)
  'fit.title': 'Độ phù hợp với bạn',
  'fit.subtitle': '{score}/{max} điểm từ {count} tiêu chí được chấm',
  'fit.conflictsTitle': 'Tiêu chí không phù hợp với bạn',
  'fit.breakdownTitle': 'Chi tiết điểm phù hợp',
  'fit.visaSectionTitle': 'Visa & định cư theo lựa chọn của bạn',
  'fit.visaJumpLink': 'Xem chi tiết các diện visa bên dưới ↓',
  'fit.clear': 'Xóa câu trả lời đã lưu',
  'fit.clearedToast': 'Đã xóa câu trả lời quiz đã lưu.',
  'fit.conflict.continent': 'Nằm ngoài các châu lục bạn chọn.',
  'fit.conflict.timezone': 'Múi giờ không trùng với lựa chọn của bạn.',
  'fit.conflict.budget': 'Vượt mức chi tiêu của bạn.',
  'fit.conflict.transit':
    'Phụ thuộc ô tô, nhưng bạn muốn sống không cần xe hơi.',
  'fit.conflict.safety': 'Điểm an toàn chưa đủ mức bạn yêu cầu.',
  'fit.dim.budget': 'Chi phí sống',
  'fit.dim.rights': 'Quyền xã hội',
  'fit.dim.transit': 'Giao thông công cộng',
  'fit.dim.convenience': 'Tiện nghi hàng ngày',
  'fit.dim.weekend': 'Nhịp cuối tuần',
  'fit.dim.climate': 'Khí hậu',
  'fit.dim.weather': 'Thời tiết',
  'fit.dim.religion': 'Tôn giáo',
  'fit.dim.openness': 'Cởi mở với người nước ngoài',
  'fit.dim.fabric': 'Mức độ gắn kết cộng đồng',
  'fit.dim.density': 'Mật độ và nhịp sống',
  'fit.dim.career': 'Thị trường nghề nghiệp',
  'fit.dim.priority': 'Ưu tiên hàng đầu',
  'fit.dim.baseline': 'Thân thiện với người nước ngoài',
  'fit.dim.visa': 'Diện xin visa',
  'fit.dim.settlement': 'Định cư dài hạn',
  'fit.dim.visaLanguage': 'Thi ngôn ngữ định cư',
  'fit.dim.partnerWork': 'Quyền làm việc của vợ/chồng',
  'fit.dim.studyBudget': 'Ngân sách du học',
  'fit.dim.studyLanguage': 'Ngôn ngữ học tập',
  'fit.dim.studyEntry': 'Vào học từ THPT',
  'fit.dim.studyStay': 'Ở lại sau tốt nghiệp',
  'fit.dim.language': 'Ngôn ngữ',
  'fit.dim.healthcare': 'Dịch vụ y tế',
  'fit.dim.tax': 'Hồ sơ thuế',
  'fit.dim.environment': 'Môi trường',
  'fit.env.flagged': 'Điểm trừ: {items}',
  'fit.climate.actual': 'Khí hậu thực tế: {climate}',
  'fit.visa.missing': 'Chưa rõ thông tin về: {items}',
  'fit.visa.flag.passport': 'Không áp dụng cho quốc tịch của bạn: {items}',
  'fit.visa.flag.age': 'Độ tuổi ngoài giới hạn của chương trình: {items}',
  'fit.visa.flag.income': 'Thu nhập dưới mức sàn của diện visa: {items}',
  'fit.visa.flag.closed': 'Không có diện visa này: {items}',
  'fit.visa.flag.noPrAccrual': 'Không tính năm lên thường trú: {items}',
  'fit.visa.flag.prSelective': 'Thường trú xét chọn gắt hoặc bị giới hạn chỉ tiêu',
  'fit.visa.flag.noDualCitizenship': 'Phải từ bỏ quốc tịch cũ khi nhập tịch',
  'fit.visa.flag.restrictedDualCitizenship': 'Hạn chế giữ hai quốc tịch (chỉ có ngoại lệ hẹp)',
  'fit.visa.flag.languageGate': 'Yêu cầu chứng chỉ ngoại ngữ cao hơn mức bạn chọn',
  'fit.visa.flag.spouseConditional': 'Vợ/chồng đi kèm muốn đi làm phải xin phép riêng hoặc kèm điều kiện',
  'fit.visa.flag.spouseClosed': 'Diện chính không cho bảo lãnh hoặc không cho vợ/chồng đi làm',
  'fit.visa.generalDifficulty': 'mức độ khó xin: {difficulty}',
  'fit.visa.remote': 'Visa làm việc từ xa',
  'fit.visa.mobility': 'Visa du lịch kết hợp làm việc',
  'fit.visa.sponsored': 'Đi làm có công ty bảo lãnh',
  'fit.visa.unsponsored': 'Tự xin visa tìm việc / nhân tài',
  'fit.visa.postgradBridge': 'Học xong ở lại đi làm',
  'fit.visa.vocational': 'Học nghề có lương / tay nghề',
  'fit.visa.workingHoliday': 'Du lịch kết hợp làm việc',
  'fit.visa.labelResidency': 'Quyền cư trú',
  'fit.visa.residencyNote':
    'Bạn đã có sẵn quốc tịch hoặc thẻ cư trú nên không chấm mục xin visa.',
  'fit.visa.route.available': 'Có diện này.',
  'fit.visa.route.availableWithFloor':
    'Có diện này (lương/thu nhập từ ~{amount}/tháng).',
  'fit.visa.route.limited': 'Có, nhưng kén hồ sơ hoặc ít suất.',
  'fit.visa.route.limitedWithFloor':
    'Có, nhưng ít suất hoặc kén hồ sơ (sàn ~{amount}/tháng).',
  'fit.visa.route.postgradAvailable':
    'Cho ở lại tìm việc khoảng {months} tháng sau khi tốt nghiệp.',
  'fit.visa.route.postgradLimited':
    'Có hướng ở lại sau tốt nghiệp (~{months} tháng), kèm điều kiện hạn chế.',
  'fit.visa.route.noPr':
    'Có diện này, nhưng thời gian ở không tính lên thường trú (PR).',
  'fit.visa.route.noPrWithFloor':
    'Có diện này (sàn ~{amount}/tháng), nhưng thời gian ở không tính lên thường trú (PR).',
  'fit.visa.route.incomeShort':
    'Yêu cầu thu nhập từ ~{amount}/tháng, cao hơn mức bạn chọn.',
  'fit.visa.route.whPassportOpen':
    'Áp dụng cho hộ chiếu {passport} (có giới hạn suất và điều kiện hồ sơ).',
  'fit.visa.route.whPassportClosed': 'Chưa áp dụng cho hộ chiếu {passport}.',
  'fit.visa.route.whTooOld':
    'Áp dụng cho hộ chiếu {passport} nhưng giới hạn tối đa {max} tuổi (thấp hơn độ tuổi bạn chọn).',
  'fit.visa.route.whTooYoung':
    'Áp dụng cho hộ chiếu {passport} nhưng yêu cầu từ {min} tuổi trở lên.',
  'fit.visa.route.whLimited':
    'Chỉ áp dụng cho một số quốc tịch đối tác và có giới hạn tuổi.',
  'fit.visa.route.closed': 'Không có diện này.',
  'fit.visa.route.unknown': 'Chưa rõ thông tin.',
  'fit.visa.route.fallbackDifficulty':
    'Chưa có dữ liệu riêng cho diện này (mức độ xin visa chung: {difficulty}).',
  'fit.visa.labelSettlement': 'Định cư lâu dài',
  'fit.visa.settle.closed':
    'Hầu như không có lộ trình lên thường trú (PR) hay nhập tịch cho lao động nước ngoài.',
  'fit.visa.settle.prClearYears':
    'Có lộ trình lên thường trú (PR) rõ ràng sau khoảng {years} năm.',
  'fit.visa.settle.prClearLongYears':
    'Có lộ trình lên thường trú (PR) rõ ràng nhưng thời gian chờ khá lâu (~{years} năm).',
  'fit.visa.settle.prClearFast':
    'Có lộ trình lên thường trú (PR) sau ~{years} năm (diện rút ngắn còn ~{fast} năm).',
  'fit.visa.settle.prClearDirect':
    'Có lộ trình lên thường trú (PR) rõ ràng (tính điểm hoặc theo diện tay nghề).',
  'fit.visa.settle.prSelective':
    'Lộ trình thường trú (PR) xét chọn rất gắt hoặc bị giới hạn chỉ tiêu.',
  'fit.visa.settle.prSelectiveYears':
    'Lên thường trú (PR) mất khoảng {years} năm và xét chọn gắt hoặc giới hạn chỉ tiêu.',
  'fit.visa.settle.prOkButNoDualYears':
    'Có thể lên thường trú (PR) sau ~{years} năm để giữ hộ chiếu cũ, nhưng nếu nhập tịch sẽ phải bỏ quốc tịch cũ.',
  'fit.visa.settle.prOkButNoDualFast':
    'Có thể lên thường trú (PR) sau ~{years} năm (diện nhanh ~{fast} năm) để giữ hộ chiếu cũ, nhưng nếu nhập tịch phải bỏ quốc tịch cũ.',
  'fit.visa.settle.noDual':
    'Khi nhập tịch bắt buộc phải từ bỏ quốc tịch cũ (bạn chọn giữ hai quốc tịch).',
  'fit.visa.settle.noDualYears':
    'Nhập tịch sau ~{years} năm nhưng bắt buộc từ bỏ quốc tịch cũ (bạn chọn giữ hai quốc tịch).',
  'fit.visa.settle.restrictedDual':
    'Chính sách song tịch hạn chế, chỉ có một vài ngoại lệ hẹp.',
  'fit.visa.settle.restrictedDualYears':
    'Nhập tịch sau ~{years} năm nhưng hạn chế giữ hai quốc tịch (chỉ có ngoại lệ hẹp).',
  'fit.visa.settle.selectiveDualAllowedYears':
    'Thường trú xét chọn gắt/có chỉ tiêu; nhập tịch sau ~{years} năm và được giữ hai quốc tịch.',
  'fit.visa.settle.selectiveGeneral':
    'Lộ trình thường trú và nhập tịch xét chọn rất gắt hoặc bị giới hạn chỉ tiêu.',
  'fit.visa.settle.citDualOk':
    'Có lộ trình nhập tịch và cho phép giữ hai quốc tịch.',
  'fit.visa.settle.citDualOkYears':
    'Nhập tịch sau khoảng {years} năm và được phép giữ hai quốc tịch.',
  'fit.visa.settle.citDualLongYears':
    'Được giữ hai quốc tịch nhưng thời gian chờ nhập tịch khá dài (~{years} năm).',
  'fit.visa.settle.citRenounceOk':
    'Có lộ trình nhập tịch (yêu cầu từ bỏ quốc tịch cũ).',
  'fit.visa.settle.citRenounceOkYears':
    'Nhập tịch sau ~{years} năm (phải bỏ quốc tịch cũ, đúng mức bạn chấp nhận).',
  'fit.visa.settle.citRenounceLongYears':
    'Thời gian chờ nhập tịch khá dài (~{years} năm) và phải bỏ quốc tịch cũ.',
  'fit.visa.settle.dualUnknown':
    'Chưa có thông tin xác nhận rõ về quy định giữ hai quốc tịch.',
  'fit.visa.settle.citYearsGeneric':
    'Lộ trình nhập tịch mất khoảng {years} năm cư trú.',
  'fit.visa.settle.unknown':
    'Chưa có thông tin xác nhận về lộ trình định cư dài hạn.',
  'fit.visa.labelLanguage': 'Ngoại ngữ định cư',
  'fit.visa.lang.none':
    'Không bắt buộc nộp chứng chỉ thi tiếng bản địa ở bước xét định cư này.',
  'fit.visa.lang.needBasicForEn':
    'Cần thi tiếng bản địa mức cơ bản ({level}), trong khi bạn chọn chỉ dùng tiếng Anh.',
  'fit.visa.lang.needHighForEn':
    'Đòi hỏi tiếng bản địa mức {level} khi xin định cư, trong khi bạn chọn chỉ dùng tiếng Anh.',
  'fit.visa.lang.fitsBasic':
    'Yêu cầu mức {level}, nằm trong ngưỡng cơ bản (A1–A2) bạn sẵn sàng học.',
  'fit.visa.lang.needHighForBasic':
    'Đòi hỏi tiếng bản địa mức {level}, cao hơn ngưỡng cơ bản (A1–A2) bạn chọn.',
  'fit.visa.lang.fitsIntermediate':
    'Yêu cầu mức {level}, nằm trong ngưỡng B1–B2 bạn sẵn sàng học.',
  'fit.visa.lang.needC1':
    'Đòi hỏi tới mức C1, cao hơn ngưỡng B1–B2 bạn chọn.',
  'fit.visa.labelPartner': 'Vợ/chồng đi cùng',
  'fit.visa.partner.open':
    'Người đi kèm thường được cấp quyền đi làm tự do.',
  'fit.visa.partner.conditional':
    'Người đi kèm muốn đi làm phải xin giấy phép lao động riêng hoặc đáp ứng điều kiện.',
  'fit.visa.partner.closed':
    'Diện chính thường không cho bảo lãnh người đi kèm hoặc không cho đi làm tại chỗ.',
  'fit.priority.safety': 'An toàn (Ưu tiên hàng đầu của bạn)',
  'fit.priority.foodie': 'Ẩm thực (Ưu tiên hàng đầu của bạn)',
  'fit.priority.wlb':
    'Cân bằng công việc – cuộc sống (Ưu tiên hàng đầu của bạn)',
  'fit.priority.nature': 'Gần thiên nhiên (Ưu tiên hàng đầu của bạn)',
  'fit.priority.warmth': 'Cộng đồng gắn kết (Ưu tiên hàng đầu của bạn)',
  'badge.transit.walkableRail': 'Giao thông công cộng, đi bộ thuận tiện',
  'badge.transit.motorbikeActive': 'Xe máy phổ biến, đường phố nhộn nhịp',
  'badge.transit.carDependent': 'Phụ thuộc vào ô tô',
  'badge.transit.default': 'Giao thông đa dạng',
  'badge.convenience.max': 'Tiện ích và giao hàng 24/7',
  'badge.convenience.high': 'Nhiều dịch vụ tiện lợi',
  'badge.convenience.standard': 'Tiện ích thiết yếu đầy đủ',
  'badge.convenience.low': 'Thu nhập cao, thiên về tự phục vụ',
  'badge.rights.tier5': 'Được bảo vệ đầy đủ',
  'badge.rights.tier4': 'Bảo vệ tốt',
  'badge.rights.tier3': 'Một phần, chưa đồng đều',
  'badge.rights.tier2': 'Bị hạn chế nhiều',
  'badge.rights.tier1': 'Bị hạn chế nghiêm trọng',
  'badge.climate.tropical': 'Khí hậu nhiệt đới, nắng ấm',
  'badge.climate.warmSun': 'Khí hậu ấm áp, nhiều nắng',
  'badge.climate.fourSeasons': 'Bốn mùa rõ rệt',
  'badge.climate.coldWinter': 'Mùa đông lạnh giá, dưới 0°C',
  'badge.climate.mildCoastal': 'Khí hậu ven biển ôn hòa',
  'badge.climate.default': 'Khí hậu ôn hòa',
  'badge.weekend.vibrant': 'Nhộn nhịp suốt tuần',
  'badge.weekend.quiet': 'Cuối tuần yên tĩnh',
  'badge.weekend.default': 'Nhịp sống cuối tuần cân bằng',
  'dossier.notSourced': 'Chưa có nguồn xác minh',
  'dossier.scorecardTitle': 'Tổng quan lối sống',
  'dossier.scorecardNote': 'Nhịp sống thực tế',
  'dossier.mobility': 'Giao thông và đi lại',
  'dossier.dailyConvenience': 'Tiện ích hàng ngày',
  'dossier.climateReality': 'Khí hậu',
  'dossier.weekendSunday': 'Nhịp sống cuối tuần',
  'dossier.socialRights': 'Quyền xã hội và an toàn',
  'dossier.rights.lgbtq': 'Quyền LGBTQ+',
  'dossier.rights.gender': 'Bình đẳng giới',
  'dossier.rights.expression': 'Tự do ngôn luận',
  'dossier.rights.religious': 'Tự do tôn giáo',
  'dossier.rights.racialEthnic': 'Bình đẳng chủng tộc & dân tộc',
  'dossier.rights.reproductive': 'Quyền sức khỏe sinh sản',
  'dossier.rightsDisclaimer':
    'Mức phân bậc phản ánh địa vị pháp lý và các chỉ số quyền lớn; không phải tư vấn pháp lý.',
  'dossier.rightsOverall': 'Tổng thể',
  'dossier.practicalTitle': 'Các yếu tố khi định cư',
  'dossier.checked': 'Cập nhật: {date}',
  'dossier.dataNeedsSourcing': 'Dữ liệu cần bổ sung nguồn',
  'dossier.practicalDisclaimer':
    'Thông tin chỉ mang tính tham khảo ở cấp quốc gia. Điều kiện định cư, chi phí, dịch vụ và môi trường có thể khác nhau tùy hoàn cảnh và địa điểm. Hãy kiểm tra thông tin mới nhất cho trường hợp của bạn.',
  'dossier.visaRoutes': 'Các diện visa',
  'dossier.healthcare': 'Dịch vụ y tế',
  'dossier.englishIndependence': 'Khả năng sinh hoạt bằng tiếng Anh',
  'dossier.tapWater': 'Nước máy',
  'dossier.airQuality': 'Chất lượng không khí',
  'dossier.naturalHazards': 'Rủi ro thiên tai',
  'dossier.taxProfile': 'Chính sách thuế',
  'dossier.sourceN': 'Nguồn {n}',
  'dossier.realityCheckTitle': 'Điều cần cân nhắc',
  'dossier.realityCheckFallback':
    'Thủ tục giấy tờ, việc học ngôn ngữ và làm quen với văn hóa địa phương đều cần thời gian và sự kiên nhẫn.',
  'dossier.upsidesTitle': 'Điểm cộng',
  'dossier.downsidesTitle': 'Điểm trừ',
  'dossier.workdayTitle': 'Một ngày thường',
  'dossier.eveningTitle': 'Buổi tối',
  'dossier.cultureTitle': 'Văn hóa',
  'dossier.peopleTitle': 'Con người và đời sống xã hội',
  'dossier.socialFabricLabel': 'Mức độ gắn kết cộng đồng:',
  'dossier.costOfLivingTitle': 'Chi tiết chi phí sinh hoạt',
  'dossier.learnMore': 'Tìm hiểu thêm về {name}',
  'dossier.onWikipedia': '{name} trên Wikipedia',
  'dossier.readFullGuide': 'Đọc cẩm nang đầy đủ về quốc gia này',

  // Visa & Settlement profile card (docs/plan-visa-profiles-and-quiz.md Phase 3)
  'study.cardTitle': 'Du học',
  'study.readBlogCta': 'Đọc bài chi tiết về du học {name}',
  'study.metricCost': 'Tổng chi phí 1 năm',
  'study.metricProof': 'Chứng minh tài chính năm đầu',
  'study.metricWork': 'Làm thêm',
  'study.metricStay': 'Ở lại sau khi học xong',
  'study.perYear': '{range} mỗi năm',
  'study.amount': '{range}',
  'study.hoursPerWeek': 'Tối đa {n} giờ/tuần',
  'study.noWork': 'Không được làm thêm',
  'study.months': '{n} tháng',
  'study.noStay': 'Không có visa ở lại',
  'study.unknown': 'Chưa xác nhận',
  'study.afterGradLink': 'Sau tốt nghiệp: visa và định cư ↓',
  'study.row.entry': 'Vào học từ THPT',
  'study.row.english': 'Chương trình tiếng Anh',
  'study.row.scholarships': 'Học bổng',
  'study.row.vocational': 'Học nghề / có lương',
  'study.entry.direct': 'Vào thẳng',
  'study.entry.prep-year': 'Qua năm dự bị',
  'study.entry.one-year-vn-uni': 'Học 1 năm ĐH ở Việt Nam trước',
  'study.entry.language-bridge': 'Học trường tiếng trước',
  'study.entry.mixed': 'Tùy trường',
  'study.entry.unknown': 'Chưa rõ',
  'study.english.wide': 'Nhiều lựa chọn',
  'study.english.limited': 'Ít lựa chọn',
  'study.english.rare': 'Rất ít',
  'study.english.unknown': 'Chưa rõ',
  'study.scholarship.available': 'Có',
  'study.scholarship.competitive': 'Cạnh tranh cao',
  'study.scholarship.limited': 'Rất ít suất',
  'study.scholarship.unknown': 'Chưa rõ',
  'study.vocational.available': 'Có',
  'study.vocational.limited': 'Hạn chế',
  'study.vocational.closed': 'Không mở',
  'study.vocational.unknown': 'Chưa rõ',

  'visa.cardTitle': 'Visa và định cư',
  'visa.readBlogCta': 'Đọc bài chi tiết về visa {name}',
  'visa.route.sponsored': 'Đi làm có công ty bảo lãnh',
  'visa.route.unsponsored': 'Tự xin visa tìm việc / nhân tài',
  'visa.route.remote': 'Làm việc từ xa',
  'visa.route.postgradBridge': 'Học xong ở lại đi làm',
  'visa.route.vocational': 'Học nghề có lương / tay nghề',
  'visa.route.workingHoliday': 'Du lịch kết hợp làm việc',
  'visa.status.available': 'Có',
  'visa.status.limited': 'Có (hạn chế)',
  'visa.status.closed': 'Không có',
  'visa.status.unknown': 'Chưa rõ',
  'visa.metricPr': 'Thường trú nhân',
  'visa.metricCitizenship': 'Nhập tịch',
  'visa.metricDual': 'Giữ hai quốc tịch',
  'visa.metricLanguageSpouse': 'Ngoại ngữ và vợ/chồng',
  'visa.years': '{n} năm',
  'visa.fastTrack': 'nhanh {n} năm',
  'visa.prSelective': 'Xét chọn gắt / có chỉ tiêu',
  'visa.prClosed': 'Không có lộ trình',
  'visa.prUnknown': 'Chưa có thông tin',
  'visa.dual.allowed': 'Được giữ hộ chiếu cũ',
  'visa.dual.restricted': 'Hạn chế, ít ngoại lệ',
  'visa.dual.not-allowed': 'Phải bỏ hộ chiếu cũ',
  'visa.dual.unknown': 'Chưa rõ',
  'visa.langNone': 'Không cần thi',
  'visa.spouse.open': 'Vợ/chồng được đi làm tự do',
  'visa.spouse.conditional': 'Vợ/chồng đi làm có điều kiện',
  'visa.spouse.no-work-or-no-dependents': 'Không bảo lãnh / không được làm',
  'visa.spouse.unknown': 'Chưa rõ quyền đi làm vợ/chồng',
  'visa.apostille.accepted': 'Dùng được tem Apostille',
  'visa.apostille.objected': 'Không nhận Apostille từ VN',
  'visa.apostille.non-member': 'Phải hợp pháp hóa lãnh sự',

  'search.noResults': 'Không tìm thấy quốc gia phù hợp',
  'map.loading': 'Đang tải bản đồ thế giới...',
  'map.loadError': 'Không thể tải bản đồ. Vui lòng kiểm tra kết nối mạng.',
  'map.legendAriaLabel': 'Chú giải bản đồ kết quả',
  'map.legendTitle': 'Mức độ phù hợp với bạn',
  'map.legendTop5': '5 quốc gia phù hợp nhất',
  'map.legend80': 'Phù hợp trên 80%',
  'map.legendNeutral': 'Trung lập / Đã lọc',
  'map.tooltipFallback': 'Tên quốc gia',
  'app.unknownTerritory': 'Vùng lãnh thổ chưa xác định',
  'app.toast.zooming': 'Đang phóng to {name}...',
  'app.toast.showingProfile': 'Đang hiển thị hồ sơ {name}',
  'author.activeProjectTitle': 'Dự án hiện tại',
  'author.byPrefix': 'Tác giả:',
  'author.viewProfileTitle': 'Xem trang tác giả',
  'author.website': 'Trang web',
  'author.websiteTitle': 'Truy cập website cá nhân (nghihua.io.vn)',
  'author.contact': 'Liên hệ',
  'author.emailTitle': 'Gửi email (huanhatgianghi@gmail.com)',
  'author.modalTitle': 'Về tác giả',
  'author.modalSubtitle': 'Thông tin tác giả và dự án',
  'author.closeTitle': 'Đóng',
  'author.close': 'Đóng',
  'author.emailLabel': 'Email',
  'author.copyEmailTitle': 'Sao chép email',
  'author.copy': 'Sao chép',
  'author.openMailTitle': 'Mở ứng dụng email',
  'author.feedbackHeading': 'Có góp ý hoặc đề xuất?',
  'author.feedbackBody':
    'Bạn có thể đề xuất điểm đến mới, cập nhật dữ liệu chi phí sinh hoạt hoặc chia sẻ trải nghiệm định cư của mình. Mọi góp ý đều được chào đón!',
  'author.copiedToast': 'Đã sao chép email!',
  'author.emailFallbackToast': 'Email: {email}',
  'toast.default': 'Thông báo',

  // Country guide pages (docs/seo-plan.md Phase 1)
  'guide.docTitle':
    'Sống ở {name}: chi phí, cân bằng công việc & ưu nhược điểm thẳng thắn | Tui đi đâu',
  'guide.backToMap': 'Bản đồ tương tác',
  'guide.allCountries': 'Tất cả các nước',
  'guide.indexTitle': 'Hồ sơ các nước',
  'guide.indexSubtitle':
    'Tổng hợp nhanh chi phí sống, nhịp sinh hoạt cùng điểm cộng và điểm trừ của {count} nước để bạn tiện tra cứu.',
  'guide.climateTitle': 'Khí hậu',
  'guide.neighbors': 'Các quốc gia khác tại {region}',
  'guide.exploreOnMap': 'Khám phá {name} trên bản đồ tương tác',
  'guide.ctaBody':
    'So sánh {name} với mọi điểm đến khác trên bản đồ, hoặc làm bài trắc nghiệm để xem nơi này hợp với lối sống của bạn đến đâu.',
  'guide.faqTitle': 'Câu hỏi thường gặp',
  'guide.faqCostQ': 'Sống ở {name} mỗi tháng tốn bao nhiêu?',
  'guide.faqCostA':
    'Chi phí sống cho một người ở {name} ước tính khoảng {cost} mỗi tháng.',
  'guide.faqSafetyQ':
    '{name} có an toàn cho người nước ngoài và người sống một mình không?',
  'guide.faqSafetyA':
    'Trên thang an toàn 10 điểm của trang, {name} đạt {safety}.',
  'guide.faqWlbQ': 'Cân bằng công việc – cuộc sống ở {name} thế nào?',
  'guide.faqWlbA': '{name} đạt {wlb}/10 về cân bằng công việc – cuộc sống.',
  'guide.faqVisaQ': 'Các hướng visa và định cư chính ở {name} là gì?',

  // Blog (docs/seo-plan.md Phase 2)
  'blog.indexTitle': 'Blog',
  'blog.indexSubtitle':
    'Tổng hợp ngắn gọn về visa định cư và mấy khái niệm hay gặp cho người trẻ tính chuyện ra nước ngoài.',
  'blog.backToBlog': 'Tất cả bài viết',
  'blog.published': 'Đăng ngày {date}',
  'blog.pageTitle': 'Blog | Trang {page}',
  'blog.paginationLabel': 'Phân trang blog',
  'blog.prevPage': 'Trước',
  'blog.nextPage': 'Sau',
  'blog.pageOf': 'Trang {current} / {total}',
  'blog.searchLabel': 'Tìm kiếm bài viết',
  'blog.searchPlaceholder': 'Tìm theo quốc gia, visa hoặc chủ đề…',
  'blog.searchClear': 'Xóa tìm kiếm',
  'blog.searchNoResults': 'Không tìm thấy bài viết nào khớp với “{query}”.',
  'blog.countryCardTitle': 'Hồ sơ sống tại {name}',
  'blog.countryCardBody': 'Xem chi phí sinh hoạt, độ an toàn, cân bằng công việc, khí hậu và mức độ hợp với quiz của bạn.',
  'blog.countryCardGuideCta': 'Xem hồ sơ {name}',
  'blog.countryCardMapCta': 'Mở trên bản đồ',
  'blog.searchResultCountOne': '1 bài viết phù hợp',
  'blog.searchResultCount': '{count} bài viết phù hợp',
  'blog.searchError': 'Không tải được dữ liệu tìm kiếm. Vui lòng thử lại.',

  // About page (docs/seo-plan.md Phase 2)
  'about.docTitle': 'Giới thiệu | Tui đi đâu',
  'about.title': 'Giới thiệu',
  'about.subtitle':
    'Trang bản đồ và ghi chép thực tế về 200 quốc gia cho những ai đang tính chuyện đi học, đi làm hoặc sống ở nước ngoài.',
  'about.projectTitle': 'Tui đi đâu là gì',
  'about.projectBody':
    'Tui đi đâu gom bản đồ thế giới, bài trắc nghiệm lối sống, hồ sơ 200 quốc gia và loạt bài viết về visa vào cùng một chỗ. Mục tiêu đơn giản thôi: giúp bạn có cái nhìn rõ ràng và thực tế trước khi bỏ thời gian, tiền bạc để chọn một đất nước mới.',
  'about.methodTitle': 'Thông tin được tổng hợp từ đâu',
  'about.methodBody':
    'Chi phí sinh hoạt là mức sống tiết kiệm cho một người mỗi tháng. Điểm an toàn và cân bằng công việc là thang tham khảo do trang tự đặt ra, không phải bảng xếp hạng chính thức. Các mục như tiếng Anh, không khí, thiên tai, nước máy và điều kiện visa đều tra từ nguồn công khai như EF EPI, IQAir, ThinkHazard, CDC và trang của cơ quan di trú từng nước. Chỗ nào chưa kiểm chứng được thì trang ghi thẳng là chưa rõ chứ không đoán.',
  'about.authorTitle': 'Người làm trang',
  'about.authorBio':
    'Nghi Hua làm và cập nhật Tui đi đâu, từ bản đồ, bài trắc nghiệm cho tới các bài tổng hợp visa.',
  'about.contactTitle': 'Liên hệ',
  'home.docTitle': 'Tui đi đâu | Bản đồ sống, quiz và ghi chú visa',
  'home.docDescription':
    'Làm quiz tìm nước hợp lối sống trong 2 phút, khám phá bản đồ 200 quốc gia và so sánh chi phí sống, khí hậu, an toàn cùng thông tin visa thực tế.',
  'home.navLabel': 'Điều hướng chính',
  'home.navQuizCta': 'Làm quiz',
  'home.navMap': 'Bản đồ',
  'home.heroTitle': 'Muốn ra nước ngoài nhưng chưa biết chọn nước nào?',
  'home.heroBody':
    'Mình gom lại bài quiz lọc nhanh, bản đồ 200 nước và các bài visa ngắn gọn để bạn dễ hình dung trước khi đi.',
  'home.heroQuizCta': 'Làm quiz (tầm 2 phút)',
  'home.heroMapCta': 'Mở bản đồ',
  'home.quizShortcutNote':
    'Chỉ vào để làm quiz? Bấm nút trên để vào thẳng, không cần tài khoản.',
  'home.previewLabel': 'Xem thử một hồ sơ',
  'home.previewRealityCheck': 'Lưu ý thực tế',
  'home.previewReadGuide': 'Xem chi tiết về {name}',
  'home.previewOpenMap': 'Mở trên bản đồ',
  'home.pathsTitle': 'Trên trang có 3 phần',
  'home.pathQuizTitle': '1. Bài quiz',
  'home.pathQuizBody':
    'Chọn chi phí, khí hậu, độ an toàn, visa rồi xem các nước hợp nhất.',
  'home.pathQuizAction': 'Làm quiz',
  'home.pathMapTitle': '2. Bản đồ tương tác',
  'home.pathMapBody':
    'Bấm vào từng nước để xem chi phí một người, thời tiết và lưu ý thực tế.',
  'home.pathMapAction': 'Xem bản đồ',
  'home.pathGuidesTitle': '3. Hồ sơ từng nước',
  'home.pathGuidesBody': '{count} trang riêng ghi rõ điểm cộng và điểm trừ.',
  'home.pathGuidesAction': 'Xem danh sách',
  'home.honestTitle': 'Số liệu lấy từ đâu?',
  'home.honestBody':
    'Chi phí là mức tiết kiệm cho một người mỗi tháng. Các mục tiếng Anh, không khí, thiên tai, nước máy và visa tra từ nguồn công khai (EF EPI, IQAir, ThinkHazard, CDC, trang di trú). Chưa kiểm chứng được thì ghi rõ là chưa rõ.',
  'home.featuredTitle': 'Ba nước thường được xem',
  'home.featuredAll': 'Xem đủ {count} nước',
  'home.blogTitle': 'Bài viết mới',
  'home.blogAll': 'Xem tất cả',
  'home.closingTitle': 'Tóm gọn cho ai lười đọc',
  'home.closingBody':
    'Chưa rõ đi đâu thì làm quiz tầm 2 phút trước. Đã nhắm sẵn vài nước thì mở bản đồ so sánh chi phí và điểm trừ.',
  'home.closingQuizCta': 'Làm quiz',
  'home.closingMapCta': 'Mở bản đồ',
  'home.footerHome': 'Trang chủ',
  'home.footerPrivacy': 'Chính sách bảo mật',
  'home.footerTerms': 'Điều khoản sử dụng',
};
