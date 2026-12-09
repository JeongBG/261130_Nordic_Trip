/* 북유럽 겨울여행 데이터 — 콘텐츠 단일 출처 (TECH_SPEC §3)
 * 가격은 2025~2026년 기준 추정치. 예약 전 반드시 재확인. */
window.TRIP = {
  meta: {
    title: '북유럽 겨울여행',
    period: '2027.01.29(금) – 02.13(토)',
    people: 3,
    route: ['인천', '헬싱키', '로바니에미', '사리셀카', '코펜하겐', '인천'],
    note: '가격·운영시간은 2025~26년 기준 추정치입니다. 예약 직전 공식 사이트에서 다시 확인하세요.'
  },

  /* ---------- 장소 ---------- */
  places: {
    icn:        { name: '인천국제공항', local: 'ICN', lat: 37.4602, lng: 126.4407, kind: 'airport', info: '핀에어 헬싱키행 탑승. 출발 3시간 전 도착 권장.' },
    hel:        { name: '헬싱키 반타 공항', local: 'Helsinki-Vantaa (HEL)', lat: 60.3172, lng: 24.9633, kind: 'airport', info: '시내까지 기차 I/P선 약 30분, HSL ABC존 티켓(약 €4).' },
    helCentral: { name: '헬싱키 중앙역', local: 'Helsingin päärautatieasema', lat: 60.1719, lng: 24.9414, kind: 'station', info: '시벨리우스풍 아르누보 역사. 산타클로스 익스프레스 출발역.' },
    senate:     { name: '원로원 광장 · 헬싱키 대성당', local: 'Senaatintori / Tuomiokirkko', lat: 60.1700, lng: 24.9522, kind: 'sight', info: '헬싱키의 상징. 대성당 내부 무료(운영시간 확인).' },
    uspenski:   { name: '우스펜스키 대성당', local: 'Uspenskin katedraali', lat: 60.1684, lng: 24.9600, kind: 'sight', info: '서유럽 최대 정교회 성당. 붉은 벽돌과 금빛 돔.' },
    market:     { name: '마켓 광장 · 올드 마켓홀', local: 'Kauppatori / Vanha kauppahalli', lat: 60.1672, lng: 24.9528, kind: 'food', info: '연어 수프(로히케이토)와 순록 요리 맛보기. 마켓홀은 일요일 휴무 가능.' },
    esplanadi:  { name: '에스플라나디 공원 · 디자인 디스트릭트', local: 'Esplanadi / Design District', lat: 60.1675, lng: 24.9460, kind: 'sight', info: '마리메꼬·이딸라·아르텍 매장, 카페 에스플라나드의 대형 시나몬롤.' },
    temppeli:   { name: '암석 교회', local: 'Temppeliaukion kirkko', lat: 60.1730, lng: 24.9250, kind: 'sight', info: '바위를 깎아 만든 교회. 입장료 약 €5, 예배 시간 입장 제한.' },
    oodi:       { name: '오디 중앙도서관', local: 'Oodi', lat: 60.1738, lng: 24.9381, kind: 'sight', info: '무료. 3층 "책의 천국"에서 의회당 전망. 화장실·휴식 장소로도 좋음.' },
    kamppi:     { name: '캄피 침묵의 예배당', local: 'Kampin kappeli', lat: 60.1694, lng: 24.9361, kind: 'sight', info: '나무로 만든 원형 예배당. 무료, 조용히 관람.' },
    loyly:      { name: '로일리 사우나', local: 'Löyly', lat: 60.1520, lng: 24.9365, kind: 'activity', info: '바다 옆 디자인 사우나. 2시간 약 €25, 온라인 예약 필수. 겨울 바다 입수 체험 가능. 수영복 지참.' },
    suomenlinna:{ name: '수오멘린나 요새', local: 'Suomenlinna', lat: 60.1454, lng: 24.9881, kind: 'sight', info: '유네스코 세계유산 해상 요새. 마켓 광장에서 HSL 페리 15분(대중교통 티켓 사용).' },
    rovStation: { name: '로바니에미 역', local: 'Rovaniemi', lat: 66.4987, lng: 25.7120, kind: 'station', info: '야간열차 도착. 시내 중심까지 도보 15분/택시 5분.' },
    santaVillage:{ name: '산타클로스 마을', local: 'Santa Claus Village', lat: 66.5436, lng: 25.8473, kind: 'sight', info: '북극선(Arctic Circle) 위의 마을. 입장 무료. 산타 오피스 방문 무료(사진 구매 약 €40~), 산타 중앙우체국에서 엽서 발송(크리스마스 소인 예약 가능). 시내에서 8번 버스 약 20분.' },
    arktikum:   { name: '아크티쿰 과학관', local: 'Arktikum', lat: 66.5098, lng: 25.7320, kind: 'sight', info: '북극권 자연·사미 문화·오로라 원리 전시. 입장 약 €20.' },
    rovCenter:  { name: '로바니에미 시내', local: 'Lordi Square', lat: 66.5028, lng: 25.7285, kind: 'food', info: '순록 스테이크·연어 요리 레스토랑, 마트(K-Citymarket, Prisma)에서 장보기.' },
    huskyFarm:  { name: '허스키·순록 농장 (투어 픽업)', local: 'Rovaniemi 근교', lat: 66.5650, lng: 25.9100, kind: 'activity', info: '투어사 호텔 픽업. 방한복·장화 대여 포함되는 상품이 일반적. 위치는 투어사마다 다름(대략 위치).' },
    rovAurora:  { name: '오로라 헌팅 포인트 (로바니에미 근교)', local: 'Aurora hunting', lat: 66.6200, lng: 25.6000, kind: 'aurora', info: '가이드가 구름 없는 곳을 찾아 이동(버스 체이싱). 21시~01시 전후. 위치는 당일 날씨에 따라 다름.' },
    saariselka: { name: '사리셀카 마을', local: 'Saariselkä', lat: 68.4180, lng: 27.4140, kind: 'sight', info: '북위 68도 리조트 마을. 빛공해가 적어 오로라 관측에 유리. 마트 K-Market 있음.' },
    kaunispaa:  { name: '카우니스파 펠(언덕)', local: 'Kaunispää', lat: 68.4320, lng: 27.4310, kind: 'aurora', info: '마을에서 도보 약 40분(오르막) 또는 택시. 정상에서 360도 오로라 관측. 매우 추우니 완전 방한 필수.' },
    ivalo:      { name: '이발로 공항', local: 'Ivalo (IVL)', lat: 68.6073, lng: 27.4053, kind: 'airport', info: '사리셀카에서 차로 약 25분. 공항버스는 항공편 시간에 맞춰 운행.' },
    siida:      { name: '시이다 사미 박물관', local: 'Siida, Inari', lat: 68.9070, lng: 27.0300, kind: 'sight', info: '사미(원주민) 문화와 북극 자연 박물관. 입장 약 €20. 사리셀카에서 버스/차 약 1시간.' },
    inariLake:  { name: '이나리 호수 얼음낚시', local: 'Inarijärvi', lat: 68.9200, lng: 27.0700, kind: 'activity', info: '얼음에 구멍을 뚫고 낚시하는 체험(투어 약 €90~). 순록 썰매와 묶은 상품도 있음.' },
    cph:        { name: '코펜하겐 공항', local: 'Kastrup (CPH)', lat: 55.6180, lng: 12.6508, kind: 'airport', info: '메트로 M2로 시내(콩겐스 뉘토르)까지 약 15분, 기차로 중앙역 13분. 1~4존 티켓 약 DKK 30.' },
    cphCentral: { name: '코펜하겐 중앙역', local: 'København H', lat: 55.6727, lng: 12.5647, kind: 'station', info: '당일치기 기차 출발역. DSB 앱으로 티켓 구매.' },
    nyhavn:     { name: '뉘하운', local: 'Nyhavn', lat: 55.6798, lng: 12.5907, kind: 'sight', info: '알록달록한 운하 집들. 운하 투어 출발지. 저녁 조명이 예쁨.' },
    canal:      { name: '운하 보트 투어', local: 'Stromma / Netto-Bådene', lat: 55.6790, lng: 12.5880, kind: 'activity', info: '약 1시간. 겨울에는 지붕 있는 보트로 운행(편수 적음, 시간 확인). 약 DKK 100~130.', check: true },
    amalienborg:{ name: '아말리엔보르 궁전', local: 'Amalienborg', lat: 55.6840, lng: 12.5930, kind: 'sight', info: '덴마크 왕실 거처. 매일 12:00 근위병 교대식(무료).' },
    marble:     { name: '프레데릭 교회(대리석 교회)', local: "Frederiks Kirke", lat: 55.6851, lng: 12.5893, kind: 'sight', info: '거대한 돔. 내부 무료.' },
    mermaid:    { name: '인어공주 동상 · 카스텔레트', local: 'Den lille Havfrue / Kastellet', lat: 55.6929, lng: 12.5993, kind: 'sight', info: '작은 동상이니 기대는 적당히. 별 모양 요새 카스텔레트 산책과 함께.' },
    rosenborg:  { name: '로센보르 성', local: 'Rosenborg Slot', lat: 55.6858, lng: 12.5773, kind: 'sight', info: '왕관·보석 전시. 겨울 단축 운영(월요일 휴무 가능), 입장 약 DKK 140.', check: true },
    stroget:    { name: '스트뢰에 거리 · 라운드 타워', local: 'Strøget / Rundetårn', lat: 55.6790, lng: 12.5770, kind: 'sight', info: '보행자 쇼핑 거리. 라운드 타워는 계단 없는 나선 경사로로 올라가는 전망대(약 DKK 40).' },
    christiansborg:{ name: '크리스티안보르 궁전', local: 'Christiansborg', lat: 55.6761, lng: 12.5800, kind: 'sight', info: '국회의사당. 탑 전망대 무료(줄 설 수 있음), 왕실 응접실 유료.' },
    saviour:    { name: '구세주 교회 나선 첨탑', local: "Vor Frelsers Kirke", lat: 55.6728, lng: 12.5944, kind: 'sight', info: '건물 바깥으로 도는 나선 계단 전망. 눈·강풍 시 첨탑 폐쇄.', check: true },
    christiania:{ name: '크리스티아니아', local: 'Freetown Christiania', lat: 55.6732, lng: 12.5995, kind: 'sight', info: '자치 공동체 지역. Pusher Street 일대는 사진 촬영 금지 — 규칙 준수.' },
    copenhill:  { name: '코펜힐', local: 'CopenHill', lat: 55.6826, lng: 12.6223, kind: 'activity', info: '쓰레기 소각장 지붕 위 인공 스키장·전망대. 지붕 산책로/전망은 저렴, 스키 체험 가능(운영 확인).', check: true },
    sauna:      { name: '하버 사우나 (코펜핫/라 반치나)', local: 'CopenHot, Refshaleøen', lat: 55.6930, lng: 12.6120, kind: 'activity', info: '바닷가 사우나 + 겨울 바다 입수. 사전 예약.' },
    torvehallerne:{ name: '토르브할레르네 시장', local: 'Torvehallerne', lat: 55.6837, lng: 12.5697, kind: 'food', info: '스뫼레브뢰(오픈 샌드위치), 페이스트리, 커피. 점심 장소로 추천.' },
    tivoli:     { name: '티볼리 공원', local: 'Tivoli Gardens', lat: 55.6737, lng: 12.5681, kind: 'sight', info: '2월은 정규 휴장인 해가 많음(겨울 이벤트 여부 확인). 운영 시 저녁 조명 추천. 옆 티볼리 푸드홀은 연중 운영.', check: true },
    frederiksborg:{ name: '프레데릭스보르 성', local: 'Frederiksborg Slot, Hillerød', lat: 55.9364, lng: 12.3009, kind: 'sight', info: '호수 위 르네상스 성 + 국립역사박물관. 중앙역 → 힐레뢰드 S-tog 약 40분.' },
    kronborg:   { name: '크론보르 성', local: 'Kronborg Slot, Helsingør', lat: 56.0390, lng: 12.6213, kind: 'sight', info: '햄릿의 무대, 유네스코 세계유산. 바다 건너 스웨덴이 보임.' },
    louisiana:  { name: '루이지애나 현대미술관', local: 'Louisiana, Humlebæk', lat: 55.9690, lng: 12.5430, kind: 'sight', info: '바다를 낀 세계적 현대미술관. 월요일 휴관 가능 — D11 순서는 요일 맞춰 조정.', check: true },
    odense:     { name: '오덴세 안데르센 박물관', local: 'H.C. Andersens Hus, Odense', lat: 55.3990, lng: 10.3913, kind: 'sight', info: '쿠마 겐고 설계 신관. 생가 마을 산책. 중앙역에서 기차 약 1시간 15분.' },
    malmo:      { name: '말뫼 · 룬드 (스웨덴)', local: 'Malmö / Lund', lat: 55.6090, lng: 13.0010, kind: 'sight', info: '외레순 다리 기차 35분. 터닝 토르소, 구시가, 룬드 대성당. 여권 지참(국경 검문 가능).' },
    viking:     { name: '바이킹선 박물관 · 로스킬레 대성당', local: 'Vikingeskibsmuseet / Roskilde Domkirke', lat: 55.6505, lng: 12.0800, kind: 'sight', info: '실제 바이킹 배 5척. 대성당은 덴마크 왕실 묘역(유네스코). 중앙역에서 25분.' },
    shopping:   { name: '쇼핑 (일룸·로열코펜하겐·레고)', local: 'Amagertorv', lat: 55.6786, lng: 12.5786, kind: 'food', info: '로열 코펜하겐 플래그십, 일룸 백화점, 헤이 하우스, 레고 스토어. 택스리펀드 서류 챙기기.' }
  },

  /* ---------- 일정 ---------- */
  days: [
    { n: 1, date: '2027-01-29', dow: '금', city: '인천', country: 'KR', title: '출국',
      summary: '23:00 핀에어로 헬싱키 출발 → 현지 05:40 도착. 기내에서 시차 적응(핀란드 = 한국 −7시간).',
      stay: { type: 'flight', label: '기내 1박' },
      steps: [
        { time: '20:00', title: '인천공항 도착 · 체크인', place: 'icn', tip: '보조배터리는 기내 수하물로. 유심/eSIM은 미리 구매(핀란드·덴마크 모두 EU 로밍 상품 사용 가능).' },
        { time: '23:00', title: '인천 → 헬싱키 출발', desc: '비행시간 약 13~14시간(러시아 영공 우회). 헬싱키 도착 1/30(토) 05:40.', tip: '이륙 직후 바로 자두기 — 도착하면 헬싱키는 새벽이라 바로 하루가 시작됨.' }
      ] },

    { n: 2, date: '2027-01-30', dow: '토', city: '헬싱키', country: 'FI', title: '헬싱키 도심 하루',
      summary: '05:40 새벽 도착. 짐을 맡기고 오전에 핵심 명소를 돈 뒤 낮잠, 저녁엔 핀란드식 사우나로 피로 풀기.',
      sun: '일출 08:42 · 일몰 16:24',
      stay: { type: 'hotel', city: 'helsinki', label: '헬싱키 1박' },
      steps: [
        { time: '05:40', title: '헬싱키 공항 도착 · 입국 심사', place: 'hel', tip: '새벽이라 입국 심사가 빠른 편. 공항 화장실에서 세수·옷 갈아입기.' },
        { time: '06:30', title: '공항 → 기차로 중앙역 (약 30분)', place: 'hel', cost: '1인 약 €4 (HSL ABC존)', tip: 'HSL 앱에서 24시간권(ABC, 약 €15) 사면 이틀 이동이 편함. 기차는 새벽 5시대부터 운행.' },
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

    { n: 3, date: '2027-01-31', dow: '일', city: '헬싱키', country: 'FI', title: '수오멘린나 & 야간열차',
      summary: '얼어붙은 바다 위 요새를 걷고, 저녁에 침대칸 야간열차로 북극권까지 이동.',
      sun: '일출 08:39 · 일몰 16:27',
      stay: { type: 'train', label: '산타클로스 익스프레스 침대칸' },
      steps: [
        { time: '09:30', title: '체크아웃 · 짐 보관', desc: '중앙역 코인 로커 또는 숙소에 보관.', place: 'helCentral' },
        { time: '10:00', title: '마켓 광장에서 페리 → 수오멘린나', place: 'suomenlinna', cost: 'HSL 티켓으로 탑승', tip: '바닷바람이 매우 차가우니 방한 장갑·모자 필수.' },
        { time: '13:30', title: '시내 복귀 · 점심', place: 'market' },
        { time: '15:00', title: '디자인 디스트릭트 · 아카테미넨 서점 · 카페', place: 'esplanadi' },
        { time: '17:30', title: '마트에서 열차 간식 구입', place: 'helCentral', tip: '침대칸에 식당칸 있음. 간단한 아침거리 챙기기.' },
        { time: '19:00경', title: '산타클로스 익스프레스 탑승 (헬싱키 → 로바니에미)', place: 'helCentral', cost: '2인 침대칸 1실 €150~250', tip: '3명이면 2인실 2개(1명은 1인 사용) 또는 2인실+좌석. VR 앱으로 3개월 전 오픈 즉시 예약. 시간표 확인.', check: true }
      ] },

    { n: 4, date: '2027-02-01', dow: '월', city: '로바니에미', country: 'FI', title: '산타클로스 마을 & 첫 오로라',
      summary: '아침에 북극권 도착. 북극선을 넘고 산타를 만난 뒤, 밤엔 첫 오로라 헌팅.',
      sun: '일출 09:22 · 일몰 15:39', aurora: true,
      stay: { type: 'hotel', city: 'rovaniemi', label: '로바니에미 1/2박' },
      steps: [
        { time: '08:00경', title: '로바니에미 도착 → 숙소 짐 맡기기', place: 'rovStation' },
        { time: '10:00', title: '산타클로스 마을: 북극선 · 산타 오피스 · 산타 우체국', place: 'santaVillage', cost: '입장 무료 / 산타 사진 €40~', tip: '오전이 산타 오피스 대기 짧음. 우체국에서 한국으로 엽서 보내기.' },
        { time: '13:00', title: '점심: 마을 내 레스토랑 또는 스노우맨 월드', place: 'santaVillage', tip: '스노우맨 월드 얼음 미끄럼틀·아이스바(운영 확인).', check: true },
        { time: '15:30', title: '시내 복귀 · 체크인 · 휴식', place: 'rovCenter', tip: '오로라 투어 전 2시간 휴식 + 내복 착용.' },
        { time: '17:30', title: '저녁: 순록 스테이크', place: 'rovCenter', cost: '1인 €30~45' },
        { time: '21:00', title: '🌌 오로라 헌팅 투어 #1', place: 'rovAurora', cost: '1인 €100~150', tip: '"구름 피해 이동(체이싱)" + 사진 촬영 포함 상품 선택. 국내 마이리얼트립·클룩 한국어 투어도 있음.' }
      ] },

    { n: 5, date: '2027-02-02', dow: '화', city: '로바니에미', country: 'FI', title: '허스키 썰매 & 순록',
      summary: '라플란드 대표 체험 두 가지를 하루에. 오후엔 박물관에서 오로라 원리 공부.',
      sun: '일출 09:18 · 일몰 15:43', aurora: true,
      stay: { type: 'hotel', city: 'rovaniemi', label: '로바니에미 2/2박' },
      steps: [
        { time: '09:30', title: '허스키 썰매 + 순록 농장 콤보 투어', place: 'huskyFarm', cost: '1인 €180~260 (반나절)', tip: '썰매는 2인 1조가 기본 — 3명이면 1명이 추가 요금 또는 가이드 동승. 예약 시 확인.' },
        { time: '14:00', title: '아크티쿰 과학관', place: 'arktikum', cost: '1인 약 €20' },
        { time: '16:30', title: '마트 장보기 · 숙소 사우나', place: 'rovCenter', tip: '내일 버스 이동용 간식, 사리셀카 숙소 취사용 식재료 구입(사리셀카 물가가 더 비쌈).' },
        { time: '21:00', title: '🌌 오로라 관측 #2', place: 'rovAurora', desc: '전날 투어에서 못 봤다면 다른 투어(오로라 캠프·불가 썰매 등) 재도전. 봤다면 숙소 근처 강변에서 자유 관측.', tip: 'Kp지수보다 구름이 더 중요. "Aurora Alert Realtime", FMI 오로라 예보 확인.' }
      ] },

    { n: 6, date: '2027-02-03', dow: '수', city: '사리셀카', country: 'FI', title: '더 북쪽으로',
      summary: '버스로 북위 68도 사리셀카로 이동. 빛공해 없는 펠(언덕) 위에서 오로라.',
      sun: '일출 09:28 · 일몰 15:20', aurora: true,
      stay: { type: 'hotel', city: 'saariselka', label: '사리셀카 1/3박' },
      steps: [
        { time: '08:30', title: '로바니에미 → 사리셀카 버스 (약 4시간)', place: 'rovCenter', cost: '1인 €60~80 (Matkahuolto/Eskelisen)', tip: '대안: 렌터카(3명 분담 시 경제적, 단 겨울 운전 경험 필수·국제운전면허증).', check: true },
        { time: '13:00', title: '사리셀카 도착 · 체크인 · 점심', place: 'saariselka' },
        { time: '14:00', title: '카우니스파 펠에서 극야 일몰', place: 'kaunispaa', tip: '해가 낮게 떠 오후 내내 분홍빛 하늘. 일몰(15:20) 전후 블루 아워가 장관.' },
        { time: '17:00', title: '숙소 취사 저녁 · 사우나', place: 'saariselka' },
        { time: '21:00', title: '🌌 오로라 관측 #3 (자유 관측)', place: 'kaunispaa', tip: '마을 불빛에서 5분만 벗어나도 충분. 헤드랜턴(빨간 불) 준비.' }
      ] },

    { n: 7, date: '2027-02-04', dow: '목', city: '사리셀카', country: 'FI', title: '스노모빌 & 유리 지붕 오로라',
      summary: '설원을 스노모빌로 달리고, 밤엔 침대에 누워 오로라를 기다리는 특별한 하루.',
      sun: '일출 09:24 · 일몰 15:24', aurora: true,
      stay: { type: 'hotel', city: 'saariselka', label: '사리셀카 2/3박' },
      steps: [
        { time: '10:00', title: '스노모빌 사파리 (2~3시간)', place: 'saariselka', cost: '1인 €150~200 (2인 1대 기준)', tip: '운전에는 일반 운전면허증 필요. 3명이면 2인 1대 + 1인 1대.' },
        { time: '14:00', title: '점심 · 휴식', place: 'saariselka' },
        { time: '16:00', title: '선택: 순록 썰매 / 스노슈잉 / 스파', place: 'saariselka', desc: '홀리데이클럽 스파 수영장(유료)에서 몸 녹이기.' },
        { time: '20:00', title: '🌌 오로라 관측 #4 — 오로라 투어', place: 'kaunispaa', tip: '숙소를 옮기지 않고 투어로 해결: 스노모빌·순록 썰매 오로라 투어(1인 €100~150). 오로라 캐빈에 묵는다면 객실에서 관측.' }
      ] },

    { n: 8, date: '2027-02-05', dow: '금', city: '이나리', country: 'FI', title: '사미 문화와 얼음낚시',
      summary: '원주민 사미의 땅 이나리에서 문화와 얼어붙은 호수 체험. 마지막 오로라의 밤.',
      sun: '일출 09:19 · 일몰 15:29', aurora: true,
      stay: { type: 'hotel', city: 'saariselka', label: '사리셀카 3/3박' },
      steps: [
        { time: '09:30', title: '사리셀카 → 이나리 (버스·투어 약 1시간)', place: 'siida' },
        { time: '10:30', title: '시이다 사미 박물관', place: 'siida', cost: '1인 약 €20', tip: '2월 6일은 사미 국경일. 2월 5일은 루네베리의 날 — 카페에서 "루네베리 토르투" 케이크 맛보기.' },
        { time: '13:00', title: '이나리 호수 얼음낚시', place: 'inariLake', cost: '1인 €90~130 (투어)', tip: '"Inari ice fishing" 투어 또는 사리셀카 출발 얼음낚시+순록 콤보 상품.' },
        { time: '16:30', title: '사리셀카 복귀 · 짐 정리', place: 'saariselka' },
        { time: '21:00', title: '🌌 오로라 관측 #5 (마지막 기회)', place: 'kaunispaa', desc: '아직 못 봤다면 오로라 투어(스노모빌·썰매 오로라 투어) 이용.' }
      ] },

    { n: 9, date: '2027-02-06', dow: '토', city: '→ 코펜하겐', country: 'DK', title: '라플란드 → 코펜하겐',
      summary: '이발로에서 헬싱키를 거쳐 코펜하겐으로. 저녁 뉘하운 야경으로 덴마크 시작.',
      sun: '일출 07:55 · 일몰 16:52 (코펜하겐)',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 1/6박' },
      steps: [
        { time: '오전', title: '체크아웃 → 이발로 공항', place: 'ivalo', tip: '공항버스(항공편 연계) 또는 택시 약 25분.' },
        { time: '정오 전후', title: '이발로 → 헬싱키 → 코펜하겐 (핀에어 연결편)', place: 'hel', cost: '1인 €150~250', tip: '한 장의 예약(연결 항공권)으로 끊으면 지연 시 보호받음. 위탁 수하물 포함 요금 확인.', check: true },
        { time: '17:00', title: '코펜하겐 공항 → 시내 → 체크인', place: 'cph', cost: '1인 약 DKK 30' },
        { time: '19:00', title: '뉘하운 야경 · 저녁', place: 'nyhavn', tip: '뉘하운 레스토랑은 비싸니 근처 골목이나 푸드홀 추천.' }
      ] },

    { n: 10, date: '2027-02-07', dow: '일', city: '코펜하겐', country: 'DK', title: '코펜하겐 클래식',
      summary: '운하, 왕궁, 인어공주, 왕관 보석 — 코펜하겐 핵심을 도보로.',
      sun: '일출 07:53 · 일몰 16:54',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 2/6박' },
      steps: [
        { time: '10:00', title: '운하 보트 투어', place: 'canal', cost: '1인 약 DKK 120', check: true },
        { time: '11:30', title: '프레데릭 교회(대리석 교회)', place: 'marble' },
        { time: '12:00', title: '아말리엔보르 근위병 교대식', place: 'amalienborg', tip: '11:30 궁전 광장 도착.' },
        { time: '13:00', title: '카스텔레트 산책 · 인어공주 동상', place: 'mermaid' },
        { time: '14:30', title: '점심: 토르브할레르네 스뫼레브뢰', place: 'torvehallerne', cost: '1인 DKK 120~180' },
        { time: '15:30', title: '로센보르 성 (왕관 보석)', place: 'rosenborg', check: true },
        { time: '17:00', title: '스트뢰에 · 라운드 타워 야경', place: 'stroget' }
      ] },

    { n: 11, date: '2027-02-08', dow: '월', city: '북셸란', country: 'DK', title: '덴마크 성 투어',
      summary: '기차로 세 곳을 잇는 북셸란 당일치기. 월요일 휴관을 피하려면 D12와 바꿔도 됨.',
      sun: '일출 07:51 · 일몰 16:56',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 3/6박' },
      steps: [
        { time: '08:30', title: '중앙역 → 힐레뢰드 (S-tog 약 40분)', place: 'cphCentral', tip: '하루 여러 구간 → DSB "City Pass Large"가 아닌 구간권/Rejsekort 앱 이용.' },
        { time: '09:30', title: '프레데릭스보르 성', place: 'frederiksborg', cost: '1인 약 DKK 100' },
        { time: '12:30', title: '헬싱외르로 이동 · 점심', place: 'kronborg' },
        { time: '13:30', title: '크론보르 성 (햄릿의 성)', place: 'kronborg', cost: '1인 약 DKK 140' },
        { time: '15:30', title: '루이지애나 현대미술관', place: 'louisiana', cost: '1인 약 DKK 165', tip: '루이지애나가 월요일 휴관이면 이 날을 D12와 교환.', check: true },
        { time: '18:30', title: '코펜하겐 복귀 · 저녁', place: 'cphCentral' }
      ] },

    { n: 12, date: '2027-02-09', dow: '화', city: '코펜하겐', country: 'DK', title: '전망대 · 크리스티아니아 · 사우나',
      summary: '코펜하겐의 다른 얼굴. 마무리는 덴마크식 바다 사우나.',
      sun: '일출 07:49 · 일몰 16:58',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 4/6박' },
      steps: [
        { time: '10:00', title: '크리스티안보르 궁전 탑 전망대', place: 'christiansborg', cost: '탑 무료' },
        { time: '11:30', title: '구세주 교회 나선 첨탑', place: 'saviour', check: true },
        { time: '12:30', title: '크리스티아니아 산책 · 점심', place: 'christiania' },
        { time: '14:30', title: '코펜힐 (소각장 위 스키장)', place: 'copenhill', check: true },
        { time: '17:00', title: '하버 사우나 + 겨울 바다 입수', place: 'sauna', cost: '1인 DKK 150~250' },
        { time: '19:30', title: '저녁: 티볼리 푸드홀', place: 'tivoli', tip: '티볼리 공원 겨울 운영 여부 확인.', check: true }
      ] },

    { n: 13, date: '2027-02-10', dow: '수', city: '오덴세 / 말뫼', country: 'DK', title: '당일치기: 안데르센 or 스웨덴',
      summary: 'A안 오덴세(안데르센 동화 마을) / B안 스웨덴 말뫼·룬드(3개국 여행 완성). 취향대로.',
      sun: '일출 07:47 · 일몰 17:01',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 5/6박' },
      steps: [
        { time: '09:00', title: 'A안: 중앙역 → 오덴세 (기차 1시간 15분)', place: 'odense', cost: '왕복 1인 DKK 400~600 (조기 예매 할인)' },
        { time: '10:30', title: 'A안: 안데르센 박물관 · 생가 마을', place: 'odense', cost: '1인 약 DKK 165' },
        { time: '09:30', title: 'B안: 외레순 다리 건너 말뫼 · 룬드', place: 'malmo', cost: '왕복 1인 약 DKK 200', tip: '여권 필수. 스웨덴은 크로나(SEK) — 카드 결제 거의 모두 가능.' },
        { time: '18:00', title: '코펜하겐 복귀 · 자유 저녁', place: 'cphCentral' }
      ] },

    { n: 14, date: '2027-02-11', dow: '목', city: '로스킬레', country: 'DK', title: '바이킹 & 마지막 쇼핑',
      summary: '오전 바이킹의 도시 로스킬레, 오후엔 기념품 쇼핑과 송별 만찬.',
      sun: '일출 07:45 · 일몰 17:03',
      stay: { type: 'hotel', city: 'copenhagen', label: '코펜하겐 6/6박' },
      steps: [
        { time: '09:00', title: '중앙역 → 로스킬레 (25분)', place: 'cphCentral' },
        { time: '09:45', title: '바이킹선 박물관 · 로스킬레 대성당', place: 'viking', cost: '1인 DKK 150~200' },
        { time: '13:30', title: '코펜하겐 복귀 · 쇼핑', place: 'shopping', tip: '같은 매장 DKK 300 이상 구매 시 택스리펀드. 출국 공항(코펜하겐)에서 처리.' },
        { time: '18:30', title: '송별 만찬 (덴마크 전통 요리 또는 뉴 노르딕)', place: 'stroget', cost: '1인 DKK 300~600' },
        { time: '21:00', title: '짐 싸기 · 온라인 체크인', place: 'cphCentral' }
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
    { city: 'helsinki',   label: '헬싱키',     checkIn: '2027-01-30', checkOut: '2027-01-31', nights: 1 },
    { city: 'rovaniemi',  label: '로바니에미', checkIn: '2027-02-01', checkOut: '2027-02-03', nights: 2 },
    { city: 'saariselka', label: '사리셀카',   checkIn: '2027-02-03', checkOut: '2027-02-06', nights: 3 },
    { city: 'copenhagen', label: '코펜하겐',   checkIn: '2027-02-06', checkOut: '2027-02-12', nights: 6 }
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
      why: ['산타클로스 마을 도보 1분', '코티지마다 개인 사우나·간이 주방', '시내보다 어두워 숙소 앞 오로라 관측 가능'],
      lat: 66.5430, lng: 25.8440 },

    { id: 'santas-tunturi', city: 'saariselka', tier: 'value', name: "Santa's Hotel Tunturi",
      room: '아파트형(주방 포함) 3인 가능', price: '1박 €150~230', rating: '사리셀카에서 평 좋은 편',
      why: ['3박 한 곳에서 — 주방 있는 아파트형이라 취사로 식비 절약', '마을 중심, 카우니스파 등산로 근처', '스파 이용권 포함 상품 있음'],
      lat: 68.4185, lng: 27.4105 },
    { id: 'holiday-club', city: 'saariselka', tier: 'value', name: 'Holiday Club Saariselkä',
      room: '호텔룸/아파트먼트', price: '1박 €140~220', rating: '스파 수영장으로 인기',
      why: ['실내 스파 수영장(투숙객 할인)', '각종 사파리 투어 데스크', '마을 중심'],
      lat: 68.4167, lng: 27.4150 },
    { id: 'star-arctic', city: 'saariselka', tier: 'special', name: 'Star Arctic Hotel (Aurora Cabin)',
      room: '오로라 캐빈(유리창 벽) — 3인 가능 객실 확인', price: '1박 €300~500', rating: '펠 정상 위치, 평 매우 좋음',
      why: ['카우니스파 정상 — 침대에서 오로라 관측', '3박 모두 묵으면 숙소 이동 없이 매일 밤 객실에서 관측', '오로라 알림 서비스'],
      lat: 68.4295, lng: 27.4280 },
    { id: 'nlv', city: 'saariselka', tier: 'special', name: 'Northern Lights Village Saariselkä',
      room: '유리 지붕 오로라 캐빈', price: '1박 €350~550', rating: '유리 지붕 캐빈 대표 숙소',
      why: ['천장 전체가 유리 — 누워서 오로라', '오로라 알람(깨워줌)', '예산이 되면 3박 통째로 — 중간에 숙소를 옮기지 않아도 됨'],
      lat: 68.4110, lng: 27.4300 },

    { id: 'cabinn-city', city: 'copenhagen', tier: 'value', name: 'Cabinn City',
      room: '트리플/패밀리 캐빈(2층 침대)', price: '1박 €140~200', rating: '저렴·청결 평',
      why: ['코펜하겐 중앙역·티볼리 도보 5분', '3인 객실 요금이 시내 최저 수준', '방은 작지만 6박 동안 당일치기 이동이 매우 편리'],
      lat: 55.6716, lng: 12.5713 },
    { id: 'steel-house', city: 'copenhagen', tier: 'value', name: 'Steel House Copenhagen',
      room: '프라이빗 3~4인실', price: '1박 €130~200', rating: '시설·위치 평 좋음',
      why: ['중앙역 도보 7분', '수영장·공용 주방(외식비 절약)', '프라이빗룸이라 호스텔이지만 쾌적'],
      lat: 55.6767, lng: 12.5640 },
    { id: 'stay-cph', city: 'copenhagen', tier: 'special', name: 'STAY Copenhagen',
      room: '침실 1~2개 아파트(주방)', price: '1박 €200~300', rating: '넓은 아파트형 평 좋음',
      why: ['3명이 넓게 쓰는 아파트, 주방 완비', '이슬란드 브뤼게 운하변, 메트로 1정거장', '장기 숙박(6박) 할인 가능'],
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
    { item: '버스 (로바니에미→사리셀카)', perPerson: '9~12만 원', note: '' },
    { item: '항공 (이발로→헬싱키→코펜하겐)', perPerson: '22~37만 원', note: '위탁 수하물 포함' },
    { item: '숙박 12박', perPerson: '120~170만 원', note: '도시마다 한 숙소(이동 3번). 사리셀카를 오로라 캐빈 3박으로 하면 1인 +20~40만 원' },
    { item: '라플란드 액티비티', perPerson: '90~130만 원', note: '오로라 투어·허스키+순록·스노모빌·얼음낚시' },
    { item: '덴마크 입장료·교통', perPerson: '25~35만 원', note: '성·박물관·당일치기 기차' },
    { item: '식비 (15일)', perPerson: '80~120만 원', note: '라플란드 취사 병행 시 하단' },
    { item: '합계', perPerson: '약 500~740만 원', note: '환율 €1≈1,500원, DKK1≈200원 가정' }
  ],

  /* ---------- 팁 ---------- */
  tips: [
    { title: '🌌 오로라 확률 높이기', items: [
      '핵심은 "맑은 하늘 + 어둠". Kp 2~3도 라플란드에선 충분히 보입니다.',
      '앱: My Aurora Forecast, Aurora Alerts(핀란드), FMI 오로라·우주기상 페이지, 구름은 Windy.',
      '21시~01시 사이 30분마다 하늘 확인. 첫날 못 봐도 5박 중 기회가 남아 있습니다.',
      '스마트폰 야간 모드(3~10초) + 미니 삼각대. 추위에 배터리 급방전 → 보조배터리 안주머니 보관.'
    ] },
    { title: '🧥 방한 준비물 (라플란드 −15 ~ −30℃)', items: [
      '레이어링: 발열 내의(울/폴리) → 플리스 → 패딩 + 방풍 바지',
      '털모자, 넥워머, 장갑 2겹(얇은 장갑 + 벙어리장갑), 울 양말 여러 켤레',
      '방수·방한 부츠(밑창 미끄럼 방지) — 투어 대부분 방한복·부츠 대여 포함',
      '핫팩, 립밤, 보습크림, 수영복(사우나), 헤드랜턴'
    ] },
    { title: '📅 예약 우선순위', items: [
      '지금(12월): 사리셀카 숙소 3박 — 오로라 캐빈으로 할 거면 가장 먼저 매진',
      '12월 중: 라플란드 숙소, 허스키·스노모빌 투어(2월 성수기)',
      '출발 2~3개월 전: 산타클로스 익스프레스 침대칸(VR, 판매 오픈 즉시)',
      '1월 초: 이발로→코펜하겐 항공, 코펜하겐 숙소, 로일리 사우나·하버 사우나',
      '여행자 보험(액티비티 보장 포함) 가입'
    ] },
    { title: '💳 현지 정보', items: [
      '핀란드 유로(€), 덴마크 크로네(DKK) — 두 나라 모두 카드(트래블카드) 결제가 기본',
      '팁 문화 거의 없음. 수돗물 그대로 마셔도 됨',
      '전압 230V, 한국 플러그 그대로 사용',
      '헬싱키 HSL 앱, 코펜하겐 DOT Mobilbilletter/DSB 앱으로 교통권 구매'
    ] }
  ]
};
