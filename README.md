# Quuanghh — Studio Interactive Portfolio v2

Portfolio cá nhân của **Đinh Quang Hào**, được tái kiến trúc hoàn chỉnh với **React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, Lenis và Lucide React**, đồng thời bảo toàn toàn bộ tài nguyên tĩnh và các trang phụ trợ (`public/cv.html`, `public/admin.html`, `public/visitors.html`).

## Cài đặt và chạy phát triển

Yêu cầu Node.js (>= 18) và npm:

```sh
npm install
npm run dev
```

Kiểm tra TypeScript và build bản sản xuất:

```sh
npx tsc --noEmit
npm run build
npm run preview
```

## Cấu trúc chính

- `index.html`: SEO metadata, Open Graph, JSON-LD `Person`, Google Analytics và SVG favicon (`public/favicon.svg`).
- `src/data/portfolioData.ts`: Nguồn dữ liệu tập trung gồm thông tin cá nhân, 6 dự án thực tế (`profileQuuanghh`, `Magic-Game`, `Visitor Console`, `Web CV Pipeline`, `IT-301 CTDL & Giải thuật`, `Baitap-API`), 6 năng lực, học vấn, ma trận công nghệ và thông tin liên hệ.
- `src/components/`:
  - `BlueprintPreloader.tsx`: Hoạt ảnh khung dây CAD kỹ thuật khi tải trang (lưu cờ phiên `sessionStorage`).
  - `CustomCursor.tsx` & `Magnetic.tsx`: Con trỏ vòng tròn chính xác trên desktop và hiệu ứng nút từ tính.
  - `CursorFlockCanvas.tsx`: Đàn con trỏ multiplayer 60fps trên HiDPI `<canvas>` phản ứng chuột, cuộn trang, tự điều chỉnh mật độ theo FPS và tụ hợp tại Footer.
  - `Navbar.tsx`, `Hero.tsx`, `Projects.tsx`, `ProjectModal.tsx`, `Capabilities.tsx`, `ShowcaseMarquee.tsx`, `AboutExperience.tsx`, `Footer.tsx`, `ZaloModal.tsx`, `GenerativeProjectArt.tsx`.
- `public/cv.html`, `public/css/cv.css`, `public/js/cv.js`: CV dạng web, hỗ trợ in A4.
- `public/assets/dinh-quang-hao-cv.pdf`: CV tải xuống dạng PDF.
- `public/assets/images/`: Toàn bộ hình ảnh gốc (`avatar.jpg.png`, `portfolio-preview.png`, `zalo-qr.png.png`, ...).
- `public/admin.html`, `public/visitors.html`, `public/js/firebase-config.js`, `firestore.rules`: Bảng quản lý lượt truy cập tùy chọn bằng Firebase (mặc định tắt).

Xem chi tiết kiến trúc và hướng dẫn triển khai trong [UPGRADE_REPORT.md](./UPGRADE_REPORT.md).
