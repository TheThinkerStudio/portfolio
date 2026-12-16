/* Trang portfolio dựng trên scrollcraft. File này dựng nội dung từ data.js,
   rồi mới gọi ScrollCraft.mount để engine đo đúng độ dài các dải trượt. */
const $ = (s, el = document) => el.querySelector(s);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const thumb = id => `https://drive.google.com/thumbnail?id=${id}&sz=w1280`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- trình xem ---------- */
const viewer = $("#viewer"), stage = $("#stage");
function show(html) { stage.innerHTML = html; viewer.showModal(); }
const drivePlayer = (id, cap, v) => `<div><iframe class="${v ? "v" : ""}" src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(cap)}"></iframe><p class="cap">${esc(cap)}</p></div>`;
const localPlayer = (src, poster, cap, v) => `<div><video class="${v ? "v" : ""}" src="${src}" poster="${poster || ""}" controls autoplay playsinline></video><p class="cap">${esc(cap)}</p></div>`;
const openFilm = (f, v) => f.full ? show(localPlayer(f.full, f.poster, `${f.t}, ${f.c}`, v)) : show(drivePlayer(f.id, `${f.t}, ${f.c}`, v));
viewer.addEventListener("close", () => (stage.innerHTML = ""));
viewer.addEventListener("click", e => { if (e.target === viewer || e.target === stage) viewer.close(); });
document.querySelectorAll("[data-close]").forEach(b => (b.onclick = () => b.closest("dialog").close()));

/* Nhãn: mọi đối tượng trong bộ sưu tập dùng chung một khuôn nhãn. */
const label = (title, rows) => `<span class="label"><span class="label-title">${esc(title)}</span><span class="dl">${rows.map(([k, v]) => `<span class="dt">${k}</span><span class="dd">${esc(v)}</span>`).join("")}</span></span>`;
const clientOf = c => c.split(",")[0];
const kindOf = c => (c.split(",")[1] || c).trim();

/* Trỏ chuột vào là chạy: clip có sẵn thì phát, video chỉ có trên Drive thì nạp trình phát Drive. */
function hoverPlay(el, f) {
  if (!finePointer || still) return;
  const box = el.querySelector(".media");
  let t;
  el.addEventListener("mouseenter", () => {
    const v = box.querySelector("video");
    if (v) { v.play().catch(() => {}); return; }
    t = setTimeout(() => {
      if (box.querySelector("iframe")) return;
      const i = document.createElement("iframe");
      i.src = `https://drive.google.com/file/d/${f.id}/preview`; i.allow = "autoplay"; i.className = "live";
      box.appendChild(i);
    }, 350);
  });
  el.addEventListener("mouseleave", () => {
    clearTimeout(t);
    const v = box.querySelector("video"); if (v) v.pause();
    const i = box.querySelector("iframe.live"); if (i) i.remove();
  });
}
const media = f => f.src
  ? `<video src="${f.src}" poster="${f.poster}" muted loop playsinline preload="none"></video>`
  : `<img src="${thumb(f.id)}" alt="" loading="lazy" onerror="this.remove()">`;

/* ---------- 1 · dải thẻ xoay 3D (coverflow) ---------- */
const P = slug => PROJECTS.find(p => p.slug === slug);
const byFull = n => FILMS_V.find(f => f.full && f.full.includes(n));
const FEAT = [
  { f: byFull("salacia-canhquan"), proj: "salacia", badge: "Bất động sản", desc: "Video dọc giới thiệu cảnh quan dự án biệt thự Salacia Villas, quay flycam và cận cảnh." },
  { f: byFull("ke-mao-danh"), proj: "thinker", badge: "Motion graphic", desc: "Motion graphic kể chuyện với mặt nạ vàng và nhân vật vẽ tay trên nền tối." },
  { f: byFull("mrdee-applewatch"), proj: "mrdee", badge: "Video sản phẩm", desc: "Video quảng cáo ngắn cho dịch vụ sửa chữa thiết bị Apple của MR DEE." },
  { img: "assets/dt-poster-gold-ring.webp", t: "Đan Trường 30 năm", proj: "dan-truong", badge: "Poster concert", desc: "Bộ poster bán vé, teaser và vé Gold, Titan, Silver cho live concert kỷ niệm 30 năm ca hát." },
  { f: byFull("lucas-bds3"), proj: "lucas", badge: "Bất động sản", desc: "Video giới thiệu dự án căn hộ cho Lucas Real Estate." },
  { f: byFull("obsbot"), proj: "mrdee", badge: "Video sản phẩm", desc: "Video giới thiệu webcam Obsbot cho kênh bán hàng của MR DEE." },
  { f: byFull("chon-bo-do"), proj: "minimal-studio", badge: "Nội dung thời trang", desc: "Video phối đồ nam tối giản cho kênh Minimal Studio." },
].filter(x => x.f || x.img);
const cfStage = $("#cfStage"), dots = $("#cfDots");
let cur = 0, timer;
FEAT.forEach((x, i) => {
  const card = document.createElement("article");
  card.className = "cf-card";
  const inner = x.img
    ? `<img src="${x.img}" alt="">`
    : `<video src="${x.f.src}" poster="${x.f.poster}" muted loop playsinline preload="metadata"></video>`;
  card.innerHTML = `<button type="button" aria-label="Hiển thị ${esc(x.t || x.f.t)}">${inner}<span class="cf-tag">${esc(x.badge)}</span></button>`;
  card.firstElementChild.onclick = () => (i === cur ? playFeat() : go(i));
  cfStage.appendChild(card);
  const d = document.createElement("li");
  d.innerHTML = `<button aria-label="Tác phẩm ${i + 1}"></button>`;
  d.firstElementChild.onclick = () => go(i);
  dots.appendChild(d);
});
function layoutCf() {
  const n = FEAT.length, w = innerWidth, narrow = w < 760, step = narrow ? w * 0.42 : Math.min(330, w * 0.22);
  [...cfStage.children].forEach((c, i) => {
    let off = i - cur; if (off > n / 2) off -= n; if (off < -n / 2) off += n;
    const a = Math.abs(off), hidden = a > (narrow ? 1 : 2);
    c.style.setProperty("--x", off * step + "px");
    c.style.setProperty("--ry", -off * 24 + "deg");
    c.style.setProperty("--s", Math.max(0.6, 1 - a * 0.16));
    c.style.setProperty("--o", hidden ? 0 : 1 - a * 0.29);
    c.style.setProperty("--b", 1 - a * 0.14);
    c.style.zIndex = 10 - a;
    c.classList.toggle("on", off === 0);
    c.setAttribute("aria-hidden", hidden);
    c.style.pointerEvents = hidden ? "none" : "auto";
    const v = c.querySelector("video");
    if (v) { if (off === 0 && !still) v.play().catch(() => {}); else v.pause(); }
  });
  [...dots.children].forEach((d, i) => d.firstElementChild.setAttribute("aria-current", i === cur));
  const x = FEAT[cur];
  $("#cfBadge").textContent = x.badge;
  $("#cfTitle").textContent = x.t || x.f.t;
  $("#cfDesc").textContent = x.desc;
}
const go = i => { cur = (i + FEAT.length) % FEAT.length; layoutCf(); restart(); };
const restart = () => { clearInterval(timer); if (!still) timer = setInterval(() => go(cur + 1), 5200); };
const playFeat = () => { const x = FEAT[cur]; x.img ? openProject(x.proj) : openFilm(x.f, true); };
$("#cfPrev").onclick = () => go(cur - 1);
$("#cfNext").onclick = () => go(cur + 1);
$("#cfPlay").onclick = playFeat;
$("#cfProject").onclick = () => openProject(FEAT[cur].proj);
$("#cf").addEventListener("mouseenter", () => clearInterval(timer));
$("#cf").addEventListener("mouseleave", restart);
$("#cf").addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
let sx = null;
$("#cf").addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
$("#cf").addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
addEventListener("resize", layoutCf);
layoutCf(); restart();

/* ---------- 2 · hàng thẻ trượt ngang có mũi tên ---------- */
function filmCard(f, ratio) {
  const b = document.createElement("button");
  b.className = "rc rc--" + ratio;
  b.innerHTML = `<span class="media">${media(f)}<span class="play" aria-hidden="true"></span></span>
    <span class="rc-body"><span class="rc-t">${esc(f.t)}</span><span class="rc-meta"><span class="pill">${esc(clientOf(f.c))}</span><span class="pill pill--soft">${ratio === "v" ? "Dọc 9:16" : "Ngang 16:9"}</span></span></span>`;
  hoverPlay(b, f);
  b.onclick = () => openFilm(f, ratio === "v");
  return b;
}
const isBds = f => /Lucas|Salacia|bất động sản/i.test(f.t + f.c);
FILMS_V.filter(f => !isBds(f)).forEach(f => $("#railShort").appendChild(filmCard(f, "v")));
FILMS_V.filter(isBds).forEach(f => $("#railBds").appendChild(filmCard(f, "v")));
FILMS_H.forEach(f => $("#railWide").appendChild(filmCard(f, "h")));
const dt = P("dan-truong");
dt.items.filter(it => it.type === "img").forEach(it => {
  const b = document.createElement("button");
  b.className = "rc rc--p" + (/Vé/.test(it.cap) ? " rc--ticket" : "");
  b.innerHTML = `<span class="media media--contain"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></span>
    <span class="rc-body"><span class="rc-t">${esc(it.cap)}</span><span class="rc-meta"><span class="pill">Đan Trường</span><span class="pill pill--soft">${dt.year}</span></span></span>`;
  b.onclick = () => show(`<div><img src="${it.src}" alt="${esc(it.cap)}"><p class="cap">${esc(it.cap)}</p></div>`);
  $("#railPoster").appendChild(b);
});
[...ANIM, ...BEHANCE.map(x => ({ ...x, kind: "be" }))].forEach(a => {
  const ext = a.kind === "be";
  const el = document.createElement(ext ? "a" : "button");
  el.className = "rc rc--h";
  if (ext) { el.href = a.href; el.target = "_blank"; el.rel = "noopener"; }
  const img = a.img || thumb(a.id);
  el.innerHTML = `<span class="media"><img src="${img}" alt="" loading="lazy" onerror="this.remove()"></span>
    <span class="rc-body"><span class="rc-t">${esc(a.t)}</span><span class="rc-meta"><span class="pill">${esc(a.c)}</span><span class="pill pill--soft">${ext ? "Behance" : a.kind === "project" ? "Dự án" : "Phim"}</span></span></span>`;
  if (!ext) el.onclick = () => a.kind === "project" ? openProject(a.slug) : show(drivePlayer(a.id, `${a.t}, ${a.c}`));
  $("#railMore").appendChild(el);
});
document.querySelectorAll(".row-block").forEach(block => {
  const rail = block.querySelector(".row-rail");
  block.querySelectorAll(".arrow").forEach(btn => (btn.onclick = () => rail.scrollBy({ left: +btn.dataset.dir * rail.clientWidth * 0.8, behavior: still ? "auto" : "smooth" })));
  const sync = () => {
    const [prev, next] = block.querySelectorAll(".arrow");
    if (prev) prev.disabled = rail.scrollLeft < 4;
    if (next) next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
  };
  rail.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); setTimeout(sync, 300);
});

/* ---------- 6 · lưới 3D nghiêng ---------- */
const mosaic = $("#mosaic"), cube = $("#cube");
PROJECTS.filter(p => !p.hidden).slice(0, 9).forEach(pr => {
  const t = document.createElement("button");
  t.className = "tile3";
  t.setAttribute("aria-label", `${pr.title}, ${pr.items.length} bài`);
  const vid = pr.coverClip ? `<video src="${pr.coverClip}" poster="${pr.cover}" muted loop playsinline preload="none"></video>` : "";
  t.innerHTML = `<span class="tile3-face" style="--bg:url('${pr.cover}')"><img src="${pr.cover}" alt="" loading="lazy" onerror="this.remove()">${vid}<span class="tile3-kicker">${pr.items.length} bài</span><span class="tile3-label">${esc(pr.title)}</span></span>`;
  const v = t.querySelector("video");
  if (finePointer && !still) {
    t.addEventListener("mouseenter", () => { t.classList.add("hold"); v && v.play().catch(() => {}); });
    t.addEventListener("mouseleave", () => { t.classList.remove("hold"); v && v.pause(); });
  }
  t.onclick = () => openProject(pr.slug);
  mosaic.appendChild(t);
});
if (finePointer && !still) {
  const wrap = $(".mosaic-wrap");
  wrap.addEventListener("mousemove", e => {
    const r = cube.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    cube.style.setProperty("--ry", -8 + px * 10 + "deg");
    cube.style.setProperty("--rx", 6 - py * 8 + "deg");
  });
  wrap.addEventListener("mouseleave", () => { cube.style.removeProperty("--ry"); cube.style.removeProperty("--rx"); });
}
document.querySelectorAll("[data-open-project]").forEach(b => (b.onclick = () => openProject(b.dataset.openProject)));

/* ---------- trang chi tiết dự án ---------- */
const page = $("#project"), body = $("#projectBody");
function tile(it) {
  const w = it.w ? " w" + it.w : "";
  if (it.type === "img")
    return `<figure class="tile${w}" data-img="${it.src}" data-cap="${esc(it.cap)}" tabindex="0" role="button"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"><figcaption>${esc(it.cap)}</figcaption></figure>`;
  if (it.type === "clip")
    return `<figure class="tile${w}" data-local="${it.src}" data-poster="${it.poster}" data-cap="${esc(it.cap)}" tabindex="0" role="button"><video src="${it.src}" poster="${it.poster}" muted loop playsinline ${still ? "" : "autoplay"} preload="metadata"></video><figcaption>${esc(it.cap)}</figcaption></figure>`;
  return `<figure class="tile${w}${it.v ? " vert" : ""}" data-drive="${it.id}" data-v="${it.v ? 1 : ""}" data-cap="${esc(it.cap)}" tabindex="0" role="button"><span class="frame"><img src="${thumb(it.id)}" alt="" loading="lazy" onerror="this.remove()"></span><figcaption>${esc(it.cap)}</figcaption></figure>`;
}
function openProject(slug) {
  const i = PROJECTS.findIndex(x => x.slug === slug);
  if (i < 0) return;
  const pr = PROJECTS[i], prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
  body.innerHTML = `
    <header class="p-head">
      <div><p class="p-client">${esc(pr.client)}</p><h2>${esc(pr.title)}</h2></div>
      <div><p>${esc(pr.intro)}</p><dl><dt>Hạng mục</dt><dd>${esc(pr.tags)}</dd><dt>Năm</dt><dd>${pr.year}</dd><dt>Số bài</dt><dd>${pr.items.length}</dd></dl></div>
    </header>
    <div class="p-grid">${pr.items.map(tile).join("")}</div>
    <nav class="p-nav" aria-label="Dự án khác">
      <button data-go="${prev.slug}"><small>Dự án trước</small>${esc(prev.title)}</button>
      <button data-go="${next.slug}"><small>Dự án tiếp</small>${esc(next.title)}</button>
    </nav>`;
  if (!page.open) page.showModal();
  page.scrollTop = 0;
  if (location.hash !== "#/" + slug) history.replaceState(null, "", "#/" + slug);
}
body.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) return openProject(go.dataset.go);
  const t = e.target.closest(".tile");
  if (!t) return;
  if (t.dataset.img) show(`<div><img src="${t.dataset.img}" alt="${t.dataset.cap}"><p class="cap">${t.dataset.cap}</p></div>`);
  else if (t.dataset.local) show(localPlayer(t.dataset.local, t.dataset.poster, t.dataset.cap, true));
  else if (t.dataset.drive) show(drivePlayer(t.dataset.drive, t.dataset.cap, t.dataset.v));
});
body.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.closest(".tile")) e.target.click(); });
page.addEventListener("close", () => { body.innerHTML = ""; history.replaceState(null, "", location.pathname); });

/* ---------- engine ---------- */
ScrollCraft.mount(document.body);

/* ---------- chữ ký: timeline dựng phim ở đáy trang ----------
   Mỗi section có data-tl là một clip; độ dài clip tỉ lệ với độ cao thật của
   section. Đầu đọc và timecode chạy theo vị trí cuộn, bấm clip để nhảy tới. */
const FPS = 25, PAGE_SECONDS = 150; // cả trang quy ước dài 2 phút 30 giây
const tc = s => { const f = Math.floor(s * FPS), p = n => String(n).padStart(2, "0"); return `${p(Math.floor(f / 90000))}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`; };
const track = $("#tlTrack"), head = $("#tlHead"), tlTc = $("#tlTc");
const acts = [...document.querySelectorAll("[data-tl]")];
let clips = [];
function layoutTimeline() {
  const total = document.documentElement.scrollHeight - innerHeight;
  track.querySelectorAll(".tl-clip").forEach(c => c.remove());
  clips = acts.map((el, i) => {
    const top = el.getBoundingClientRect().top + scrollY;
    const end = i < acts.length - 1 ? acts[i + 1].getBoundingClientRect().top + scrollY : document.documentElement.scrollHeight;
    const a = Math.min(1, top / total), b = Math.min(1, Math.max(a, (end - 0) / total));
    const c = document.createElement("button");
    c.className = "tl-clip" + (el.id === "tua" ? " tl-clip--peak" : "");
    c.style.left = a * 100 + "%"; c.style.width = Math.max(0, (b - a) * 100) + "%";
    c.innerHTML = `<span>${esc(el.dataset.tl)}</span>`;
    c.setAttribute("aria-label", `Tới phần ${el.dataset.tl}, mốc ${tc(a * PAGE_SECONDS)}`);
    c.onclick = () => scrollTo({ top: top + (el.id === "tua" ? innerHeight * 0.6 : 0), behavior: still ? "auto" : "smooth" });
    track.insertBefore(c, head);
    return { el: c, a, b };
  });
}
function tick() {
  const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const p = Math.min(1, Math.max(0, scrollY / total));
  head.style.left = p * 100 + "%";
  tlTc.textContent = tc(p * PAGE_SECONDS);
  clips.forEach(c => c.el.classList.toggle("on", p >= c.a && p < c.b + 0.0001));
  // timecode riêng của đoạn tua đọc thẳng thời gian video
  const v = document.querySelector("#tua video[data-sc-scrub]");
  if (v && v.duration) { $("#peakTc").textContent = tc(v.currentTime); $("#peakFill").style.transform = `scaleX(${v.currentTime / v.duration})`; }
}
layoutTimeline();
addEventListener("resize", () => { layoutTimeline(); tick(); });
addEventListener("load", () => { layoutTimeline(); tick(); });
(function loop() { tick(); requestAnimationFrame(loop); })();

if (location.hash.startsWith("#/")) openProject(location.hash.slice(2));
