// Nội dung portfolio. Sửa file này để thêm/bớt bài.
// type: "img" = ảnh trong assets, "clip" = video ngắn trong assets, "drive" = video trên Google Drive (id file)
const A = "assets/";
const BE = "https://www.behance.net/gallery/";
const BECDN = "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/";

// Phần mở đầu: clip chạy nền
const HERO = [
  { src: A + "hero-skyline.mp4",   poster: A + "hero-skyline.jpg",   name: "Lucas, bất động sản", project: "lucas" },
  { src: A + "hero-mask.mp4",      poster: A + "hero-mask.jpg",      name: "Kẻ mạo danh, motion graphic", project: "thinker" },
  { src: A + "hero-webcam.mp4",    poster: A + "hero-webcam.jpg",    name: "Obsbot, video sản phẩm", project: "mrdee" },
  { src: A + "prev-salacia-canhquan.mp4", poster: A + "poster-salacia-canhquan.jpg", name: "Salacia Villas, bất động sản", project: "salacia" },
];

const SHOWREEL = "1__SOlKtNHLaYvHrovkx4lwYlT3SHB5Ds"; // TVC game

// Phim, tách ngang / dọc. clip = video xem trước khi rê chuột (nếu có)
const FILMS_H = [
  { id: "1__SOlKtNHLaYvHrovkx4lwYlT3SHB5Ds", t: "TVC Game", c: "Quảng cáo TVC", big: true },
  { id: "1sO1Y5AMoOz7j5t9vvRibjvGYRjwKMvdB", t: "Recap Nuvi Growheight", c: "Nuvi, recap sự kiện", big: true },
];
const FILMS_V = [
  { src: A + "prev-salacia-canhquan.mp4", poster: A + "poster-salacia-canhquan.jpg", full: A + "full-salacia-canhquan.mp4", t: "Salacia Villas, cảnh quan", c: "Bất động sản" },
  { src: A + "prev-salacia-duan.mp4", poster: A + "poster-salacia-duan.jpg", full: A + "full-salacia-duan.mp4", t: "Salacia Villas, dự án", c: "Bất động sản" },
  { src: A + "prev-salacia-nhamau.mp4", poster: A + "poster-salacia-nhamau.jpg", full: A + "full-salacia-nhamau.mp4", t: "Salacia Villas, nhà mẫu", c: "Bất động sản" },
  { src: A + "prev-salacia-tienich.mp4", poster: A + "poster-salacia-tienich.jpg", full: A + "full-salacia-tienich.mp4", t: "Salacia Villas, tiện ích", c: "Bất động sản" },
  { src: A + "hero-skyline.mp4", poster: A + "hero-skyline.jpg", full: A + "full-lucas-bds3.mp4", t: "Lucas, giới thiệu dự án", c: "Bất động sản" },
  { src: A + "hero-mask.mp4", poster: A + "hero-mask.jpg", full: A + "full-ke-mao-danh.mp4", t: "Kẻ mạo danh", c: "Motion graphic" },
  { src: A + "hero-webcam.mp4", poster: A + "hero-webcam.jpg", full: A + "full-obsbot.mp4", t: "Webcam Obsbot", c: "Video sản phẩm" },
  { src: A + "minimal-outfit.mp4", poster: A + "minimal-outfit.jpg", full: A + "full-chon-bo-do.mp4", t: "Chọn bộ đồ", c: "Minimal Studio" },
  { src: A + "prev-mrdee-applewatch.mp4", poster: A + "poster-mrdee-applewatch.jpg", full: A + "full-mrdee-applewatch.mp4", t: "Apple Watch", c: "MR DEE, video sản phẩm" },
  { src: A + "prev-mrdee-macbook.mp4", poster: A + "poster-mrdee-macbook.jpg", full: A + "full-mrdee-macbook.mp4", t: "MacBook", c: "MR DEE, video sản phẩm" },
  { src: A + "prev-mrdee-man.mp4", poster: A + "poster-mrdee-man.jpg", full: A + "full-mrdee-man.mp4", t: "Thay màn hình", c: "MR DEE, video sản phẩm" },
  { src: A + "prev-mrdee-kinhlung.mp4", poster: A + "poster-mrdee-kinhlung.jpg", full: A + "full-mrdee-kinhlung.mp4", t: "Thay kính lưng", c: "MR DEE, video sản phẩm" },
  { id: "1zGU1W3Ls7WEFICvMZQi5_DiHiYrUkuTu", t: "The PriVe", c: "Lucas, bất động sản" },
  { id: "1CVRneDZ-W-rf_fHGjVV44SmDm6IdfUbt", t: "Tropicana", c: "Lucas, bất động sản" },
  { id: "1bf_2A0-Y5jTuHGb28jnKJAGzH6V6q0CA", t: "Biệt thự view sông", c: "Lucas, bất động sản" },
  { id: "1v65GBiUjlWaF11bXGFZABDB8oL6zjYh-", t: "Partnership", c: "Lucas, bất động sản" },
  { id: "1yS4U0MsY2-qu8EfqsdWXWx5HmGgRnTiL", t: "Pets", c: "Nuvi, video quảng cáo" },
];

const PROJECTS = [
  {
    slug: "dan-truong", title: "Đan Trường 30 năm Dấu ấn Thanh xuân", client: "HT Productions", year: "2025",
    tags: "Poster, vé, key visual, motion logo",
    intro: "Trọn bộ ấn phẩm cho live concert kỷ niệm 30 năm ca hát của Đan Trường: các phiên bản poster bán vé, teaser khách mời, vé Gold, Titan và Silver, key visual MV và logo động.",
    cover: A + "dt-poster-gold-ring.webp", coverFit: "contain",
    items: [
      { type: "img", src: A + "dt-poster-gold-ring.webp", cap: "Poster bán vé, phiên bản vòng vàng", w: 2 },
      { type: "img", src: A + "dt-poster-blue-suit.webp", cap: "Poster bán vé, phiên bản vest xanh", w: 2 },
      { type: "img", src: A + "dt-poster-hangday.webp", cap: "Poster bán vé, SVĐ Hàng Đẫy", w: 2 },
      { type: "img", src: A + "dt-poster-stage.webp", cap: "Poster bán vé, phiên bản sân khấu", w: 2 },
      { type: "img", src: A + "dt-poster-blue-white.webp", cap: "Poster bán vé, phiên bản áo trắng nền xanh", w: 2 },
      { type: "img", src: A + "dantruong-30nam-2.webp", cap: "Poster bán vé, phiên bản ghế nhung", w: 2 },
      { type: "img", src: A + "dt-ticket-gold.webp", cap: "Vé Gold, mặt trước", w: 6 },
      { type: "img", src: A + "dt-ticket-titan.webp", cap: "Vé Titan, mặt trước", w: 3 },
      { type: "img", src: A + "dt-ticket-silver.webp", cap: "Vé Silver, mặt trước", w: 3 },
      { type: "img", src: A + "dt-guest-teaser.webp", cap: "Teaser khách mời bí ẩn", w: 3 },
      { type: "img", src: A + "dantruong-mv.webp", cap: "Key visual MV Đừng yêu ký ức", w: 3 },
      { type: "drive", id: "1R8OnsPwnw_8DB4-DHbiHc4NvbClfn2Sh", cap: "Logo animation 30 năm", w: 6 },
    ],
  },
  {
    slug: "lucas", title: "Lucas Real Estate", client: "Lucas", year: "2026",
    tags: "Video quảng cáo bất động sản",
    intro: "Chuỗi video giới thiệu dự án và căn hộ: flycam toàn cảnh, căn hộ mẫu, chính sách bán hàng.",
    cover: A + "hero-skyline.jpg", coverClip: A + "hero-skyline.mp4",
    items: [
      { type: "clip", src: A + "full-lucas-bds3.mp4", poster: A + "hero-skyline.jpg", cap: "Giới thiệu dự án", w: 2 },
      { type: "drive", id: "1zGU1W3Ls7WEFICvMZQi5_DiHiYrUkuTu", cap: "The PriVe", w: 2, v: true },
      { type: "drive", id: "1CVRneDZ-W-rf_fHGjVV44SmDm6IdfUbt", cap: "Tropicana", w: 2, v: true },
      { type: "drive", id: "1bf_2A0-Y5jTuHGb28jnKJAGzH6V6q0CA", cap: "Biệt thự view sông", w: 2, v: true },
      { type: "drive", id: "1v65GBiUjlWaF11bXGFZABDB8oL6zjYh-", cap: "Partnership", w: 2, v: true },
      { type: "drive", id: "1fwDPOEvWggiDHo0wx7ptEzrWCumw25eF", cap: "Gladia", w: 2, v: true },
    ],
  },
  {
    slug: "salacia", title: "Salacia Villas", client: "Hạ tầng Salacia Villas", year: "2026",
    tags: "Video bất động sản, bản dọc 9:16",
    intro: "Bộ 4 video dọc giới thiệu dự án biệt thự Salacia Villas: tổng quan quy hoạch 7,2 ha, cảnh quan, nhà mẫu và tiện ích nội khu.",
    cover: A + "poster-salacia-canhquan.jpg", coverClip: A + "prev-salacia-canhquan.mp4",
    items: [
      { type: "clip", src: A + "full-salacia-duan.mp4", poster: A + "poster-salacia-duan.jpg", cap: "Tổng quan dự án", w: 3 },
      { type: "clip", src: A + "full-salacia-canhquan.mp4", poster: A + "poster-salacia-canhquan.jpg", cap: "Cảnh quan", w: 3 },
      { type: "clip", src: A + "full-salacia-nhamau.mp4", poster: A + "poster-salacia-nhamau.jpg", cap: "Nhà mẫu", w: 3 },
      { type: "clip", src: A + "full-salacia-tienich.mp4", poster: A + "poster-salacia-tienich.jpg", cap: "Tiện ích", w: 3 },
    ],
  },
  {
    slug: "wow-yep", title: "Year End Party 2025", client: "WOW Entertainment", year: "2025",
    tags: "Key visual sự kiện, màn LED",
    intro: "Hệ thống visual cho tiệc tất niên: màn LED chào mừng, nền trao giải, lucky draw và bảng khen.",
    cover: A + "wow-awards.webp",
    items: [
      { type: "img", src: A + "wow-awards.webp", cap: "Nền LED trao giải 2560×1472", w: 4 },
      { type: "img", src: A + "wow-led.webp", cap: "Màn LED chào mừng", w: 2 },
      { type: "img", src: A + "wow-luckydraw.webp", cap: "Nền LED lucky draw, giải nhất", w: 6 },
    ],
  },
  {
    slug: "mrdee", title: "MR DEE", client: "Cửa hàng công nghệ", year: "2026",
    tags: "Video sản phẩm, quảng cáo",
    intro: "Video quảng cáo phụ kiện công nghệ dạng ngắn cho mạng xã hội.",
    cover: A + "poster-mrdee-applewatch.jpg", coverClip: A + "prev-mrdee-applewatch.mp4",
    items: [
      { type: "clip", src: A + "full-obsbot.mp4", poster: A + "hero-webcam.jpg", cap: "Webcam Obsbot", w: 2 },
      { type: "clip", src: A + "full-mrdee-applewatch.mp4", poster: A + "poster-mrdee-applewatch.jpg", cap: "Thay pin Apple Watch", w: 2 },
      { type: "clip", src: A + "full-mrdee-macbook.mp4", poster: A + "poster-mrdee-macbook.jpg", cap: "Sửa MacBook", w: 2 },
      { type: "clip", src: A + "full-mrdee-man.mp4", poster: A + "poster-mrdee-man.jpg", cap: "Thay màn hình", w: 3 },
      { type: "clip", src: A + "full-mrdee-kinhlung.mp4", poster: A + "poster-mrdee-kinhlung.jpg", cap: "Thay kính lưng", w: 3 },
    ],
  },
  {
    slug: "nuvi", title: "Nuvi Growheight", client: "Nuvi", year: "2026",
    tags: "Recap sự kiện, quảng cáo",
    intro: "Video recap sự kiện và video quảng cáo cho dòng sản phẩm Nuvi.",
    cover: "https://drive.google.com/thumbnail?id=1sO1Y5AMoOz7j5t9vvRibjvGYRjwKMvdB&sz=w1280",
    items: [
      { type: "drive", id: "1sO1Y5AMoOz7j5t9vvRibjvGYRjwKMvdB", cap: "Recap Nuvi Growheight", w: 6 },
      { type: "drive", id: "13t8Uo5d5r7D0mHxv5j5ZgSeS2_AGPTc1", cap: "Recap đập tay", w: 3 },
      { type: "drive", id: "1yS4U0MsY2-qu8EfqsdWXWx5HmGgRnTiL", cap: "Pets", w: 2, v: true },
    ],
  },
  {
    slug: "xoi-meko", title: "Xôi Mekô", client: "Nhận diện thương hiệu", year: "2025",
    tags: "Logo, nhân vật, bao bì, menu",
    intro: "Logo, nhân vật bà bán xôi miền Tây, bao bì, menu và poster ra mắt món mới với tông vàng gấc và xanh lá chuối.",
    cover: A + "meko-logo.webp",
    items: [
      { type: "img", src: A + "meko-logo.webp", cap: "Logo chính", w: 3 },
      { type: "img", src: A + "meko-badge.webp", cap: "Logo phiên bản huy hiệu", w: 3 },
      { type: "img", src: A + "meko-signboard.webp", cap: "Biển hiệu cửa hàng", w: 2 },
      { type: "img", src: A + "meko-box-logo.webp", cap: "Hộp xôi in logo", w: 2 },
      { type: "img", src: A + "meko-box-mascot.webp", cap: "Hộp xôi in nhân vật", w: 2 },
      { type: "img", src: A + "meko-char-xoi.webp", cap: "Nhân vật: bà bán xôi", w: 2 },
      { type: "img", src: A + "meko-char-ganh.webp", cap: "Nhân vật: gánh xôi", w: 2 },
      { type: "img", src: A + "meko-char-walk.webp", cap: "Nhân vật: dáng đi", w: 2 },
      { type: "img", src: A + "meko-sticker.webp", cap: "Sticker nhân vật", w: 2 },
      { type: "img", src: A + "meko-char-wave.webp", cap: "Nhân vật: vẫy chào", w: 2 },
      { type: "img", src: A + "meko-pattern.webp", cap: "Pattern thương hiệu", w: 2 },
      { type: "img", src: A + "meko-uniform.webp", cap: "Áo đồng phục nhân viên", w: 6 },
      { type: "img", src: A + "meko-poster.webp", cap: "Poster món mới", w: 2 },
      { type: "img", src: A + "meko-phone.webp", cap: "Mockup bài đăng social", w: 2 },
      { type: "img", src: A + "meko-menu.webp", cap: "Mockup menu", w: 2 },
    ],
  },
  {
    slug: "kid-fit", title: "Kid Fit 30", client: "Trung tâm kích hoạt thể chất", year: "2025",
    tags: "Nhận diện, mascot, social, sự kiện",
    intro: "Mascot cá heo, social post, poster sự kiện Kid Fit Olympics và key visual cho trung tâm vận động trẻ em.",
    cover: A + "kidfit-cover.webp",
    items: [
      { type: "img", src: A + "kidfit-cover.webp", cap: "Ảnh bìa: Vững thể chất, vui mùa hè", w: 6 },
      { type: "img", src: A + "kidfit-brand.webp", cap: "Brand guideline", w: 2 },
      { type: "img", src: A + "kidfit-mascot.webp", cap: "Mascot cá heo", w: 2 },
      { type: "img", src: A + "kidfit-mascot-2.webp", cap: "Mascot cá heo, bản ăn mừng", w: 2 },
      { type: "img", src: A + "kidfit-olympics-0208.webp", cap: "Poster Kid Fit Olympics 2025", w: 2 },
      { type: "img", src: A + "kidfit-olympics.webp", cap: "Poster Olympics, bản social", w: 2 },
      { type: "img", src: A + "kidfit-olympics-2.webp", cap: "Social post: hội thao thể chất", w: 2 },
      { type: "img", src: A + "kidfit-visao.webp", cap: "Social post: vì sao phụ huynh chọn Kid Fit 30", w: 3 },
      { type: "img", src: A + "kidfit-dangky.webp", cap: "Social post: 1 phút đăng ký", w: 3 },
      { type: "img", src: A + "kidfit-hocthu.webp", cap: "Social post: 60 phút trải nghiệm miễn phí", w: 6 },
      { type: "img", src: A + "kidfit-60phut-doc.webp", cap: "Social post: trải nghiệm, bản dọc", w: 2 },
      { type: "img", src: A + "kidfit-benha-2.webp", cap: "Social post: bé nhà bạn thuộc kiểu vận động nào", w: 4 },
      { type: "img", src: A + "kidfit-kv.webp", cap: "Key visual: 5 lợi ích khi trẻ vận động đúng cách", w: 6 },
      { type: "img", src: A + "kidfit-sotay-truoc.webp", cap: "Sổ tay, bìa trước", w: 2 },
      { type: "img", src: A + "kidfit-sotay-trangsau.webp", cap: "Sổ tay, trang trong", w: 2 },
      { type: "img", src: A + "kidfit-the-thuthach.webp", cap: "Thẻ thử thách", w: 2 },
      { type: "img", src: A + "kidfit-lotrinh-truoc.webp", cap: "Tờ lộ trình, mặt trước", w: 3 },
      { type: "img", src: A + "kidfit-lotrinh-sau.webp", cap: "Tờ lộ trình, mặt sau", w: 3 },
      { type: "img", src: A + "kidfit-bang-giai.webp", cap: "Bảng giải thưởng", w: 4 },
      { type: "img", src: A + "kidfit-photobooth.webp", cap: "Photobooth", w: 2 },
    ],
  },
  {
    slug: "minimal-studio", title: "Minimal Studio", client: "Thương hiệu cá nhân", year: "2026",
    tags: "Logo, nội dung thời trang nam, motion",
    intro: "Logo chữ M với chấm nhấn màu đồng, hệ lưới dựng hình, chuỗi nội dung phối đồ nam tối giản và video motion.",
    cover: A + "minimal-cover.webp",
    items: [
      { type: "img", src: A + "minimal-cover.webp", cap: "Logo trên mockup không gian", w: 6 },
      { type: "img", src: A + "minimal-grid.webp", cap: "Lưới dựng logo", w: 3 },
      { type: "clip", src: A + "full-chon-bo-do.mp4", poster: A + "minimal-outfit.jpg", cap: "Video chọn bộ đồ", w: 3 },
      { type: "img", src: A + "minimal-fit-1.webp", cap: "Phân tích form áo polo dệt kim", w: 3 },
      { type: "img", src: A + "minimal-fit-2.webp", cap: "Bài social phối đồ", w: 3 },
      { type: "drive", id: "1FZMEZAn00_EYo-GRwE0_QNspLogxyhZ8", cap: "De Stijl Style", w: 3 },
      { type: "drive", id: "1pMLpyydCt4MigEyyTNOjSV3kxtgQ5FYf", cap: "Minimalism Style", w: 3 },
    ],
  },
  {
    slug: "thinker", title: "Kẻ mạo danh", client: "The Thinker Media", year: "2026",
    tags: "Motion graphic, kể chuyện",
    intro: "Video motion graphic kể chuyện với mặt nạ vàng và nhân vật vẽ tay trên nền tối.",
    cover: A + "hero-mask.jpg", coverClip: A + "hero-mask.mp4",
    items: [
      { type: "clip", src: A + "full-ke-mao-danh.mp4", poster: A + "hero-mask.jpg", cap: "Kẻ mạo danh, bản đầy đủ", w: 2 },
    ],
  },
];

PROJECTS.push({
  slug: "ar-book", title: "AR Book", client: "Sách AR tương tác", year: "2024",
  tags: "Animation, AR",
  intro: "Hoạt cảnh AR cho sách tương tác: nhân vật và cảnh vật bật lên từ trang sách khi quét bằng điện thoại.",
  cover: "https://drive.google.com/thumbnail?id=1OEe1wLuZxLZg4THGqqXCB0zI2-hNcl2G&sz=w1280",
  hidden: true,
  items: [
    { type: "drive", id: "1OEe1wLuZxLZg4THGqqXCB0zI2-hNcl2G", cap: "Trang 1–2", w: 6 },
    { type: "drive", id: "1FHtWHFI3N6EnMPAkCqs6xvGPsJ_c6pEd", cap: "Trang 9–10", w: 3 },
    { type: "drive", id: "17q1pRtOgSJWra7ZLv5zQN3DYrfHi3WqU", cap: "Trang 23–24", w: 3 },
  ],
});

// Animation & game
const ANIM = [
  { kind: "project", slug: "ar-book", id: "1OEe1wLuZxLZg4THGqqXCB0zI2-hNcl2G", t: "AR Book", c: "Sách AR tương tác, 3 hoạt cảnh" },
  { kind: "be", href: BE + "168357365/THE-SEED-2D-CHARACTER-ANIMATION", img: "https://mir-s3-cdn-cf.behance.net/projects/max_808/b34d25168357365.Y3JvcCw5NjksNzU4LDIxNSww.gif", t: "The Seed", c: "Hoạt hình nhân vật 2D" },
  { kind: "be", href: BE + "210866247/Character-Design-MEI-the-Streamer", img: BECDN + "54febe210866247.Y3JvcCw1MjcsNDEyLDExMjcsMzE.png", t: "MEI the Streamer", c: "Thiết kế nhân vật" },
  { kind: "be", href: BE + "168358691/Rotten-Tofu-Character-Design", img: BECDN + "b0600a168358691.Y3JvcCwyMDQ4LDE2MDIsMTQyOSww.png", t: "Rotten Tofu", c: "Thiết kế nhân vật" },
  { kind: "be", href: BE + "213024827/CV-PortFolio-GD-Animation", img: BECDN + "b87f13213024827.Y3JvcCwxMDA3LDc4OCwxOTcsMA.png", t: "CV & Portfolio Animation", c: "Motion graphic" },
];

const BEHANCE = [
  { href: BE + "156664429/Branding-DAYFA-press-juice", img: BECDN + "60e569156664429.Y3JvcCwxNDAwLDEwOTUsMCwyNDI.png", t: "DAYFA press juice", c: "Branding" },
  { href: BE + "152659093/Design-soft-drink-can-MOJITO-soda", img: BECDN + "4bef41152659093.Y3JvcCwxMDY1NCw4MzM0LDk0OSww.png", t: "MOJITO soda", c: "Bao bì lon nước" },
  { href: BE + "165833259/ANANAS-TVC-Collaboration-ANANAS-ANAM", img: BECDN + "fdccc2165833259.Y3JvcCwxMzgwLDEwODAsMTA5LDA.jpg", t: "ANANAS × ANAM", c: "TVC" },
  { href: BE + "172012313/Poster-TypoGraphy", img: BECDN + "556fa8172012313.Y3JvcCwxNDcyLDExNTIsMjg4LDA.jpg", t: "Poster Typography", c: "Typography" },
  { href: BE + "144746049/TYPOGRAPHY", img: BECDN + "7afb56144746049.Y3JvcCwyNDgwLDE5MzksMCw2Njk.jpg", t: "Typography", c: "Typography" },
  { href: BE + "168014839/Infographic-Pineapple", img: BECDN + "290ca2168014839.Y3JvcCwzMTk0LDI0OTgsMCww.png", t: "Infographic Pineapple", c: "Infographic" },
];
