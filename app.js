const app = document.getElementById("app");

const i18n = {
  ko: {
    brandTaste: "PICKLY",
    find: "식당 찾아보기",
    homeEyebrow: "오늘의 선택",
    homeTitle: "오늘은<br><em>뭘 먹을까?</em>",
    homeSub: "선택이 어려운 순간, PICKLY가 도와줄게.",
    stepLocation: "01 · 위치 설정",
    stepQuestion: "02 · 취향 찾기",
    stepResult: "03 · 식당 추천",
    locationTitle: "어디 근처를 볼까요?",
    locationSub: "지도를 움직여 위치를 선택하거나, 장소를 검색해 주세요.",
    currentLocation: "현재 위치 사용",
    confirmLocation: "이 위치로 선택",
    searchPlaceholder: "주소 또는 장소 이름 검색",
    search: "검색",
    selectedLocation: "선택한 위치",
    locating: "위치 확인 중...",
    locationError: "위치를 가져올 수 없어요. 장소를 검색해 주세요.",
    searchError: "장소를 찾지 못했어요.",
    previous: "이전",
    next: "다음",
    finish: "추천 보기",
    recommend: "추천순",
    distance: "거리순",
    rating: "평점순",
    reset: "조건 다시 설정",
    mapView: "지도에서 보기",
    directions: "길찾기",
    details: "상세 정보",
    open: "영업 정보 확인",
    closed: "영업 정보 확인",
    unknown: "정보 없음",
    noResultsTitle: "아직 주변 식당을 찾지 못했어요",
    noResults: "반경을 넓혀 다시 검색해 보거나 위치를 조정해 주세요.",
    loading: "취향에 맞는 식당을 찾고 있어요",
    loadMore: "검색 범위 넓히기",
    reason: "선택한 취향과 가까워요",
    reasonDistance: "선택한 위치에서 가까운 곳이에요",
    address: "주소",
    cuisine: "음식 종류",
    phone: "전화",
    website: "웹사이트",
    hours: "영업시간",
    map: "지도",
    distanceLabel: "거리",
    restaurant: "식당",
    questions: {
      cuisine: "오늘은 어떤 종류의 음식을 원해요?",
      price: "어느 정도 가격대가 좋을까요?",
      companion: "누구와 함께 먹을 예정인가요?",
      mood: "어떤 분위기의 곳을 선호해요?"
    },
    answers: {
      korean: "한식", chinese: "중식", japanese: "일식", western: "양식",
      cafe: "카페·디저트", any: "아무거나 좋아요",
      budget: "가볍게", mid: "적당한 가격", premium: "특별한 날",
      solo: "혼자", friend: "친구와", family: "가족과",
      quiet: "조용한 곳", lively: "활기찬 곳", trend: "트렌디한 곳"
    }
  },
  en: {
    brandTaste: "PICKLY",
    find: "Find a restaurant",
    homeEyebrow: "Today's choice",
    homeTitle: "What do you<br><em>feel like eating?</em>",
    homeSub: "PICKLY helps when every choice feels difficult.",
    stepLocation: "01 · Set location",
    stepQuestion: "02 · Find your taste",
    stepResult: "03 · Recommendations",
    locationTitle: "Where should we look?",
    locationSub: "Move the map to choose a place, or search for an address.",
    currentLocation: "Use current location",
    confirmLocation: "Use this location",
    searchPlaceholder: "Search address or place",
    search: "Search",
    selectedLocation: "Selected location",
    locating: "Finding your location...",
    locationError: "We couldn't access your location. Please search for a place.",
    searchError: "No matching place found.",
    previous: "Back",
    next: "Next",
    finish: "See recommendations",
    recommend: "Recommended",
    distance: "Nearest",
    rating: "Top rated",
    reset: "Reset preferences",
    mapView: "View on map",
    directions: "Directions",
    details: "Details",
    open: "Check hours",
    closed: "Check hours",
    unknown: "Unknown",
    noResultsTitle: "We couldn't find nearby restaurants yet",
    noResults: "Expand the search area or adjust the selected location.",
    loading: "Finding restaurants that fit your taste",
    loadMore: "Expand search area",
    reason: "Matches your preferences",
    reasonDistance: "Close to your selected location",
    address: "Address",
    cuisine: "Cuisine",
    phone: "Phone",
    website: "Website",
    hours: "Opening hours",
    map: "Map",
    distanceLabel: "Distance",
    restaurant: "Restaurant",
    questions: {
      cuisine: "What kind of food are you in the mood for?",
      price: "What price range would you prefer?",
      companion: "Who are you eating with?",
      mood: "What kind of atmosphere do you prefer?"
    },
    answers: {
      korean: "Korean", chinese: "Chinese", japanese: "Japanese", western: "Western",
      cafe: "Café & dessert", any: "Anything",
      budget: "Budget-friendly", mid: "Moderate", premium: "Special occasion",
      solo: "Just me", friend: "With friends", family: "With family",
      quiet: "Quiet", lively: "Lively", trend: "Trendy"
    }
  }
};

let state = {
  lang: "ko",
  screen: "home",
  location: null,
  locationName: "",
  answers: {},
  questionIndex: 0,
  restaurants: [],
  radius: 1500,
  sort: "recommend",
  searched: false
};

function t(key) {
  return key.split(".").reduce((o, k) => o && o[k], i18n[state.lang]) ?? key;
}

function render() {
  app.innerHTML = `
    <header class="topbar">
      <button class="brand" data-action="home" aria-label="PICKLY">P<span>I</span>CKLY</button>
      <div class="lang-switch" aria-label="Language">
        <button class="${state.lang === "ko" ? "active" : ""}" data-lang="ko">한국어</button>
        <button class="${state.lang === "en" ? "active" : ""}" data-lang="en">EN</button>
      </div>
    </header>
    ${state.screen === "home" ? homeScreen() : ""}
    ${state.screen === "location" ? locationScreen() : ""}
    ${state.screen === "questions" ? questionScreen() : ""}
    ${state.screen === "results" ? resultsScreen() : ""}
  `;
  bindGlobal();
  if (state.screen === "location") initLocationMap();
  if (state.screen === "results") initResults();
}

function homeScreen() {
  return `
    <main class="screen main-screen">
      <section class="hero-copy">
        <div class="eyebrow">${t("homeEyebrow")}</div>
        <h1>${t("homeTitle")}</h1>
        <p>${t("homeSub")}</p>
        <button class="primary-btn" data-action="location">${t("find")} <span class="arrow">→</span></button>
      </section>
      <section class="hero-visual" aria-hidden="true">
        <div class="orbit"></div>
        <div class="dish">
          <div class="dish-item">🥢</div><div class="dish-item">🥬</div>
          <div class="dish-item">🍚</div><div class="dish-item">🥘</div>
        </div>
        <div class="pin-card"><span class="pin-dot">●</span><span>PICKLY</span></div>
      </section>
    </main>`;
}

function locationScreen() {
  return `
    <main class="screen setup-screen">
      <div class="step-heading"><div><div class="step-label">${t("stepLocation")}</div><h2>${t("locationTitle")}</h2></div></div>
      <div class="location-layout">
        <div class="map-shell">
          <div id="location-map"></div>
          <div class="map-overlay-controls">
            <div class="search-box"><span>⌕</span><input id="place-search" type="search" placeholder="${t("searchPlaceholder")}" /></div>
            <button class="location-search-btn" data-action="search-place" aria-label="${t("search")}">→</button>
          </div>
        </div>
        <aside class="location-panel">
          <h3>${t("selectedLocation")}</h3>
          <p>${t("locationSub")}</p>
          <div class="location-value" id="location-value">${state.locationName || (state.location ? `${state.location.lat.toFixed(5)}, ${state.location.lng.toFixed(5)}` : "-")}</div>
          <div class="location-actions">
            <button class="secondary-btn" data-action="geolocate">◎ ${t("currentLocation")}</button>
            <button class="primary-btn" data-action="confirm-location" ${state.location ? "" : "disabled"}>${t("confirmLocation")} <span>→</span></button>
          </div>
        </aside>
      </div>
    </main>`;
}

let locationMap;
let locationMarker;

function initLocationMap() {
  const fallback = state.location || { lat: 37.5665, lng: 126.9780 };
  locationMap = L.map("location-map").setView([fallback.lat, fallback.lng], state.location ? 15 : 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap"
  }).addTo(locationMap);
  locationMarker = L.marker([fallback.lat, fallback.lng], { draggable: true }).addTo(locationMap);
  if (state.location) locationMarker.setLatLng([fallback.lat, fallback.lng]);
  locationMarker.on("dragend", () => setLocation(locationMarker.getLatLng().lat, locationMarker.getLatLng().lng, ""));
  locationMap.on("click", e => {
    locationMarker.setLatLng(e.latlng);
    setLocation(e.latlng.lat, e.latlng.lng, "");
  });
  setTimeout(() => locationMap.invalidateSize(), 100);
}

function setLocation(lat, lng, name) {
  state.location = { lat, lng };
  state.locationName = name;
  const el = document.getElementById("location-value");
  if (el) el.textContent = name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  const btn = document.querySelector('[data-action="confirm-location"]');
  if (btn) btn.disabled = false;
}

async function geolocate() {
  const panel = document.querySelector(".location-value");
  if (!navigator.geolocation) {
    panel.textContent = t("locationError");
    return;
  }
  panel.textContent = t("locating");
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      locationMap.setView([latitude, longitude], 15);
      locationMarker.setLatLng([latitude, longitude]);
      setLocation(latitude, longitude, "");
    },
    () => { panel.textContent = t("locationError"); },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

async function searchPlace() {
  const input = document.getElementById("place-search");
  if (!input.value.trim()) return;
  const panel = document.querySelector(".location-value");
  panel.textContent = t("locating");
  try {
    const lang = state.lang === "ko" ? "ko" : "en";
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${lang}&q=${encodeURIComponent(input.value.trim())}`;
    const res = await fetch(url, { headers: { "Accept-Language": lang } });
    const data = await res.json();
    if (!data.length) throw new Error("not found");
    const place = data[0];
    const lat = Number(place.lat), lng = Number(place.lon);
    locationMap.setView([lat, lng], 15);
    locationMarker.setLatLng([lat, lng]);
    setLocation(lat, lng, place.display_name);
  } catch (_) {
    panel.textContent = t("searchError");
  }
}

function resultsScreen() {
  const summary = [
    state.answers.cuisine ? t(`answers.${state.answers.cuisine}`) : "",
    state.answers.price ? t(`answers.${state.answers.price}`) : "",
    state.answers.companion ? t(`answers.${state.answers.companion}`) : ""
  ].filter(Boolean).join(" · ");
  return `
    <main class="screen results-screen">
      <div class="results-header">
        <div><div class="step-label">${t("stepResult")}</div><h2>${summary || t("restaurant")}</h2></div>
        <div class="filter-row">
          <button class="${state.sort === "recommend" ? "active" : ""}" data-sort="recommend">${t("recommend")}</button>
          <button class="${state.sort === "distance" ? "active" : ""}" data-sort="distance">${t("distance")}</button>
          <button class="${state.sort === "rating" ? "active" : ""}" data-sort="rating">${t("rating")}</button>
          <button data-action="reset-conditions">${t("reset")}</button>
        </div>
      </div>
      <div class="results-layout">
        <section id="restaurant-list" class="restaurant-list"></section>
        <section class="results-map-wrap"><div id="results-map"></div></section>
      </div>
    </main>`;
}

let resultsMap;
let resultMarkers = [];

function initResults() {
  const loc = state.location || { lat: 37.5665, lng: 126.9780 };
  if (typeof L !== "undefined") {
    resultsMap = L.map("results-map").setView([loc.lat, loc.lng], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap"
    }).addTo(resultsMap);
    L.circle([loc.lat, loc.lng], { radius: state.radius, color: "#e0b62c", fillOpacity: 0.04 }).addTo(resultsMap);
  }
  document.querySelectorAll("[data-sort]").forEach(btn => btn.addEventListener("click", () => {
    state.sort = btn.dataset.sort;
    render();
  }));
  const reset = document.querySelector('[data-action="reset-conditions"]');
  if (reset) reset.addEventListener("click", () => {
    state.answers = {};
    state.questionIndex = 0;
    state.screen = "questions";
    render();
  });
  if (!state.searched) searchRestaurants();
  else renderRestaurantList();
}

async function searchRestaurants(expand = false) {
  if (expand) state.radius = Math.min(state.radius * 2, 12000);
  state.searched = true;
  const list = document.getElementById("restaurant-list");
  if (list) list.innerHTML = `<div class="loading-state"><div class="spinner"></div><span>${t("loading")}</span></div>`;
  const loc = state.location || { lat: 37.5665, lng: 126.9780 };
  const query = `[out:json][timeout:25];(nwr["amenity"="restaurant"](around:${state.radius},${loc.lat},${loc.lng});nwr["amenity"="cafe"](around:${state.radius},${loc.lat},${loc.lng});nwr["amenity"="fast_food"](around:${state.radius},${loc.lat},${loc.lng}););out center;`;
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];
  let elements = null;
  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: `data=${encodeURIComponent(query)}`
      });
      if (!res.ok) throw new Error("search failed");
      const data = await res.json();
      elements = data.elements || [];
      break;
    } catch (_) {}
  }
  if (!elements) {
    if (list) list.innerHTML = `<div class="empty-state"><strong>${t("noResultsTitle")}</strong>${t("noResults")}</div>`;
    return;
  }

  const seen = new Set();
  state.restaurants = elements.map(el => {
    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (!lat || !lng) return null;
    const tags = el.tags || {};
    const name = tags["name:" + state.lang] || tags.name || tags["brand"] || null;
    if (!name) return null;
    const key = `${name}|${lat.toFixed(5)}|${lng.toFixed(5)}`;
    if (seen.has(key)) return null;
    seen.add(key);
    const distance = haversine(loc.lat, loc.lng, lat, lng);
    const cuisine = (tags.cuisine || tags.amenity || "").replace(/;/g, ", ");
    return {
      id: el.id,
      name,
      lat, lng, distance, tags, cuisine,
      score: recommendationScore(tags, distance)
    };
  }).filter(Boolean);

  renderRestaurantList();
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const p1 = lat1 * Math.PI / 180, p2 = lat2 * Math.PI / 180;
  const dp = (lat2 - lat1) * Math.PI / 180;
  const dl = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function recommendationScore(tags, distance) {
  let score = 100 - Math.min(distance / 20, 50);
  const cuisine = (tags.cuisine || "").toLowerCase();
  const map = { korean: ["korean", "한식"], chinese: ["chinese", "중식"], japanese: ["japanese", "일식"], western: ["italian", "western", "양식"], cafe: ["cafe", "coffee", "디저트"] };
  const selected = state.answers.cuisine;
  if (selected && map[selected]) {
    if (map[selected].some(v => cuisine.includes(v))) score += 50;
  }
  if (state.answers.mood === "quiet" && /quiet|wifi|outdoor_seating/.test(Object.values(tags).join(" ").toLowerCase())) score += 10;
  if (state.answers.companion === "family" && tags["kids"] === "yes") score += 10;
  return score;
}

function formatDistance(meters) {
  return meters < 1000 ? `${Math.round(meters)}m` : `${(meters / 1000).toFixed(1)}km`;
}

function sortedRestaurants() {
  const list = [...state.restaurants];
  if (state.sort === "distance") list.sort((a, b) => a.distance - b.distance);
  else if (state.sort === "rating") list.sort((a, b) => Number(b.tags.rating || 0) - Number(a.tags.rating || 0));
  else list.sort((a, b) => b.score - a.score);
  return list;
}

function renderRestaurantList() {
  const list = document.getElementById("restaurant-list");
  if (!list) return;
  const restaurants = sortedRestaurants();
  if (!restaurants.length) {
    list.innerHTML = `
      <div class="empty-state"><strong>${t("noResultsTitle")}</strong>${t("noResults")}</div>
      <button class="primary-btn load-more" data-action="load-more">${t("loadMore")} <span>→</span></button>`;
  } else {
    list.innerHTML = restaurants.map((r, index) => `
      <article class="restaurant-card" data-restaurant-id="${r.id}">
        <div class="restaurant-photo">${r.tags.image ? `<img src="${escapeAttr(r.tags.image)}" alt="" />` : (r.tags.amenity === "cafe" ? "☕" : "🍽")}</div>
        <div class="restaurant-info">
          <h3>${escapeHtml(r.name)}</h3>
          <div class="restaurant-meta">${r.cuisine ? escapeHtml(r.cuisine) : t("unknown")} · ${t("distanceLabel")} ${formatDistance(r.distance)}</div>
          <span class="restaurant-reason">${index < 3 ? t("reason") : t("reasonDistance")}</span>
        </div>
        <div class="card-actions">
          <button class="icon-btn" data-details="${r.id}">${t("details")}</button>
          <button class="icon-btn primary" data-directions="${r.id}">${t("directions")}</button>
        </div>
      </article>
    `).join("") + `
      <button class="primary-btn load-more" data-action="load-more">${t("loadMore")} <span>→</span></button>`;
  }

  if (typeof L !== "undefined" && resultsMap) {
    resultMarkers.forEach(marker => resultsMap.removeLayer(marker));
    resultMarkers = [];
    restaurants.forEach(r => {
      const marker = L.marker([r.lat, r.lng]).addTo(resultsMap);
      marker.bindPopup(`<strong>${escapeHtml(r.name)}</strong><br>${t("distanceLabel")}: ${formatDistance(r.distance)}`);
      resultMarkers.push(marker);
    });
  }

  list.querySelectorAll("[data-action='load-more']").forEach(btn => btn.addEventListener("click", () => searchRestaurants(true)));
  list.querySelectorAll("[data-details]").forEach(btn => btn.addEventListener("click", () => openDetails(btn.dataset.details)));
  list.querySelectorAll("[data-directions]").forEach(btn => btn.addEventListener("click", () => openDirections(btn.dataset.directions)));
  list.querySelectorAll("[data-restaurant-id]").forEach(card => card.addEventListener("click", e => {
    if (e.target.closest("button")) return;
    const r = state.restaurants.find(x => String(x.id) === card.dataset.restaurantId);
    if (r && resultsMap) resultsMap.setView([r.lat, r.lng], 16);
  }));
}

function openDirections(id) {
  const r = state.restaurants.find(x => String(x.id) === id);
  if (!r) return;
  const url = `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}&travelmode=transit`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openDetails(id) {
  const r = state.restaurants.find(x => String(x.id) === id);
  if (!r) return;
  const tags = r.tags;
  const addr = tags["addr:full"] || [tags["addr:street"], tags["addr:housenumber"], tags["addr:city"]].filter(Boolean).join(" ");
  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head"><h3>${escapeHtml(r.name)}</h3><button class="modal-close" data-close-modal>×</button></div>
      <div class="detail-grid">
        <div class="detail-item"><span>${t("address")}</span>${addr ? escapeHtml(addr) : t("unknown")}</div>
        <div class="detail-item"><span>${t("cuisine")}</span>${r.cuisine ? escapeHtml(r.cuisine) : t("unknown")}</div>
        <div class="detail-item"><span>${t("phone")}</span>${tags.phone || tags["contact:phone"] ? escapeHtml(tags.phone || tags["contact:phone"]) : t("unknown")}</div>
        <div class="detail-item"><span>${t("hours")}</span>${tags.opening_hours ? escapeHtml(tags.opening_hours) : t("unknown")}</div>
        <div class="detail-item"><span>${t("website")}</span>${tags.website || tags["contact:website"] ? `<a href="${escapeAttr(tags.website || tags["contact:website"])}" target="_blank" rel="noopener noreferrer">${t("website")}</a>` : t("unknown")}</div>
        <div class="detail-item"><span>${t("distanceLabel")}</span>${formatDistance(r.distance)}</div>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelector("[data-close-modal]").addEventListener("click", () => modal.remove());
  modal.addEventListener("click", e => { if (e.target === modal) modal.remove(); });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[ch]));
}
function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

render();

function getQuestionSequence() {
  if (!state.answers.cuisine) return ["cuisine"];
  if (state.answers.cuisine === "cafe") return ["cuisine", "companion", "mood"];
  return ["cuisine", "price", "companion", "mood"];
}

function getQuestionOptions(key) {
  const options = {
    cuisine: [
      ["korean", "🥢", "korean"], ["chinese", "🥟", "chinese"],
      ["japanese", "🍣", "japanese"], ["western", "🍝", "western"],
      ["cafe", "☕", "cafe"], ["any", "✨", "any"]
    ],
    price: [
      ["budget", "₩", "budget"], ["mid", "₩₩", "mid"], ["premium", "₩₩₩", "premium"]
    ],
    companion: [
      ["solo", "👤", "solo"], ["friend", "👥", "friend"], ["family", "👨‍👩‍👧", "family"]
    ],
    mood: [
      ["quiet", "🌿", "quiet"], ["lively", "🎉", "lively"], ["trend", "✨", "trend"]
    ]
  };
  return options[key] || [];
}

function questionScreen() {
  const sequence = getQuestionSequence();
  const key = sequence[Math.min(state.questionIndex, sequence.length - 1)];
  const progress = ((state.questionIndex + 1) / sequence.length) * 100;
  const selected = state.answers[key];
  const options = getQuestionOptions(key).map(([value, icon, label]) => `
    <button class="answer-btn ${selected === value ? "selected" : ""}" data-answer-key="${key}" data-answer-value="${value}">
      <span class="answer-icon">${icon}</span>
      <span>${t(`answers.${label}`)}</span>
    </button>
  `).join("");
  const isLast = state.questionIndex === sequence.length - 1;

  return `
    <main class="screen question-screen">
      <div class="step-heading"><div><div class="step-label">${t("stepQuestion")}</div></div></div>
      <div class="question-layout">
        <div class="progress-track"><div style="width:${progress}%"></div></div>
        <section class="question-panel">
          <h2>${t(`questions.${key}`)}</h2>
          <div class="answer-grid">${options}</div>
          <div class="question-actions">
            <button class="secondary-btn" data-action="question-back" ${state.questionIndex === 0 ? "disabled" : ""}>← ${t("previous")}</button>
            <button class="primary-btn" data-action="question-next" ${selected ? "" : "disabled"}>${isLast ? t("finish") : t("next")} <span>→</span></button>
          </div>
        </section>
      </div>
    </main>`;
}

function bindGlobal() {
  app.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    render();
  }));
  app.querySelectorAll("[data-action]").forEach(btn => btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    if (action === "home") { state.screen = "home"; render(); }
    if (action === "location") { state.screen = "location"; render(); }
    if (action === "geolocate") geolocate();
    if (action === "search-place") searchPlace();
    if (action === "confirm-location") { state.screen = "questions"; state.questionIndex = 0; render(); }
    if (action === "question-back") {
      state.questionIndex = Math.max(0, state.questionIndex - 1);
      render();
    }
    if (action === "question-next") {
      const sequence = getQuestionSequence();
      if (state.questionIndex < sequence.length - 1) {
        state.questionIndex++;
        render();
      } else {
        state.screen = "results";
        state.searched = false;
        state.radius = 1500;
        state.restaurants = [];
        render();
      }
    }
  }));
  app.querySelectorAll("[data-answer-key]").forEach(btn => btn.addEventListener("click", () => {
    state.answers[btn.dataset.answerKey] = btn.dataset.answerValue;
    render();
  }));
  const searchInput = document.getElementById("place-search");
  if (searchInput) searchInput.addEventListener("keydown", e => { if (e.key === "Enter") searchPlace(); });
}
