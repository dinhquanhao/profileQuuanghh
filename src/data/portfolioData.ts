export type ProjectFilterGroup =
  | 'Tất cả'
  | 'Web & 3D'
  | 'Công cụ & Bảo mật'
  | 'Thuật toán & C/C++';

export type ProjectArtTheme =
  | 'portfolio-grid'
  | 'arcane-webgl'
  | 'privacy-shield'
  | 'cv-pipeline'
  | 'dsa-graph'
  | 'api-matrix';

export interface HeroMetric {
  id: string;
  target: number;
  padZero?: boolean;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface ArchitectureHighlight {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'Tất cả'>;
  summary: string;
  description: string;
  image?: string;
  imageAlt?: string;
  artTheme: ProjectArtTheme;
  techTags: string[];
  features: string[];
  architectureHighlights: ArchitectureHighlight[];
  links: {
    github?: string;
    demo?: string;
    cv?: string;
    admin?: string;
  };
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  status: string;
  summary: string;
  details: string[];
  subSkills: string[];
  tools: string[];
}

export interface MarqueeVisualItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  image?: string;
  artTheme: ProjectArtTheme;
}

export interface EducationNode {
  period: string;
  title: string;
  place: string;
  detail: string;
}

export interface TechMatrixItem {
  name: string;
  category: string;
  proficiency: string;
  iconKey:
    | 'cpp'
    | 'react'
    | 'typescript'
    | 'webgl'
    | 'python'
    | 'git'
    | 'linux'
    | 'firebase';
  tooltip: string;
}

export interface TimelineItem {
  index: string;
  year: string;
  title: string;
  description: string;
  focus: string;
}

export interface MusicItem {
  title: string;
  url: string;
}

export const PERSONAL_INFO = {
  fullName: 'Đinh Quang Hào',
  brand: 'quuanghh',
  availability: 'Sẵn sàng kết nối & trao đổi dự án',
  greeting: 'XIN CHÀO, MÌNH LÀ HÀO',
  tagline: 'Lập trình từ sự tò mò.',
  roleSubtitle: 'Định hướng C/C++ · Hệ thống · Phát triển Web',
  bio: 'Mình quan tâm đến C/C++, hiệu năng phần mềm và cách máy tính vận hành. Mình cũng thực hành phát triển web để biến những điều học được thành sản phẩm có thể trải nghiệm.',
  cvSummary:
    'Quan tâm đến C/C++, hiệu năng phần mềm và cách máy tính vận hành. Thực hành phát triển web thông qua portfolio cá nhân. Mong muốn kết nối, trao đổi kiến thức và cùng thực hành các dự án phù hợp.',
  location: 'Cao Bằng → TP. Hồ Chí Minh',
  hometown: 'Ngọc Khê, Trùng Khánh, Cao Bằng',
  currentCity: 'TP. Thủ Đức, TP. Hồ Chí Minh',
  avatarPath: './assets/images/avatar.jpg.png',
  avatarAlt: 'Ảnh đại diện Đinh Quang Hào',
  cvPdfPath: './assets/dinh-quang-hao-cv.pdf',
  cvHtmlPath: './cv.html',
  adminHtmlPath: './admin.html',
  zaloQrPath: './assets/images/zalo-qr.png.png',
  repoUrl: 'https://github.com/dinhquanhao/profileQuuanghh',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'projects-count',
    target: 6,
    padZero: true,
    label: 'Dự án & Kho mã nguồn',
    sublabel: 'Web, 3D WebGL, Công cụ & CTDL-GT',
  },
  {
    id: 'tech-count',
    target: 8,
    padZero: true,
    suffix: '+',
    label: 'Ngôn ngữ & Công cụ',
    sublabel: 'C, C++, TS/JS, React, Three.js, Python, Git, Linux',
  },
  {
    id: 'years-count',
    target: 4,
    padZero: true,
    suffix: '+',
    label: 'Năm rèn luyện (2022–nay)',
    sublabel: 'Từ C/C++ & phần cứng đến ứng dụng Web',
  },
];

export const PROJECT_FILTERS: ProjectFilterGroup[] = [
  'Tất cả',
  'Web & 3D',
  'Công cụ & Bảo mật',
  'Thuật toán & C/C++',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quuanghh-portfolio',
    index: '01',
    title: 'Quuanghh — Interactive Studio Portfolio',
    category: 'Web & Kinetic UI',
    filterGroup: 'Web & 3D',
    summary:
      'Portfolio cá nhân tái kiến trúc theo phong cách studio tối giản: hệ thống lưới bản vẽ CAD, điều hướng cuộn quán tính Lenis và đàn con trỏ tương tác 60fps.',
    description:
      'Website giới thiệu bản thân, trình bày dự án và cung cấp kênh liên hệ của Đinh Quang Hào. Phiên bản v2 chuyển sang kiến trúc React + TypeScript + Tailwind CSS v4 với hiệu ứng Canvas multiplayer cursor flock, spotlight tracking và modal phân tích kiến trúc cho từng dự án.',
    image: './assets/images/portfolio-preview.png',
    imageAlt: 'Ảnh chụp giao diện portfolio Đinh Quang Hào',
    artTheme: 'portfolio-grid',
    techTags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'HTML5 Canvas'],
    features: [
      'Preloader bản vẽ kỹ thuật (Blueprint CAD) với clip-path curtain reveal và ghi nhớ theo phiên.',
      'Multiplayer Cursor Flock chạy 60fps trên HiDPI Canvas với giám sát khung hình tự động.',
      'Điều hướng cuộn mượt, hỗ trợ bàn phím đầy đủ, hộp thoại QR Zalo và trang CV tải PDF.',
      'Tương thích hoàn toàn với tệp tĩnh công khai trên GitHub Pages và Vercel.',
    ],
    architectureHighlights: [
      {
        label: 'Bài toán',
        detail:
          'Nâng tầm trải nghiệm thị giác như một digital studio nhưng vẫn giữ nguyên 100% dữ liệu thực và cấu trúc tĩnh nhẹ.',
      },
      {
        label: 'Kiến trúc',
        detail:
          'Tách dữ liệu tập trung tại portfolioData.ts, phân chia chunk JS thông minh và lazy-load các modal.',
      },
      {
        label: 'Hiệu năng',
        detail:
          'Tất cả chuyển động dùng GPU transform/opacity, tự hạ mật độ hạt Canvas trên di động và tôn trọng reduced-motion.',
      },
    ],
    links: {
      github: 'https://github.com/dinhquanhao/profileQuuanghh',
      demo: '#home',
      cv: './cv.html',
    },
  },
  {
    id: 'magic-game-webgl',
    index: '02',
    title: 'Arcane VFX Studio (Magic-Game)',
    category: '3D WebGL & Shaders',
    filterGroup: 'Web & 3D',
    summary:
      'Ứng dụng đồ họa 3D thời gian thực xây dựng bằng Three.js và Vite, mô phỏng Tháp Phù Văn và hiệu ứng phép thuật đa tầng với bảng điều khiển tham số trực tiếp.',
    description:
      'Kho mã nguồn công khai Magic-Game tập trung vào việc tinh chỉnh hiệu ứng hình ảnh WebGL thời gian thực. Người dùng có thể tùy biến số tầng, số vòng tròn ma thuật, bảng màu, góc nhìn camera và tốc độ xoay của cấu trúc 3D ngay trên trình duyệt.',
    artTheme: 'arcane-webgl',
    techTags: ['Three.js', 'JavaScript', 'Vite', 'WebGL', '3D VFX'],
    features: [
      'Dựng cảnh 3D Tháp Phù Văn đa tầng với chuyển động quỹ đạo đồng bộ theo khung hình.',
      'Bảng điều khiển trực quan cho phép thay đổi số tầng, số vòng, màu sắc, góc nhìn và tốc độ.',
      'Khởi chạy nhanh trên máy phát triển cục bộ qua Vite và kịch bản START.bat.',
      'Tối ưu cấu trúc mô-đun ES để thử nghiệm và mở rộng hiệu ứng hạt/ánh sáng.',
    ],
    architectureHighlights: [
      {
        label: 'Đồ họa',
        detail:
          'Sử dụng Three.js v0.180 kết hợp vòng lặp render ổn định để giữ chuyển động mượt mà.',
      },
      {
        label: 'Tương tác',
        detail:
          'Binding trực tiếp các tham số hình học và vật liệu từ bảng điều khiển bên phải.',
      },
      {
        label: 'Triển khai',
        detail:
          'Đóng gói gọn nhẹ bằng Vite với cấu hình host mở sẵn cho môi trường mạng nội bộ.',
      },
    ],
    links: {
      github: 'https://github.com/dinhquanhao/Magic-Game',
    },
  },
  {
    id: 'privacy-visitor-console',
    index: '03',
    title: 'Privacy-First Visitor Console & Rules',
    category: 'Hệ thống & Bảo mật',
    filterGroup: 'Công cụ & Bảo mật',
    summary:
      'Hệ thống theo dõi lượt truy cập tùy chọn bảo vệ quyền riêng tư với Firestore Rules, tôn trọng Do Not Track và xác thực quyền quản trị bằng custom claim.',
    description:
      'Module tích hợp sẵn trong profileQuuanghh (admin.html, visitors.html, tracker.js, firestore.rules). Mặc định tắt hoàn toàn cho tới khi cấu hình Firebase thực tế; không thu thập IP, vị trí, user-agent hay query string, và chỉ ghi đường dẫn cùng thời gian máy chủ.',
    artTheme: 'privacy-shield',
    techTags: ['JavaScript ES Modules', 'Firebase Auth', 'Firestore Rules', 'Privacy-First'],
    features: [
      'Tôn trọng cờ navigator.doNotTrack và không phát sinh truy vấn Firestore trước khi đăng nhập.',
      'Chỉ ghi nhận đúng hai trường hợp lệ (page, serverTimestamp) được kiểm soát bởi firestore.rules.',
      'Trang quản trị admin.html yêu cầu tài khoản Email/Password có custom claim admin: true.',
      'Hiển thị tối đa 100 lượt truy cập gần nhất cùng thông báo trạng thái rõ ràng khi chưa cấu hình.',
    ],
    architectureHighlights: [
      {
        label: 'Bảo mật',
        detail:
          'Phân quyền đọc/ghi ở tầng Firestore Security Rules thay vì dựa vào việc ẩn đường dẫn URL.',
      },
      {
        label: 'Riêng tư',
        detail:
          'Loại bỏ hoàn toàn dữ liệu định danh cá nhân (không IP, không fingerprint, không referrer).',
      },
      {
        label: 'An toàn',
        detail:
          'Tách cấu hình công khai khỏi mã nguồn chính và xử lý lỗi mạng/lưu trữ êm ái.',
      },
    ],
    links: {
      admin: './admin.html',
      github: 'https://github.com/dinhquanhao/profileQuuanghh',
    },
  },
  {
    id: 'printable-cv-pipeline',
    index: '04',
    title: 'Printable Web CV & Chromium Pipeline',
    category: 'Tự động hóa & Kiểm thử',
    filterGroup: 'Công cụ & Bảo mật',
    summary:
      'Trang CV độc lập tối ưu in ấn A4 kết hợp kịch bản Python Playwright tự động xuất file PDF một trang, chụp ảnh xem trước và chạy bộ smoke test đa kích thước.',
    description:
      'Giải pháp đồng bộ nội dung hồ sơ (cv.html, cv.css, scripts/render-assets.py, tests/smoke.py) giúp giữ bản CV web và file PDF tải xuống luôn khớp nhau, đồng thời kiểm tra tự động layout từ 320px đến desktop, chế độ không JS và khả năng tải PDF.',
    artTheme: 'cv-pipeline',
    techTags: ['Python', 'Playwright', 'Print CSS', 'HTML5', 'Automated QA'],
    features: [
      'CV dạng web (cv.html) trình bày mạch lạc theo chuẩn A4, hỗ trợ nút In CV trực tiếp.',
      'Script render-assets.py dùng Chromium headless xuất PDF và ảnh preview tự động.',
      'Bộ tests/smoke.py kiểm tra overflow ở 320/390/768px, điều hướng bàn phím và mã trạng thái HTTP.',
      'Tài nguyên PDF (dinh-quang-hao-cv.pdf) phục vụ tải xuống trực tiếp không phụ thuộc dịch vụ ngoài.',
    ],
    architectureHighlights: [
      {
        label: 'Đồng bộ',
        detail:
          'Sinh tệp PDF trực tiếp từ nguồn HTML/CSS chuẩn in để tránh lệch nội dung giữa web và file tải về.',
      },
      {
        label: 'Kiểm chứng',
        detail:
          'Tự động mở HTTP server cục bộ tại cổng trống và xác minh từng tương tác qua Playwright.',
      },
      {
        label: 'Truy cập',
        detail:
          'Kiểm tra đầy đủ điều hướng bằng phím Tab/Enter/Escape và ngữ nghĩa thẻ HTML.',
      },
    ],
    links: {
      cv: './cv.html',
      demo: './assets/dinh-quang-hao-cv.pdf',
      github: 'https://github.com/dinhquanhao/profileQuuanghh',
    },
  },
  {
    id: 'it301-dsa-algorithms',
    index: '05',
    title: 'IT-301 Cấu Trúc Dữ Liệu & Giải Thuật',
    category: 'Thuật toán & CTDL',
    filterGroup: 'Thuật toán & C/C++',
    summary:
      'Hệ thống bài thực hành chuyên sâu qua 10 session: đánh giá độ phức tạp thuật toán, đệ quy, mảng động, danh sách liên kết, Stack, Queue và Deque kèm kiểm thử tự động.',
    description:
      'Kho lưu trữ học tập và rèn luyện IT-301 gồm hàng trăm bài tập phân tích và lập trình thuật toán có kiểm thử tự động bằng Python/pytest. Mỗi bài đều gắn liền với việc phân tích bài toán (PHAN_TICH.md), tối ưu độ phức tạp thời gian/không gian và đối chiếu với bộ test chuẩn.',
    artTheme: 'dsa-graph',
    techTags: ['DSA', 'Complexity Analysis', 'Recursion', 'Linked List', 'Stack & Queue', 'Pytest'],
    features: [
      '10 session có cấu trúc từ tổng quan độ phức tạp (Big-O) đến Stack/Queue/Deque.',
      'Kết hợp phân tích lý thuyết trước khi cài đặt mã nguồn và đối chiếu test tự động.',
      'Thực hành xây dựng cấu trúc dữ liệu tuyến tính và ứng dụng CLI theo chuẩn đầu vào/ra.',
      'Rèn luyện tư duy kiểm soát bộ nhớ và tối ưu chi phí thực thi từng thao tác.',
    ],
    architectureHighlights: [
      {
        label: 'Phương pháp',
        detail:
          'Phân tích độ phức tạp và trường hợp biên trước khi viết mã cài đặt thuật toán.',
      },
      {
        label: 'Kiểm thử',
        detail:
          'Đối chiếu chặt chẽ với các bộ test tự động (kiem_tra.py và pytest) cho từng bài toán.',
      },
      {
        label: 'Nền tảng',
        detail:
          'Củng cố tư duy cấu trúc dữ liệu phục vụ trực tiếp cho lập trình C/C++ hiệu năng cao.',
      },
    ],
    links: {
      github: 'https://github.com/dinhquanhao/-IT301A-KS25-Cau-truc-giai-thuat',
    },
  },
  {
    id: 'python-api-practice',
    index: '06',
    title: 'Python & API Integration Practice',
    category: 'Backend & Scripting',
    filterGroup: 'Thuật toán & C/C++',
    summary:
      'Chuỗi bài thực hành Python qua nhiều phiên làm việc (ss1–ss9) tập trung vào xử lý dữ liệu cấu trúc JSON, tương tác REST API và tự động hóa tác vụ dòng lệnh.',
    description:
      'Kho mã nguồn Baitap-API ghi lại quá trình thực hành lập trình Python và làm việc với giao diện lập trình ứng dụng (API). Dự án giúp mở rộng khả năng kết nối dữ liệu từ dịch vụ bên ngoài và xây dựng công cụ hỗ trợ phát triển phần mềm.',
    artTheme: 'api-matrix',
    techTags: ['Python', 'REST API', 'JSON', 'CLI Tooling', 'Git'],
    features: [
      'Tổ chức bài tập theo lộ trình từng buổi (ss1 đến ss9) rõ ràng, dễ theo dõi.',
      'Thực hành gửi yêu cầu HTTP, phân tích phản hồi JSON và xử lý ngoại lệ.',
      'Ứng dụng Python cho cả thao tác API lẫn tự động hóa kịch bản trong phát triển.',
      'Quản lý phiên bản mạch lạc trên GitHub với cấu trúc thư mục gọn gàng.',
    ],
    architectureHighlights: [
      {
        label: 'Tư duy dữ liệu',
        detail:
          'Chuẩn hóa cấu trúc đầu vào/ra JSON và kiểm tra dữ liệu trả về từ dịch vụ web.',
      },
      {
        label: 'Tự động hóa',
        detail:
          'Rèn luyện viết script ngắn gọn, tái sử dụng được cho các tác vụ thực tế.',
      },
      {
        label: 'Mở rộng',
        detail:
          'Làm nền tảng kết nối giữa ứng dụng frontend và các dịch vụ backend/Firebase.',
      },
    ],
    links: {
      github: 'https://github.com/dinhquanhao/Baitap-API',
    },
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cpp-algorithms',
    index: '01',
    title: 'C/C++ & Thuật toán',
    status: 'Đang học và rèn luyện',
    summary:
      'Cấu trúc dữ liệu, thuật toán, quản lý bộ nhớ và cách lựa chọn giải pháp phù hợp với từng bài toán.',
    details: [
      'Rèn luyện tư duy giải thuật qua bài tập IT-301 (độ phức tạp, đệ quy, danh sách liên kết, ngăn xếp/hàng đợi).',
      'Tìm hiểu cách bộ nhớ vận hành ở tầng thấp để viết mã gọn và kiểm soát tài nguyên tốt hơn.',
    ],
    subSkills: ['Big-O & Complexity', 'Quản lý bộ nhớ', 'Cấu trúc tuyến tính'],
    tools: ['C', 'C++', 'STL', 'Pytest / CLI'],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Phát triển Giao diện & Web 3D',
    status: 'Đã thực hành',
    summary:
      'Thực hành HTML5, CSS3, JavaScript/TypeScript, React và Three.js để tạo ra sản phẩm web có trải nghiệm trực quan.',
    details: [
      'Xây dựng giao diện responsive đa màn hình từ 375px đến 1920px với animation chạy mượt 60fps.',
      'Thử nghiệm đồ họa WebGL thời gian thực (Magic-Game) và tương tác Canvas đa đối tượng.',
    ],
    subSkills: ['Responsive Layout', 'Framer Motion', 'Three.js / WebGL'],
    tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'pc-hardware',
    index: '03',
    title: 'Máy tính & PC Building',
    status: 'Hướng quan tâm',
    summary:
      'Tìm hiểu phần cứng máy tính, lựa chọn cấu hình cân đối và cách phần cứng tác động trực tiếp đến trải nghiệm sử dụng.',
    details: [
      'Khám phá mối liên hệ giữa CPU, RAM, lưu trữ và băng thông với tốc độ xử lý phần mềm.',
      'Xây dựng và tinh chỉnh cấu hình PC phù hợp cho học tập, biên dịch mã nguồn và chạy tác vụ nặng.',
    ],
    subSkills: ['Lựa chọn linh kiện', 'Cân bằng hiệu năng', 'Nhiệt độ & Ổn định'],
    tools: ['PC Hardware', 'Windows 11', 'System Diagnostics'],
  },
  {
    id: 'systems-performance',
    index: '04',
    title: 'Hệ thống & Đo đạc Hiệu năng',
    status: 'Hướng quan tâm',
    summary:
      'Quan tâm đến Windows/Linux, cấu hình game server, quản lý tài nguyên và nguyên tắc đo đạc trước khi kết luận.',
    details: [
      'Tìm hiểu cấu hình máy chủ trò chơi, phân bổ tài nguyên CPU/RAM và các yếu tố ảnh hưởng đến độ trễ.',
      'Hướng tới cách tiếp cận dựa trên số liệu đo thực nghiệm thay vì cảm tính khi tối ưu.',
    ],
    subSkills: ['Game Server Config', 'Resource Profiling', 'Latency Awareness'],
    tools: ['Windows / Linux', 'CLI', 'FPS & Frame Telemetry'],
  },
  {
    id: 'web-accessibility',
    index: '05',
    title: 'Trải nghiệm Truy cập & Chuẩn Web',
    status: 'Đã thực hành',
    summary:
      'Chú trọng semantic HTML, điều hướng bằng bàn phím, dữ liệu cấu trúc JSON-LD, chế độ in ấn CV và hỗ trợ giảm chuyển động.',
    details: [
      'Hỗ trợ skip-link, focus-visible rõ ràng, đóng hộp thoại bằng phím Escape và nhãn ARIA đầy đủ.',
      'Tích hợp CSS in ấn cho CV web (cv.html) và xuất PDF một trang sắc nét.',
    ],
    subSkills: ['Semantic HTML5', 'Keyboard Navigation', 'Print-Ready CSS'],
    tools: ['ARIA', 'JSON-LD', 'OpenGraph', 'A11y Standards'],
  },
  {
    id: 'tooling-automation',
    index: '06',
    title: 'Quản lý Mã nguồn & Tự động hóa',
    status: 'Đã thực hành',
    summary:
      'Sử dụng Git/GitHub, VS Code, script Python Playwright tạo tài nguyên tự động và cấu hình Firebase Rules bảo vệ dữ liệu.',
    details: [
      'Tự động hóa render ảnh xem trước và CV PDF từ HTML bằng trình duyệt Chromium thực.',
      'Tách biệt cấu hình công khai và bảo vệ quyền truy cập bảng điều khiển bằng Firestore Rules.',
    ],
    subSkills: ['Version Control', 'Automated Testing', 'Security Rules'],
    tools: ['Git / GitHub', 'Python', 'Playwright', 'Firebase'],
  },
];

export const MARQUEE_VISUAL_ITEMS: MarqueeVisualItem[] = [
  {
    id: 'mv-portfolio',
    code: '01 / STUDIO UI',
    title: 'Quuanghh Portfolio v2',
    subtitle: 'React 19 · TypeScript · Canvas Flock',
    image: './assets/images/portfolio-preview.png',
    artTheme: 'portfolio-grid',
  },
  {
    id: 'mv-arcane',
    code: '02 / 3D WEBGL',
    title: 'Arcane VFX Studio',
    subtitle: 'Three.js · Vite · Interactive Runes',
    artTheme: 'arcane-webgl',
  },
  {
    id: 'mv-privacy',
    code: '03 / SECURITY',
    title: 'Privacy-First Visitor Console',
    subtitle: 'Firestore Rules · Do Not Track',
    artTheme: 'privacy-shield',
  },
  {
    id: 'mv-cv',
    code: '04 / AUTOMATION',
    title: 'Web CV & Chromium Pipeline',
    subtitle: 'Print CSS · Playwright PDF · Smoke QA',
    artTheme: 'cv-pipeline',
  },
  {
    id: 'mv-dsa',
    code: '05 / ALGORITHMS',
    title: 'IT-301 Cấu Trúc & Giải Thuật',
    subtitle: '10 Sessions · Big-O · Pytest Suite',
    artTheme: 'dsa-graph',
  },
];

export const MARQUEE_TECH_ITEMS = [
  'C / C++',
  'DATA STRUCTURES',
  'TYPESCRIPT',
  'REACT 19',
  'TAILWIND CSS',
  'FRAMER MOTION',
  'THREE.JS / WEBGL',
  'PYTHON & PLAYWRIGHT',
  'FIREBASE & RULES',
  'WINDOWS / LINUX',
  'PC BUILDING',
  'GIT & GITHUB',
];

export const EDUCATION_TIMELINE: EducationNode[] = [
  {
    period: 'Quê quán → Hiện tại',
    title: 'Cao Bằng → TP. Hồ Chí Minh',
    place: 'Ngọc Khê, Trùng Khánh, Cao Bằng · TP. Thủ Đức, TP. HCM',
    detail:
      'Học tập và rèn luyện kỹ năng công nghệ thông tin tại TP. Hồ Chí Minh, kết hợp nền tảng thuật toán với thực hành sản phẩm.',
  },
  {
    period: 'Chuyên môn cốt lõi',
    title: 'Cấu trúc dữ liệu, Giải thuật & Hệ thống (IT-301 / IT-202 / IT-206)',
    place: 'Định hướng Kỹ sư phần mềm & Tối ưu hiệu năng',
    detail:
      'Hoàn thành chuỗi bài thực hành từ độ phức tạp thuật toán, đệ quy, danh sách liên kết, Stack/Queue đến phân tích dữ liệu và API.',
  },
  {
    period: 'Thực hành liên tục',
    title: 'Từ dòng lệnh C/C++ đến Web & 3D WebGL',
    place: 'GitHub / dinhquanhao',
    detail:
      'Biến kiến thức lý thuyết thành các kho mã nguồn công khai có kiểm thử tự động, tài liệu rõ ràng và giao diện trải nghiệm trực tiếp.',
  },
];

export const TECH_MATRIX: TechMatrixItem[] = [
  {
    name: 'C / C++',
    category: 'Systems Core',
    proficiency: 'Trọng tâm',
    iconKey: 'cpp',
    tooltip: 'Ngôn ngữ nền tảng từ 2022: cấu trúc dữ liệu, giải thuật và quản lý bộ nhớ.',
  },
  {
    name: 'React 19',
    category: 'Frontend UI',
    proficiency: 'Thực hành',
    iconKey: 'react',
    tooltip: 'Kiến trúc component mô-đun hóa, hooks hiệu năng cao và Framer Motion.',
  },
  {
    name: 'TypeScript',
    category: 'Typed Web',
    proficiency: 'Thực hành',
    iconKey: 'typescript',
    tooltip: 'Kiểm soát kiểu dữ liệu chặt chẽ cho cấu trúc portfolio và trạng thái UI.',
  },
  {
    name: 'Three.js',
    category: '3D WebGL',
    proficiency: 'Dự án 3D',
    iconKey: 'webgl',
    tooltip: 'Xây dựng Tháp Phù Văn và hiệu ứng phép thuật đa tầng trong Magic-Game.',
  },
  {
    name: 'Python',
    category: 'Scripting & QA',
    proficiency: 'Thực hành',
    iconKey: 'python',
    tooltip: 'Tự động hóa Playwright xuất PDF/smoke test và bài tập REST API.',
  },
  {
    name: 'Git & GitHub',
    category: 'Workflow',
    proficiency: 'Hàng ngày',
    iconKey: 'git',
    tooltip: 'Quản lý nhánh, lịch sử commit sạch và xuất bản mã nguồn công khai.',
  },
  {
    name: 'Linux / Win',
    category: 'OS & Hardware',
    proficiency: 'Hệ thống',
    iconKey: 'linux',
    tooltip: 'Tinh chỉnh môi trường phát triển, PC building và tối ưu tài nguyên server.',
  },
  {
    name: 'Firebase',
    category: 'Auth & Rules',
    proficiency: 'Bảo mật',
    iconKey: 'firebase',
    tooltip: 'Tích hợp Auth + Firestore Security Rules cho trang quản trị visitor.',
  },
];

export const JOURNEY_TIMELINE: TimelineItem[] = [
  {
    index: '01',
    year: '2022',
    title: 'Bắt đầu với C/C++',
    description:
      'Tiếp cận lập trình và cấu trúc dữ liệu cơ bản, hình thành sự quan tâm đến thuật toán và hiệu suất.',
    focus: 'Nền tảng tư duy lập trình',
  },
  {
    index: '02',
    year: '2023',
    title: 'Tìm hiểu phần cứng',
    description:
      'Khám phá PC building, cấu hình máy tính và cách phần cứng ảnh hưởng đến trải nghiệm sử dụng.',
    focus: 'Phần cứng & Cân bằng cấu hình',
  },
  {
    index: '03',
    year: '2024',
    title: 'Quan tâm đến hệ thống',
    description:
      'Tìm hiểu cấu hình game server, quản lý tài nguyên và các yếu tố ảnh hưởng đến độ trễ.',
    focus: 'Tài nguyên & Vận hành hệ thống',
  },
  {
    index: '04',
    year: '2025 → nay',
    title: 'Thực hành qua sản phẩm web & 3D',
    description:
      'Xây dựng portfolio cá nhân, thử nghiệm đồ họa WebGL (Magic-Game) và tiếp tục rèn luyện C/C++ cùng cấu trúc giải thuật.',
    focus: 'Từ mã nguồn đến trải nghiệm',
  },
];

export const NEXT_DIRECTION = {
  eyebrow: 'HƯỚNG TIẾP THEO',
  title: 'Làm rõ điều mình học bằng sản phẩm.',
  description:
    'Tập trung vào bài thực hành nhỏ, ghi lại cách giải quyết và đo kết quả khi cần đánh giá hiệu năng.',
};

export const PERSONAL_NOTES = {
  title: 'Ngoài những dòng code',
  description:
    'Mình thích nghe Lofi, Chill và Ballad khi làm việc hoặc thư giãn; cũng quan tâm đến phim kinh dị và tâm lý.',
  musicList: [
    {
      title: 'Không buông',
      url: 'https://www.youtube.com/results?search_query=Kh%C3%B4ng%20bu%C3%B4ng',
    },
    {
      title: 'Ngày này năm ấy',
      url: 'https://www.youtube.com/results?search_query=Ng%C3%A0y%20n%C3%A0y%20n%C4%83m%20%E1%BA%A5y',
    },
    {
      title: 'Ngày tháng sau này',
      url: 'https://www.youtube.com/results?search_query=Ng%C3%A0y%20th%C3%A1ng%20sau%20n%C3%A0y',
    },
    {
      title: 'Như anh đã thấy em',
      url: 'https://www.youtube.com/results?search_query=Nh%C6%B0%20anh%20%C4%91%C3%A3%20th%E1%BA%A5y%20em',
    },
    {
      title: 'Ngày em đẹp nhất',
      url: 'https://www.youtube.com/results?search_query=Ng%C3%A0y%20em%20%C4%91%E1%BA%B9p%20nh%E1%BA%A5t',
    },
  ] as MusicItem[],
};

export const CONTACT_INFO = {
  headline: 'Cùng nhau sáng tạo.',
  subheadline: 'Trao đổi một ý tưởng hoặc dự án mới?',
  description:
    'Mình luôn cởi mở kết nối để trao đổi kiến thức, học hỏi về C/C++, hệ thống và cùng thực hành những sản phẩm web chỉn chu.',
  email: 'fshi0206@gmail.com',
  phoneDisplay: '0363 044 482',
  phoneHref: 'tel:0363044482',
  githubUrl: 'https://github.com/dinhquanhao',
  githubLabel: 'github.com/dinhquanhao',
  zaloUrl: 'https://zalo.me/0363044482',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/dinhquanhao',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/1Ctb9f6psq/',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/quuanghafo',
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@hafo10032007',
    },
    {
      name: 'Zalo',
      url: 'https://zalo.me/0363044482',
    },
  ],
};
