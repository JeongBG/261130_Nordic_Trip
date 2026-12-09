/* 북유럽 겨울여행 — 렌더링 & 지도 (TECH_SPEC §4) */
(function () {
  'use strict';
  const T = window.TRIP;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FLAG = { KR: '🇰🇷', FI: '🇫🇮', DK: '🇩🇰', SE: '🇸🇪' };
  const KIND = {
    // 구글 지도 핀 색감에 맞춘 팔레트
    airport: { label: '공항', color: '#5f6368' },
    station: { label: '역', color: '#129eaf' },
    sight: { label: '명소', color: '#1a73e8' },
    activity: { label: '체험', color: '#e37400' },
    food: { label: '식사·쇼핑', color: '#188038' },
    aurora: { label: '오로라', color: '#9334e6' },
    hotel: { label: '숙소', color: '#ea4335' }
  };
  const md = (iso) => { const [, m, d] = iso.split('-'); return `${+m}/${+d}`; };

  /* place → 방문 일차 목록 */
  const placeDays = {};
  T.days.forEach((d) => d.steps.forEach((s) => {
    if (!s.place) return;
    (placeDays[s.place] ||= new Set()).add(d.n);
  }));

  let selected = 0; // 0 = 전체

  /* ---------- hero ---------- */
  function renderHero() {
    $('#period').textContent = `${T.meta.period} · 14박 15일`;
    $('#route').innerHTML = T.meta.route.map((r) => `<li>${esc(r)}</li>`).join('');
    const auroraNights = T.days.filter((d) => d.aurora).length;
    const hotelNights = T.stays.reduce((a, s) => a + s.nights, 0);
    const stats = [
      [auroraNights + '박', '오로라 관측 기회'],
      [hotelNights + '박', '숙소 예약 필요'],
      ['2개국+', '핀란드·덴마크(+스웨덴 선택)'],
      [T.meta.people + '명', '성인']
    ];
    $('#stats').innerHTML = stats.map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
    $('#notice').textContent = '⚠️ ' + T.meta.note;
  }

  /* ---------- day nav ---------- */
  function renderDayNav() {
    const chips = [`<button class="chip" data-day="0" type="button">전체</button>`].concat(
      T.days.map((d) => `<button class="chip${d.aurora ? ' aurora' : ''}" data-day="${d.n}" type="button">` +
        `<span class="flag">${FLAG[d.country] || ''}</span>D${d.n} ${md(d.date)}(${d.dow})${d.aurora ? ' 🌌' : ''}</button>`)
    );
    const nav = $('#dayNav');
    nav.innerHTML = chips.join('');
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('[data-day]');
      if (b) selectDay(+b.dataset.day, true);
    });
  }

  /* ---------- day cards ---------- */
  function stepHTML(s) {
    const p = s.place && T.places[s.place];
    const title = p ? `<button type="button" data-place="${esc(s.place)}">${esc(s.title)}</button>` : esc(s.title);
    const check = s.check || (p && p.check) ? ' <span class="tag check">운영 확인 필요</span>' : '';
    return `<li class="step"><div class="step-time">${esc(s.time)}</div><div>` +
      `<div class="step-title">${title}${check}</div>` +
      (s.desc ? `<div class="step-desc">${esc(s.desc)}</div>` : '') +
      (s.cost ? `<div class="step-cost">${esc(s.cost)}</div>` : '') +
      (s.tip ? `<div class="step-tip">${esc(s.tip)}</div>` : '') +
      `</div></li>`;
  }

  function renderDays() {
    const box = $('#days');
    box.innerHTML = T.days.map((d) => `
      <article class="day country-${d.country}${d.aurora ? ' aurora' : ''}" id="d${d.n}" data-day="${d.n}">
        <div class="day-head">
          <span class="day-n">D${d.n}</span>
          <span class="day-date">${d.date.replace(/-/g, '.')} (${d.dow}) · ${FLAG[d.country] || ''} ${esc(d.city)}</span>
          <h3 class="day-title">${esc(d.title)}</h3>
        </div>
        <p class="day-summary">${esc(d.summary)}</p>
        <div class="meta">
          <span class="tag stay">🛏 ${esc(d.stay.label)}</span>
          ${d.sun ? `<span class="tag">☀️ ${esc(d.sun)}</span>` : ''}
          ${d.aurora ? '<span class="tag aurora">🌌 오로라 관측일</span>' : ''}
        </div>
        <ol class="timeline">${d.steps.map(stepHTML).join('')}</ol>
      </article>`).join('');
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-place]');
      if (!b) return;
      const card = b.closest('[data-day]');
      if (card && +card.dataset.day !== selected) selectDay(+card.dataset.day, false);
      focusPlace(b.dataset.place);
    });
  }

  /* ---------- map ---------- */
  let map = null;
  const markers = {}; // id → circleMarker (place id 또는 'h:' + hotel id)

  function popupHTML(id) {
    if (id.startsWith('h:')) {
      const h = T.hotels.find((x) => 'h:' + x.id === id);
      const st = T.stays.find((s) => s.city === h.city);
      return `<div class="popup"><h4>🛏 ${esc(h.name)}</h4><div class="local">${esc(st.label)} 숙소 후보 · ${h.tier === 'special' ? '특별 숙소' : '가성비'}</div>` +
        `<div>${esc(h.room)}<br>${esc(h.price)}</div>` +
        `<div class="days"><a href="${hotelsUrl(h, st)}" target="_blank" rel="noopener">hotels.com에서 보기</a> · ` +
        `<a href="${gmaps(h.lat, h.lng)}" target="_blank" rel="noopener">구글 지도</a></div></div>`;
    }
    const p = T.places[id];
    const days = placeDays[id] ? [...placeDays[id]].map((n) => 'D' + n).join(', ') : '';
    return `<div class="popup"><h4>${esc(p.name)}</h4>` +
      (p.local ? `<div class="local">${esc(p.local)}</div>` : '') +
      `<div>${esc(p.info)}</div>` +
      (p.check ? '<div class="days" style="color:#a35a00">⚠️ 운영 여부·시간 확인 필요</div>' : '') +
      (days ? `<div class="days">방문: ${days}</div>` : '') +
      `<a href="${gmaps(p.lat, p.lng)}" target="_blank" rel="noopener">구글 지도에서 열기 / 길찾기 ↗</a></div>`;
  }

  function gmaps(lat, lng) { return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`; }

  /* 구글 지도식 물방울 핀. 숙소는 가운데에 침대 대신 흰 사각형 */
  function pinIcon(color, big, hotel) {
    const w = big ? 30 : 20, h = Math.round(w * 34 / 24);
    const inner = hotel
      ? '<rect x="7.5" y="8" width="9" height="7" rx="1.5" fill="#fff"/>'
      : '<circle cx="12" cy="11.5" r="4.2" fill="#fff"/>';
    return L.divIcon({
      className: 'gpin', iconSize: [w, h], iconAnchor: [w / 2, h], popupAnchor: [0, -h + 6],
      html: `<svg viewBox="0 0 24 34" width="${w}" height="${h}" aria-hidden="true">` +
        `<path d="M12 .8C5.8.8.8 5.8.8 11.9c0 8.4 11.2 21.3 11.2 21.3s11.2-12.9 11.2-21.3C23.2 5.8 18.2.8 12 .8z" fill="${color}" stroke="rgba(0,0,0,.28)" stroke-width="1"/>` +
        inner + '</svg>'
    });
  }

  /* 배경 지도: OpenFreeMap 벡터 지도(구글 지도와 비슷한 밝은 스타일, 키 불필요·file:// 가능) + 지명 한국어.
   * WebGL·네트워크 문제로 실패하면 Esri 래스터 지도로 대체 */
  function addBaseMap() {
    const esri = () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, attribution: 'Tiles &copy; Esri · &copy; OpenStreetMap'
    }).addTo(map);
    const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
    if (!window.maplibregl || !L.maplibreGL || !webgl) return esri();
    fetch('https://tiles.openfreemap.org/styles/liberty')
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((style) => {
        const ko = ['coalesce', ['get', 'name:ko'], ['get', 'name:latin'], ['get', 'name']];
        style.layers = style.layers.filter((l) => l.id !== 'natural_earth'); // 저배율 음영 기복 제거 → 평평한 구글식 바탕
        style.layers.forEach((l) => {
          // 구글 지도 색감: 하늘색 바다, 밝은 회백색 땅
          if (l.id === 'background') l.paint = { 'background-color': '#f5f3f0' };
          if (l.id === 'water' && l.type === 'fill') l.paint = { ...l.paint, 'fill-color': '#aadaff' };
          if (/^waterway_/.test(l.id) && l.type === 'line') l.paint = { ...l.paint, 'line-color': '#aadaff' };
          // 도로: 일반 도로는 흰색 + 회색 테두리, 고속도로만 노란색 (구글 지도 방식)
          if (l.type === 'line' && /^(road|bridge|tunnel)_/.test(l.id) && !/rail|path|service/.test(l.id)) {
            const casing = /casing/.test(l.id);
            if (/motorway/.test(l.id)) l.paint = { ...l.paint, 'line-color': casing ? '#f2c14e' : '#fde293' };
            else if (/link|secondary_tertiary|trunk_primary|minor/.test(l.id)) l.paint = { ...l.paint, 'line-color': casing ? '#dadce0' : '#ffffff' };
          }
          if (/^(label_|water_name|airport)/.test(l.id) && l.layout && l.layout['text-field']) l.layout['text-field'] = ko;
        });
        L.maplibreGL({
          style,
          localIdeographFontFamily: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif',
          attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
        }).addTo(map);
      })
      .catch(esri);
  }

  function initMap() {
    const el = $('#map');
    if (!window.L) {
      el.innerHTML = '<div class="map-fallback">지도를 불러오지 못했습니다(인터넷 연결 확인).<br>일정과 숙소 정보는 그대로 볼 수 있습니다.</div>';
      return;
    }
    map = L.map(el, { scrollWheelZoom: false, worldCopyJump: true, zoomControl: false, zoomSnap: 0, zoomDelta: 1, wheelPxPerZoomLevel: 120 }).setView([62, 20], 4);
    L.control.zoom({ position: 'bottomright' }).addTo(map); // 구글 지도처럼 오른쪽 아래
    addBaseMap();
    // 페이지 스크롤을 가로채지 않도록 지도를 클릭한 뒤에만 휠 줌 허용
    map.on('click focus', () => map.scrollWheelZoom.enable());
    map.on('mouseout blur', () => map.scrollWheelZoom.disable());
    // 트랙패드(매직패드) 핀치 줌은 클릭 없이 항상 허용.
    // Chrome·Edge·Firefox: 핀치 = ctrlKey가 눌린 wheel 이벤트 / Safari: gesture 이벤트
    el.addEventListener('wheel', (e) => {
      if (!e.ctrlKey) return; // 두 손가락 스크롤은 그대로 페이지 스크롤
      e.preventDefault(); // 브라우저 화면 확대 방지
      e.stopImmediatePropagation(); // Leaflet 휠 줌과 중복 처리 방지
      const unit = e.deltaMode === 1 ? 16 : 1; // 줄 단위 → 픽셀
      const z = map.getZoom() - e.deltaY * unit * 0.012;
      map.setZoomAround(map.mouseEventToContainerPoint(e), Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), z)), { animate: false });
    }, { passive: false, capture: true });
    let gestureZoom = null;
    el.addEventListener('gesturestart', (e) => { e.preventDefault(); gestureZoom = map.getZoom(); });
    el.addEventListener('gesturechange', (e) => {
      e.preventDefault();
      if (gestureZoom == null) return;
      const z = gestureZoom + Math.log2(e.scale);
      map.setZoomAround(map.mouseEventToContainerPoint(e), Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), z)), { animate: false });
    });
    el.addEventListener('gestureend', (e) => { e.preventDefault(); gestureZoom = null; });
    // 지도 칸 크기가 바뀌면(레이아웃 확정·창 크기 변경) 다시 그리고 선택한 일자 범위로 맞춤
    if (window.ResizeObserver) {
      let t;
      new ResizeObserver(() => {
        clearTimeout(t);
        t = setTimeout(() => { map.invalidateSize(); updateMap(selected); }, 150);
      }).observe(el);
    }

    // 전체 루트: [from, to, mode]
    const legs = [
      ['icn', 'hel', 'air'], ['hel', 'helCentral', 'ground'], ['helCentral', 'rovStation', 'ground'],
      ['rovStation', 'saariselka', 'ground'], ['saariselka', 'ivalo', 'ground'], ['ivalo', 'hel', 'air'],
      ['hel', 'cph', 'air'], ['cph', 'cphCentral', 'ground'],
      ['cphCentral', 'frederiksborg', 'trip'], ['cphCentral', 'kronborg', 'trip'], ['cphCentral', 'odense', 'trip'],
      ['cphCentral', 'malmo', 'trip'], ['cphCentral', 'viking', 'trip']
    ];
    legs.forEach(([a, b, mode]) => {
      const pa = T.places[a], pb = T.places[b];
      L.polyline([[pa.lat, pa.lng], [pb.lat, pb.lng]], {
        color: mode === 'air' ? '#5f6368' : mode === 'trip' ? '#ea4335' : '#1a73e8',
        weight: mode === 'ground' ? 4 : 2.5, opacity: mode === 'ground' ? .85 : .7, dashArray: mode === 'ground' ? null : '2 7',
        lineCap: 'round'
      }).addTo(map);
    });

    Object.entries(T.places).forEach(([id, p]) => {
      const color = KIND[p.kind].color;
      markers[id] = L.marker([p.lat, p.lng], { icon: pinIcon(color), pinColor: color, title: p.name, riseOnHover: true })
        .addTo(map).bindPopup(() => popupHTML(id), { maxWidth: 260 });
    });
    T.hotels.forEach((h) => {
      const id = 'h:' + h.id;
      markers[id] = L.marker([h.lat, h.lng], { icon: pinIcon(KIND.hotel.color, false, true), pinColor: KIND.hotel.color, hotel: true, title: h.name, riseOnHover: true })
        .addTo(map).bindPopup(() => popupHTML(id), { maxWidth: 260 });
    });

    $('#legend').innerHTML = Object.values(KIND).map((k) => `<span><i style="background:${k.color}"></i>${k.label}</span>`).join('') +
      '<span>— 육로 · ┄ 항공 · <span style="color:#ea4335">┄</span> 당일치기</span>';
  }

  function dayPlaceIds(n) {
    if (!n) return [];
    const d = T.days[n - 1];
    const ids = [...new Set(d.steps.map((s) => s.place).filter(Boolean))];
    if (d.stay.type === 'hotel') T.hotels.filter((h) => h.city === d.stay.city).forEach((h) => ids.push('h:' + h.id));
    return ids;
  }

  function updateMap(n, fly) {
    const ids = dayPlaceIds(n);
    const list = n ? ids : [];
    $('#mapTitle').textContent = n ? `D${n} ${T.days[n - 1].city} — ${T.days[n - 1].title}` : '전체 루트';
    $('#mapPlaces').innerHTML = list.map((id) => {
      const isHotel = id.startsWith('h:');
      const name = isHotel ? '🛏 ' + T.hotels.find((h) => 'h:' + h.id === id).name : T.places[id].name;
      const color = isHotel ? KIND.hotel.color : KIND[T.places[id].kind].color;
      return `<li><button type="button" data-place="${esc(id)}"><i style="background:${color}"></i>${esc(name)}</button></li>`;
    }).join('') || '<li class="muted" style="padding:6px 14px;font-size:13px">일자를 고르면 그날 장소와 숙소 후보가 여기에 표시됩니다.</li>';

    if (!map) return;
    map.closePopup();
    const active = new Set(ids);
    Object.entries(markers).forEach(([id, m]) => {
      const on = !n || active.has(id);
      m.setIcon(pinIcon(m.options.pinColor, !!(n && on), m.options.hotel));
      m.setOpacity(on ? 1 : .35);
      m.setZIndexOffset(on && n ? 1000 : 0);
    });
    let pts;
    if (n) {
      pts = ids.map((id) => markers[id].getLatLng());
    } else {
      pts = Object.entries(T.places).filter(([id]) => id !== 'icn').map(([, p]) => [p.lat, p.lng]);
    }
    // fly: 일정 스크롤로 날이 바뀔 때 — 이전 위치에서 다음 위치로 날아가듯 이동
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pts.length === 1) fly && !reduce ? map.flyTo(pts[0], 12, { duration: 0.9 }) : map.setView(pts[0], 12);
    else if (pts.length) {
      const opt = { paddingTopLeft: [30, 50], paddingBottomRight: [30, 20], maxZoom: 14 }; // 핀이 위로 솟아 있어 위쪽 여백을 더 둠
      fly && !reduce ? map.flyToBounds(L.latLngBounds(pts), { ...opt, duration: 0.9 }) : map.fitBounds(L.latLngBounds(pts), opt);
    }
  }

  function focusPlace(id) {
    if (!map || !markers[id]) return;
    if (window.matchMedia('(max-width: 1023px)').matches) { holdScrollSync(); $('.map-panel').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    map.setView(markers[id].getLatLng(), Math.max(map.getZoom(), 13));
    markers[id].openPopup();
  }

  /* ---------- select ---------- */
  function selectDay(n, scroll, fly) {
    selected = n;
    window.TRIP_SELECTED = n; // Claude 대화창이 "지금 보고 있는 날"로 사용
    document.querySelectorAll('#dayNav .chip').forEach((c) => c.classList.toggle('active', +c.dataset.day === n));
    document.querySelectorAll('.day').forEach((c) => c.classList.toggle('selected', +c.dataset.day === n));
    centerChip(n);
    if (scroll) {
      const target = n ? document.getElementById('d' + n) : $('#schedule');
      if (target) { holdScrollSync(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    history.replaceState(null, '', n ? '#d' + n : location.pathname + location.search);
    updateMap(n, fly);
  }

  /* 칩 줄만 가로로 움직여 선택한 칩을 가운데로 (페이지 세로 스크롤은 건드리지 않음) */
  function centerChip(n) {
    const nav = $('#dayNav'), chip = nav.querySelector(`[data-day="${n}"]`);
    if (!chip) return;
    const left = nav.scrollLeft + chip.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - chip.offsetWidth) / 2;
    nav.scrollTo({ left, behavior: 'smooth' });
  }

  /* ---------- 일정 스크롤 → 지도 자동 이동 ----------
   * 화면의 기준선(날짜 칩 줄 바로 아래 30% 지점)에 걸친 일자 카드를 선택하고, 지도를 그날 장소로 옮긴다.
   * 칩 클릭 등으로 페이지가 자동 스크롤되는 동안에는 지나가는 날들을 무시한다. */
  const sideBySide = window.matchMedia('(min-width: 1024px)');
  let syncHold = false, syncHoldTimer = 0, syncTimer = 0;
  function holdScrollSync() {
    syncHold = true;
    clearTimeout(syncHoldTimer);
    syncHoldTimer = setTimeout(() => { syncHold = false; }, 600); // 스크롤이 안 일어나는 경우 대비
  }
  function dayAtScrollLine() {
    const nav = $('#dayNav').getBoundingClientRect();
    if (nav.top > 1) return 0; // 날짜 칩 줄이 아직 위에 붙기 전(맨 위 제목 영역이 보일 때) → 전체 루트
    const navBottom = nav.bottom;
    const line = navBottom + (window.innerHeight - navBottom) * 0.3;
    const cards = document.querySelectorAll('#days .day');
    if (!cards.length || cards[0].getBoundingClientRect().top > line) return 0; // 첫날 카드 위 → 전체 루트
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) return +c.dataset.day;
    }
    return selected; // 카드 사이 여백, 일정 아래(숙소·예산) → 지금 날 유지
  }
  function initScrollSync() {
    window.addEventListener('scroll', () => {
      if (!sideBySide.matches) return; // 좁은 화면은 지도가 일정 아래에 있어 따라갈 필요 없음
      if (syncHold) { // 자동 스크롤 중: 멈추고 150ms 뒤 해제
        clearTimeout(syncHoldTimer);
        syncHoldTimer = setTimeout(() => { syncHold = false; }, 150);
        return;
      }
      clearTimeout(syncTimer);
      // 빠르게 훑을 때 지도가 날마다 들썩이지 않도록 스크롤이 잠깐 멈춘 뒤 이동
      syncTimer = setTimeout(() => {
        const n = dayAtScrollLine();
        if (n !== selected) selectDay(n, false, true);
      }, 140);
    }, { passive: true });
  }

  /* ---------- stays ---------- */
  function hotelsUrl(h, st) {
    const q = new URLSearchParams({
      destination: `${h.name}, ${cityEn(h.city)}`,
      startDate: st.checkIn, endDate: st.checkOut, adults: '3', rooms: '1'
    });
    return 'https://kr.hotels.com/Hotel-Search?' + q.toString();
  }
  function cityEn(c) { return { helsinki: 'Helsinki', rovaniemi: 'Rovaniemi', saariselka: 'Saariselkä', copenhagen: 'Copenhagen' }[c]; }

  function renderStays() {
    $('#stayBlocks').innerHTML = T.stays.map((st) => {
      const hs = T.hotels.filter((h) => h.city === st.city);
      return `<div class="stay-block"><h3>${esc(st.label)} <small>${md(st.checkIn)} 체크인 → ${md(st.checkOut)} 체크아웃 · ${st.nights}박</small></h3>
        <div class="hotel-grid">${hs.map((h) => `
          <article class="hotel${h.tier === 'special' ? ' special' : ''}">
            <span class="hotel-badge">${h.tier === 'special' ? '✨ 특별 숙소' : '👍 가성비 추천'}</span>
            <div class="hotel-name">${esc(h.name)}</div>
            <dl><dt>객실</dt><dd>${esc(h.room)}</dd><dt>가격</dt><dd>${esc(h.price)}</dd><dt>평판</dt><dd>${esc(h.rating)}</dd></dl>
            <ul>${h.why.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
            <div class="hotel-actions">
              <a class="btn primary" href="${hotelsUrl(h, st)}" target="_blank" rel="noopener">hotels.com ↗</a>
              <button class="btn" type="button" data-copy="${esc(h.name)}">이름 복사</button>
              <button class="btn" type="button" data-hotel="${esc(h.id)}">지도</button>
            </div>
          </article>`).join('')}</div></div>`;
    }).join('');

    $('#agencies').innerHTML = T.agencies.map((a) =>
      `<a class="agency" href="${a.url}" target="_blank" rel="noopener"><b>${esc(a.name)} ↗</b><span>${esc(a.note)}</span></a>`).join('');

    $('#stayBlocks').addEventListener('click', async (e) => {
      const c = e.target.closest('[data-copy]');
      if (c) {
        try { await navigator.clipboard.writeText(c.dataset.copy); toast('복사됨: ' + c.dataset.copy); }
        catch { toast('복사 실패 — 이름을 직접 선택해 복사하세요'); }
        return;
      }
      const h = e.target.closest('[data-hotel]');
      if (h) {
        const hotel = T.hotels.find((x) => x.id === h.dataset.hotel);
        const st = T.stays.find((s) => s.city === hotel.city);
        const day = T.days.find((d) => d.date === st.checkIn);
        selectDay(day.n, false);
        holdScrollSync();
        $('.map-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => focusPlace('h:' + hotel.id), 400);
      }
    });
  }

  function renderBudget() {
    $('#budget').innerHTML = '<thead><tr><th>항목</th><th>1인 예상</th><th>비고</th></tr></thead><tbody>' +
      T.budget.map((b) => `<tr><td>${esc(b.item)}</td><td>${esc(b.perPerson)}</td><td>${esc(b.note)}</td></tr>`).join('') + '</tbody>';
  }

  function renderTips() {
    $('#tips').innerHTML = T.tips.map((t) => `<div class="tip"><h3>${esc(t.title)}</h3><ul>${t.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');
  }

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  /* ---------- theme ---------- */
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('trip-theme'); } catch { /* 저장소 불가 */ }
    if (saved) document.documentElement.dataset.theme = saved;
    $('#themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('trip-theme', next); } catch { /* 무시 */ }
    });
  }

  /* ---------- boot ---------- */
  initTheme();
  renderHero();
  renderDayNav();
  renderDays();
  renderStays();
  renderBudget();
  renderTips();
  initMap();
  $('#showAll').addEventListener('click', () => selectDay(0, false));
  $('#mapPlaces').addEventListener('click', (e) => {
    const b = e.target.closest('[data-place]');
    if (b) focusPlace(b.dataset.place);
  });
  const m = /^#d(\d+)$/.exec(location.hash);
  const initial = m && +m[1] >= 1 && +m[1] <= T.days.length ? +m[1] : 0;
  selectDay(initial, !!initial);
  initScrollSync();
})();
