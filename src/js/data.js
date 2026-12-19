/* 북유럽 겨울여행 데이터 — 콘텐츠 단일 출처 (TECH_SPEC §3)
 * 가격은 2025~2026년 기준 추정치. 예약 전 반드시 재확인. */
window.TRIP = {
  meta: {
    title: '북유럽 겨울여행',
    period: '2027.01.29(금) – 02.13(토)',
    people: 3,
    route: ['인천', '헬싱키', '로바니에미', '스톡홀름', '코펜하겐', '인천'],
    note: '가격·운영시간은 2025~26년 기준 추정치입니다. 예약 직전 공식 사이트에서 다시 확인하세요.'
  },

  /* ---------- 장소 ---------- */
  places: {
    icn:        { name: '인천국제공항', local: 'ICN', lat: 37.4602, lng: 126.4407, kind: 'airport', info: '핀에어 헬싱키행 탑승. 출발 3시간 전 도착 권장.' },
    hel:        { name: '헬싱키 반타 공항', local: 'Helsinki-Vantaa (HEL)', lat: 60.3172, lng: 24.9633, kind: 'airport', info: '시내까지 기차 I/P선 약 30분, HSL ABC존 티켓(약 €4).' },
    helCentral: { name: '헬싱키 중앙역', local: 'Helsingin päärautatieasema', lat: 60.1719, lng: 24.9414, kind: 'station', info: '시벨리우스풍 아르누보 역사. 산타클로스 익스프레스 출발역.' },
    senate:     { name: '원로원 광장 · 헬싱키 대성당', local: 'Senaatintori / Tuomiokirkko', lat: 60.1700, lng: 24.9522, kind: 'sight', info: '헬싱키의 상징. 대성당 내부 무료(운영시간 확인). 광장 옆 핀란드 전통 요리집(Savotta 등).' },
    uspenski:   { name: '우스펜스키 대성당', local: 'Uspenskin katedraali', lat: 60.1684, lng: 24.9600, kind: 'sight', info: '서유럽 최대 정교회 성당. 붉은 벽돌과 금빛 돔.' },
    market:     { name: '마켓 광장 · 올드 마켓홀', local: 'Kauppatori / Vanha kauppahalli', lat: 60.1672, lng: 24.9528, kind: 'food', info: '연어 수프(로히케이토)와 순록 요리 맛보기. 마켓홀은 일요일 휴무 가능.' },
    esplanadi:  { name: '에스플라나디 공원 · 디자인 디스트릭트', local: 'Esplanadi / Design District', lat: 60.1675, lng: 24.9460, kind: 'sight', info: '마리메꼬·이딸라·아르텍 매장, 카페 에스플라나드의 대형 시나몬롤.' },
    temppeli:   { name: '암석 교회', local: 'Temppeliaukion kirkko', lat: 60.1730, lng: 24.9250, kind: 'sight', info: '바위를 깎아 만든 교회. 입장료 약 €5, 예배 시간 입장 제한.' },
    oodi:       { name: '오디 중앙도서관', local: 'Oodi', lat: 60.1738, lng: 24.9381, kind: 'sight', info: '무료. 3층 "책의 천국"에서 의회당 전망. 화장실·휴식 장소로도 좋음.' },
    kamppi:     { name: '캄피 침묵의 예배당', local: 'Kampin kappeli', lat: 60.1694, lng: 24.9361, kind: 'sight', info: '나무로 만든 원형 예배당. 무료, 조용히 관람.' },
    loyly:      { name: '로일리 사우나', local: 'Löyly', lat: 60.1520, lng: 24.9365, kind: 'activity', info: '바다 옆 디자인 사우나. 2시간 약 €25, 온라인 예약 필수. 겨울 바다 입수 체험 가능. 수영복 지참.' },
    suomenlinna:{ name: '수오멘린나 요새', local: 'Suomenlinna', lat: 60.1454, lng: 24.9881, kind: 'sight', info: '유네스코 세계유산 해상 요새. 마켓 광장에서 HSL 페리 15분(대중교통 티켓 사용).' },
    sibelius:   { name: '시벨리우스 기념비', local: 'Sibelius-monumentti', lat: 60.1820, lng: 24.9131, kind: 'sight', info: '파이프오르간 모양의 강철 조형물. 무료, 24시간. 시내에서 버스/트램 약 15분.' },
    regatta:    { name: '카페 레가타', local: 'Café Regatta', lat: 60.1835, lng: 24.9100, kind: 'food', info: '바닷가 빨간 오두막 카페. 모닥불 옆에서 시나몬롤 + 커피. 현금보다 카드, 줄 설 수 있음.' },
    hakaniemi:  { name: '하카니에미 마켓홀', local: 'Hakaniemen kauppahalli', lat: 60.1793, lng: 24.9510, kind: 'food', info: '현지인 시장. 연어 수프·카렐리안 파이. 2층 핀란드 수공예품(일요일 휴무).' },
    allas:      { name: '알라스 씨 풀', local: 'Allas Sea Pool', lat: 60.1676, lng: 24.9566, kind: 'activity', info: '항구 한가운데 온수 야외 수영장 + 사우나 + 바닷물 풀. 약 €18~20. 카페만 이용해도 전망 좋음.' },

    rovStation: { name: '로바니에미 역', local: 'Rovaniemi', lat: 66.4987, lng: 25.7120, kind: 'station', info: '야간열차 도착. 시내 중심까지 도보 15분/택시 5분.' },
    santaVillage:{ name: '산타클로스 마을', local: 'Santa Claus Village', lat: 66.5436, lng: 25.8473, kind: 'sight', info: '북극선(Arctic Circle) 위의 마을. 입장 무료. 산타 오피스 방문 무료(사진 구매 약 €40~), 산타 중앙우체국에서 엽서 발송(크리스마스 소인 예약 가능). 시내에서 8번 버스 약 20분.' },
    arktikum:   { name: '아크티쿰 과학관', local: 'Arktikum', lat: 66.5098, lng: 25.7320, kind: 'sight', info: '북극권 자연·사미 문화·오로라 원리 전시. 입장 약 €20.' },
    rovCenter:  { name: '로바니에미 시내', local: 'Lordi Square', lat: 66.5028, lng: 25.7285, kind: 'food', info: '순록 스테이크·연어 요리 레스토랑, 마트(K-Citymarket, Prisma)에서 장보기.' },
    huskyFarm:  { name: '허스키·순록 농장 (투어 픽업)', local: 'Rovaniemi 근교', lat: 66.5650, lng: 25.9100, kind: 'activity', info: '투어사 호텔 픽업. 방한복·장화 대여 포함되는 상품이 일반적. 위치는 투어사마다 다름(대략 위치).' },
    rovSnow:    { name: '스노모빌·얼음낚시 (케미강)', local: 'Kemijoki / Ounasjoki', lat: 66.5300, lng: 25.7900, kind: 'activity', info: '얼어붙은 강과 숲길을 달리는 스노모빌 사파리 + 강 위 얼음낚시 콤보 투어가 많음. 호텔 픽업, 방한복 포함(대략 위치).' },
    ounasvaara: { name: '오우나스바라 언덕', local: 'Ounasvaara', lat: 66.4960, lng: 25.7710, kind: 'activity', info: '시내 동쪽 스키 언덕. 정상에서 극야 일몰, 눈썰매(토보건)·스노슈잉. 시내에서 택시 10분.' },
    rovAurora:  { name: '오로라 헌팅 포인트 (로바니에미 근교)', local: 'Aurora hunting', lat: 66.6200, lng: 25.6000, kind: 'aurora', info: '가이드가 구름 없는 곳을 찾아 이동(버스 체이싱). 21시~01시 전후. 위치는 당일 날씨에 따라 다름.' },
    rovAirport: { name: '로바니에미 공항', local: 'Rovaniemi (RVN)', lat: 66.5648, lng: 25.8304, kind: 'airport', info: '시내에서 공항버스/택시 약 15분. 산타클로스 마을 바로 옆.' },

    arn:        { name: '스톡홀름 아를란다 공항', local: 'Stockholm Arlanda (ARN)', lat: 59.6498, lng: 17.9238, kind: 'airport', info: '아를란다 익스프레스로 중앙역까지 18분(2~4인 동행 할인 있음). 통근열차(SL+공항 통과료)가 더 저렴.' },
    stoCentral: { name: '스톡홀름 중앙역', local: 'Stockholm Centralstation (T-Centralen)', lat: 59.3303, lng: 18.0586, kind: 'station', info: '공항열차·SJ 코펜하겐행 고속열차 출발역. 지하철 3개 노선 환승역.' },
    gamlaStan:  { name: '감라스탄 · 스토르토리에트 광장', local: 'Gamla stan / Stortorget', lat: 59.3251, lng: 18.0711, kind: 'sight', info: '13세기부터 이어진 구시가. 알록달록한 광장 건물, 가장 좁은 골목(Mårten Trotzigs gränd).' },
    royalPalace:{ name: '스톡홀름 왕궁', local: 'Kungliga slottet', lat: 59.3268, lng: 18.0717, kind: 'sight', info: '600개 넘는 방의 바로크 왕궁. 입장 약 SEK 200. 근위병 교대식은 겨울엔 수·토 12:15, 일 13:15 전후(일정 확인).', check: true },
    nobel:      { name: '노벨상 박물관', local: 'Nobelprismuseet', lat: 59.3249, lng: 18.0704, kind: 'sight', info: '노벨상 역사와 수상자 이야기. 입장 약 SEK 140. 카페에서 노벨 만찬 아이스크림 맛보기.' },
    cityHall:   { name: '스톡홀름 시청사', local: 'Stadshuset', lat: 59.3275, lng: 18.0543, kind: 'sight', info: '노벨상 만찬이 열리는 블루홀, 1,800만 개 금박 모자이크의 골든홀. 가이드 투어로만 입장(약 SEK 150, 회차 확인).', check: true },
    vasa:       { name: '바사 박물관', local: 'Vasamuseet', lat: 59.3280, lng: 18.0914, kind: 'sight', info: '1628년 처녀항해에서 침몰한 군함을 95% 원형 그대로 인양. 스톡홀름 필수 코스. 입장 약 SEK 220.' },
    abba:       { name: 'ABBA 박물관', local: 'ABBA The Museum', lat: 59.3249, lng: 18.0963, kind: 'activity', info: '노래방 부스에서 ABBA 노래 부르기, 홀로그램 무대에서 "5번째 멤버" 되기. 입장 약 SEK 300, 온라인 예매.' },
    skansen:    { name: '스칸센 야외 박물관', local: 'Skansen', lat: 59.3266, lng: 18.1036, kind: 'sight', info: '세계 최초 야외 박물관. 옛 스웨덴 마을 + 북유럽 동물(무스·순록·곰). 겨울 입장 약 SEK 150, 일찍 닫음.', check: true },
    icebar:     { name: '아이스바 스톡홀름', local: 'ICEBAR by ICEHOTEL', lat: 59.3317, lng: 18.0567, kind: 'activity', info: '토르네 강 얼음으로 만든 −5℃ 바. 방한 망토 제공, 얼음잔 음료 1잔 포함 약 SEK 250. 40분 단위 예약.' },
    subwayArt:  { name: '지하철 예술 투어', local: 'Tunnelbana art: T-Centralen · Kungsträdgården', lat: 59.3310, lng: 18.0597, kind: 'sight', info: '"세계에서 가장 긴 미술관". T-Centralen 파란선(파란 덩굴), 쿵스트래드고르덴(유적 동굴), 솔나 센트룸(붉은 하늘). 교통권만 있으면 무료.' },
    skating:    { name: '쿵스트래드고르덴 아이스링크', local: 'Kungsträdgården', lat: 59.3308, lng: 18.0714, kind: 'activity', info: '도심 공원 야외 링크(겨울 시즌). 입장 무료, 스케이트 대여 약 SEK 100. 날씨에 따라 운영.', check: true },
    monteliusvagen:{ name: '몬텔리우스베겐 전망 산책로', local: 'Monteliusvägen', lat: 59.3207, lng: 18.0628, kind: 'sight', info: '쇠데르말름 절벽 위 산책로. 시청사·감라스탄 야경 명당. 무료.' },
    fotografiska:{ name: '포토그라피스카', local: 'Fotografiska', lat: 59.3177, lng: 18.0855, kind: 'sight', info: '세계적 사진 미술관. 밤 늦게까지 운영, 꼭대기 레스토랑·카페의 바다 전망. 입장 약 SEK 200.' },
    soFo:       { name: '쇠데르말름 맛집 거리', local: 'Södermalm / SoFo', lat: 59.3140, lng: 18.0760, kind: 'food', info: '미트볼(Meatballs for the People), 전통 맥주홀(Pelikan) 등 스웨덴 가정식. 빈티지 숍 구경도.' },
    gyldene:    { name: '감라스탄 전통 레스토랑', local: 'Den Gyldene Freden 일대', lat: 59.3237, lng: 18.0733, kind: 'food', info: '1722년부터 영업한 식당 등 구시가 레스토랑. 미트볼 + 링곤베리 + 으깬 감자 조합. 예약 추천.' },

    cph:        { name: '코펜하겐 공항', local: 'Kastrup (CPH)', lat: 55.6180, lng: 12.6508, kind: 'airport', info: '메트로 M2로 시내(콩겐스 뉘토르)까지 약 15분, 기차로 중앙역 13분. 1~4존 티켓 약 DKK 30.' },
    cphCentral: { name: '코펜하겐 중앙역', local: 'København H', lat: 55.6727, lng: 12.5647, kind: 'station', info: '스톡홀름발 열차 도착역, 당일치기 기차 출발역. DSB 앱으로 티켓 구매.' },
    nyhavn:     { name: '뉘하운', local: 'Nyhavn', lat: 55.6798, lng: 12.5907, kind: 'sight', info: '알록달록한 운하 집들. 운하 투어 출발지. 저녁 조명이 예쁨.' },
    canal:      { name: '운하 보트 투어', local: 'Stromma / Netto-Bådene', lat: 55.6790, lng: 12.5880, kind: 'activity', info: '약 1시간. 겨울에는 지붕 있는 보트로 운행(편수 적음, 시간 확인). 약 DKK 100~130.', check: true },
    amalienborg:{ name: '아말리엔보르 궁전', local: 'Amalienborg', lat: 55.6840, lng: 12.5930, kind: 'sight', info: '덴마크 왕실 거처. 매일 12:00 근위병 교대식(무료).' },
    marble:     { name: '프레데릭 교회(대리석 교회)', local: "Frederiks Kirke", lat: 55.6851, lng: 12.5893, kind: 'sight', info: '거대한 돔. 내부 무료.' },
    mermaid:    { name: '인어공주 동상 · 카스텔레트', local: 'Den lille Havfrue / Kastellet', lat: 55.6929, lng: 12.5993, kind: 'sight', info: '작은 동상이니 기대는 적당히. 별 모양 요새 카스텔레트 산책과 함께.' },
    rosenborg:  { name: '로센보르 성', local: 'Rosenborg Slot', lat: 55.6858, lng: 12.5773, kind: 'sight', info: '왕관·보석 전시. 겨울 단축 운영(월요일 휴무 가능), 입장 약 DKK 140.', check: true },
    stroget:    { name: '스트뢰에 거리 · 라운드 타워', local: 'Strøget / Rundetårn', lat: 55.6790, lng: 12.5770, kind: 'sight', info: '보행자 쇼핑 거리. 라운드 타워는 계단 없는 나선 경사로로 올라가는 전망대(약 DKK 40).' },
    christiansborg:{ name: '크리스티안보르 궁전', local: 'Christiansborg', lat: 55.6761, lng: 12.5800, kind: 'sight', info: '국회의사당. 탑 전망대 무료(줄 설 수 있음, 월요일 휴무), 왕실 응접실 유료.' },
    saviour:    { name: '구세주 교회 나선 첨탑', local: "Vor Frelsers Kirke", lat: 55.6728, lng: 12.5944, kind: 'sight', info: '건물 바깥으로 도는 나선 계단 전망. 눈·강풍 시 첨탑 폐쇄.', check: true },
    christiania:{ name: '크리스티아니아', local: 'Freetown Christiania', lat: 55.6732, lng: 12.5995, kind: 'sight', info: '자치 공동체 지역. Pusher Street 일대는 사진 촬영 금지 — 규칙 준수.' },
    copenhill:  { name: '코펜힐', local: 'CopenHill', lat: 55.6826, lng: 12.6223, kind: 'activity', info: '쓰레기 소각장 지붕 위 인공 스키장·전망대. 지붕 산책로/전망은 저렴, 스키·보드 1시간 체험 가능(장비 대여, 운영 확인).', check: true },
    sauna:      { name: '하버 사우나 (코펜핫/라 반치나)', local: 'CopenHot, Refshaleøen', lat: 55.6930, lng: 12.6120, kind: 'activity', info: '바닷가 사우나 + 겨울 바다 입수. 사전 예약.' },
    torvehallerne:{ name: '토르브할레르네 시장', local: 'Torvehallerne', lat: 55.6837, lng: 12.5697, kind: 'food', info: '스뫼레브뢰(오픈 샌드위치), 페이스트리, 커피. 점심 장소로 추천.' },
    tivoli:     { name: '티볼리 공원 · 푸드홀', local: 'Tivoli Gardens', lat: 55.6737, lng: 12.5681, kind: 'sight', info: '2월은 정규 휴장이지만 최근 몇 년은 2월 "겨울 티볼리"를 연 해가 많음(운영 확인). 옆 티볼리 푸드홀은 연중 운영.', check: true },
    kronborg:   { name: '크론보르 성', local: 'Kronborg Slot, Helsingør', lat: 56.0390, lng: 12.6213, kind: 'sight', info: '햄릿의 무대, 유네스코 세계유산. 지하 감옥(카스마트)의 잠든 거인 "홀게르 단스케" 석상. 바다 건너 스웨덴이 보임. 중앙역에서 기차 약 45분.' },
    louisiana:  { name: '루이지애나 현대미술관', local: 'Louisiana, Humlebæk', lat: 55.9690, lng: 12.5430, kind: 'sight', info: '바다를 낀 세계적 현대미술관. 쿠사마 야요이 "무한 거울방". 화~금은 22시까지(월요일 휴관).', check: true },
    shopping:   { name: '쇼핑 (일룸·로열코펜하겐·레고)', local: 'Amagertorv', lat: 55.6786, lng: 12.5786, kind: 'food', info: '로열 코펜하겐 플래그십, 일룸 백화점, 헤이 하우스, 레고 스토어. 택스리펀드 서류 챙기기.' }
  },

  /* ---------- 일정 ---------- */
  days: [
    { n: 1, date: '2027-01-29', dow: '금', city: '인천', country: 'KR', title: '출국',
      summary: '23:00 핀에어로 헬싱키 출발 → 현지 05:40 도착. 기내에서 시차 적응(핀란드 = 한국 −7시간).',
      stay: { type: 'flight', label: '기내 1박' },
      steps: [
        { time: '20:00', title: '인천공항 도착 · 체크인', place: 'icn', tip: '보조배터리는 기내 수하물로. 유심/eSIM은 미리 구매(핀란드·스웨덴·덴마크 모두 EU 로밍 상품 사용 가능).' },
        { time: '23:00', title: '인천 → 헬싱키 출발', desc: '비행시간 약 13~14시간(러시아 영공 우회). 헬싱키 도착 1/30(토) 05:40.', tip: '이륙 직후 바로 자두기 — 도착하면 헬싱키는 새벽이라 바로 하루가 시작됨.' }
      ] },

    { n: 2, date: '2027-01-30', dow: '토', city: '헬싱키', country: 'FI', title: '헬싱키 도심 하루',
      summary: '05:40 새벽 도착. 짐을 맡기고 오전에 핵심 명소를 돈 뒤 낮잠, 저녁엔 핀란드식 사우나로 피로 풀기.',
      sun: '일출 08:42 · 일몰 16:24',
      stay: { type: 'hotel', city: 'helsinki', label: '헬싱키 1/2박' },
      steps: [
        { time: '05:40', title: '헬싱키 공항 도착 · 입국 심사', place: 'hel', tip: '새벽이라 입국 심사가 빠른 편. 공항 화장실에서 세수·옷 갈아입기.' },
        { time: '06:30', title: '공항 → 기차로 중앙역 (약 30분)', place: 'hel', cost: '1인 약 €4 (HSL ABC존)', tip: 'HSL 앱에서 72시간권(ABC)을 사면 사흘 이동이 편함. 기차는 새벽 5시대부터 운행.' },
        { time: '07:15', title: '숙소에 짐 맡기기', place: 'helCentral', tip: '예약할 때 "새벽 도착, 얼리 체크인 요청" 메모 남기기. 정규 체크인은 보통 15시.' },
        { time: '08:00', title: '아침: 에스플라나디 카페', place: 'esplanadi', cost: '1인 €10~15', tip: '해가 08:42에 뜨니 아침 먹으며 날이 밝기를 기다리기.' },
        { time: '09:00', title: '원로원 광장 · 헬싱키 대성당', place: 'senate' },
        { time: '10:00', title: '우스펜스키 대성당', place: 'uspenski' },
        { time: '11:00', title: '올드 마켓홀 구경 · 이른 점심(연어 수프)', place: 'market', cost: '1인 €15~20' },
        { time: '12:30', title: '숙소 체크인(얼리) · 낮잠', place: 'helCentral', tip: '밤 비행 직후라 2~3시간 쉬어야 저녁까지 버팀. 얼리 체크인이 안 되면 오디 도서관 소파에서 휴식.' },
        { time: '15:30', title: '암석 교회 → 캄피 예배당', place: 'temppeli', tip: '해가 16시 20분쯤 지니 실내 명소를 오후 늦게 배치.', check: true },
        { time: '16:30', title: '오디 도서관', place: 'oodi' },
        { time: '18:30', title: '로일리 사우나 + 바다 입수', place: 'loyly', cost: '1인 약 €25 (2시간)', tip: '주말 저녁은 매진이 빠르니 2주 전 예약.' }
      ] },

    { n: 3, date: '2027-01-31', dow: '일', city: '헬싱키', country: 'FI', title: '수오멘린나 & 디자인 디스트릭트',
      summary: '얼어붙은 바다 위 요새를 걷고, 오후엔 핀란드 디자인 숍 구경. 저녁은 핀란드 전통 요리로.',
      sun: '일출 08:39 · 일몰 16:27',
      stay: { type: 'hotel', city: 'helsinki', label: '헬싱키 2/2박' },
      steps: [
        { time: '09:00', title: '숙소 조식 · 여유 있는 아침', place: 'helCentral' },
        { time: '10:00', title: '마켓 광장에서 페리 → 수오멘린나', place: 'suomenlinna', cost: 'HSL 티켓으로 탑승', tip: '바닷바람이 매우 차가우니 방한 장갑·모자 필수. 눈 덮인 성벽과 얼어붙은 바다가 겨울만의 풍경.' },
        { time: '13:30', title: '시내 복귀 · 점심', place: 'market' },
        { time: '15:00', title: '디자인 디스트릭트 · 아카테미넨 서점 · 카페', place: 'esplanadi', tip: '일요일은 상점이 늦게 열고 일찍 닫는 편(대개 12~18시).' },
        { time: '18:00', title: '저녁: 핀란드 전통 요리 (순록·곰 고기·연어)', place: 'senate', cost: '1인 €35~55', tip: '원로원 광장 옆 Savotta 등 라플란드 요리 전문점. 예약 추천.' }
      ] },

    { n: 4, date: '2027-02-01', dow: '월', city: '헬싱키', country: 'FI', title: '바닷가 카페 & 야간열차',
      summary: '시벨리우스 기념비와 바닷가 오두막 카페, 현지 시장을 여유롭게 돌고 저녁에 침대칸 야간열차로 북극권까지.',
      sun: '일출 08:36 · 일몰 16:30',
      stay: { type: 'train', label: '산타클로스 익스프레스 침대칸' },
      steps: [
        { time: '09:30', title: '체크아웃 · 짐 보관', desc: '중앙역 코인 로커 또는 숙소에 보관.', place: 'helCentral' },
        { time: '10:15', title: '시벨리우스 기념비', place: 'sibelius', tip: '월요일은 박물관 대부분이 휴관이라 야외 명소 위주로.' },
        { time: '10:45', title: '카페 레가타 — 모닥불 옆 시나몬롤', place: 'regatta', cost: '1인 €5~8', tip: '바깥 모닥불에 소시지를 구워 먹는 현지인도 많음.' },
        { time: '12:30', title: '하카니에미 마켓홀 점심', place: 'hakaniemi', cost: '1인 €12~18' },
        { time: '14:30', title: '선택: 알라스 씨 풀(바다 위 온수풀·사우나) 또는 시내 쇼핑', place: 'allas', cost: '1인 약 €18~20', tip: '야간열차엔 샤워 시설이 제한적이라 여기서 씻고 타면 개운함.' },
        { time: '17:30', title: '마트에서 열차 간식 구입', place: 'helCentral', tip: '침대칸에 식당칸 있음. 간단한 아침거리 챙기기.' },
        { time: '19:00경', title: '산타클로스 익스프레스 탑승 (헬싱키 → 로바니에미)', place: 'helCentral', cost: '2인 침대칸 1실 €150~250', tip: '3명이면 2인실 2개(1명은 1인 사용) 또는 2인실+좌석. VR 앱으로 오픈 즉시 예약. 시간표 확인.', check: true }
      ] },

    { n: 5, date: '2027-02-02', dow: '화', city: '로바니에미', country: 'FI', title: '산타클로스 마을 & 첫 오로라',
      summary: '아침에 북극권 도착. 북극선을 넘고 산타를 만난 뒤, 밤엔 첫 오로라 헌팅.',
      sun: '일출 09:18 · 일몰 15:43', aurora: true,
      stay: { type: 'hotel', city: 'rovaniemi', label: '로바니에미 1/3박' },
      steps: [
        { time: '08:00경', title: '로바니에미 도착 → 숙소 짐 맡기기', place: 'rovStation' },
        { time: '10:00', title: '산타클로스 마을: 북극선 · 산타 오피스 · 산타 우체국', place: 'santaVillage', cost: '입장 무료 / 산타 사진 €40~', tip: '오전이 산타 오피스 대기 짧음. 우체국에서 한국으로 엽서 보내기.' },
        { time: '13:00', title: '점심: 마을 내 레스토랑 또는 스노우맨 월드', place: 'santaVillage', tip: '스노우맨 월드 얼음 미끄럼틀·아이스바(운영 확인).', check: true },
        { time: '15:30', title: '시내 복귀 · 체크인 · 휴식', place: 'rovCenter', tip: '오로라 투어 전 2시간 휴식 + 내복 착용.' },
        { time: '17:30', title: '저녁: 순록 스테이크', place: 'rovCenter', cost: '1인 €30~45' },
        { time: '21:00', title: '🌌 오로라 헌팅 투어 #1', place: 'rovAurora', cost: '1인 €100~150', tip: '"구름 피해 이동(체이싱)" + 사진 촬영 포함 상품 선택. 국내 마이리얼트립·클룩 한국어 투어도 있음.' }
      ] },

    { n: 6, date: '2027-02-03', dow: '수', city: '로바니에미', country: 'FI', title: '허스키 썰매 & 순록',
      summary: '라플란드 대표 체험 두 가지를 하루에. 오후엔 박물관에서 오로라 원리 공부.',
      sun: '일출 09:13 · 일몰 15:48', aurora: true,
      stay: { type: 'hotel', city: 'rovaniemi', label: '로바니에미 2/3박' },
      steps: [
        { time: '09:30', title: '허스키 썰매 + 순록 농장 콤보 투어', place: 'huskyFarm', cost: '1인 €180~260 (반나절)', tip: '썰매는 2인 1조가 기본 — 3명이면 1명이 추가 요금 또는 가이드 동승. 예약 시 확인.' },
        { time: '14:00', title: '아크티쿰 과학관', place: 'arktikum', cost: '1인 약 €20' },
        { time: '16:30', title: '마트 장보기 · 숙소 사우나', place: 'rovCenter', tip: '핀란드 마트의 2월 한정 빵 "라스키아이스풀라"(크림 번)와 루네베리 케이크 맛보기.' },
        { time: '21:00', title: '🌌 오로라 관측 #2', place: 'rovAurora', desc: '전날 투어에서 못 봤다면 다른 투어(오로라 캠프·불가 썰매 등) 재도전. 봤다면 숙소 근처 강변에서 자유 관측.', tip: 'Kp지수보다 구름이 더 중요. "Aurora Alert Realtime", FMI 오로라 예보 확인.' }
      ] },

    { n: 7, date: '2027-02-04', dow: '목', city: '로바니에미', country: 'FI', title: '스노모빌 & 얼음낚시, 마지막 오로라',
      summary: '얼어붙은 강 위를 스노모빌로 달리고 얼음 구멍 낚시. 오후엔 언덕에서 눈썰매, 밤엔 라플란드 마지막 오로라.',
      sun: '일출 09:08 · 일몰 15:53', aurora: true,
      stay: { type: 'hotel', city: 'rovaniemi', label: '로바니에미 3/3박' },
      steps: [
        { time: '09:30', title: '스노모빌 사파리 + 얼음낚시 콤보 (3~4시간)', place: 'rovSnow', cost: '1인 €150~220 (2인 1대 기준)', tip: '운전에는 일반 운전면허증 필요. 3명이면 2인 1대 + 1인 1대(추가 요금). 잡은 물고기를 모닥불에 구워 주는 투어도 있음.' },
        { time: '14:00', title: '점심 · 휴식', place: 'rovCenter' },
        { time: '15:00', title: '오우나스바라 언덕: 극야 일몰 + 눈썰매', place: 'ounasvaara', tip: '해가 낮게 떠 오후 내내 분홍빛 하늘. 일몰(15:53) 전후 블루 아워가 장관.' },
        { time: '17:30', title: '저녁 · 짐 정리', place: 'rovCenter', tip: '내일 오전 비행기 — 방한복 중 무거운 건 미리 위탁 짐으로.' },
        { time: '21:00', title: '🌌 오로라 관측 #3 (마지막 밤)', place: 'rovAurora', desc: '아직 못 봤다면 오로라 체이싱 투어, 봤다면 순록 썰매 오로라 투어나 유리 이글루 레스토랑 오로라 디너로 특별하게.', cost: '1인 €100~180' }
      ] },

    { n: 8, date: '2027-02-05', dow: '금', city: '→ 스톡홀름', country: 'SE', title: '북극권 → 스톡홀름',
      summary: '라플란드를 떠나 "물 위의 도시" 스톡홀름으로. 저녁엔 불 켜진 구시가 감라스탄 산책과 원조 미트볼.',
      sun: '일출 08:02 · 일몰 16:15 (스톡홀름)',
      stay: { type: 'hotel', city: 'stockholm', label: '스톡홀름 1/3박' },
      steps: [
        { time: '08:00', title: '체크아웃 → 로바니에미 공항 (약 15분)', place: 'rovAirport', tip: '공항버스(항공편 연계) 또는 택시. 3명이면 택시 분담이 편함.' },
        { time: '10:00경', title: '로바니에미 → 스톡홀름 아를란다 (헬싱키 경유, 약 4~5시간)', place: 'arn', cost: '1인 €130~230', tip: '스웨덴은 핀란드보다 1시간 느림. 겨울 시즌 직항(SAS·노르웨지안 등) 운항 여부도 확인. 연결 항공권 한 장으로 예약.', check: true },
        { time: '14:30', title: '아를란다 익스프레스 → 중앙역 (18분) · 체크인', place: 'stoCentral', cost: '1인 약 SEK 300 (동행 할인 시 더 저렴)', tip: 'SL 앱에서 72시간권(약 SEK 400)을 사면 지하철·트램·페리 무제한.' },
        { time: '16:30', title: '감라스탄 산책: 스토르토리에트 광장 · 가장 좁은 골목', place: 'gamlaStan', tip: '해 진 뒤 가스등 켜진 골목이 가장 예쁨. 2월엔 카페마다 셈라(크림 번)를 팔기 시작.' },
        { time: '18:30', title: '저녁: 스웨덴식 미트볼 + 링곤베리', place: 'gyldene', cost: '1인 SEK 250~400' }
      ] },

    { n: 9, date: '2027-02-06', dow: '토', city: '스톡홀름', country: 'SE', title: '유르고르덴 박물관 섬 & 얼음 바',
      summary: '침몰한 17세기 군함, ABBA 노래방, 무스가 사는 야외 박물관까지 — 박물관 섬 하루. 밤엔 −5℃ 얼음 바.',
      sun: '일출 07:59 · 일몰 16:18',
      stay: { type: 'hotel', city: 'stockholm', label: '스톡홀름 2/3박' },
      steps: [
        { time: '10:00', title: '바사 박물관 — 400년 전 침몰 군함', place: 'vasa', cost: '1인 약 SEK 220', tip: '개장 직후가 한산. 상영관 영상(영어, 17분)을 먼저 보면 이해가 쉬움.' },
        { time: '12:15', title: 'ABBA 박물관 — 노래방·홀로그램 무대', place: 'abba', cost: '1인 약 SEK 300', tip: '입장권 바코드로 체험 녹화본을 나중에 다운로드. 셋이서 "Dancing Queen" 무대 추천.' },
        { time: '13:45', title: '점심: 유르고르덴 카페 · 피카', place: 'abba', tip: '"피카(fika)" = 커피 + 단 빵 휴식. 시나몬번(카넬불레)이나 셈라 주문.' },
        { time: '14:30', title: '스칸센 — 옛 스웨덴 마을 · 무스 · 순록', place: 'skansen', cost: '1인 약 SEK 150', tip: '겨울엔 오후 일찍 닫으니 해지기 전(16:18)까지 보기.', check: true },
        { time: '17:00', title: '시내 복귀 · 휴식', place: 'stoCentral', tip: '유르고르덴 ↔ 시내는 트램 7번 또는 페리(교통권 사용).' },
        { time: '18:30', title: '아이스바 — 얼음잔으로 한잔', place: 'icebar', cost: '1인 약 SEK 250 (음료 1잔 포함)', tip: '40분 슬롯 예약제. 무알코올 음료 선택 가능.' },
        { time: '19:30', title: '저녁: 쇠데르말름 맛집 거리', place: 'soFo', cost: '1인 SEK 250~400' }
      ] },

    { n: 10, date: '2027-02-07', dow: '일', city: '스톡홀름', country: 'SE', title: '노벨의 도시 · 지하철 미술관 · 아이스링크',
      summary: '노벨 만찬장과 왕궁 근위병 교대, 동굴 같은 지하철역 예술을 보고, 저녁엔 도심 야외 링크에서 스케이트.',
      sun: '일출 07:57 · 일몰 16:20',
      stay: { type: 'hotel', city: 'stockholm', label: '스톡홀름 3/3박' },
      steps: [
        { time: '10:00', title: '시청사 가이드 투어 — 노벨 만찬 블루홀 · 골든홀', place: 'cityHall', cost: '1인 약 SEK 150', tip: '투어 회차·영어 시간 확인 후 현장/온라인 구매.', check: true },
        { time: '11:30', title: '노벨상 박물관', place: 'nobel', cost: '1인 약 SEK 140', tip: '박물관 카페 의자 밑에 수상자 사인이 있음 — 찾아보기.' },
        { time: '12:30', title: '점심 · 셈라 피카 (감라스탄)', place: 'gamlaStan', cost: '1인 SEK 150~250' },
        { time: '13:15', title: '왕궁 근위병 교대식 → 왕궁 관람', place: 'royalPalace', cost: '왕궁 입장 약 SEK 200', tip: '겨울 교대식 시간은 요일마다 다름 — 당일 왕실 홈페이지 확인.', check: true },
        { time: '15:30', title: '지하철 예술 투어: T-Centralen → 쿵스트래드고르덴 → 솔나 센트룸', place: 'subwayArt', tip: '파란선(10·11호선)만 타고 다녀도 대표 역을 다 볼 수 있음. 교통권으로 무료.' },
        { time: '17:00', title: '쿵스트래드고르덴 야외 아이스링크', place: 'skating', cost: '스케이트 대여 약 SEK 100', check: true },
        { time: '18:30', title: '몬텔리우스베겐 — 시청사·감라스탄 야경', place: 'monteliusvagen', tip: '지하철 Slussen역에서 도보 10분. 계단·빙판 길 주의.' },
        { time: '19:30', title: '포토그라피스카 전시 · 디너', place: 'fotografiska', cost: '전시 약 SEK 200 / 저녁 1인 SEK 300~500', tip: '내일 아침 열차 — 짐은 미리 싸두기.' }
      ] },

    { n: 11, date: '2027-02-08', dow: '월', city: '→ 코펜하겐', country: 'DK', title: '고속열차로 코펜하겐 · 스트뢰에 쇼핑',
      summary: '스웨덴 설원을 가로질러 외레순 다리를 건너는 5시간 기차 여행. 오후엔 쇼핑 거리, 저녁엔 뉘하운 야경.',
      sun: '일출 07:51 · 일몰 16:56 (코펜하겐)',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 1/4박' },
      steps: [
        { time: '07:00', title: '체크아웃 → 스톡홀름 중앙역', place: 'stoCentral', tip: '역 안 편의점·베이커리에서 아침거리 사서 탑승.' },
        { time: '07:30경', title: 'SJ 고속열차 스톡홀름 → 코펜하겐 (약 5시간 20분)', place: 'cphCentral', cost: '1인 SEK 500~1,200 (조기 예매 할인)', tip: 'SJ 앱/홈페이지에서 2~3개월 전 예매가 가장 저렴. 외레순 다리 구간은 오른쪽(바다 쪽) 창가 추천. 여권 지참(국경 검문 가능).', check: true },
        { time: '13:00', title: '코펜하겐 중앙역 도착 → 숙소 짐 맡기기 · 점심', place: 'cphCentral' },
        { time: '15:00', title: '스트뢰에 쇼핑: 로열 코펜하겐 · 일룸 · 레고 스토어', place: 'shopping', tip: '같은 매장 DKK 300 이상 구매 시 택스리펀드 서류 받기(출국 공항에서 처리). 2월엔 덴마크판 크림 번 "팟텔라운스볼레"를 빵집마다 판매.' },
        { time: '16:30', title: '라운드 타워에서 해 질 녘 전망', place: 'stroget', cost: '1인 약 DKK 40' },
        { time: '18:30', title: '뉘하운 야경 · 저녁', place: 'nyhavn', tip: '뉘하운 레스토랑은 비싸니 근처 골목이나 푸드홀 추천.' }
      ] },

    { n: 12, date: '2027-02-09', dow: '화', city: '코펜하겐', country: 'DK', title: '코펜하겐 클래식',
      summary: '운하, 왕궁, 인어공주, 왕관 보석 — 코펜하겐 핵심을 도보로. 저녁엔 티볼리의 겨울 조명.',
      sun: '일출 07:49 · 일몰 16:58',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 2/4박' },
      steps: [
        { time: '10:00', title: '운하 보트 투어', place: 'canal', cost: '1인 약 DKK 120', check: true },
        { time: '11:30', title: '프레데릭 교회(대리석 교회)', place: 'marble' },
        { time: '12:00', title: '아말리엔보르 근위병 교대식', place: 'amalienborg', tip: '11:30 궁전 광장 도착.' },
        { time: '13:00', title: '카스텔레트 산책 · 인어공주 동상', place: 'mermaid' },
        { time: '14:15', title: '점심: 토르브할레르네 스뫼레브뢰', place: 'torvehallerne', cost: '1인 DKK 120~180' },
        { time: '15:15', title: '로센보르 성 (왕관 보석)', place: 'rosenborg', tip: '겨울엔 오후 일찍 닫을 수 있음 — 시간 확인 후 점심과 순서 교환.', check: true },
        { time: '18:00', title: '티볼리 겨울 조명 또는 티볼리 푸드홀', place: 'tivoli', tip: '2월 "겨울 티볼리" 운영 시 놀이기구 + 조명 산책. 휴장이면 푸드홀에서 저녁.', check: true }
      ] },

    { n: 13, date: '2027-02-10', dow: '수', city: '헬싱외르 · 훔레백', country: 'DK', title: '햄릿의 성 & 바닷가 미술관',
      summary: '기차로 북쪽 해안을 따라 햄릿의 무대 크론보르 성과, 바다를 품은 루이지애나 미술관까지.',
      sun: '일출 07:47 · 일몰 17:01',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 3/4박' },
      steps: [
        { time: '09:00', title: '중앙역 → 헬싱외르 (기차 약 45분)', place: 'cphCentral', tip: '헬싱외르 왕복 + 훔레백 하차는 같은 노선 — 구간권 또는 DOT 앱 1일권 비교.' },
        { time: '10:00', title: '크론보르 성 — 햄릿의 성 · 지하 감옥 탐험', place: 'kronborg', cost: '1인 약 DKK 140', tip: '어두운 지하 카스마트에서 잠든 거인 홀게르 단스케 찾기. 성벽에서 4km 건너 스웨덴 헬싱보리가 보임.' },
        { time: '12:30', title: '점심: 헬싱외르 항구 · 구시가', place: 'kronborg' },
        { time: '14:00', title: '훔레백 이동 → 루이지애나 현대미술관', place: 'louisiana', cost: '1인 약 DKK 165', tip: '수요일은 22시까지 — 해 지는 바다 정원과 쿠사마 "무한 거울방"까지 여유 있게.', check: true },
        { time: '18:30', title: '미술관 카페에서 저녁 → 코펜하겐 복귀', place: 'louisiana' }
      ] },

    { n: 14, date: '2027-02-11', dow: '목', city: '코펜하겐', country: 'DK', title: '나선 첨탑 · 지붕 위 스키 · 바다 사우나',
      summary: '코펜하겐의 재미있는 얼굴. 바깥으로 도는 첨탑, 소각장 지붕 스키, 겨울 바다 입수 후 송별 만찬.',
      sun: '일출 07:45 · 일몰 17:03',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 4/4박' },
      steps: [
        { time: '10:00', title: '크리스티안보르 궁전 탑 전망대', place: 'christiansborg', cost: '탑 무료' },
        { time: '11:30', title: '구세주 교회 나선 첨탑', place: 'saviour', check: true },
        { time: '12:30', title: '크리스티아니아 산책 · 점심', place: 'christiania' },
        { time: '14:30', title: '코펜힐 — 소각장 지붕 위 스키·보드 체험', place: 'copenhill', cost: '스키 1시간 약 DKK 200~300 (장비 대여 별도)', tip: '스키를 안 타면 지붕 산책로를 걸어 올라가 전망만 봐도 충분.', check: true },
        { time: '17:00', title: '하버 사우나 + 겨울 바다 입수', place: 'sauna', cost: '1인 DKK 150~250', tip: '헬싱키 로일리와 비교해보기 — 여행 시작과 끝을 사우나로.' },
        { time: '19:30', title: '송별 만찬 (덴마크 전통 요리 또는 뉴 노르딕)', place: 'stroget', cost: '1인 DKK 300~600' },
        { time: '21:30', title: '짐 싸기 · 온라인 체크인', place: 'cphCentral' }
      ] },

    { n: 15, date: '2027-02-12', dow: '금', city: '귀국', country: 'DK', title: '코펜하겐 → 헬싱키 → 인천',
      summary: '13:00 코펜하겐 출발 → 헬싱키 환승 → 2월 13일(토) 인천 도착. 오전에 체크아웃하고 공항으로.',
      sun: '일출 07:43 · 일몰 17:05',
      stay: { type: 'flight', label: '기내 1박' },
      steps: [
        { time: '08:30', title: '체크아웃 → 메트로로 코펜하겐 공항 (약 15분)', place: 'cphCentral', cost: '1인 약 DKK 30' },
        { time: '10:00', title: '코펜하겐 공항 도착 · 택스리펀드', place: 'cph', tip: '출발 3시간 전 도착. 택스리펀드는 짐 부치기 전에 도장(또는 키오스크) 처리.' },
        { time: '13:00', title: '코펜하겐 → 헬싱키 출발 (약 1시간 40분)', place: 'cph', desc: '헬싱키 도착 약 15:40(현지, 덴마크보다 1시간 빠름).' },
        { time: '오후~저녁', title: '헬싱키 환승 → 인천', place: 'hel', desc: '쉥겐 출국 심사 후 비쉥겐 구역으로. 인천행 출발 시각은 항공권에서 확인.' },
        { time: '2/13(토)', title: '인천 도착', place: 'icn' }
      ] }
  ],

  /* ---------- 숙박 블록 (체크인 ~ 체크아웃) ---------- */
  stays: [
    { city: 'helsinki',   label: '헬싱키',     checkIn: '2027-01-30', checkOut: '2027-02-01', nights: 2 },
    { city: 'rovaniemi',  label: '로바니에미', checkIn: '2027-02-02', checkOut: '2027-02-05', nights: 3 },
    { city: 'stockholm',  label: '스톡홀름',   checkIn: '2027-02-05', checkOut: '2027-02-08', nights: 3 },
    { city: 'copenhagen', label: '코펜하겐',   checkIn: '2027-02-08', checkOut: '2027-02-12', nights: 4 }
  ],

  /* ---------- 숙소 후보 ---------- */
  hotels: [
    { id: 'omena-hel', city: 'helsinki', tier: 'value', name: 'Omena Hotel Helsinki City Centre',
      room: '최대 4인 객실(더블+소파베드)', price: '1박 €90~140 (객실당)', rating: '위치·가성비 평 좋음',
      why: ['한 방에 3명 숙박 가능 → 1인당 가장 저렴', '중앙역·캄피 도보 5분', '무인 체크인(코드 발급) — 새벽 도착이라 짐 보관·얼리 체크인 가능 여부 꼭 확인'],
      lat: 60.1670, lng: 24.9385 },
    { id: 'scandic-gc', city: 'helsinki', tier: 'value', name: 'Scandic Grand Central Helsinki',
      room: '트리플/패밀리룸', price: '1박 €150~220', rating: '평점 높은 체인, 조식 평 좋음',
      why: ['중앙역 바로 옆 → 공항 기차·야간열차 모두 편리', '조식 뷔페 포함 요금 선택 가능', '짐 보관 확실'],
      lat: 60.1718, lng: 24.9440 },

    { id: 'santas-hotel', city: 'rovaniemi', tier: 'value', name: "Santa's Hotel Santa Claus",
      room: '트리플/엑스트라베드', price: '1박 €180~260', rating: '시내 중심, 평 좋음',
      why: ['시내 중심 — 식당·마트·투어 픽업 모두 도보', '역에서 도보 15분', '대부분 오로라 투어 픽업 지점'],
      lat: 66.5025, lng: 25.7270 },
    { id: 'scandic-rov', city: 'rovaniemi', tier: 'value', name: 'Scandic Rovaniemi City',
      room: '트리플/패밀리룸', price: '1박 €160~240', rating: '체인 표준, 사우나 있음',
      why: ['시내 중심, 투어 픽업 편리', '호텔 사우나 무료 이용', '스칸딕 회원 할인'],
      lat: 66.5017, lng: 25.7305 },
    { id: 'santa-holiday', city: 'rovaniemi', tier: 'special', name: 'Santa Claus Holiday Village',
      room: '개별 코티지(최대 3~4인, 개인 사우나)', price: '1박 €220~350', rating: '산타 마을 바로 옆',
      why: ['산타클로스 마을 도보 1분, 공항도 가까움', '코티지마다 개인 사우나·간이 주방', '시내보다 어두워 숙소 앞 오로라 관측 가능'],
      lat: 66.5430, lng: 25.8440 },
    { id: 'treehouse', city: 'rovaniemi', tier: 'special', name: 'Arctic TreeHouse Hotel',
      room: '통유리 스위트(3인 가능 객실 확인)', price: '1박 €350~550', rating: '숲속 유리창 객실, 평 매우 좋음',
      why: ['침대 앞 통유리로 오로라 관측', '산타 마을 옆 숲속 — 빛공해 적음', '3박 중 마지막 1박만 따로 묵는 것도 방법(이동 10분)'],
      lat: 66.5395, lng: 25.8519 },

    { id: 'scandic-gc-sto', city: 'stockholm', tier: 'value', name: 'Scandic Grand Central (Stockholm)',
      room: '트리플/패밀리룸', price: '1박 €160~240', rating: '역 앞 체인, 조식 평 좋음',
      why: ['중앙역 도보 3분 → 공항열차·코펜하겐행 열차 모두 편리', '조식 뷔페 평 좋음', '감라스탄까지 도보 15분'],
      lat: 59.3337, lng: 18.0577 },
    { id: 'generator-sto', city: 'stockholm', tier: 'value', name: 'Generator Stockholm',
      room: '프라이빗 3~4인실(개인 욕실)', price: '1박 €110~170', rating: '디자인 호스텔, 청결 평',
      why: ['프라이빗룸이라 3명이 한 방 — 스톡홀름에서 가장 저렴한 축', '중앙역 도보 10분', '1층 바·라운지 분위기 좋음'],
      lat: 59.3370, lng: 18.0520 },
    { id: 'downtown-camper', city: 'stockholm', tier: 'special', name: 'Downtown Camper by Scandic',
      room: '패밀리룸/스위트', price: '1박 €220~320', rating: '루프톱 풀로 유명',
      why: ['옥상 온수 수영장·사우나(운영 확인) — 겨울 도시 야경 보며 수영', '쿵스트래드고르덴 아이스링크·감라스탄 도보권', '자전거·카약 등 액티비티 데스크'],
      lat: 59.3320, lng: 18.0650 },

    { id: 'cabinn-city', city: 'copenhagen', tier: 'value', name: 'Cabinn City',
      room: '트리플/패밀리 캐빈(2층 침대)', price: '1박 €140~200', rating: '저렴·청결 평',
      why: ['코펜하겐 중앙역·티볼리 도보 5분 — 스톡홀름발 열차 도착 후 바로', '3인 객실 요금이 시내 최저 수준', '방은 작지만 당일치기 기차 이동이 매우 편리'],
      lat: 55.6716, lng: 12.5713 },
    { id: 'steel-house', city: 'copenhagen', tier: 'value', name: 'Steel House Copenhagen',
      room: '프라이빗 3~4인실', price: '1박 €130~200', rating: '시설·위치 평 좋음',
      why: ['중앙역 도보 7분', '수영장·공용 주방(외식비 절약)', '프라이빗룸이라 호스텔이지만 쾌적'],
      lat: 55.6767, lng: 12.5640 },
    { id: 'stay-cph', city: 'copenhagen', tier: 'special', name: 'STAY Copenhagen',
      room: '침실 1~2개 아파트(주방)', price: '1박 €200~300', rating: '넓은 아파트형 평 좋음',
      why: ['3명이 넓게 쓰는 아파트, 주방 완비', '이슬란드 브뤼게 운하변, 메트로 1정거장', '4박 연박 할인 가능'],
      lat: 55.6640, lng: 12.5780 }
  ],

  /* ---------- 예약처 ---------- */
  agencies: [
    { name: '하나투어',          url: 'https://www.hanatour.com/',        note: '호텔·에어텔, 오로라 패키지 비교' },
    { name: '모두투어',          url: 'https://www.modetour.com/',        note: '호텔 단품·북유럽 상품' },
    { name: 'NOL 인터파크투어',  url: 'https://travel.interpark.com/',    note: '해외호텔·항공 묶음' },
    { name: '마이리얼트립',      url: 'https://www.myrealtrip.com/',      note: '숙소 + 한국어 오로라/허스키 투어' },
    { name: '여기어때',          url: 'https://www.yeogi.com/',           note: '해외숙소 쿠폰' },
    { name: '트립닷컴(한국어)',  url: 'https://kr.trip.com/',             note: '호텔·항공·현지 기차' }
  ],

  /* ---------- 예산 (1인 기준, 3인 균등 분담) ---------- */
  budget: [
    { item: '국제선 (인천↔헬싱키, 코펜하겐 출발 포함)', perPerson: '150~220만 원', note: '핀에어 다구간. 이미 예약했다면 제외' },
    { item: '야간열차 (헬싱키→로바니에미)', perPerson: '10~17만 원', note: '침대칸 2실을 3명 분담' },
    { item: '항공 (로바니에미→스톡홀름)', perPerson: '20~35만 원', note: '헬싱키 경유, 위탁 수하물 포함' },
    { item: '고속열차 (스톡홀름→코펜하겐)', perPerson: '7~17만 원', note: 'SJ 조기 예매 시 하단' },
    { item: '숙박 12박', perPerson: '120~170만 원', note: '도시마다 한 숙소(이동 3번). 로바니에미 하루를 유리창 객실로 하면 1인 +10~20만 원' },
    { item: '라플란드 액티비티', perPerson: '70~100만 원', note: '오로라 투어 2~3회·허스키+순록·스노모빌+얼음낚시' },
    { item: '스웨덴·덴마크 입장료·교통', perPerson: '30~40만 원', note: '바사·ABBA·스칸센·아이스바·성·미술관·시내 교통권' },
    { item: '식비 (15일)', perPerson: '85~125만 원', note: '스톡홀름·코펜하겐 외식비가 높은 편' },
    { item: '합계', perPerson: '약 490~720만 원', note: '환율 €1≈1,500원, SEK1≈140원, DKK1≈200원 가정' }
  ],

  /* ---------- 팁 ---------- */
  tips: [
    { title: '🌌 오로라 확률 높이기', items: [
      '핵심은 "맑은 하늘 + 어둠". Kp 2~3도 라플란드에선 충분히 보입니다.',
      '앱: My Aurora Forecast, Aurora Alerts(핀란드), FMI 오로라·우주기상 페이지, 구름은 Windy.',
      '21시~01시 사이 30분마다 하늘 확인. 로바니에미 3박 중 첫날 투어는 "체이싱" 상품으로, 남은 이틀은 결과에 따라 조정.',
      '스마트폰 야간 모드(3~10초) + 미니 삼각대. 추위에 배터리 급방전 → 보조배터리 안주머니 보관.'
    ] },
    { title: '🧥 방한 준비물 (라플란드 −15 ~ −30℃ / 스톡홀름·코펜하겐 −5 ~ 3℃)', items: [
      '레이어링: 발열 내의(울/폴리) → 플리스 → 패딩 + 방풍 바지',
      '털모자, 넥워머, 장갑 2겹(얇은 장갑 + 벙어리장갑), 울 양말 여러 켤레',
      '방수·방한 부츠(밑창 미끄럼 방지) — 투어 대부분 방한복·부츠 대여 포함',
      '핫팩, 립밤, 보습크림, 수영복(사우나 3번: 로일리·알라스·하버 사우나), 헤드랜턴'
    ] },
    { title: '🥐 2월에만 먹는 크림 번', items: [
      '2027년 사순절 전 화요일은 2월 9일 — 1월 말부터 세 나라 빵집에 크림 번이 깔립니다.',
      '핀란드 "라스키아이스풀라"(잼·아몬드 크림) · 루네베리 케이크(2/5 루네베리의 날)',
      '스웨덴 "셈라" — 카다멈 번 + 아몬드 페이스트 + 생크림. 스톡홀름 피카 필수',
      '덴마크 "팟텔라운스볼레" — 세 나라 크림 번 비교해 보기'
    ] },
    { title: '📅 예약 우선순위', items: [
      '지금(12월): 로바니에미 숙소 3박(유리창 객실·코티지는 가장 먼저 매진), 허스키·스노모빌 투어(2월 성수기)',
      '출발 2~3개월 전: 산타클로스 익스프레스 침대칸(VR, 판매 오픈 즉시), SJ 스톡홀름→코펜하겐 열차(조기 할인)',
      '1월 초: 로바니에미→스톡홀름 항공, 스톡홀름·코펜하겐 숙소, 로일리·하버 사우나, ABBA 박물관·아이스바',
      '여행자 보험(액티비티 보장 포함) 가입'
    ] },
    { title: '💳 현지 정보', items: [
      '핀란드 유로(€), 스웨덴 크로나(SEK), 덴마크 크로네(DKK) — 세 나라 모두 카드(트래블카드) 결제가 기본. 스웨덴은 현금 안 받는 곳도 많음',
      '시차: 핀란드 한국 −7시간, 스웨덴·덴마크 −8시간',
      '팁 문화 거의 없음. 수돗물 그대로 마셔도 됨. 전압 230V, 한국 플러그 그대로 사용',
      '교통 앱: 헬싱키 HSL, 스톡홀름 SL, 코펜하겐 DOT Mobilbilletter/DSB, 열차 VR·SJ'
    ] }
  ]
};
