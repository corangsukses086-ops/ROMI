{
const C = window.CONFIG || {};
const K = window.KONTEN || { topik: [], umum: [] };
const T = K.topik;
const LV = {
  dasar: { nama: "Dasar", desc: "Konsep inti, istilah, dan hitungan sederhana." },
  menengah: { nama: "Menengah", desc: "Analisis grafik, kebijakan, dan soal hitungan bertahap." },
  tinggi: { nama: "Tinggi", desc: "Optimasi, model makro, dan soal tingkat nasional." },
};
const JENIS = { youtube: "Video YouTube", website: "Website", drive: "Google Drive" };
const app = document.getElementById("app");
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// ---------- Maskot Romi ----------
// mood: "hai" (senyum), "yay" (girang), "oops" (sedih), "mikir" (berpikir)
function romi(mood = "hai", cls = "") {
  const N = "#0b1239", L = "#b6ec0d", W = "#ffffff";
  const brows = {
    hai: ["M42 66 Q60 52 82 62", "M118 62 Q140 52 158 66"],
    yay: ["M40 58 Q60 40 82 52", "M118 52 Q140 40 160 58"],
    oops: ["M44 58 Q62 64 82 72", "M118 72 Q138 64 156 58"],
    mikir: ["M42 62 Q60 50 82 58", "M120 68 Q140 66 158 70"],
  }[mood] || [];
  const mouth = {
    yay: `<path d="M84 150 Q100 172 116 150 Z" fill="${N}"/><path d="M92 158 Q100 166 108 158" fill="#ff6f5e"/>`,
    oops: `<path d="M88 162 Q100 152 112 162" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    mikir: `<circle cx="112" cy="156" r="5" fill="${N}"/>`,
    hai: "",
  }[mood] ?? "";
  const cheeks = mood === "yay" || mood === "hai" ? `<ellipse cx="38" cy="140" rx="12" ry="7" fill="#ff8fa0" opacity=".75"/><ellipse cx="162" cy="140" rx="12" ry="7" fill="#ff8fa0" opacity=".75"/>` : "";
  const eye = (cx, side) => `<g class="m-eye ${side}"><circle cx="${cx}" cy="104" r="31" fill="${W}"/><g class="m-pupil"><circle cx="${cx + 3}" cy="107" r="16" fill="${N}"/><circle cx="${cx - 3}" cy="100" r="5.5" fill="${W}"/><circle cx="${cx + 9}" cy="112" r="2.5" fill="#3a4278"/></g></g>`;
  return `<svg class="mascot m-${mood} ${cls}" viewBox="0 0 200 190" aria-hidden="true"><g class="m-float">
    <g class="m-leaf"><ellipse cx="90" cy="26" rx="12" ry="18" transform="rotate(-28 90 26)" fill="#fff6d6"/><ellipse cx="110" cy="22" rx="11" ry="16" transform="rotate(26 110 22)" fill="#fff6d6"/></g>
    <path d="M100 34C160 34 194 72 194 122C194 166 160 186 100 186C40 186 6 166 6 122C6 72 40 34 100 34Z" fill="${L}"/>
    ${cheeks}
    ${brows.map((d) => `<path d="${d}" stroke="${N}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}
    ${eye(66, "l")}${eye(134, "r")}
    <circle cx="93" cy="143" r="3.5" fill="${N}"/><circle cx="107" cy="143" r="3.5" fill="${N}"/>
    ${mouth}
  </g></svg>`;
}
// Mata Romi mengikuti kursor / sentuhan
let px = null, py = null, raf = 0;
function lookAt() {
  raf = 0;
  document.querySelectorAll(".mascot").forEach((svg) => {
    const r = svg.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * 0.55), d = Math.hypot(dx, dy) || 1, m = Math.min(9, d / 30);
    svg.querySelectorAll(".m-pupil").forEach((p) => p.setAttribute("transform", `translate(${((dx / d) * m).toFixed(1)} ${((dy / d) * m).toFixed(1)})`));
  });
}
addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(lookAt); }, { passive: true });

// ---------- Penyimpanan progres (hanya di perangkat) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem("osnek:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("osnek:" + k, JSON.stringify(v)); } catch {} },
};
const S = Object.assign({ done: {}, kuis: {}, last: null, days: [], chalBest: 0 }, store.get("state", {}));
const save = () => store.set("state", S);
// Nama panggilan (opsional, hanya di perangkat ini) untuk sapaan
const nama = () => String(store.get("nama", "") || "").trim();
const cleanNama = (v) => String(v || "").replace(/[<>"'`]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
const waktu = () => { const h = new Date().getHours(); return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam"; };
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => ymd(new Date());
if (!S.days.includes(today())) { S.days.push(today()); S.days = S.days.slice(-60); save(); }

const correctCount = () => Object.values(S.kuis).reduce((n, q) => n + Object.values(q).filter((v) => v === true).length, 0);
const doneIn = (lv) => T.filter((t) => t.level === lv && S.done[t.id]).length;
const countIn = (lv) => T.filter((t) => t.level === lv).length;
const xp = () => Object.keys(S.done).length * 10 + correctCount() * 5 + (S.chalBest || 0) * 2;
const streak = () => { let n = 0; const d = new Date(); while (S.days.includes(ymd(d))) { n++; d.setDate(d.getDate() - 1); } return n; };

// ---------- Statistik kunjungan (GoatCounter) ----------
let gcReady = false;
if (C.goatcounter) {
  window.goatcounter = { no_onload: true };
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = C.goatcounter;
  s.onload = () => { gcReady = true; track("/" + route(), document.title); };
  document.head.appendChild(s);
}
function track(path, title, event = false) {
  try { if (gcReady && window.goatcounter?.count) window.goatcounter.count({ path, title, event }); } catch {}
}

// ---------- Tautan (lokal atau dari Google Sheets) ----------
let LINKS = [];
function localLinks() {
  const out = [];
  T.forEach((t) => (t.sumber || []).forEach((s) => out.push({ topik: t.id, ...s })));
  (K.umum || []).forEach((s) => out.push({ topik: "umum", ...s }));
  // Tautan Drive dari data/drive.js
  const ids = new Set(["umum", ...T.map((t) => t.id)]);
  Object.entries(window.DRIVE || {}).forEach(([topik, list]) => {
    if (!ids.has(topik) || !Array.isArray(list)) return;
    list.forEach((x) => {
      const [judul, url, catatan] = Array.isArray(x) ? x : [x?.judul, x?.url, x?.catatan];
      if (judul && /^https?:\/\//i.test(url || "")) out.push({ topik, jenis: "drive", judul: String(judul), url: String(url).trim(), catatan: catatan ? String(catatan) : "" });
    });
  });
  return out;
}
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = (rows.shift() || []).map((h) => h.trim().toLowerCase());
  return rows.filter((r) => r.some((x) => x.trim())).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
}
function fromSheet(rows) {
  return rows
    .map((r) => ({ topik: r.topik || "umum", jenis: (r.jenis || "").toLowerCase(), judul: r.judul, url: r.url, catatan: r.catatan || "" }))
    .filter((r) => JENIS[r.jenis] && /^https?:\/\//i.test(r.url) && r.judul);
}
async function loadLinks() {
  if (!C.sheetCsv) return;
  const cached = store.get("sheet", null);
  if (cached?.length) { LINKS = cached; render(); }
  try {
    const r = await fetch(C.sheetCsv, { cache: "no-store" });
    if (!r.ok) throw 0;
    const rows = fromSheet(parseCSV(await r.text()));
    if (rows.length) { LINKS = rows; store.set("sheet", rows); render(); }
  } catch {}
}
// ---------- Usulan tautan dari teman-teman OSN ----------
const U = C.usulan || {};
let COMM = store.get("komunitas", []);
const MINE = () => store.get("usulanku", []);
const normUrl = (u) => String(u || "").trim().replace(/^http:\/\//i, "https://").replace(/\/+$/, "").toLowerCase();
const jenisDari = (u) => /(^|\.)(youtube\.com|youtu\.be)$/i.test(hostOf(u)) ? "youtube" : /(^|\.)(drive|docs)\.google\.com$/i.test(hostOf(u)) ? "drive" : "website";
function hostOf(u) { try { return new URL(u).hostname; } catch { return ""; } }
const OK_WORDS = ["ya", "y", "ok", "oke", "tampil", "setuju", "true", "1", "✓", "v"];
function fromForm(rows) {
  const ids = new Set(T.map((t) => t.id));
  return rows.map((r) => {
    const get = (k) => { const h = Object.keys(r).find((x) => x === k || x.startsWith(k)); return h ? r[h] : ""; };
    const url = get("url") || get("tautan"), tp = get("topik").toLowerCase();
    let jenis = get("jenis").toLowerCase(); if (!JENIS[jenis]) jenis = jenisDari(url);
    return { topik: ids.has(tp) ? tp : "umum", jenis, judul: get("judul"), url, catatan: get("catatan"), nama: get("nama"), src: "komunitas", ok: OK_WORDS.includes(get("tampil").toLowerCase()) };
  }).filter((r) => r.ok && r.judul && /^https?:\/\//i.test(r.url));
}
async function loadKomunitas() {
  if (!U.csv) return;
  try {
    const r = await fetch(U.csv, { cache: "no-store" });
    if (!r.ok) throw 0;
    COMM = fromForm(parseCSV(await r.text())); store.set("komunitas", COMM); render();
  } catch {}
}
function allLinks() {
  const seen = new Set(LINKS.map((l) => normUrl(l.url)));
  const comm = COMM.filter((l) => !seen.has(normUrl(l.url)) && seen.add(normUrl(l.url)));
  const mine = MINE().filter((l) => !seen.has(normUrl(l.url))).map((l) => ({ ...l, src: "mine" }));
  return [...LINKS, ...comm, ...mine];
}
const linksOf = (id) => allLinks().filter((l) => l.topik === id);

// ---------- Ikon ----------
const ICON = {
  youtube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  website: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  drive: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8l6 11-4 7H6l-4-7z"/><path d="M8 3l6 11H2M16 3l-6 11 4 7"/></svg>',
};
const IG = String(C.instagram || "").replace(/^@/, "").trim();
const igLink = (cls = "") => `<a class="${cls}" href="https://www.instagram.com/${encodeURIComponent(IG)}/" target="_blank" rel="noopener" data-track="kontak|umum|instagram">@${esc(IG)}</a>`;
const resItem = (l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" data-track="${esc(l.jenis)}|${esc(l.topik)}|${esc(l.judul)}">
  <span class="ico ${esc(l.jenis)}">${ICON[l.jenis] || ""}</span>
  <span><b>${esc(l.judul)}</b><small>${esc(l.catatan || JENIS[l.jenis])}</small>${l.src === "komunitas" ? `<em class="tag">Dari teman OSN${l.nama ? " · " + esc(l.nama) : ""}</em>` : l.src === "mine" ? `<em class="tag wait">Usulanmu · menunggu dicek</em>` : ""}</span></a></li>`;

// ---------- Router ----------
const route = () => decodeURIComponent(location.hash.slice(1)) || "beranda";
function setNav(r) {
  const key = r.startsWith("t-") || LV[r] ? "peta" : r.startsWith("usul") ? "pustaka" : r;
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === key));
}
function render() {
  const r = route();
  setNav(r);
  if (r === "peta" || LV[r]) viewPeta(LV[r] ? r : store.get("tab", "dasar"));
  else if (r.startsWith("t-") && T.find((t) => t.id === r.slice(2))) viewTopik(r.slice(2));
  else if (r === "pustaka") viewPustaka();
  else if (r === "usul" || r.startsWith("usul-")) viewUsul(r.slice(5));
  else if (r === "tantangan") viewTantangan();
  else if (r === "tentang") viewTentang();
  else viewHome();
}
let lastRoute = null;
addEventListener("hashchange", () => {
  render();
  const r = route();
  if (r !== lastRoute) { scrollTo(0, 0); app.focus({ preventScroll: true }); track("/" + r, document.title); lastRoute = r; }
});

// ---------- Beranda ----------
function viewHome() {
  document.title = "ROMI · Ruang OSN Ekonomi";
  const total = T.length, done = Object.keys(S.done).filter((id) => T.some((t) => t.id === id)).length;
  const last = T.find((t) => t.id === S.last);
  const resume = last && !S.done[last.id];
  const next = resume ? last : T.find((t) => !S.done[t.id]);
  const n = nama();
  const sapa = n
    ? (done === 0 ? `${waktu()}, ${n}! Aku Romi. Yuk mulai dari materi pertama.` : done === total ? `${n}, semua materi tuntas. Kamu siap tempur!` : `${waktu()}, ${n}! ${done} materi sudah kamu tuntaskan. Lanjut, yuk!`)
    : (done === 0 ? "Hai, aku Romi! Yuk mulai dari materi pertama." : done === total ? "Semua materi tuntas. Kamu siap tempur!" : `Mantap, ${done} materi sudah kamu tuntaskan!`);
  const badges = [
    ["1", "Langkah pertama", "Tuntaskan 1 materi", done >= 1],
    ["D", "Fondasi kokoh", "Semua materi Dasar", doneIn("dasar") === countIn("dasar")],
    ["M", "Analis muda", "Semua materi Menengah", doneIn("menengah") === countIn("menengah")],
    ["T", "Siap nasional", "Semua materi Tinggi", doneIn("tinggi") === countIn("tinggi")],
    ["20", "Penjawab jitu", "20 jawaban benar pertama kali", correctCount() >= 20],
    ["3", "Konsisten", "Belajar 3 hari berturut-turut", streak() >= 3],
    ["10", "Juara tantangan", "Skor 10/10 di Tantangan", S.chalBest >= 10],
  ];
  const lvMood = { dasar: "hai", menengah: "mikir", tinggi: "yay" };
  app.innerHTML = `
  <section class="hero">
    <div>
      <span class="kicker">Persiapan OSN Ekonomi SMA</span>
      <h1>Yuk, taklukkan OSN Ekonomi bareng Romi!</h1>
      <p class="lead">${total} materi mikro, makro, keuangan, dan akuntansi, diurutkan dari Dasar ke Tinggi. Tiap materi punya ringkasan, rumus, video, website, berkas Drive, dan kuis singkat.</p>
      <div class="cta">
        <a class="btn" href="#${next ? "t-" + next.id : "peta"}">${resume ? "Lanjutkan belajar" : next ? "Mulai belajar" : "Ulas materi"}</a>
        <a class="btn alt" href="#tantangan">Tantangan 10 soal</a>
      </div>
      ${resume ? `<p class="muted" style="margin-top:14px;font-size:14px">Terakhir dibuka: <b>${esc(last.judul)}</b></p>` : ""}
      ${n ? `<p class="muted namarow">Bukan ${esc(n)}? <button class="linkbtn plain" id="ganti-nama">Ganti nama</button></p>`
        : `<form class="namaform" id="namaform"><label for="nm">Romi boleh tahu nama panggilanmu?</label><div><input id="nm" name="nm" maxlength="24" autocomplete="given-name" placeholder="Contoh: Rina"><button class="btn lime" type="submit">Simpan</button></div><small class="muted">Nama hanya tersimpan di perangkatmu.</small></form>`}
    </div>
    <div class="stage">
      <i class="dot1"></i><i class="dot2"></i><i class="dot3"></i>
      <p class="bubble">${esc(sapa)}</p>
      ${romi(done === total ? "yay" : "hai")}
    </div>
  </section>

  <section class="band">
    <h2>Pilih levelmu</h2>
    <p class="muted">Mulai dari Dasar. Materi yang ditandai selesai akan mengisi bar progres.</p>
    <div class="levels">${Object.entries(LV).map(([k, v]) => {
      const n = countIn(k), d = doneIn(k);
      return `<a class="lv ${k}" href="#${k}"><span class="tag">${n} materi</span><h3>${v.nama}</h3><p>${v.desc}</p>
      <div class="meter"><i style="width:${n ? (d / n) * 100 : 0}%"></i></div><small>${d}/${n} selesai</small>${romi(lvMood[k])}</a>`;
    }).join("")}</div>
  </section>

  <section class="stats" aria-label="Progres kamu">
    <div class="stat hl"><b>${xp()}</b><span>poin belajar (XP)</span></div>
    <div class="stat"><b>${done}/${total}</b><span>materi selesai</span></div>
    <div class="stat"><b>${correctCount()}</b><span>jawaban benar di kuis</span></div>
    <div class="stat"><b>${streak()}</b><span>hari berturut-turut</span></div>
  </section>

  <section class="lab-sec">
    <div>
      <h2>Lab mini: geser kurvanya</h2>
      <p>Coba geser permintaan dan lihat titik keseimbangan berpindah. Konsep ini dibahas di materi <a href="#t-keseimbangan-pasar"><b>Keseimbangan pasar</b></a>.</p>
      <div class="ctl"><label for="shift">Geser permintaan</label><input id="shift" type="range" min="-40" max="40" step="2" value="0"></div>
      <p class="read" id="sd-read"></p>
    </div>
    <figure class="plot"><svg id="sd" viewBox="0 0 420 300" role="img" aria-label="Kurva permintaan dan penawaran"></svg></figure>
  </section>

  <section class="section">
    <h2>Koleksi lencana</h2>
    <div class="badges">${badges.map(([ic, n, d, on]) => `<div class="badge ${on ? "" : "off"}"><span class="medal">${ic}</span><span><b>${n}</b><br><small class="muted">${d}</small></span></div>`).join("")}</div>
  </section>`;
  drawSD();
  $("#namaform")?.addEventListener("submit", (e) => {
    e.preventDefault(); const v = cleanNama($("#nm").value);
    if (!v) return $("#nm").focus();
    store.set("nama", v); toast(`Salam kenal, ${v}!`); viewHome();
  });
  $("#ganti-nama")?.addEventListener("click", () => { store.set("nama", ""); viewHome(); setTimeout(() => $("#nm")?.focus(), 50); });
}

function drawSD() {
  const svg = $("#sd"), inp = $("#shift"), out = $("#sd-read");
  if (!svg) return;
  // Qd = 100 + s − 2P ; Qs = −20 + 4P. Sumbu: Q 0..140, P 0..60
  const X = (q) => 50 + (q / 140) * 340, Y = (p) => 260 - (p / 60) * 230;
  const fmt = (v, n) => v.toFixed(n).replace(".", ",");
  const draw = () => {
    const s = +inp.value, P = (120 + s) / 6, Q = -20 + 4 * P;
    const dTop = Math.min(60, (100 + s) / 2), dQ0 = 100 + s - 2 * dTop;
    svg.innerHTML = `${[10, 20, 30, 40, 50].map((p) => `<line class="grid" x1="50" x2="390" y1="${Y(p)}" y2="${Y(p)}"/>`).join("")}
      <line class="ax" x1="50" y1="260" x2="395" y2="260"/><line class="ax" x1="50" y1="260" x2="50" y2="20"/>
      <text class="lab" x="395" y="284" text-anchor="end">Jumlah (Q)</text>
      <text class="lab" x="58" y="24">Harga (P)</text>
      <line x1="${X(0)}" y1="${Y(5)}" x2="${X(140)}" y2="${Y(40)}" stroke="#3a4bd1" stroke-width="6" stroke-linecap="round"/>
      <line x1="${X(dQ0)}" y1="${Y(dTop)}" x2="${X(100 + s)}" y2="${Y(0)}" stroke="#ff6f5e" stroke-width="6" stroke-linecap="round"/>
      <line x1="${X(Q)}" y1="${Y(P)}" x2="${X(Q)}" y2="260" stroke="#4f5577" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="50" y1="${Y(P)}" x2="${X(Q)}" y2="${Y(P)}" stroke="#4f5577" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="${X(Q)}" cy="${Y(P)}" r="11" fill="#b6ec0d" stroke="#0b1239" stroke-width="4"/>
      <text class="lab blue" x="${X(126)}" y="${Y(36) - 14}" text-anchor="end">Penawaran (S)</text>
      <text class="lab red" x="${X(dQ0) + 16}" y="${Y(dTop) + 8}">Permintaan (D)</text>
      <text class="lab ink" x="${X(Q) + 16}" y="${Y(P) - 12}">Keseimbangan</text>
      <text class="lab" x="44" y="${Y(P) + 5}" text-anchor="end">${fmt(P, 1)}</text>
      <text class="lab" x="${X(Q)}" y="280" text-anchor="middle">${fmt(Q, 0)}</text>`;
    out.textContent = `Qd = ${100 + s} − 2P dan Qs = −20 + 4P → P* = ${fmt(P, 2)}, Q* = ${fmt(Q, 1)}. ${s > 0 ? "Permintaan naik: harga dan jumlah ikut naik." : s < 0 ? "Permintaan turun: harga dan jumlah ikut turun." : "Geser slider untuk memindahkan kurva permintaan."}`;
  };
  inp.addEventListener("input", draw);
  draw();
}

// ---------- Peta belajar ----------
function viewPeta(lv) {
  store.set("tab", lv);
  document.title = `Level ${LV[lv].nama} · ROMI`;
  const list = T.filter((t) => t.level === lv);
  app.innerHTML = `
  <section style="padding:28px 0 40px">
    <h1>Peta belajar</h1>
    <p class="muted">Urutan disarankan dari atas ke bawah. Ketuk materi untuk membaca ringkasan, membuka tautan, dan mengerjakan kuis.</p>
    <div class="tabs" role="tablist">${Object.entries(LV).map(([k, v]) => `<a class="tab" role="tab" href="#${k}" aria-selected="${k === lv}">${v.nama} · ${doneIn(k)}/${countIn(k)}</a>`).join("")}</div>
    <p>${LV[lv].desc}</p>
    <ol class="path">${list.map((t, i) => {
      const n = linksOf(t.id), sc = S.kuis[t.id] ? Object.values(S.kuis[t.id]).filter((v) => v === true).length : null;
      return `<li><span class="node ${S.done[t.id] ? "done" : ""}">${S.done[t.id] ? "✓" : i + 1}</span>
      <a class="card" href="#t-${t.id}"><h3>${esc(t.judul)}</h3><p>${esc(t.ringkas.split(". ")[0])}.</p>
      <div class="chips">
        ${["youtube", "website", "drive"].map((j) => { const c = n.filter((l) => l.jenis === j).length; return c ? `<span class="chip">${c} ${JENIS[j].toLowerCase()}</span>` : ""; }).join("")}
        <span class="chip">${t.kuis.length} soal kuis</span>
        ${sc !== null ? `<span class="chip blue">kuis ${sc}/${t.kuis.length}</span>` : ""}
        ${S.done[t.id] ? '<span class="chip red">selesai</span>' : ""}
      </div></a></li>`;
    }).join("")}</ol>
  </section>`;
}

// ---------- Detail materi ----------
function viewTopik(id) {
  const t = T.find((x) => x.id === id), lvList = T.filter((x) => x.level === t.level), idx = T.indexOf(t);
  const prev = T[idx - 1], next = T[idx + 1];
  S.last = id; save();
  document.title = `${t.judul} · ROMI`;
  const L = linksOf(id);
  const umumDrive = linksOf("umum").filter((l) => l.jenis === "drive").slice(0, 1);
  const group = (j) => {
    const a = L.filter((l) => l.jenis === j);
    return `<div class="box ${j}"><h3>${JENIS[j]}</h3>${a.length ? `<ul class="res">${a.map(resItem).join("")}</ul>` : (j === "drive" && umumDrive.length ? `<p class="hint">Belum ada berkas khusus materi ini. Cari di folder bersama:</p><ul class="res">${umumDrive.map(resItem).join("")}</ul>` : `<p class="empty">${romi("mikir")}<span>${j === "drive" ? "Berkas Drive untuk materi ini sedang disiapkan." : "Belum ada tautan."}</span></p>`)}</div>`;
  };
  app.innerHTML = `
  <p class="crumb"><a href="#${t.level}">Level ${LV[t.level].nama}</a> · materi ${lvList.indexOf(t) + 1} dari ${lvList.length}</p>
  <article class="topic">
    <div>
      <h1>${esc(t.judul)}</h1>
      <p class="lead">${esc(t.ringkas)}</p>
      <h2 style="font-size:24px;margin-top:24px">Poin kunci</h2>
      <ul class="points">${t.poin.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${t.rumus?.length ? `<div class="formula"><h3>Rumus</h3>${t.rumus.map((r) => `<code>${esc(r)}</code>`).join("")}</div>` : ""}
      <h2 style="font-size:24px;margin-top:28px">Cek pemahaman</h2>
      <div class="quiz" id="quiz">${t.kuis.map((q, qi) => quizItem(t.id, q, qi)).join("")}</div>
      <div class="done-row">
        <button class="btn ${S.done[id] ? "alt" : "lime"}" id="btn-done">${S.done[id] ? "Batalkan tanda selesai" : "Tandai materi selesai"}</button>
        <span class="muted">${S.done[id] ? "Materi ini sudah kamu tuntaskan." : "+10 XP saat ditandai selesai."}</span>
      </div>
    </div>
    <aside class="side">${group("youtube")}${group("website")}${group("drive")}<a class="btn alt usul-btn" href="#usul-${t.id}">+ Usulkan tautan untuk materi ini</a></aside>
  </article>
  <nav class="pager">
    ${prev ? `<a class="btn alt" href="#t-${prev.id}">← ${esc(prev.judul)}</a>` : "<span></span>"}
    ${next ? `<a class="btn alt" href="#t-${next.id}">${esc(next.judul)} →</a>` : `<a class="btn" href="#tantangan">Coba tantangan →</a>`}
  </nav>`;
  $("#btn-done").onclick = () => {
    if (S.done[id]) delete S.done[id]; else { S.done[id] = today(); toast("Materi selesai! +10 XP"); track(`selesai/${id}`, t.judul, true); }
    save(); viewTopik(id);
  };
  bindQuiz($("#quiz"), (qid, qi, ok) => {
    S.kuis[qid] = S.kuis[qid] || {};
    if (!(qi in S.kuis[qid])) { S.kuis[qid][qi] = ok; save(); if (ok) toast("Benar! +5 XP"); }
  });
}
function quizItem(tid, q, qi, note = true) {
  const prev = S.kuis[tid]?.[qi];
  return `<div class="q" data-t="${tid}" data-q="${qi}"><p>${qi + 1}. ${esc(q.q)}</p>
    <div class="opts">${q.opsi.map((o, oi) => `<button class="opt" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join("")}</div>
    ${note && prev !== undefined ? `<p class="muted" style="font-size:13px;margin:8px 0 0">Percobaan pertamamu: ${prev ? "benar" : "salah"}. Boleh dicoba lagi.</p>` : ""}</div>`;
}
const PUJIAN = ["Benar, keren!", "Tepat sekali!", "Mantap!", "Yes, betul!"];
const SEMANGAT = ["Belum tepat, tidak apa-apa.", "Hampir! Cek penjelasannya.", "Oops, coba pahami ini dulu."];
function bindQuiz(root, onAnswer) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b || b.disabled) return;
    const box = b.closest(".q"), tid = box.dataset.t, qi = +box.dataset.q;
    const q = T.find((t) => t.id === tid).kuis[qi], ok = +b.dataset.o === q.benar;
    box.querySelectorAll(".opt").forEach((o) => { o.disabled = true; if (+o.dataset.o === q.benar) o.classList.add("ok"); });
    if (!ok) b.classList.add("no");
    box.querySelector(".why")?.remove();
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const nm = nama();
    const pesan = nm && Math.random() < 0.6
      ? pick(ok ? [`Benar, keren, ${nm}!`, `Tepat sekali, ${nm}!`, `Mantap, ${nm}!`] : [`Belum tepat, ${nm}, tidak apa-apa.`, `Hampir, ${nm}! Cek penjelasannya.`, `Oops, ${nm}, coba pahami ini dulu.`])
      : pick(ok ? PUJIAN : SEMANGAT);
    box.insertAdjacentHTML("beforeend", `<div class="why">${romi(ok ? "yay" : "oops")}<span><b>${esc(pesan)}</b> ${esc(q.bahas)}</span></div>`);
    onAnswer(tid, qi, ok, box);
  });
}

// ---------- Pustaka ----------
function viewPustaka() {
  document.title = "Pustaka tautan · ROMI";
  const f = store.get("pf", { q: "", j: "", l: "" });
  app.innerHTML = `
  <section style="padding:28px 0 32px">
    <h1>Pustaka tautan</h1>
    <div class="lib-head"><p class="muted" style="margin:0">Semua video, website, dan berkas Drive di satu tempat. Punya referensi bagus? Bagikan ke teman-teman OSN.</p><a class="btn lime" href="#usul">+ Usulkan tautan</a></div>
    <div class="filters">
      <input id="pq" type="search" placeholder="Cari judul atau materi…" aria-label="Cari" value="${esc(f.q)}">
      <select id="pj" aria-label="Jenis"><option value="">Semua jenis</option>${Object.entries(JENIS).map(([k, v]) => `<option value="${k}" ${f.j === k ? "selected" : ""}>${v}</option>`).join("")}</select>
      <select id="pl" aria-label="Level"><option value="">Semua level</option>${Object.entries(LV).map(([k, v]) => `<option value="${k}" ${f.l === k ? "selected" : ""}>${v.nama}</option>`).join("")}<option value="umum" ${f.l === "umum" ? "selected" : ""}>Umum</option></select>
    </div>
    <p class="muted" id="pcount"></p>
    <div id="plist"></div>
  </section>`;
  const draw = () => {
    const q = $("#pq").value.trim().toLowerCase(), j = $("#pj").value, l = $("#pl").value;
    store.set("pf", { q, j, l });
    const rows = allLinks().filter((x) => {
      const t = T.find((y) => y.id === x.topik), lev = t ? t.level : "umum";
      return (!j || x.jenis === j) && (!l || lev === l) && (!q || `${x.judul} ${x.catatan} ${t?.judul || "umum"}`.toLowerCase().includes(q));
    });
    $("#pcount").textContent = `${rows.length} tautan`;
    const groups = {};
    rows.forEach((x) => { const t = T.find((y) => y.id === x.topik); const k = t ? t.judul : "Umum"; (groups[k] = groups[k] || []).push(x); });
    $("#plist").innerHTML = Object.entries(groups).map(([k, a]) => `<h3 style="margin-top:22px">${esc(k)}</h3><ul class="res lib">${a.map(resItem).join("")}</ul>`).join("") || `<p class="empty">${romi("mikir")}<span>Tidak ada tautan yang cocok.</span></p>`;
  };
  ["pq", "pj", "pl"].forEach((i) => $("#" + i).addEventListener("input", draw));
  draw();
}

// ---------- Usulkan tautan ----------
function formTarget() {
  // CONFIG.usulan.form = "link isian otomatis" Google Form yang kolomnya diisi kata kode.
  try {
    const u = new URL(U.form);
    const map = {};
    u.searchParams.forEach((v, k) => { if (k.startsWith("entry.")) map[v.trim().toLowerCase()] = k; });
    if (!map.url || !map.judul) return null;
    return { action: u.origin + u.pathname.replace(/\/viewform.*$/, "/formResponse"), map };
  } catch { return null; }
}
function viewUsul(pre) {
  document.title = "Usulkan tautan · ROMI";
  const target = formTarget();
  const opsi = (sel) => `<option value="umum" ${sel === "umum" ? "selected" : ""}>Umum (tidak terikat satu materi)</option>` +
    Object.entries(LV).map(([k, v]) => `<optgroup label="Level ${v.nama}">${T.filter((t) => t.level === k).map((t) => `<option value="${t.id}" ${sel === t.id ? "selected" : ""}>${esc(t.judul)}</option>`).join("")}</optgroup>`).join("");
  const sel = T.find((t) => t.id === pre) ? pre : "umum";
  app.innerHTML = `
  <section class="usul">
    <p class="crumb"><a href="#pustaka">Pustaka</a>${sel !== "umum" ? ` · <a href="#t-${sel}">${esc(T.find((t) => t.id === sel).judul)}</a>` : ""}</p>
    <div class="usul-hero">${romi("yay")}<div><h1>Usulkan tautan</h1><p>Punya video YouTube, website, atau berkas Drive yang membantumu belajar? Bagikan di sini. ${esc(C.pembuat ? "Kak " + C.pembuat.split(" ")[0] : "Admin")} mengecek dulu setiap usulan sebelum tampil untuk semua orang.</p></div></div>
    <form id="uf" class="uform" novalidate>
      <label>Materi<select name="topik">${opsi(sel)}</select></label>
      <label>Tautan <span class="muted">(YouTube, Google Drive, atau website)</span>
        <input name="url" type="url" inputmode="url" placeholder="https://…" required maxlength="500" autocomplete="off"><span class="jenis-chip" id="ujenis"></span></label>
      <label>Judul <span class="muted">(yang akan tampil)</span><input name="judul" required maxlength="120" placeholder="Contoh: Latihan soal elastisitas dan pembahasannya"></label>
      <label>Catatan singkat <span class="muted">(opsional)</span><input name="catatan" maxlength="160" placeholder="Contoh: bahasa Indonesia, 12 menit, cocok untuk pemula"></label>
      <label>Nama atau Instagram-mu <span class="muted">(opsional, tampil sebagai pengusul)</span><input name="nama" maxlength="60" placeholder="Contoh: Rina, SMAN 1 Bumiayu" value="${esc(nama())}"></label>
      <label class="check"><input type="checkbox" name="setuju" required><span>Tautan ini gratis, bisa dibuka tanpa login atau bayar, dan isinya sesuai materi. Untuk Drive, aksesnya sudah "Siapa saja yang memiliki link".</span></label>
      <p class="err" id="uerr" role="alert"></p>
      <button class="btn lime" type="submit">Kirim usulan</button>
      ${target ? "" : `<p class="muted note">Pengiriman ke admin belum diaktifkan, jadi usulan baru tersimpan di perangkatmu.${IG ? ` Kamu juga bisa kirim tautannya lewat Instagram ${igLink()}.` : ""}</p>`}
    </form>
    <h2 style="font-size:24px;margin-top:32px">Usulanmu</h2>
    <div id="umine"></div>
  </section>`;
  const f = $("#uf"), err = $("#uerr");
  const showJenis = () => { const u = f.url.value.trim(); $("#ujenis").textContent = /^https?:\/\/\S+\.\S+/i.test(u) ? JENIS[jenisDari(u)] : ""; };
  f.url.addEventListener("input", showJenis);
  const drawMine = () => {
    const live = new Set([...LINKS, ...COMM].map((l) => normUrl(l.url)));
    const m = MINE();
    $("#umine").innerHTML = m.length ? `<ul class="res lib">${m.slice().reverse().map((l) => {
      const shown = live.has(normUrl(l.url)), t = T.find((x) => x.id === l.topik);
      return `<li><div class="mine-row"><span class="ico ${esc(l.jenis)}">${ICON[l.jenis]}</span><span><b>${esc(l.judul)}</b><small>${esc(t ? t.judul : "Umum")} · ${shown ? "sudah tampil untuk semua" : l.terkirim ? "terkirim, menunggu dicek" : "tersimpan di perangkat ini"}</small></span><button class="linkbtn" data-del="${esc(l.id)}" aria-label="Hapus usulan ${esc(l.judul)}">Hapus</button></div></li>`;
    }).join("")}</ul>` : `<p class="muted">Belum ada usulan dari perangkat ini.</p>`;
  };
  $("#umine").addEventListener("click", (e) => {
    const b = e.target.closest("[data-del]"); if (!b) return;
    store.set("usulanku", MINE().filter((l) => l.id !== b.dataset.del)); drawMine();
  });
  drawMine();
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); err.textContent = "";
    const d = Object.fromEntries(new FormData(f));
    const url = (d.url || "").trim(), judul = (d.judul || "").trim();
    if (!/^https?:\/\/[^\s]+\.[^\s]+/i.test(url)) return (err.textContent = "Tautan harus diawali https:// dan lengkap.", f.url.focus());
    if (judul.length < 4) return (err.textContent = "Isi judul minimal 4 huruf.", f.judul.focus());
    if (!d.setuju) return (err.textContent = "Centang pernyataan bahwa tautan ini gratis dan bisa dibuka.", f.setuju.focus());
    if ([...LINKS, ...COMM, ...MINE()].some((l) => normUrl(l.url) === normUrl(url))) return (err.textContent = "Tautan ini sudah ada di ROMI. Terima kasih!", f.url.focus());
    const last = store.get("usulTerakhir", 0);
    if (Date.now() - last < 20000) return (err.textContent = "Tunggu sebentar sebelum mengirim usulan berikutnya.");
    const item = { id: String(Date.now()), topik: d.topik, jenis: jenisDari(url), judul, url, catatan: (d.catatan || "").trim(), nama: (d.nama || "").trim(), terkirim: false };
    const btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Mengirim…";
    if (target) {
      const body = new URLSearchParams();
      for (const k of ["topik", "jenis", "judul", "url", "catatan", "nama"]) if (target.map[k]) body.set(target.map[k], item[k]);
      try { await fetch(target.action, { method: "POST", mode: "no-cors", body }); item.terkirim = true; } catch {}
    }
    store.set("usulanku", [...MINE(), item]); store.set("usulTerakhir", Date.now());
    track(`usul/${item.jenis}/${item.topik}`, judul, true);
    toast(item.terkirim ? "Terima kasih! Usulanmu terkirim." : target ? "Gagal terkirim. Usulan disimpan di perangkatmu." : "Usulan disimpan di perangkatmu.");
    f.reset(); f.topik.value = item.topik; f.nama.value = item.nama; showJenis(); btn.disabled = false; btn.textContent = "Kirim usulan"; drawMine();
  });
}

// ---------- Tantangan ----------
function viewTantangan() {
  document.title = "Tantangan · ROMI";
  app.innerHTML = `<section class="chal">
    <div class="chal-hero">${romi("mikir")}<div>
      <h1>Tantangan 10 soal</h1>
      <p class="muted">Soal diambil acak dari kuis semua materi. Rekor terbaikmu: <b>${S.chalBest || 0}/10</b>. Pilih level untuk mulai.</p>
    </div></div>
    <div class="tabs">${[["", "Semua level"], ...Object.entries(LV).map(([k, v]) => [k, v.nama])].map(([k, n]) => `<button class="tab" data-lv="${k}">${n}</button>`).join("")}</div>
  </section>`;
  app.querySelectorAll("[data-lv]").forEach((b) => (b.onclick = () => startChal(b.dataset.lv)));
}
function startChal(lv) {
  const pool = T.filter((t) => !lv || t.level === lv).flatMap((t) => t.kuis.map((q, qi) => ({ t, qi })));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const set = pool.slice(0, 10), res = [];
  track(`tantangan/mulai/${lv || "semua"}`, "Mulai tantangan", true);
  const step = (n) => {
    if (n >= set.length) return finish();
    const { t, qi } = set[n];
    app.innerHTML = `<section class="chal">
      <p class="muted">Soal ${n + 1} dari ${set.length} · ${esc(t.judul)}</p>
      <div class="prog">${set.map((_, i) => `<i class="${i < n ? (res[i] ? "ok" : "no") : i === n ? "cur" : ""}"></i>`).join("")}</div>
      <div class="quiz" id="cq">${quizItem(t.id, t.kuis[qi], qi, false)}</div>
      <div class="done-row"><button class="btn" id="cnext" hidden>${n + 1 < set.length ? "Soal berikutnya" : "Lihat skor"}</button></div>
    </section>`;
    bindQuiz($("#cq"), (_tid, _qi, ok) => { res[n] = ok; $("#cnext").hidden = false; $("#cnext").focus(); });
    $("#cnext").onclick = () => step(n + 1);
  };
  const finish = () => {
    const sc = res.filter(Boolean).length;
    if (sc > (S.chalBest || 0)) { S.chalBest = sc; save(); }
    track(`tantangan/skor/${sc}`, "Skor tantangan", true);
    const wrong = set.filter((_, i) => !res[i]).map((x) => x.t).filter((t, i, a) => a.indexOf(t) === i);
    app.innerHTML = `<section class="chal">
      <div class="chal-hero">${romi(sc >= 7 ? "yay" : sc >= 4 ? "hai" : "oops")}<div>
        <p class="muted" style="margin:0">Skor kamu</p><p class="score">${sc}/${set.length}</p>
        <p>${sc === set.length ? "Sempurna! Coba level lain atau ulangi dengan soal acak berbeda." : sc >= 7 ? "Bagus! Ulas materi yang masih salah, lalu coba lagi." : "Masih ada beberapa konsep yang perlu diulang. Mulai dari materi di bawah ini, ya."}</p>
      </div></div>
      ${wrong.length ? `<h3>Materi untuk diulas</h3><ul class="points">${wrong.map((t) => `<li><a href="#t-${t.id}">${esc(t.judul)}</a></li>`).join("")}</ul>` : ""}
      <div class="done-row"><button class="btn" id="again">Main lagi</button><a class="btn alt" href="#peta">Ke peta belajar</a></div>
    </section>`;
    $("#again").onclick = () => startChal(lv);
  };
  step(0);
}

// ---------- Tentang ----------
function viewTentang() {
  document.title = "Tentang · ROMI";
  app.innerHTML = `<section class="about">
    <h1>Tentang ROMI</h1>
    <div class="about-hero">${romi("hai")}<p><b>ROMI (Ruang OSN Ekonomi)</b> dibuat oleh <b>${esc(C.pembuat)}</b>, ${esc(C.almamater)}, untuk adik-adik yang sedang bersiap mengikuti Olimpiade Sains Nasional bidang Ekonomi.</p></div>
    ${IG ? `<div class="contact"><div><h2 style="font-size:24px;margin:0 0 4px">Kontak</h2><p class="muted" style="margin:0">Punya saran, ingin menambah materi, atau menemukan tautan yang rusak? Kirim pesan ke ${esc(C.pembuat || "pembuat")}.</p></div><a class="btn" href="https://www.instagram.com/${encodeURIComponent(IG)}/" target="_blank" rel="noopener" data-track="kontak|umum|instagram">Instagram @${esc(IG)}</a></div>` : ""}
    <h2 style="font-size:24px">Cara memakai</h2>
    <ol>
      <li>Buka <a href="#peta">Peta belajar</a> dan mulai dari level Dasar.</li>
      <li>Baca ringkasan dan rumus, buka video atau website, lalu unduh berkas Drive bila ada.</li>
      <li>Kerjakan kuis di bawah materi, lalu tandai materi selesai.</li>
      <li>Uji diri di <a href="#tantangan">Tantangan 10 soal</a>.</li>
    </ol>
    <h2 style="font-size:24px">Pasang di HP tanpa Play Store</h2>
    <p><b>Android (Chrome):</b> buka situs ini, ketuk menu ⋮, lalu pilih <i>Tambahkan ke layar utama</i> atau <i>Instal aplikasi</i>.<br>
    <b>iPhone (Safari):</b> ketuk tombol Bagikan, lalu <i>Tambahkan ke Layar Utama</i>.</p>
    <h2 style="font-size:24px">Privasi</h2>
    <p>Tidak ada login dan tidak ada data pribadi yang diminta. Jumlah kunjungan dan klik tautan dihitung secara anonim. Progres, XP, dan lencana hanya tersimpan di browser perangkatmu.</p>
    <p><button class="btn alt" id="reset">Hapus progres di perangkat ini</button></p>
  </section>`;
  $("#reset").onclick = (e) => {
    if (e.target.dataset.sure) { try { localStorage.removeItem("osnek:state"); localStorage.removeItem("osnek:nama"); } catch {} location.hash = "beranda"; location.reload(); }
    else { e.target.dataset.sure = 1; e.target.textContent = "Ketuk sekali lagi untuk menghapus"; }
  };
}

// ---------- Umum ----------
let tt;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2200); }

document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-track]"); if (!a) return;
  const [jenis, topik, judul] = a.dataset.track.split("|");
  track(`klik/${jenis}/${topik}/${slug(judul)}`, judul, true);
});

$("#brand-mascot").innerHTML = romi("hai");
$("#f-pembuat").textContent = C.pembuat || "";
$("#f-almamater").textContent = C.almamater || "";
$("#f-kontak").innerHTML = IG ? `Ada saran, materi baru, atau pertanyaan? Hubungi lewat Instagram ${igLink()}` : "";

// Pasang aplikasi (PWA)
let deferred = null;
const ib = $("#btn-install");
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; ib.hidden = false; });
ib.addEventListener("click", async () => {
  if (!deferred) return;
  deferred.prompt();
  const r = await deferred.userChoice.catch(() => null);
  if (r?.outcome === "accepted") track("pasang-aplikasi", "Pasang aplikasi", true);
  deferred = null; ib.hidden = true;
});
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

addEventListener("claude:export", (e) => e.detail?.setRows?.("#app", allLinks().map((l) => ({ Materi: T.find((t) => t.id === l.topik)?.judul || "Umum", Jenis: JENIS[l.jenis], Judul: l.judul, URL: l.url }))));

lastRoute = route();
LINKS = localLinks();
render();
loadLinks();
loadKomunitas();
}
