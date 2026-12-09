# TECH_SPEC: 북유럽 겨울여행 플래너

## 1. 기술 스택

| 항목 | 선택 | 근거 |
|------|------|------|
| 마크업/스타일 | HTML5 + 순수 CSS(커스텀 프로퍼티) | 빌드 없이 `file://`로 열기 (PRD 제약) |
| 스크립트 | 바닐라 JS (classic script, 모듈 X) | `file://`에서 ES 모듈 CORS 문제 회피 |
| 지도 | Leaflet 1.9.4 (unpkg CDN) + OpenStreetMap 타일 | 무료, API 키 불필요 (PRD 제약) |
| 검증 | Node.js 스크립트 `tests/validate.js` | 데이터 무결성(날짜·좌표·숙소 연결) 자동 검사 |

## 2. 파일 구조

```
src/
├── index.html        # 레이아웃 골격 (헤더, 요약, 일정, 지도, 숙소, 준비 팁)
├── css/style.css     # 테마 토큰(라이트/다크), 반응형 레이아웃
└── js/
    ├── data.js       # 여행 데이터 (window.TRIP) — 콘텐츠 단일 출처
    └── app.js        # 렌더링 + 지도 + 상호작용
tests/
└── validate.js       # node tests/validate.js
```

## 3. 데이터 모델 (`window.TRIP`)

```ts
type Place = { id: string; name: string; local?: string; lat: number; lng: number;
  kind: 'airport'|'station'|'sight'|'activity'|'hotel'|'food'|'aurora'; info: string; check?: boolean };

type Step = { time: string; title: string; desc?: string; place?: string /* Place.id */;
  cost?: string; tip?: string; check?: boolean /* 운영 확인 필요 */ };

type Day = { n: number; date: string /* YYYY-MM-DD */; dow: string; city: string; country: 'KR'|'FI'|'DK'|'SE';
  title: string; summary: string; sun?: string; aurora?: boolean;
  stay: { type: 'hotel'|'train'|'flight'; city?: string /* Hotel.city key */; label: string };
  steps: Step[] };

type Hotel = { id: string; city: 'helsinki'|'rovaniemi'|'saariselka'|'copenhagen'; name: string;
  tier: 'value'|'special'; room: string; price: string; why: string[]; rating: string;
  lat: number; lng: number };

type StayBlock = { city: Hotel['city']; label: string; checkIn: string; checkOut: string; nights: number };

TRIP = { meta, places: Record<string, Place>, days: Day[], hotels: Hotel[], stays: StayBlock[],
  agencies: {name, url, note}[], budget: {item, perPerson, note}[], tips: {title, items[]}[] }
```

## 4. 기능별 구현 명세

### F1 일자별 일정 (PRD 기능 1)
- `renderDayNav()` : 상단 가로 스크롤 칩 `D1 1/29(금)` ×15 + "전체" 칩.
- `renderDays()` : 일자 카드 목록. 카드 = 헤더(일차·날짜·도시·국기) + 요약 + 메타(숙박, 일출/일몰) + 타임라인(Step).
- `aurora: true` → 카드에 🌌 배지 + 보라색 좌측 테두리.
- `check: true` → "운영 확인 필요" 태그.
- 칩 클릭 → `selectDay(n)` : 카드 스크롤 + 지도 갱신 + URL 해시 `#d4`.

### F2 지도 (PRD 기능 2)
- `initMap()` : Leaflet 맵 생성, 실패(`window.L` 없음) 시 지도 영역에 안내 문구만 표시하고 나머지 기능 유지.
- 전체 루트: 일자 순서대로 도시 대표 좌표를 이은 polyline(항공=점선, 육로=실선).
- 장소 마커: `L.circleMarker`, kind별 색상. 팝업 = 이름/현지어/설명/방문 일차/구글맵 링크
  `https://www.google.com/maps/search/?api=1&query={lat},{lng}`.
- `selectDay(n)` : 그날 Step의 place + 숙소 마커로 `fitBounds`, 나머지 마커는 흐리게(opacity 0.25).
- 지도 아래 "그날 장소" 목록, 클릭 시 해당 마커 팝업 열기.

### F3 숙소 (PRD 기능 3)
- `renderStays()` : StayBlock(체크인~체크아웃) 별 섹션 → 해당 city의 Hotel 카드.
- hotels.com 링크: `https://kr.hotels.com/Hotel-Search?destination={name, city}&startDate={checkIn}&endDate={checkOut}&adults=3&rooms=1`.
- 국내 예약처 버튼: agencies 목록(하나투어·모두투어·NOL 인터파크투어·마이리얼트립·여기어때·트립닷컴) + "검색어 복사" 버튼(숙소 영문명 클립보드 복사).
- 숙소 카드의 "지도에서 보기" → 지도 이동 + 팝업.

### 부가 섹션
- 예산 표(1인 기준 범위), 오로라 관측 팁, 방한 준비물, 예약 우선순위 타임라인.

## 5. 테마/반응형
- `:root` 토큰, `@media (prefers-color-scheme: dark)` 다크 토큰, 수동 토글 `data-theme`.
- ≥ 1024px: 일정(좌) + 지도(우, sticky) 2단. 미만: 1단, 지도 높이 320px.

## 6. 검증 매트릭스

| PRD 수용 기준 | 검증 방법 |
|---|---|
| F1 15일·요일 일치 | validate.js: days.length=15, `new Date(date).getDay()`와 dow 비교 |
| F1 일자별 필수 필드 | validate.js: city/stay/steps≥2 |
| F1 오로라 5일 | validate.js: aurora 개수=5 |
| F1 운영 확인 태그 | 렌더 코드에 `check` 처리 존재 |
| F2 전체 루트/일자 확대/팝업 | app.js 코드 리뷰 + 브라우저 스크린샷 |
| F2 지도 실패 시 목록 유지 | `window.L` 가드 |
| F2 좌표 범위 | validate.js: 각 장소가 국가별 바운딩박스 안 |
| F3 도시별 후보 ≥2 | validate.js |
| F3 3인/가격/이유/좌표 | validate.js: 필드 존재 |
| F3 날짜 일치 | validate.js: stays 체크인~아웃 = days의 hotel 숙박일, 총 12박 |
| 모든 step.place 참조 유효 | validate.js |

## 부록 A. Claude 대화창 — 제거됨 (2026-12-06)
- 12-02에 추가했던 `npm start` 서버·대화창·Mac 앱을 사용자 요청으로 제거. 다시 `src/index.html`을 더블클릭(file://)해서 바로 실행하는 정적 페이지로 되돌림.

## 부록 B. 일정 스크롤 → 지도 자동 이동 (2026-12-02)
- 넓은 화면(≥1024px, 일정|지도 나란히)에서 왼쪽 일정을 스크롤하면, 날짜 칩 줄 아래 30% 기준선에 걸친 일자 카드가 자동 선택되고 지도가 그날 장소로 날아가듯 이동(flyTo/flyToBounds 0.9초, 동작 줄이기 설정 시 즉시 이동). 스크롤이 140ms 멈춘 뒤 반영.
- 맨 위(날짜 칩 줄이 아직 붙기 전)나 첫날 카드 위 → 전체 루트. 카드 사이 여백·일정 아래(숙소·예산) → 현재 선택 유지.
- 칩 클릭·숙소 "지도" 버튼 등 자동 스크롤 중에는 지나가는 날을 무시(holdScrollSync). 좁은 화면은 지도가 일정 아래라 자동 이동 없음.
- 칩 줄은 가로로만 움직여 선택 칩을 가운데 정렬(centerChip).
