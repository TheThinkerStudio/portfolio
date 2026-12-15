const $ = (s, el = document) => el.querySelector(s);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const thumb = id => `https://drive.google.com/thumbnail?id=${id}&sz=w1280`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- mở màn ---------- */
(function slate() {
  const s = $("#slate"), n = $("#count");
  if (still || sessionStorage.getItem("seen")) { s.classList.add("gone"); return; }
  try { sessionStorage.setItem("seen", 1); } catch (e) {}
  let k = 3;
  const t = setInterval(() => {
    k--;
    if (k > 0) { n.textContent = k; return; }
    clearInterval(t);
    s.classList.add("open");
    const settle = () => { s.classList.add("settle"); setTimeout(() => s.classList.add("gone"), 1100); removeEventListener("scroll", settle); };
    addEventListener("scroll", settle, { passive: true });
    setTimeout(settle, 6000);
  }, 650);
})();

/* ---------- hero: dải phim, rê chuột để mở rộng ---------- */
const reels = $("#reels");
HERO.forEach((h, i) => {
  const b = document.createElement("button");
  b.className = "reel" + (i === 0 ? " active" : "");
  b.setAttribute("aria-label", "Mở dự án: " + h.name);
  b.innerHTML = `<video src="${h.src}" poster="${h.poster}" muted loop playsinline preload="auto" ${still ? "" : "autoplay"}></video>
    <span class="num">${String(i + 1).padStart(2, "0")}</span><span class="label">${esc(h.name)}</span>`;
  b.addEventListener("mouseenter", () => activate(i));
  b.addEventListener("focus", () => activate(i));
  b.addEventListener("click", () => openProject(h.project));
  reels.appendChild(b);
});
let cur = 0, auto;
function activate(i) {
  cur = i;
  [...reels.children].forEach((el, k) => el.classList.toggle("active", k === i));
  $("#clipName").textContent = HERO[i].name;
  const v = reels.children[i].querySelector("video");
  if (!still) v.play().catch(() => {});
  clearInterval(auto);
  if (!still) auto = setInterval(() => activate((cur + 1) % HERO.length), 6500);
}
activate(0);
reels.addEventListener("mouseleave", () => activate(cur));

// timecode 25fps
const tc = $("#tc"), t0 = performance.now(), p = n => String(n).padStart(2, "0");
(function tick() {
  const f = Math.floor((performance.now() - t0) / 40);
  tc.textContent = `${p(Math.floor(f / 90000))}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`;
  if (!still) requestAnimationFrame(tick);
})();

// chỉ phát video hero khi đang thấy
new IntersectionObserver(([e]) => {
  reels.querySelectorAll("video").forEach(v => (e.isIntersecting && !still ? v.play().catch(() => {}) : v.pause()));
}).observe($(".hero"));

/* ---------- trình xem ---------- */
const viewer = $("#viewer"), stage = $("#stage");
function show(html) { stage.innerHTML = html; viewer.showModal(); }
const drivePlayer = (id, cap, v) => `<div><iframe class="${v ? "v" : ""}" src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(cap)}"></iframe><div class="cap">${esc(cap)}</div></div>`;
const localPlayer = (src, poster, cap, v) => `<div><video class="${v ? "v" : ""}" src="${src}" poster="${poster || ""}" controls autoplay playsinline></video><div class="cap">${esc(cap)}</div></div>`;
viewer.addEventListener("close", () => (stage.innerHTML = ""));
$("#playReel").onclick = () => show(drivePlayer(SHOWREEL, "Showreel: TVC Game"));

const frame = (id, title) => `<div class="frame"><div class="fallback">${esc(title)}</div>
  <img src="${thumb(id)}" alt="" loading="lazy" onerror="this.remove()"><span class="play"></span></div>`;

/* ---------- phim: rê chuột là phát ---------- */
// Video có clip riêng: phát clip. Video chỉ có trên Drive: nạp trình phát Drive ngay trong khung.
function hoverPlay(el, f, vert) {
  const fr = el.querySelector(".frame");
  let iframeTimer;
  el.addEventListener("mouseenter", () => {
    const v = fr.querySelector("video");
    if (v) { v.play().catch(() => {}); return; }
    iframeTimer = setTimeout(() => {
      if (fr.querySelector("iframe")) return;
      const i = document.createElement("iframe");
      i.src = `https://drive.google.com/file/d/${f.id}/preview`;
      i.allow = "autoplay"; i.className = "live";
      fr.appendChild(i);
    }, 350);
  });
  el.addEventListener("mouseleave", () => {
    clearTimeout(iframeTimer);
    const v = fr.querySelector("video"); if (v) v.pause();
    const i = fr.querySelector("iframe.live"); if (i) i.remove();
  });
}
function filmCard(f, vert) {
  const b = document.createElement("button");
  b.className = "film" + (f.big ? " big" : "");
  const media = f.src
    ? `<video src="${f.src}" poster="${f.poster}" muted loop playsinline preload="metadata"></video>`
    : `<img src="${thumb(f.id)}" alt="" loading="lazy" onerror="this.remove()">`;
  b.innerHTML = `<div class="frame"><div class="fallback">${esc(f.t)}</div>${media}<span class="play"></span></div>
    <h3>${esc(f.t)}</h3><div class="meta">${esc(f.c)}</div>`;
  if (!still) hoverPlay(b, f, vert);
  b.onclick = () => f.full ? show(localPlayer(f.full, f.poster, `${f.t}, ${f.c}`, vert)) : show(drivePlayer(f.id, `${f.t}, ${f.c}`, vert));
  return b;
}
FILMS_H.forEach(f => $("#filmsH").appendChild(filmCard(f, false)));
FILMS_V.forEach(f => $("#filmsV").appendChild(filmCard(f, true)));

/* ---------- dự án ---------- */
const grid = $("#projects");
PROJECTS.filter(p => !p.hidden).forEach(pr => {
  const b = document.createElement("button");
  b.className = "card";
  const media = pr.coverClip
    ? `<video src="${pr.coverClip}" poster="${pr.cover}" muted loop playsinline preload="none"></video>`
    : `<img src="${pr.cover}" alt="" onerror="this.remove()">`;
  b.innerHTML = `<div class="frame fit" style="--bg:url('${pr.cover}')"><div class="fallback">${esc(pr.title)}</div>${media}<span class="open">${pr.items.length} bài</span></div>
    <div class="row"><h3>${esc(pr.title)}</h3><span class="year">${pr.year}</span></div><div class="meta">${esc(pr.tags)}</div>`;
  const v = b.querySelector("video");
  if (v && !still) { b.onmouseenter = () => v.play().catch(() => {}); b.onmouseleave = () => v.pause(); }
  b.onclick = () => openProject(pr.slug);
  grid.appendChild(b);
});

const page = $("#project"), body = $("#projectBody");
function tile(it) {
  const w = it.w ? " w" + it.w : "";
  if (it.type === "img")
    return `<figure class="tile${w}" data-img="${it.src}" data-cap="${esc(it.cap)}" tabindex="0" role="button"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"><figcaption>${esc(it.cap)}</figcaption></figure>`;
  if (it.type === "clip")
    return `<figure class="tile${w}" data-local="${it.src}" data-poster="${it.poster}" data-cap="${esc(it.cap)}" tabindex="0" role="button"><video src="${it.src}" poster="${it.poster}" muted loop playsinline autoplay preload="metadata"></video><span class="play"></span><figcaption>${esc(it.cap)}</figcaption></figure>`;
  return `<figure class="tile${w}${it.v ? " vert" : ""}" data-drive="${it.id}" data-v="${it.v ? 1 : ""}" data-cap="${esc(it.cap)}" tabindex="0" role="button">${frame(it.id, it.cap)}<figcaption>${esc(it.cap)}</figcaption></figure>`;
}
function openProject(slug) {
  const i = PROJECTS.findIndex(x => x.slug === slug);
  if (i < 0) return;
  const pr = PROJECTS[i], prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
  body.innerHTML = `
    <header class="p-head">
      <div><div class="client">${esc(pr.client)}</div><h2>${esc(pr.title)}</h2></div>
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
  if (t.dataset.img) show(`<div><img src="${t.dataset.img}" alt="${t.dataset.cap}"><div class="cap">${t.dataset.cap}</div></div>`);
  else if (t.dataset.local) show(localPlayer(t.dataset.local, t.dataset.poster, t.dataset.cap, true));
  else if (t.dataset.drive) show(drivePlayer(t.dataset.drive, t.dataset.cap, t.dataset.v));
});
body.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.closest(".tile")) e.target.click(); });
page.addEventListener("close", () => { body.innerHTML = ""; history.replaceState(null, "", location.pathname + "#du-an"); });

document.querySelectorAll("[data-close]").forEach(b => (b.onclick = () => b.closest("dialog").close()));
viewer.addEventListener("click", e => { if (e.target === viewer || e.target === stage) viewer.close(); });

/* ---------- animation & behance ---------- */
const anim = $("#anim");
ANIM.forEach(a => {
  if (a.kind === "project") {
    const b = document.createElement("button");
    b.className = "anim-item tile";
    b.innerHTML = `${frame(a.id, a.t)}<h3>${esc(a.t)}</h3><div class="meta">${esc(a.c)}</div>`;
    b.onclick = () => openProject(a.slug);
    anim.appendChild(b);
  } else if (a.kind === "drive") {
    const b = document.createElement("button");
    b.className = "anim-item tile";
    b.innerHTML = `${frame(a.id, a.t)}<h3>${esc(a.t)}</h3><div class="meta">${esc(a.c)}</div>`;
    b.onclick = () => show(drivePlayer(a.id, `${a.t}, ${a.c}`));
    anim.appendChild(b);
  } else {
    const l = document.createElement("a");
    l.className = "anim-item"; l.href = a.href; l.target = "_blank"; l.rel = "noopener";
    l.innerHTML = `<div class="frame"><div class="fallback">${esc(a.t)}</div><img src="${a.img}" alt="" loading="lazy" onerror="this.remove()"></div>
      <h3>${esc(a.t)}<span class="ext">Behance</span></h3><div class="meta">${esc(a.c)}</div>`;
    anim.appendChild(l);
  }
});
const be = $("#beGrid");
BEHANCE.forEach(a => {
  const l = document.createElement("a");
  l.href = a.href; l.target = "_blank"; l.rel = "noopener";
  l.innerHTML = `<div class="frame"><div class="fallback">${esc(a.t)}</div><img src="${a.img}" alt="" loading="lazy" onerror="this.remove()"></div><h3>${esc(a.t)}</h3><div class="meta">${esc(a.c)}</div>`;
  be.appendChild(l);
});

// mở thẳng dự án từ link chia sẻ: .../#/dan-truong
if (location.hash.startsWith("#/")) openProject(location.hash.slice(2));
