# UPGRADE REPORT — `profileQuuanghh` Studio Portfolio v2

**Branch:** `feat/studio-portfolio-v2`  
**Owner:** Đinh Quang Hào (`quuanghh.`)  
**Repository:** https://github.com/dinhquanhao/profileQuuanghh  

---

## 1. Preserved Real Personal Data & Repository Assets

To ensure 100% authenticity, all personal details, external accounts, downloadable documents, and real public repositories were audited and consolidated into [src/data/portfolioData.ts](./src/data/portfolioData.ts):

- **Identity & Copy:**
  - **Name & Handle:** Đinh Quang Hào (`quuanghh.`)
  - **Role & Orientation:** `Định hướng C/C++ · Hệ thống · Phát triển Web`
  - **Greeting & Tagline:** `XIN CHÀO, MÌNH LÀ HÀO` — `Lập trình từ sự tò mò.`
  - **Location:** `Cao Bằng → TP. Hồ Chí Minh` (`Ngọc Khê, Trùng Khánh, Cao Bằng` · `TP. Thủ Đức, TP. Hồ Chí Minh`)
  - **Bio & CV Summary:** Preserved verbatim from `index.html` and `cv.html`.
- **6 Verified Real Projects (`PROJECTS`):**
  1. `01` **Quuanghh — Interactive Studio Portfolio** (`Web & 3D`): Main personal portfolio (`https://github.com/dinhquanhao/profileQuuanghh`, cover `./assets/images/portfolio-preview.png`).
  2. `02` **Arcane VFX Studio (Magic-Game)** (`Web & 3D`): Real public repo (`https://github.com/dinhquanhao/Magic-Game`) built with `Three.js` + `Vite` for interactive 3D WebGL Tháp Phù Văn rune VFX.
  3. `03` **Privacy-First Visitor Console & Rules** (`Công cụ & Bảo mật`): Built-in opt-in visitor analytics module (`./admin.html`, `./visitors.html`, `firestore.rules`, `public/js/tracker.js`) respecting `navigator.doNotTrack` and Firebase `admin: true` custom claims.
  4. `04` **Printable Web CV & Chromium Pipeline** (`Công cụ & Bảo mật`): Built-in A4 Web CV (`./cv.html`, `public/css/cv.css`, `scripts/render-assets.py`, `tests/smoke.py`) with automated Playwright PDF export and layout smoke tests.
  5. `05` **IT-301 Cấu Trúc Dữ Liệu & Giải Thuật** (`Thuật toán & C/C++`): Real public repo (`https://github.com/dinhquanhao/-IT301A-KS25-Cau-truc-giai-thuat`) covering 10 algorithmic sessions (Big-O, recursion, dynamic arrays, linked lists, stack/queue/deque, `pytest`).
  6. `06` **Python & API Integration Practice** (`Thuật toán & C/C++`): Real public repo (`https://github.com/dinhquanhao/Baitap-API`) covering `ss1`–`ss9` Python & REST API exercises.
- **Preserved Static Files (`public/`):**
  - `public/assets/images/avatar.jpg.png`, `portfolio-preview.png`, `zalo-qr.png.png`, `g1.png`, `g2.png`, `g3.png`, `lemon8.png`
  - `public/assets/dinh-quang-hao-cv.pdf`
  - `public/cv.html`, `public/admin.html`, `public/visitors.html`, `public/css/*`, `public/js/*`
  - Google Analytics (`G-XXHK8LHCVC`), canonical URL, OpenGraph tags, and JSON-LD `Person` schema preserved in `index.html`.
- **Contacts & Personal Corner:**
  - Email `fshi0206@gmail.com`, Phone `0363 044 482`, GitHub `github.com/dinhquanhao`, Facebook, Instagram, TikTok, Zalo link & QR modal, plus `"Ngoài những dòng code"` Lofi/Chill/Ballad interests and 5 YouTube music links.

---

## 2. Design System & Architecture Overview

### Visual Tokens (`src/index.css`)
- **Surface Palette:** Deep Obsidian `#050507`, Elevated Cards `#0B0E14` / `#10141D`, Hairline Borders `rgba(255, 255, 255, 0.08)`
- **Accents:** Electric Royal Blue (`#2563EB` / `#3B82F6`), Cyan Highlights (`#06B6D4`)
- **Text Hierarchy:** Crisp White `#F8FAFC`, Slate Secondary `#94A3B8`
- **Typography:** `Space Grotesk` (display), `Be Vietnam Pro` (Vietnamese body & display clarity), `JetBrains Mono` (indices `01`–`06` and technical metadata) with fluid `clamp()` utilities.

### Component Breakdown (`src/components/`)
- `BlueprintPreloader.tsx`: Full-screen CAD wireframe preloader drawing coordinate axes, layout bounding boxes, and live `00% -> 100%` telemetry before revealing the Hero via `clipPath` curtain animation (with `"Bỏ qua →"` button and `sessionStorage` fast-return flag).
- `CustomCursor.tsx` & `Magnetic.tsx`: Desktop precision cursor ring with spring physics (`pointer: fine` only) that morphs on links, magnetic wrappers, and `[data-cursor="view"]` targets.
- `CursorFlockCanvas.tsx`: HiDPI HTML5 `<canvas>` rendering 16 stylized multiplayer cursor arrows on desktop (8 on mobile) with skill pill tags (`C/C++`, `DSA`, `System Opt`, `React / TS`, `Three.js`, `PC Build`, `Linux`, `Web Dev`, `Firestore`, `Quuanghh`), boids separation, mouse curiosity/repulsion, scroll-velocity wind gusts, footer constellation gathering (`IntersectionObserver`), and real-time FPS telemetry downscaling.
- `Navbar.tsx`: Sticky glass header with top scroll progress bar, active scroll-spy `layoutId` pill, live `vi-VN` clock, `CV` shortcut, magnetic `"Liên hệ"` button, and mobile drawer (`>= 44px` touch targets).
- `Hero.tsx`: Multi-layer parallax background typography (`PORTFOLIO`, `C/C++ · SYSTEMS · WEB`), availability pulse badge, magnetic CTAs, parallax portrait monolith with lightbox & SVG fallback, and animated count-up metrics (`06`, `08+`, `04+`).
- `Projects.tsx` & `ProjectModal.tsx`: Interactive category filter tabs (`Tất cả`, `Web & 3D`, `Công cụ & Bảo mật`, `Thuật toán & C/C++`) with `layoutId` pill, mouse-tracking spotlight cards, generative SVG thumbnails (`GenerativeProjectArt.tsx`), and lazy-loaded case-study modal.
- `Capabilities.tsx`: Sticky split layout with giant `06` counter and 6 expandable hairline-bordered competency rows.
- `ShowcaseMarquee.tsx`: Full-bleed dual-direction infinite horizontal marquee with hover pause and edge gradient masks.
- `AboutExperience.tsx`: Asymmetric bento grid featuring vertical Education timeline with glowing nodes, Interactive Tech Stack Matrix with accessible hover/focus tooltips, numbered `2022 → nay` milestones, featured `"Hướng tiếp theo"` card, and `"Ngoài những dòng code"` drawer.
- `Footer.tsx` & `ZaloModal.tsx`: `"Cùng nhau sáng tạo."` display headline, one-click Email Copy button with animated `"Đã sao chép!"` toast, magnetic social links, lazy-loaded Zalo QR modal, and Back-to-Top button.

---

## 3. Git Commit Checkpoints (`feat/studio-portfolio-v2`)

1. `chore: audit data and configure modern frontend stack`
2. `feat: implement design tokens, blueprint preloader, and custom cursor`
3. `feat: add 60fps interactive multiplayer cursor flock canvas`
4. `feat: complete all portfolio sections, modals, and motion choreography`
5. `chore: responsive polish, SEO metadata, and performance hardening`
6. `docs: add comprehensive upgrade report and final verification`

---

## 4. Local Development, Build & Deployment

### Run Locally
```sh
npm install
npm run dev
```

### Type-Check & Production Build
```sh
npx tsc --noEmit
npm run build
npm run preview
```

### Deploy to GitHub Pages
Because `vite.config.ts` sets `base: './'`, the compiled `dist/` bundle works from any subpath (including `https://dinhquanhao.github.io/profileQuuanghh/`):
1. Merge `feat/studio-portfolio-v2` into `main` when ready to publish.
2. Run `npm run build` and publish the contents of `dist/` via GitHub Actions (`actions/deploy-pages`) or `gh-pages` branch.

### Deploy to Vercel
1. Connect the repository in Vercel.
2. **Framework Preset:** `Vite`
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`
