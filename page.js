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

/* ---------- 2 · dải video ngắn: clip chạy trực tiếp trên trang ---------- */
const local = FILMS_V.filter(f => f.full && !/salacia-duan/.test(f.full));
const driveOnly = FILMS_V.filter(f => !f.full);
const rail = $("#shortRail"), railEnd = rail.querySelector(".rail-end");
local.forEach((f, i) => {
  const b = document.createElement("button");
  b.className = "vc"; b.style.setProperty("--i", i + 1);
  b.setAttribute("aria-label", `Xem ${f.t}`);
  b.innerHTML = `<span class="media">${media(f)}<span class="play" aria-hidden="true"></span></span>${label(f.t, [["Khách hàng", clientOf(f.c)], ["Định dạng", "Dọc 9:16"]])}`;
  hoverPlay(b, f);
  b.onclick = () => openFilm(f, true);
  rail.insertBefore(b, railEnd);
});

/* ---------- 4 · phim ngang + lưu trữ ---------- */
const big = $("#filmBig");
FILMS_H.forEach((f, i) => {
  const b = document.createElement("button");
  b.className = "fb" + (i % 2 ? " fb--trail" : "");
  b.innerHTML = `<span class="media" data-sc-reveal="${i % 2 ? "right" : "left"}" data-sc-reveal-at="0.08 0.5">${media(f)}<span class="play" aria-hidden="true"></span></span>
    ${label(f.t, [["Khách hàng", clientOf(f.c)], ["Định dạng", "Ngang 16:9"], ["Xem", "Bấm để mở phim"]])}`;
  hoverPlay(b, f);
  b.onclick = () => openFilm(f, false);
  big.appendChild(b);
});
const archive = $("#archive");
driveOnly.forEach(f => {
  const b = document.createElement("button");
  b.className = "ar";
  b.innerHTML = `<span class="media">${media(f)}<span class="play" aria-hidden="true"></span></span>${label(f.t, [["Khách hàng", clientOf(f.c)], ["Định dạng", "Dọc 9:16"]])}`;
  hoverPlay(b, f);
  b.onclick = () => openFilm(f, true);
  archive.appendChild(b);
});

/* ---------- 5 · dải poster ---------- */
const dt = PROJECTS.find(p => p.slug === "dan-truong");
const pRail = $("#posterRail"), pEnd = pRail.querySelector(".rail-end");
dt.items.filter(it => it.type === "img").forEach((it, i) => {
  const b = document.createElement("button");
  b.className = "pc" + (/Vé/.test(it.cap) ? " pc--ticket" : "");
  b.style.setProperty("--i", i + 1);
  b.innerHTML = `<span class="pc-art" data-sc-tilt="6"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></span>${label(it.cap, [["Dự án", "Đan Trường 30 năm"], ["Năm", dt.year]])}`;
  b.onclick = () => show(`<div><img src="${it.src}" alt="${esc(it.cap)}"><p class="cap">${esc(it.cap)}</p></div>`);
  pRail.insertBefore(b, pEnd);
});

/* ---------- 6 · bộ sưu tập dự án ---------- */
const coll = $("#coll");
PROJECTS.filter(p => !p.hidden).forEach((pr, i) => {
  const b = document.createElement("button");
  b.className = "obj";
  const cover = pr.coverClip
    ? `<video src="${pr.coverClip}" poster="${pr.cover}" muted loop playsinline preload="none"></video>`
    : `<img src="${pr.cover}" alt="" loading="lazy" onerror="this.remove()">`;
  b.innerHTML = `<span class="obj-art" data-sc-tilt="5" style="--bg:url('${pr.cover}')">${cover}</span>
    ${label(pr.title, [["Khách hàng", pr.client], ["Hạng mục", pr.tags], ["Năm", pr.year], ["Số bài", String(pr.items.length)]])}`;
  const v = b.querySelector("video");
  if (v && finePointer && !still) { b.onmouseenter = () => v.play().catch(() => {}); b.onmouseleave = () => v.pause(); }
  b.onclick = () => openProject(pr.slug);
  coll.appendChild(b);
});
const moreList = $("#moreList");
[...ANIM, ...BEHANCE.map(x => ({ ...x, kind: "be" }))].forEach(a => {
  const li = document.createElement("li");
  const ext = a.kind === "be";
  li.innerHTML = ext
    ? `<a href="${a.href}" target="_blank" rel="noopener"><span class="t">${esc(a.t)}</span><span class="k">${esc(a.c)}</span><span class="g">Behance</span></a>`
    : `<button><span class="t">${esc(a.t)}</span><span class="k">${esc(a.c)}</span><span class="g">${a.kind === "project" ? "Dự án" : "Phim"}</span></button>`;
  if (!ext) li.firstElementChild.onclick = () => a.kind === "project" ? openProject(a.slug) : show(drivePlayer(a.id, `${a.t}, ${a.c}`));
  moreList.appendChild(li);
});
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
