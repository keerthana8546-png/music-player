/* ===================== Songs list (movie songs) ===================== */
const CURATED = [
  // Hindi
  { lang: "hindi", title: "Kesariya", movie: "Brahmāstra", year: 2022, singer: "Arijit Singh", desc: "A romantic melody celebrating love, warmth and togetherness." },
  { lang: "hindi", title: "Apna Bana Le", movie: "Bhediya", year: 2022, singer: "Arijit Singh", desc: "A soothing romantic song about finding someone special." },
  { lang: "hindi", title: "Ilahi", movie: "Yeh Jawaani Hai Deewani", year: 2013, singer: "Arijit Singh", desc: "An energetic travel song about freedom and exploring life." },
  { lang: "hindi", title: "Ghungroo", movie: "War", year: 2019, singer: "Arijit Singh, Shilpa Rao", desc: "A lively dance track with a stylish party vibe." },
  { lang: "hindi", title: "Tum Hi Ho", movie: "Aashiqui 2", year: 2013, singer: "Arijit Singh", desc: "An emotional romantic song expressing deep love." },
  // Telugu
  { lang: "telugu", title: "Samajavaragamana", movie: "Ala Vaikunthapurramuloo", year: 2020, singer: "Sid Sriram", desc: "A beautiful melody with a romantic and classical feel." },
  { lang: "telugu", title: "Inthandham", movie: "Sita Ramam", year: 2022, singer: "S. P. B. Charan", desc: "A soft romantic melody filled with dreamy emotions." },
  { lang: "telugu", title: "Naatu Naatu", movie: "RRR", year: 2022, singer: "Rahul Sipligunj, Kaala Bhairava", desc: "An energetic folk-inspired dance number." },
  { lang: "telugu", title: "Srivalli", movie: "Pushpa: The Rise", year: 2021, singer: "Sid Sriram", desc: "A melodic love song with a catchy rhythm." },
  { lang: "telugu", title: "Inkem Inkem Inkem Kaavaale", movie: "Geetha Govindam", year: 2018, singer: "Sid Sriram", desc: "A sweet romantic melody about falling in love." },
  // Malayalam
  { lang: "malayalam", title: "Darshana", movie: "Hridayam", year: 2022, singer: "Hesham Abdul Wahab", desc: "A youthful romantic track full of fresh energy." },
  { lang: "malayalam", title: "Malare", movie: "Premam", year: 2015, singer: "Vijay Yesudas", desc: "A timeless romantic melody with a gentle feel." },
  { lang: "malayalam", title: "Pavizha Mazha", movie: "Athiran", year: 2019, singer: "K. S. Harisankar", desc: "A peaceful and emotional romantic melody." },
  { lang: "malayalam", title: "Aaradhike", movie: "Ambili", year: 2019, singer: "Sooraj Santhosh, Madhuvanthi Narayan", desc: "A heartwarming song with a beautiful melody." },
  { lang: "malayalam", title: "Kuthanthram", movie: "Manjummel Boys", year: 2024, singer: "Sushin Shyam", desc: "A catchy, energetic track with a distinctive modern sound." },
  // Tamil
  { lang: "tamil", title: "Munbe Vaa", movie: "Sillunu Oru Kaadhal", year: 2006, singer: "Naresh Iyer, Shreya Ghoshal", desc: "A timeless romantic melody with beautiful orchestration." },
  { lang: "tamil", title: "Vaseegara", movie: "Minnale", year: 2001, singer: "Bombay Jayashri", desc: "A soothing love song filled with warmth and affection." },
  { lang: "tamil", title: "Anbil Avan", movie: "Vinnaithaandi Varuvaayaa", year: 2010, singer: "Devan Ekambaram, Chinmayi", desc: "A cheerful romantic song with a refreshing rhythm." },
  { lang: "tamil", title: "Arabic Kuthu", movie: "Beast", year: 2022, singer: "Anirudh Ravichander, Jonita Gandhi", desc: "A high-energy dance song with a catchy beat." },
  { lang: "tamil", title: "Kaathalae Kaathalae", movie: "96", year: 2018, singer: "Chinmayi", desc: "A nostalgic and emotional melody about love and memories." },
  // English
  { lang: "english", title: "City of Stars", movie: "La La Land", year: 2016, singer: "Ryan Gosling, Emma Stone", desc: "A dreamy soundtrack about love, ambition and city life." },
  { lang: "english", title: "Shallow", movie: "A Star Is Born", year: 2018, singer: "Lady Gaga, Bradley Cooper", desc: "A powerful emotional duet about finding your true self." },
  { lang: "english", title: "Let It Go", movie: "Frozen", year: 2013, singer: "Idina Menzel", desc: "An inspirational song about freedom and self-confidence." },
  { lang: "english", title: "See You Again", movie: "Furious 7", year: 2015, singer: "Wiz Khalifa, Charlie Puth", desc: "An emotional tribute about friendship, memories and goodbye." },
  { lang: "english", title: "I See the Light", movie: "Tangled", year: 2010, singer: "Mandy Moore, Zachary Levi", desc: "A magical romantic duet about discovering love and hope." },
].map((s, i) => ({ ...s, id: "c" + i }));

// Languages. Ones with a built-in list show it first; "online" ones browse via search only.
const LANGUAGES = [
  { id: "tamil",     label: "Tamil",     query: "tamil movie songs",     country: "IN" },
  { id: "hindi",     label: "Hindi",     query: "bollywood movie songs", country: "IN" },
  { id: "telugu",    label: "Telugu",    query: "telugu movie songs",    country: "IN" },
  { id: "malayalam", label: "Malayalam", query: "malayalam movie songs", country: "IN" },
  { id: "english",   label: "English",   query: "movie soundtrack hits", country: "US", noSuffix: true },
  { id: "kannada",   label: "Kannada",   query: "kannada movie songs",   country: "IN" },
  { id: "punjabi",   label: "Punjabi",   query: "punjabi songs",         country: "IN" },
  { id: "korean",    label: "Korean",    query: "k-pop hits",            country: "KR", noSuffix: true },
  { id: "spanish",   label: "Spanish",   query: "latin hits",            country: "US", noSuffix: true },
  { id: "demo",      label: "Offline demo", offline: true },
];

const DEMO_SONGS = [
  { id: "d1", title: "Sunrise Loop", artist: "Synth Studio", album: "Demo", src: "songs/sunrise-loop.wav" },
  { id: "d2", title: "Night Drive",  artist: "Synth Studio", album: "Demo", src: "songs/night-drive.wav" },
  { id: "d3", title: "Chill Pop",    artist: "Synth Studio", album: "Demo", src: "songs/chill-pop.wav" },
];

const PLACEHOLDER_ART = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#E3E8FF'/>
   <path d='M58 24v36a10 10 0 1 1-6-9V34l-20 5v26a10 10 0 1 1-6-9V32z' fill='#3D5AFE' opacity='.85'/></svg>`);

/* ===================== Elements ===================== */
const $ = id => document.getElementById(id);
const audio = $("audio"), now = $("now");
const art = $("art"), badge = $("badge");
const titleEl = $("title"), artistEl = $("artist"), albumEl = $("album"), descEl = $("desc");
const playBtn = $("play"), prevBtn = $("prev"), nextBtn = $("next");
const shuffleBtn = $("shuffle"), repeatBtn = $("repeat"), muteBtn = $("mute");
const progress = $("progress"), volume = $("volume");
const currentEl = $("current"), durationEl = $("duration");
const autoplay = $("autoplay"), fullLink = $("full"), ytLink = $("yt");
const form = $("searchForm"), q = $("q");
const langsEl = $("langs"), listEl = $("playlist");
const statusEl = $("status"), countEl = $("count"), listTitle = $("listTitle");

/* ===================== State ===================== */
let songs = [], index = -1, shuffle = false, repeat = false;
let lang = loadPref("mp_lang", "tamil");
let requestId = 0, playToken = 0, errorSkips = 0;

function loadPref(k, d) { try { return localStorage.getItem(k) || d; } catch { return d; } }
function savePref(k, v) { try { localStorage.setItem(k, v); } catch {} }
const fmt = s => (!isFinite(s) || s < 0) ? "0:00" : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const fill = (el, pct) => el.style.setProperty("--fill", pct + "%");
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
function setStatus(msg, isErr = false) { statusEl.textContent = msg; statusEl.classList.toggle("err", isErr); }

/* ===================== Online lookup (iTunes Search API) ===================== */
function jsonp(url, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const cb = "itunesCb" + Date.now() + Math.floor(Math.random() * 1e4);
    const script = document.createElement("script");
    const done = () => { clearTimeout(timer); delete window[cb]; script.remove(); };
    const timer = setTimeout(() => { done(); reject(new Error("timeout")); }, timeout);
    window[cb] = data => { done(); resolve(data); };
    script.onerror = () => { done(); reject(new Error("blocked")); };
    script.src = url + "&callback=" + cb;
    document.head.appendChild(script);
  });
}

async function fetchSongs(term, country) {
  const url = "https://itunes.apple.com/search?" +
    new URLSearchParams({ term, media: "music", entity: "song", limit: "50", country });
  let data;
  try { data = await jsonp(url); }
  catch (e1) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    data = await res.json();
  }
  const seen = new Set();
  return (data.results || [])
    .filter(r => r.previewUrl && !seen.has(r.trackId) && seen.add(r.trackId))
    .map(r => ({
      id: r.trackId, title: r.trackName, artist: r.artistName, album: r.collectionName || "",
      thumb: r.artworkUrl100, art: (r.artworkUrl100 || "").replace("100x100", "600x600"),
      src: r.previewUrl, fullMs: r.trackTimeMillis, url: r.trackViewUrl,
    }));
}

// Find the original track (matching title + movie/singer) for a song from the built-in list
function pickMatch(song, list) {
  const nt = norm(song.title), nm = norm(song.movie), key = nm.slice(0, 6);
  const singers = song.singer.split(/,|&/).map(norm).filter(Boolean);
  let best = null, bestScore = 0;
  for (const r of list) {
    const rt = norm(r.title);
    if (!(rt.includes(nt) || nt.includes(rt))) continue;
    let score = 2;
    const album = norm(r.album);
    if (album.includes(nm) || (key.length >= 4 && album.includes(key))) score += 3;
    if (singers.some(n => norm(r.artist).includes(n))) score += 1;
    if (score > bestScore) { bestScore = score; best = r; }
  }
  return bestScore >= 3 ? best : null;
}

async function resolvePreview(song) {
  if (song.src) return true;
  const L = LANGUAGES.find(l => l.id === song.lang);
  const primary = L?.country || "US", other = primary === "IN" ? "US" : "IN";
  const first = song.singer.split(/,|&/)[0].trim();
  const attempts = [
    [`${song.title} ${song.movie}`, primary],
    [`${song.title} ${first}`, primary],
    [`${song.title} ${song.movie}`, other],
  ];
  for (const [term, country] of attempts) {
    const hit = pickMatch(song, await fetchSongs(term, country));   // network errors bubble up
    if (hit) { Object.assign(song, { src: hit.src, art: hit.art, thumb: hit.thumb, url: hit.url, fullMs: hit.fullMs, album: hit.album }); return true; }
  }
  return false;
}

/* ===================== Search / list ===================== */
const asSong = s => ({ ...s, artist: s.singer, album: `${s.movie} (${s.year})` });

async function runSearch(userQuery = "") {
  const my = ++requestId;
  const L = LANGUAGES.find(l => l.id === lang);
  const text = userQuery.trim();

  if (L.offline) { setSongs(DEMO_SONGS, "Offline demo songs"); setStatus("These demo songs work without internet."); return; }

  const own = CURATED.filter(s => s.lang === lang);
  const t = norm(text);
  const local = own.filter(s => !t || norm(`${s.title} ${s.movie} ${s.singer}`).includes(t)).map(asSong);

  // Built-in list (no internet needed to show it)
  if (own.length && !text) { setSongs(local, `${L.label} movie songs`); setStatus(""); return; }
  if (local.length) setSongs(local, `Results for "${text}"`);
  else showLoading();

  // Online search for more
  setStatus("Searching online for more songs...");
  const suffix = L.noSuffix ? "" : " " + L.label;
  try {
    let list = await fetchSongs(text ? text + suffix : L.query, L.country);
    if (text && list.length < 5 && suffix) list = list.concat(await fetchSongs(text, L.country));
    if (my !== requestId) return;
    const have = new Set(local.map(s => norm(s.title)));
    const seen = new Set();
    list = list.filter(s => !seen.has(s.id) && seen.add(s.id) && !have.has(norm(s.title)));
    const all = local.concat(list);
    if (!all.length) { setSongs([], "No results"); setStatus(`No songs found for "${text}". Try another name or language.`, true); return; }
    setSongs(all, text ? `Results for "${text}"` : `${L.label} movie songs`);
    setStatus("");
  } catch (err) {
    if (my !== requestId) return;
    if (local.length) { setStatus(`Online search is not available (${err.message}). Showing songs from the built-in list only.`, true); return; }
    setSongs(DEMO_SONGS, "Offline demo songs");
    setStatus(`Could not load songs (${err.message}). Your internet, VPN or firewall may be blocking itunes.apple.com. Showing offline demo songs.`, true);
  }
}

function showLoading() {
  listEl.innerHTML = "";
  for (let i = 0; i < 6; i++) { const s = document.createElement("li"); s.className = "skeleton"; listEl.appendChild(s); }
  countEl.textContent = "";
}

function setSongs(list, heading) {
  const currentId = songs[index]?.id;
  songs = list; listTitle.textContent = heading;
  countEl.textContent = list.length ? `${list.length} songs` : "";
  index = currentId != null ? songs.findIndex(s => s.id === currentId) : -1;
  renderList();
}

function renderList() {
  listEl.innerHTML = "";
  songs.forEach((s, i) => {
    const li = document.createElement("li");
    li.tabIndex = 0; li.dataset.id = s.id;
    if (i === index) li.classList.add("active");

    const img = document.createElement("img");
    img.alt = ""; img.loading = "lazy"; img.src = s.thumb || PLACEHOLDER_ART;

    const info = document.createElement("div");
    const t = document.createElement("div"); t.className = "t"; t.textContent = s.title;
    const a = document.createElement("div"); a.className = "a";
    a.textContent = s.movie ? `${s.movie} (${s.year}) \u2022 ${s.singer}` : s.artist;
    info.append(t, a);

    const d = document.createElement("span"); d.className = "d";
    d.textContent = s.fullMs ? fmt(s.fullMs / 1000) : "";

    li.append(img, info, d);
    li.addEventListener("click", () => playIndex(i));
    li.addEventListener("keydown", e => { if (e.key === "Enter") playIndex(i); });
    listEl.appendChild(li);
  });
}

/* ===================== Player ===================== */
function showNow(s) {
  art.src = s.art || PLACEHOLDER_ART;
  titleEl.textContent = s.title;
  artistEl.textContent = s.movie ? s.singer : s.artist;
  albumEl.textContent = s.movie ? `Movie: ${s.movie} (${s.year})` : (s.album || "");
  descEl.textContent = s.desc || "";
  badge.textContent = s.url ? "30 sec preview" : (s.movie ? "Finding preview..." : "Demo track");
  if (s.url) { fullLink.href = s.url; fullLink.hidden = false; } else fullLink.hidden = true;
  const yt = s.movie ? `${s.title} ${s.movie} ${s.singer} full video song` : `${s.title} ${s.artist}`;
  ytLink.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(yt);
  ytLink.hidden = !s.movie && !s.url;
  document.title = `${s.title} - ${s.movie ? s.singer : s.artist}`;
}

function load(i) {
  index = (i + songs.length) % songs.length;
  const s = songs[index];
  if (s.src) audio.src = s.src; else { audio.pause(); audio.removeAttribute("src"); }
  showNow(s);
  progress.value = 0; fill(progress, 0);
  currentEl.textContent = "0:00"; durationEl.textContent = "0:00";
  [...listEl.children].forEach((li, n) => {
    li.classList.toggle("active", n === index);
    if (n === index) li.scrollIntoView({ block: "nearest" });
  });
}

async function playIndex(i) {
  if (!songs.length) return;
  load(i);
  const s = songs[index], token = ++playToken;
  setStatus("");
  if (!s.src) {
    try {
      const ok = await resolvePreview(s);
      if (token !== playToken) return;
      if (!ok) {
        badge.textContent = "Preview not found";
        setStatus(`No preview found for "${s.title}". Use "Watch on YouTube" to hear it.`, true);
        return;
      }
    } catch (err) {
      if (token !== playToken) return;
      badge.textContent = "Preview unavailable";
      setStatus(`Could not load the preview (${err.message}). Your network may be blocking itunes.apple.com. Use "Watch on YouTube" for this song.`, true);
      return;
    }
    audio.src = s.src; showNow(s);
    const li = listEl.querySelector(`li[data-id="${s.id}"] img`);
    if (li && s.thumb) li.src = s.thumb;
  }
  play();
}

function play() { audio.play().catch(() => {}); }
function pause() { audio.pause(); }

function next() {
  if (!songs.length) return;
  if (shuffle && songs.length > 1) {
    let r; do { r = Math.floor(Math.random() * songs.length); } while (r === index);
    playIndex(r);
  } else playIndex(index + 1);
}
function prev() {
  if (!songs.length) return;
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  playIndex(index <= 0 ? songs.length - 1 : index - 1);
}

playBtn.addEventListener("click", () => {
  if (index < 0) { playIndex(0); return; }
  if (!audio.getAttribute("src")) { playIndex(index); return; }
  audio.paused ? play() : pause();
});
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);

audio.addEventListener("play", () => { errorSkips = 0; now.classList.add("playing"); playBtn.innerHTML = "&#9208;"; playBtn.setAttribute("aria-label", "Pause"); });
audio.addEventListener("pause", () => { now.classList.remove("playing"); playBtn.innerHTML = "&#9654;"; playBtn.setAttribute("aria-label", "Play"); });
audio.addEventListener("loadedmetadata", () => durationEl.textContent = fmt(audio.duration));
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progress.value = pct; fill(progress, pct);
  currentEl.textContent = fmt(audio.currentTime);
});
audio.addEventListener("ended", () => {
  if (repeat) { audio.currentTime = 0; play(); }
  else if (autoplay.checked) next();
});
audio.addEventListener("error", () => {
  if (!audio.getAttribute("src")) return;
  setStatus("This song could not be played.", true);
  if (autoplay.checked && songs.length > 1 && ++errorSkips < 3) setTimeout(next, 800);
});

progress.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
  fill(progress, progress.value);
});

let lastVol = 0.7;
function setVolume(v) {
  audio.volume = v; volume.value = v; fill(volume, v * 100);
  muteBtn.innerHTML = v == 0 ? "&#128263;" : v < 0.5 ? "&#128265;" : "&#128266;";
}
volume.addEventListener("input", () => { lastVol = +volume.value || lastVol; setVolume(+volume.value); });
muteBtn.addEventListener("click", () => setVolume(audio.volume > 0 ? 0 : lastVol));

shuffleBtn.addEventListener("click", () => { shuffle = !shuffle; shuffleBtn.setAttribute("aria-pressed", shuffle); });
repeatBtn.addEventListener("click", () => { repeat = !repeat; repeatBtn.setAttribute("aria-pressed", repeat); });

/* ===================== Language chips ===================== */
function buildLangs() {
  langsEl.innerHTML = "";
  LANGUAGES.forEach(L => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = L.label;
    b.setAttribute("role", "radio"); b.setAttribute("aria-checked", L.id === lang);
    b.addEventListener("click", () => {
      lang = L.id; savePref("mp_lang", lang);
      [...langsEl.children].forEach((c, i) => c.setAttribute("aria-checked", LANGUAGES[i].id === lang));
      runSearch(q.value);
    });
    langsEl.appendChild(b);
  });
}

form.addEventListener("submit", e => { e.preventDefault(); runSearch(q.value); });

document.addEventListener("keydown", e => {
  const tag = document.activeElement.tagName;
  if (e.code === "Space" && !["INPUT", "BUTTON", "LI"].includes(tag)) { e.preventDefault(); playBtn.click(); }
  if (e.shiftKey && e.key === "ArrowRight") next();
  if (e.shiftKey && e.key === "ArrowLeft") prev();
});

/* ===================== Start ===================== */
art.src = PLACEHOLDER_ART;
if (!LANGUAGES.some(l => l.id === lang)) lang = "tamil";
buildLangs();
setVolume(0.7);
runSearch();
