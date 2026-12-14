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
  { src: A + "hero-penthouse.mp4", poster: A + "hero-penthouse.jpg", name: "Lucas, căn hộ mẫu", project: "lucas" },
];

const SHOWREEL = "1__SOlKtNHLaYvHrovkx4lwYlT3SHB5Ds"; // TVC game

// Phim nổi bật (không gồm intro WOW Star)
const FILMS = [
  { id: "1__SOlKtNHLaYvHrovkx4lwYlT3SHB5Ds", t: "TVC Game", c: "Quảng cáo TVC", big: true },
  { id: "1sO1Y5AMoOz7j5t9vvRibjvGYRjwKMvdB", t: "Recap Nuvi Growheight", c: "Nuvi, recap sự kiện", big: true },
  { id: "1zGU1W3Ls7WEFICvMZQi5_DiHiYrUkuTu", t: "The PriVe", c: "Lucas, bất động sản" },
  { id: "1CVRneDZ-W-rf_fHGjVV44SmDm6IdfUbt", t: "Tropicana", c: "Lucas, bất động sản" },
  { id: "1bf_2A0-Y5jTuHGb28jnKJAGzH6V6q0CA", t: "Biệt thự view sông", c: "Lucas, bất động sản" },
  { id: "1yS4U0MsY2-qu8EfqsdWXWx5HmGgRnTiL", t: "Pets", c: "Nuvi, video quảng cáo" },
  { id: "1OGjGCyv8LBrXW_7yj_A5F7g0_ZdJ0tEU", t: "Apple Watch", c: "MR DEE, video sản phẩm" },
  { id: "18tF5qvDaKKMEjUE_I5dv77dK7IUn2Q_N", t: "MacBook", c: "MR DEE, video sản phẩm" },
];

const PROJECTS = [
  {
    slug: "dan-truong", title: "Đan Trường 30 năm Dấu ấn Thanh xuân", client: "HT Productions", year: "2025",
    tags: "Poster, vé, key visual, motion logo",
    intro: "Trọn bộ ấn phẩm cho live concert kỷ niệm 30 năm ca hát của Đan Trường: các phiên bản poster bán vé, teaser khách mời, vé Gold, Titan và Silver, key visual MV và logo động.",
    cover: A + "dt-poster-gold-ring.webp",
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
      { type: "clip", src: A + "hero-skyline.mp4", poster: A + "hero-skyline.jpg", cap: "Trích đoạn flycam", w: 2 },
      { type: "clip", src: A + "hero-penthouse.mp4", poster: A + "hero-penthouse.jpg", cap: "Trích đoạn căn hộ mẫu", w: 2 },
      { type: "drive", id: "1zGU1W3Ls7WEFICvMZQi5_DiHiYrUkuTu", cap: "The PriVe", w: 2, v: true },
      { type: "drive", id: "1CVRneDZ-W-rf_fHGjVV44SmDm6IdfUbt", cap: "Tropicana", w: 3 },
      { type: "drive", id: "1bf_2A0-Y5jTuHGb28jnKJAGzH6V6q0CA", cap: "Biệt thự view sông", w: 3 },
      { type: "drive", id: "1v65GBiUjlWaF11bXGFZABDB8oL6zjYh-", cap: "Partnership", w: 3 },
      { type: "drive", id: "1fwDPOEvWggiDHo0wx7ptEzrWCumw25eF", cap: "Gladia", w: 3 },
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
    cover: A + "hero-webcam.jpg", coverClip: A + "hero-webcam.mp4",
    items: [
      { type: "clip", src: A + "hero-webcam.mp4", poster: A + "hero-webcam.jpg", cap: "Trích đoạn webcam Obsbot", w: 2 },
      { type: "drive", id: "1OGjGCyv8LBrXW_7yj_A5F7g0_ZdJ0tEU", cap: "Apple Watch", w: 2, v: true },
      { type: "drive", id: "18tF5qvDaKKMEjUE_I5dv77dK7IUn2Q_N", cap: "MacBook", w: 2, v: true },
      { type: "drive", id: "11h3VLy_azRPk1q2VHokebQAQq4vLJweF", cap: "Màn hình", w: 2, v: true },
      { type: "drive", id: "1Y88ddKZF0oO87LgL3fPUwSg3Rq1pyYyp", cap: "Kính lưng", w: 2, v: true },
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
      { type: "drive", id: "1yS4U0MsY2-qu8EfqsdWXWx5HmGgRnTiL", cap: "Pets", w: 3 },
    ],
  },
  {
    slug: "xoi-meko", title: "Xôi Mekô", client: "Nhận diện thương hiệu", year: "2025",
    tags: "Logo, nhân vật, bao bì, menu",
    intro: "Logo, nhân vật bà bán xôi miền Tây, bao bì, menu và poster ra mắt món mới với tông vàng gấc và xanh lá chuối.",
    cover: A + "meko-poster.webp",
    items: [
      { type: "img", src: A + "meko-poster.webp", cap: "Poster món mới", w: 2 },
      { type: "img", src: A + "meko-phone.webp", cap: "Mockup bài đăng social", w: 2 },
      { type: "img", src: A + "meko-menu.webp", cap: "Mockup menu", w: 2 },
    ],
  },
  {
    slug: "kid-fit", title: "Kid Fit 30", client: "Trung tâm kích hoạt thể chất", year: "2025",
    tags: "Nhận diện, mascot, social, sự kiện",
    intro: "Mascot cá heo, social post, poster sự kiện Kid Fit Olympics và key visual cho trung tâm vận động trẻ em.",
    cover: A + "kidfit-mascot.webp",
    items: [
      { type: "img", src: A + "kidfit-mascot.webp", cap: "Mascot cá heo", w: 3 },
      { type: "img", src: A + "kidfit-olympics.webp", cap: "Poster Kid Fit Olympics 2025", w: 3 },
      { type: "img", src: A + "kidfit-benha.webp", cap: "Social post: Bé nhà bạn thuộc kiểu vận động nào", w: 6 },
      { type: "img", src: A + "kidfit-kv.webp", cap: "Key visual: 5 lợi ích khi trẻ vận động đúng cách", w: 6 },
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
      { type: "clip", src: A + "minimal-outfit.mp4", poster: A + "minimal-outfit.jpg", cap: "Video chọn bộ đồ", w: 3 },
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
      { type: "clip", src: A + "hero-mask.mp4", poster: A + "hero-mask.jpg", cap: "Trích đoạn", w: 2 },
      { type: "drive", id: "1KseU53HVaQ5SzNsroSgCocbiL6IkhMJ-", cap: "Kẻ mạo danh, bản đầy đủ", w: 2, v: true },
    ],
  },
];

// Animation & game
const ANIM = [
  { kind: "drive", id: "1OEe1wLuZxLZg4THGqqXCB0zI2-hNcl2G", t: "AR Book, trang 1–2", c: "Sách AR tương tác" },
  { kind: "drive", id: "1FHtWHFI3N6EnMPAkCqs6xvGPsJ_c6pEd", t: "AR Book, trang 9–10", c: "Sách AR tương tác" },
  { kind: "drive", id: "17q1pRtOgSJWra7ZLv5zQN3DYrfHi3WqU", t: "AR Book, trang 23–24", c: "Sách AR tương tác" },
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
