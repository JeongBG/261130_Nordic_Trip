// node tests/validate.js — 여행 데이터 무결성 검사 (TECH_SPEC §6)
const path = require('path');
global.window = {};
require(path.join(__dirname, '../src/js/data.js'));
const T = window.TRIP;

let fail = 0, pass = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log('FAIL:', msg); } };
const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

// F1: 15일, 날짜 연속, 요일 일치
ok(T.days.length === 15, 'days.length === 15');
T.days.forEach((d, i) => {
  ok(d.n === i + 1, `D${i + 1} 번호`);
  ok(d.date === addDays('2027-01-29', i), `D${d.n} 날짜 연속 (${d.date})`);
  ok(DOW[new Date(d.date + 'T00:00:00Z').getUTCDay()] === d.dow, `D${d.n} 요일 ${d.dow}`);
  ok(d.city && d.title && d.summary && d.stay && d.stay.label, `D${d.n} 필수 필드`);
  ok(d.steps.length >= 2, `D${d.n} 일정 2개 이상`);
  d.steps.forEach((s) => ok(!s.place || T.places[s.place], `D${d.n} place 참조 "${s.place}"`));
  if (d.stay.type === 'hotel') ok(T.stays.some((s) => s.city === d.stay.city), `D${d.n} stay.city 연결`);
});
ok(T.days[0].dow === '금' && T.days[14].dow === '금', '1/29·2/12 금요일');
ok(T.days.filter((d) => d.aurora).length === 5, '오로라 관측일 5일');

// F2: 좌표 범위 (국가별 대략 바운딩박스)
const BOX = { KR: [33, 39, 124, 132], FI: [59.5, 70.2, 19, 32], DK: [54.5, 57.8, 8, 13], SE: [55, 56.5, 12.5, 14.5] };
const placeCountry = (p) => (p.lng > 100 ? 'KR' : p.lat > 59 ? 'FI' : p.lng > 12.7 ? 'SE' : 'DK');
Object.entries(T.places).forEach(([id, p]) => {
  const [a, b, c, d] = BOX[placeCountry(p)];
  ok(p.lat >= a && p.lat <= b && p.lng >= c && p.lng <= d, `place ${id} 좌표 범위`);
  ok(p.name && p.info && p.kind, `place ${id} 필드`);
});

// F3: 숙소
const CITY_BOX = { helsinki: [60.1, 60.35, 24.8, 25.1], rovaniemi: [66.4, 66.6, 25.6, 25.95], saariselka: [68.3, 68.5, 27.3, 27.5], copenhagen: [55.6, 55.75, 12.45, 12.7] };
T.stays.forEach((st) => {
  const hs = T.hotels.filter((h) => h.city === st.city);
  ok(hs.length >= 2, `${st.label} 숙소 후보 2개 이상`);
  ok(addDays(st.checkIn, st.nights) === st.checkOut, `${st.label} 박수 = 체크아웃-체크인`);
  // 체크인~체크아웃 전날까지 모든 날이 해당 도시 호텔 숙박이어야 함
  for (let i = 0; i < st.nights; i++) {
    const day = T.days.find((d) => d.date === addDays(st.checkIn, i));
    ok(day && day.stay.type === 'hotel' && day.stay.city === st.city, `${st.label} ${addDays(st.checkIn, i)} 숙박일 일치`);
  }
  hs.forEach((h) => {
    ok(h.room && h.price && h.why.length >= 2 && h.rating, `${h.name} 필드`);
    const [a, b, c, d] = CITY_BOX[h.city];
    ok(h.lat >= a && h.lat <= b && h.lng >= c && h.lng <= d, `${h.name} 좌표가 ${h.city} 범위`);
  });
});
const hotelNights = T.days.filter((d) => d.stay.type === 'hotel').length;
ok(hotelNights === 12, `호텔 숙박 12박 (실제 ${hotelNights})`);
ok(T.stays.reduce((a, s) => a + s.nights, 0) === 12, 'stays 합계 12박');
ok(T.agencies.length >= 4 && T.agencies.every((a) => /^https:\/\//.test(a.url)), '예약처 링크');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
