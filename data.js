// Bilingual CV Data for Nguyen Quang Minh (VI / EN)
// Easy to update: edit this file to customize any text, skills, experience, or projects.

window.CV_DATA = {
  profile: {
    name: "Nguyễn Quang Minh",
    nameEn: "Nguyen Quang Minh",
    initials: "QM",
    role: "Fullstack Developer",
    dob: "12/01/2003",
    phone: "0337242615",
    email: "quangminh122024@gmail.com",
    github: "https://github.com/liuynnim",
    githubHandle: "liuynnim",
  },

  vi: {
    meta: {
      title: "Nguyễn Quang Minh — Fullstack Developer CV",
      description: "CV trực tuyến của Nguyễn Quang Minh - Fullstack Developer (ReactJS, Next.js, ASP.NET Core, TypeScript).",
    },
    nav: {
      about: "Giới thiệu",
      skills: "Kỹ năng",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      education: "Học vấn",
      cmdHint: "Tìm nhanh",
      print: "Xuất PDF",
    },
    hero: {
      status: "Sẵn sàng kết nối & trao đổi cơ hội mới",
      greeting: "Xin chào, tôi là",
      location: "Thành phố Hà Nội, Việt Nam",
      gender: "Nam",
      dobLabel: "Ngày sinh",
      copyEmail: "Sao chép Email",
      copied: "Đã sao chép!",
      viewGithub: "Xem GitHub",
      downloadPdf: "In / Lưu PDF",
      terminalTitle: "minh@fullstack: ~/cv",
      terminalLines: [
        { cmd: "whoami", out: "Nguyễn Quang Minh — Fullstack Developer (ReactJS & ASP.NET Core)" },
        { cmd: "cat focus.txt", out: "Kiến trúc hệ thống • Clean Code • Full-lifecycle Web Apps" },
        { cmd: "echo $CAREER_GOAL", out: "Fullstack Developer -> Solution Consultant" },
      ],
    },
    stats: [
      { value: "1+", label: "Năm kinh nghiệm", sub: "ReactJS & ASP.NET" },
      { value: "5+", label: "Dự án thực tế", sub: "Enterprise, Mobile & OSS" },
      { value: "675", label: "TOEIC R&L", sub: "Đọc hiểu API Specs & Docs" },
      { value: "2.8", label: "GPA Kỹ sư CNTT", sub: "PTIT (2021 - 2026)" },
    ],
    sections: {
      about: { tag: "01", title: "Mục tiêu nghề nghiệp", subtitle: "Tư duy kỹ thuật, kiến trúc hệ thống và định hướng phát triển" },
      skills: { tag: "02", title: "Kỹ năng chuyên môn", subtitle: "Chọn nhóm kỹ năng hoặc nhấn vào công nghệ để lọc dự án liên quan" },
      experience: { tag: "03", title: "Kinh nghiệm làm việc", subtitle: "Tham gia toàn bộ vòng đời phát triển phần mềm và đảm nhận vai trò key member" },
      projects: { tag: "04", title: "Dự án nổi bật", subtitle: "Đồ án tốt nghiệp, dự án Fullstack kiến trúc sạch và công cụ cá nhân" },
      education: { tag: "05", title: "Học vấn & Ngoại ngữ", subtitle: "Nền tảng đào tạo bài bản về Công nghệ phần mềm" },
    },
    objective:
      "FullStack Developer với 1 năm kinh nghiệm xây dựng ứng dụng web bằng ReactJS và ASP.NET. Chủ động nghiên cứu kiến trúc và cơ chế hoạt động của các thư viện, framework nhằm nâng cao tư duy kỹ thuật và khả năng giải quyết vấn đề. Mục tiêu phát triển theo lộ trình Full Stack Developer, tích lũy kinh nghiệm về hệ thống và nghiệp vụ để hướng tới vai trò Solution Consultant trong tương lai.",
    skillCategories: [
      {
        id: "frontend",
        label: "Frontend",
        icon: "layout",
        items: ["ReactJS", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SCSS/SASS", "Tailwind CSS", "Ant Design", "AG Grid", "Responsive Design"],
      },
      {
        id: "state",
        label: "State & Forms",
        icon: "layers",
        items: ["Redux Toolkit", "TanStack Query", "React Hook Form", "Zod", "Context API"],
      },
      {
        id: "backend",
        label: "Backend & DB",
        icon: "server",
        items: ["ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SignalR", "MediatR", "SQL Server", "MySQL", "PostgreSQL", "Database Design (ERD)", "SQL Query Optimization"],
      },
      {
        id: "engineering",
        label: "Software Engineering",
        icon: "cpu",
        items: ["Clean Code", "Clean Architecture", "CQRS", "SOLID Principles", "Design Patterns (State, Strategy, Composite, Observer)", "Git Flow"],
      },
      {
        id: "mobile",
        label: "Mobile",
        icon: "smartphone",
        items: ["React Native", "Expo SDK 54", "Expo Router v6", "Expo Sensors", "Expo Notifications"],
      },
      {
        id: "ai",
        label: "AI Assisted Dev",
        icon: "sparkles",
        items: ["AI-assisted coding workflow", "Prompt Engineering", "Technical documentation generation", "Rule-based AI context management"],
      },
    ],
    allFilterLabel: "Tất cả",
    activeTechHint: "Đang lọc dự án sử dụng:",
    clearFilter: "Bỏ lọc",
    experience: [
      {
        company: "Javis - Dev Your Future | JAVIS CO., LTD.",
        role: "FullStack Developer",
        period: "04/2025 – Hiện nay",
        badge: "Hiện tại",
        summary:
          "Đóng vai trò là FullStack Developer, tham gia trực tiếp vào toàn bộ vòng đời dự án: từ việc phối hợp cùng BA, PM, tester để phân tích yêu cầu cho các dự án mới, đến việc chịu trách nhiệm bảo trì và nâng cấp các dự án hiện hữu. Đảm nhận vị trí review code cho các dự án từ tháng 3/2026 đến nay. Ngoài ra phụ trách khâu chuẩn hóa quy trình phát triển thông qua việc rà soát và biên soạn hệ thống tài liệu đặc tả kỹ thuật cho các hệ thống cũ.",
        highlights: [
          "Phối hợp BA, PM, Tester phân tích yêu cầu & triển khai full-lifecycle",
          "Đảm nhận vai trò Code Reviewer cho các dự án từ 03/2026",
          "Chuẩn hóa quy trình & biên soạn tài liệu đặc tả kỹ thuật cho hệ thống cũ",
        ],
        projects: [
          {
            id: "capco",
            name: "CAPCO – Hệ thống Quản lý Bảo lãnh Thuê Bất động sản",
            subtitle: "Admin & Affiliate Portal • Thị trường Nhật Bản",
            period: "09/2025 – Hiện nay",
            role: "FullStack Developer (Key Member)",
            teamSize: "10 – 15 thành viên",
            category: "fullstack",
            description:
              "Hệ thống nền tảng web kép gồm Admin Portal cho nội bộ công ty bảo lãnh và Affiliate Portal cho các đại lý/công ty quản lý bất động sản đối tác tại Nhật Bản, giúp số hóa toàn diện quy trình đăng ký thẩm định hồ sơ thuê nhà, quản lý hợp đồng bảo lãnh, yêu cầu thanh toán thế quyền và quản lý công nợ/biến phí. Giải quyết bài toán xử lý hồ sơ thủ công qua giấy tờ/FAX, tự động hóa luồng tính phí bảo lãnh phức tạp và đồng bộ trạng thái xét duyệt theo thời gian thực.",
            responsibilities: [
              "Phát triển luồng Đăng ký & Thẩm định hồ sơ đa bước.",
              "Tích hợp AG Grid cho phép đại lý import/parse danh sách phòng hàng loạt từ file Excel, chỉnh sửa trực tiếp trên bảng.",
              "Xây dựng các phân hệ nghiệp vụ cốt lõi trên cả 2 cổng Admin & Affiliate: tra cứu trạng thái thẩm định, lịch sử phản hồi, thay đổi tiền thuê, hủy hợp đồng, bảo lãnh thiết bị và tiếp nhận hồ sơ qua FAX.",
              "Thanh toán thế quyền & Chi phí: triển khai chức năng đăng ký yêu cầu thanh toán thế quyền (đăng ký lẻ & upload CSV), đính kèm chứng từ, liên kết hợp đồng và quản lý chi phí biến đổi.",
              "Phát triển hệ thống thông báo nội bộ với Rich Text Editor, quản lý tệp đính kèm, lập lịch gửi theo múi giờ Nhật Bản và phân quyền hiển thị theo đại lý/cửa hàng.",
            ],
            tech: ["ReactJS", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Ant Design", "Tailwind CSS", "SCSS/SASS", "AG Grid", "ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SQL Server"],
          },
          {
            id: "javis-cms",
            name: "Javis Homepage & Recruitment Management System",
            subtitle: "CMS & Portal • Sản phẩm nội bộ",
            period: "04/2025 – 09/2025",
            role: "FullStack Developer (Key Member)",
            teamSize: "6 thành viên",
            category: "fullstack",
            description:
              "Hệ thống cổng thông tin doanh nghiệp kết hợp nền tảng quản trị tuyển dụng và đào tạo nội bộ đa ngôn ngữ. Số hóa toàn diện quy trình tuyển dụng khép kín từ bước ứng viên ứng tuyển trên trang chủ đến sàng lọc hồ sơ, giao & chấm bài test năng lực, đặt lịch hẹn tự động và đánh giá phỏng vấn qua nhiều vòng.",
            responsibilities: [
              "Phát triển phân hệ Quản lý Ứng viên & Quy trình Phỏng vấn: giao diện tổng quan và chi tiết hồ sơ theo từng giai đoạn, đặt lịch phỏng vấn/làm bài test, tùy biến popup gửi email thông báo và gửi bài đánh giá năng lực.",
              "Xây dựng biểu mẫu đánh giá ứng viên và quản lý thông tin bổ sung theo đúng thẩm quyền từng vai trò.",
              "Xử lý logic chấm điểm câu hỏi tự luận, tự động tính toán trạng thái Đạt/Trượt dựa trên ngưỡng điểm cấu hình.",
              "Xây dựng luồng ứng tuyển trực tuyến nhiều bước dành cho ứng viên Full-time và Freelance, tối ưu UX và tỷ lệ hoàn thành hồ sơ.",
              "Chuyển đổi cơ chế định tuyến trang chi tiết công việc sang dạng thân thiện với SEO kết hợp Server-Side Rendering (SSR).",
              "Phát triển các tính năng cho phân hệ Đào tạo, Hồ sơ cá nhân, đánh dấu bài viết đã đọc; quản lý tin tuyển dụng, phòng ban, vị trí công việc và cấu hình quy trình tuyển dụng.",
              "Xây dựng hệ thống phân quyền theo vai trò (RBAC) và kiểm soát quyền truy cập dữ liệu trên cả Frontend và Backend.",
            ],
            tech: ["ReactJS", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Ant Design", "Tailwind CSS", "SCSS/SASS", "ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SQL Server"],
          },
        ],
      },
    ],
    projectFilters: [
      { id: "all", label: "Tất cả" },
      { id: "fullstack", label: "Fullstack" },
      { id: "mobile", label: "Mobile" },
      { id: "frontend", label: "Frontend" },
    ],
    projects: [
      {
        id: "healthcare-fitness",
        name: "HEALTHCARE & FITNESS",
        badge: "Đồ án tốt nghiệp",
        role: "Mobile Developer",
        period: "11/2025 – 01/2026",
        category: "mobile",
        description:
          "Ứng dụng theo dõi sức khỏe và thể hình toàn diện, tích hợp trí tuệ nhân tạo (AI) giúp người dùng quản lý dinh dưỡng (food diary), lịch nhắc uống thuốc thông minh, theo dõi bước chân/vận động hàng ngày và tư vấn sức khỏe cá nhân hóa.",
        highlights: [
          {
            title: "Kiến trúc & Điều hướng",
            detail: "Xây dựng ứng dụng theo kiến trúc Module/Feature-based, áp dụng Expo Router v6.",
          },
          {
            title: "Xử lý Sensor phần cứng (Pedometer)",
            detail: "Phát triển custom hook useStepCounter tích hợp expo-sensors đo bước chân thời gian thực. Tối ưu hiệu năng lưu trữ Offline-first với AsyncStorage và đồng bộ ngầm định kỳ về backend chống spam request.",
          },
          {
            title: "Hệ thống Lịch nhắc uống thuốc",
            detail: "Thiết kế cơ chế đặt lịch thông báo qua expo-notifications. Lưu cục bộ để quản lý cập nhật, hủy hoặc đồng bộ lại từng lịch nhắc chính xác mà không làm gián đoạn thông báo khác.",
          },
          {
            title: "API & Silent Token Refresh",
            detail: "Xây dựng lớp Network với Axios Interceptors xử lý cơ chế Silent Token Refresh, áp dụng cấu trúc hàng đợi failedQueue.",
          },
        ],
        tech: ["React Native", "Expo SDK 54", "Expo Router v6", "TanStack Query", "Expo Sensors", "Expo Notifications", "Expo Image Picker"],
      },
      {
        id: "forum-flow",
        name: "Forum-Flow",
        badge: "Fullstack Architecture",
        role: "FullStack Developer",
        period: "09/2025 – Hiện nay",
        category: "fullstack",
        description:
          "Nền tảng diễn đàn và nhắn tin thời gian thực cho phép người dùng tạo chủ đề, tham gia thảo luận và trao đổi trực tiếp trong cộng đồng. Xây dựng theo Clean Architecture kết hợp CQRS Pattern, hướng tới khả năng mở rộng, bảo trì và triển khai trong môi trường thực tế.",
        highlights: [
          {
            title: "Clean Architecture",
            detail: "Tách biệt các tầng API, Application, Domain và Infrastructure; áp dụng Dependency Inversion và Dependency Injection nhằm giảm coupling.",
          },
          {
            title: "CQRS & MediatR",
            detail: "Xây dựng luồng xử lý nghiệp vụ theo mô hình Command/Query Responsibility Segregation (CQRS), dùng MediatR điều phối request giữa API Layer và Application Layer.",
          },
          {
            title: "Real-time Communication",
            detail: "Tích hợp SignalR cho hệ thống chat thời gian thực, hỗ trợ đồng bộ tin nhắn và cập nhật trạng thái tức thời giữa nhiều client.",
          },
          {
            title: "Authentication & Persistence",
            detail: "Triển khai JWT & phân quyền theo vai trò; sử dụng EF Core với DbContext Abstraction (IApplicationDbContext) hỗ trợ Migration, truy vấn bất đồng bộ và Unit Testing.",
          },
        ],
        tech: ["ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "SignalR", "MediatR", "CQRS", "Clean Architecture", "JWT Authentication", "AutoMapper"],
      },
      {
        id: "task-tracker-extension",
        name: "Task Tracker Extension",
        badge: "Frontend Deep-Dive",
        role: "Frontend Developer",
        period: "Dự án cá nhân",
        category: "frontend",
        description:
          "Tiện ích mở rộng trên trình duyệt hỗ trợ quản lý công việc cá nhân. Dự án được xây dựng với mục tiêu nghiên cứu và thực hành các nguyên lý thiết kế phía sau những thư viện Frontend phổ biến như React Hook Form (RHF) và i18next, từ đó hiểu sâu hơn về quản lý trạng thái biểu mẫu, tối ưu hiệu năng và quốc tế hóa ứng dụng.",
        highlights: [
          {
            title: "Nghiên cứu kiến trúc thư viện",
            detail: "Thực hành các nguyên lý cốt lõi phía sau React Hook Form (quản lý form state không re-render thừa) và i18next (quốc tế hóa đa ngôn ngữ).",
          },
          {
            title: "Tối ưu hiệu năng & UX",
            detail: "Thiết kế luồng quản lý công việc gọn nhẹ, phản hồi tức thì ngay trên thanh công cụ trình duyệt.",
          },
        ],
        tech: ["ReactJS", "TypeScript", "React Hook Form", "i18next", "HTML5", "CSS3"],
      },
    ],
    education: {
      school: "Học viện Công nghệ Bưu Chính Viễn Thông - PTIT",
      period: "09/2021 – 05/2026",
      major: "Chuyên ngành: Công nghệ phần mềm",
      degree: "Bằng Kỹ sư Công nghệ thông tin — GPA: 2.8",
      englishTitle: "Tiếng Anh",
      englishItems: [
        "TOEIC 675 (Reading & Listening)",
        "Đọc hiểu tốt tài liệu kỹ thuật chuyên ngành, API Specs & tài liệu dự án",
      ],
    },
    ui: {
      teamLabel: "Quy mô nhóm",
      responsibilitiesLabel: "Trách nhiệm chính",
      highlightsLabel: "Điểm nhấn kỹ thuật",
      expand: "Xem chi tiết",
      collapse: "Thu gọn",
      noMatch: "Không có dự án nào khớp với bộ lọc hiện tại.",
      resetFilters: "Đặt lại bộ lọc",
      cmdPlaceholder: "Gõ lệnh hoặc tìm kiếm (vd: react, email, pdf, theme, en)...",
      cmdNoResults: "Không tìm thấy kết quả phù hợp.",
      footerNote: "Được thiết kế & số hóa từ CV của Nguyễn Quang Minh.",
    },
  },

  en: {
    meta: {
      title: "Nguyen Quang Minh — Fullstack Developer CV",
      description: "Interactive online resume of Nguyen Quang Minh - Fullstack Developer (ReactJS, Next.js, ASP.NET Core, TypeScript).",
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      cmdHint: "Quick jump",
      print: "Export PDF",
    },
    hero: {
      status: "Open to opportunities & technical collaboration",
      greeting: "Hi, I'm",
      location: "Hanoi, Vietnam",
      gender: "Male",
      dobLabel: "DOB",
      copyEmail: "Copy Email",
      copied: "Copied!",
      viewGithub: "GitHub Profile",
      downloadPdf: "Print / Save PDF",
      terminalTitle: "minh@fullstack: ~/cv",
      terminalLines: [
        { cmd: "whoami", out: "Nguyen Quang Minh — Fullstack Developer (ReactJS & ASP.NET Core)" },
        { cmd: "cat focus.txt", out: "System Architecture • Clean Code • Full-lifecycle Web Apps" },
        { cmd: "echo $CAREER_GOAL", out: "Fullstack Developer -> Solution Consultant" },
      ],
    },
    stats: [
      { value: "1+", label: "Year Experience", sub: "ReactJS & ASP.NET" },
      { value: "5+", label: "Shipped Projects", sub: "Enterprise, Mobile & OSS" },
      { value: "675", label: "TOEIC R&L", sub: "Technical Docs & API Specs" },
      { value: "2.8", label: "Engineering GPA", sub: "PTIT (2021 - 2026)" },
    ],
    sections: {
      about: { tag: "01", title: "Career Objective", subtitle: "Engineering mindset, system architecture, and long-term trajectory" },
      skills: { tag: "02", title: "Technical Skills", subtitle: "Filter by domain or click any technology pill to highlight related projects" },
      experience: { tag: "03", title: "Work Experience", subtitle: "Full software development lifecycle involvement as a key member" },
      projects: { tag: "04", title: "Featured Projects", subtitle: "Graduation thesis, Clean Architecture platforms, and frontend deep-dives" },
      education: { tag: "05", title: "Education & Languages", subtitle: "Formal Software Engineering foundation and professional English" },
    },
    objective:
      "FullStack Developer with 1 year of experience building web applications using ReactJS and ASP.NET. Proactively studies the underlying architecture and internals of libraries and frameworks to sharpen engineering judgment and problem-solving skills. Aiming to grow along the Full Stack Developer track while accumulating deep system and domain expertise toward a future Solution Consultant role.",
    skillCategories: [
      {
        id: "frontend",
        label: "Frontend",
        icon: "layout",
        items: ["ReactJS", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SCSS/SASS", "Tailwind CSS", "Ant Design", "AG Grid", "Responsive Design"],
      },
      {
        id: "state",
        label: "State & Forms",
        icon: "layers",
        items: ["Redux Toolkit", "TanStack Query", "React Hook Form", "Zod", "Context API"],
      },
      {
        id: "backend",
        label: "Backend & DB",
        icon: "server",
        items: ["ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SignalR", "MediatR", "SQL Server", "MySQL", "PostgreSQL", "Database Design (ERD)", "SQL Query Optimization"],
      },
      {
        id: "engineering",
        label: "Software Engineering",
        icon: "cpu",
        items: ["Clean Code", "Clean Architecture", "CQRS", "SOLID Principles", "Design Patterns (State, Strategy, Composite, Observer)", "Git Flow"],
      },
      {
        id: "mobile",
        label: "Mobile",
        icon: "smartphone",
        items: ["React Native", "Expo SDK 54", "Expo Router v6", "Expo Sensors", "Expo Notifications"],
      },
      {
        id: "ai",
        label: "AI Assisted Dev",
        icon: "sparkles",
        items: ["AI-assisted coding workflow", "Prompt Engineering", "Technical documentation generation", "Rule-based AI context management"],
      },
    ],
    allFilterLabel: "All",
    activeTechHint: "Filtering projects using:",
    clearFilter: "Clear filter",
    experience: [
      {
        company: "Javis - Dev Your Future | JAVIS CO., LTD.",
        role: "FullStack Developer",
        period: "04/2025 – Present",
        badge: "Current",
        summary:
          "Serving as a FullStack Developer involved across the entire project lifecycle: collaborating with BAs, PMs, and QA testers on requirement analysis for new initiatives while maintaining and upgrading existing systems. Appointed as Code Reviewer across projects since March 2026. Also responsible for standardizing engineering workflows by auditing and authoring technical specification documents for legacy systems.",
        highlights: [
          "Full-lifecycle delivery collaborating closely with BA, PM, and QA teams",
          "Code Reviewer across active company projects since March 2026",
          "Standardized workflows & authored technical specifications for legacy systems",
        ],
        projects: [
          {
            id: "capco",
            name: "CAPCO – Real Estate Rental Guarantee Management System",
            subtitle: "Admin & Affiliate Portal • Japan Market",
            period: "09/2025 – Present",
            role: "FullStack Developer (Key Member)",
            teamSize: "10 – 15 members",
            category: "fullstack",
            description:
              "Dual-portal web platform comprising an internal Admin Portal for the guarantee company and an Affiliate Portal for partner real estate agencies in Japan. Fully digitizes rental screening applications, guarantee contract lifecycles, subrogation payment claims, and variable fee/debt management—eliminating manual paper/FAX workflows and synchronizing real-time approval status.",
            responsibilities: [
              "Built multi-step Application Registration & Screening workflows.",
              "Integrated AG Grid enabling agencies to batch-import/parse room lists from Excel files with inline grid editing.",
              "Developed core business modules across both Admin & Affiliate portals: screening status tracking, response history, rent adjustments, contract cancellations, equipment guarantees, and FAX intake.",
              "Subrogation Claims & Billing: implemented single and CSV-upload subrogation claim registration, document attachments, contract linking, and variable fee management.",
              "Built an internal announcement system with a Rich Text Editor, file attachments, JST timezone-aware scheduling, and agency/store-level visibility permissions.",
            ],
            tech: ["ReactJS", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Ant Design", "Tailwind CSS", "SCSS/SASS", "AG Grid", "ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SQL Server"],
          },
          {
            id: "javis-cms",
            name: "Javis Homepage & Recruitment Management System",
            subtitle: "CMS & Portal • Internal Product",
            period: "04/2025 – 09/2025",
            role: "FullStack Developer (Key Member)",
            teamSize: "6 members",
            category: "fullstack",
            description:
              "Multilingual corporate portal combined with an end-to-end recruitment and internal training platform. Digitizes the complete hiring funnel from public career applications to resume screening, skill test assignment & grading, automated interview scheduling, and multi-round evaluations.",
            responsibilities: [
              "Developed Candidate Management & Interview Pipeline modules: stage-based candidate overview/detail views, interview & test scheduling, customizable email notification popups, and competency test delivery.",
              "Built role-scoped candidate evaluation forms and supplemental information management.",
              "Implemented essay-question grading logic with automatic Pass/Fail calculation based on configurable score thresholds.",
              "Designed multi-step online application flows for Full-time and Freelance candidates to optimize UX and completion rates.",
              "Refactored job detail routing to SEO-friendly URLs combined with Server-Side Rendering (SSR).",
              "Delivered features for Internal Training, user profiles, article read-tracking, plus admin modules for job postings, departments, positions, and pipeline configuration.",
              "Implemented Role-Based Access Control (RBAC) across both Frontend UI and Backend APIs.",
            ],
            tech: ["ReactJS", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Ant Design", "Tailwind CSS", "SCSS/SASS", "ASP.NET Core", "C#", "RESTful API", "Entity Framework Core", "SQL Server"],
          },
        ],
      },
    ],
    projectFilters: [
      { id: "all", label: "All" },
      { id: "fullstack", label: "Fullstack" },
      { id: "mobile", label: "Mobile" },
      { id: "frontend", label: "Frontend" },
    ],
    projects: [
      {
        id: "healthcare-fitness",
        name: "HEALTHCARE & FITNESS",
        badge: "Graduation Thesis",
        role: "Mobile Developer",
        period: "11/2025 – 01/2026",
        category: "mobile",
        description:
          "Comprehensive AI-powered health and fitness mobile app helping users track nutrition (food diary), smart medication reminders, daily steps/activity, and personalized health guidance.",
        highlights: [
          {
            title: "Architecture & Navigation",
            detail: "Structured with a scalable Module/Feature-based architecture using Expo Router v6.",
          },
          {
            title: "Hardware Sensor Handling (Pedometer)",
            detail: "Built custom useStepCounter hook integrating expo-sensors for real-time step tracking, with Offline-first AsyncStorage caching and periodic background sync to prevent request spam.",
          },
          {
            title: "Medication Reminder Engine",
            detail: "Designed local notification scheduling via expo-notifications with persisted state to accurately update, cancel, or resync individual reminders without disrupting others.",
          },
          {
            title: "API & Silent Token Refresh",
            detail: "Implemented a resilient Axios Interceptor network layer handling Silent Token Refresh with a queued failedQueue pattern.",
          },
        ],
        tech: ["React Native", "Expo SDK 54", "Expo Router v6", "TanStack Query", "Expo Sensors", "Expo Notifications", "Expo Image Picker"],
      },
      {
        id: "forum-flow",
        name: "Forum-Flow",
        badge: "Fullstack Architecture",
        role: "FullStack Developer",
        period: "09/2025 – Present",
        category: "fullstack",
        description:
          "Real-time community forum and messaging platform allowing users to create topics, discuss, and chat live. Engineered with Clean Architecture and the CQRS pattern for maintainability, testability, and production readiness.",
        highlights: [
          {
            title: "Clean Architecture",
            detail: "Separated API, Application, Domain, and Infrastructure layers applying Dependency Inversion and Dependency Injection to minimize coupling.",
          },
          {
            title: "CQRS & MediatR",
            detail: "Modeled business logic with Command/Query Responsibility Segregation (CQRS), orchestrating requests cleanly between API and Application layers via MediatR.",
          },
          {
            title: "Real-time Communication",
            detail: "Integrated SignalR for live chat, synchronizing messages and presence updates instantaneously across multiple connected clients.",
          },
          {
            title: "Authentication & Persistence",
            detail: "Secured APIs with JWT authentication and role-based authorization; abstracted EF Core via IApplicationDbContext for migrations, async queries, and unit testing.",
          },
        ],
        tech: ["ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "SignalR", "MediatR", "CQRS", "Clean Architecture", "JWT Authentication", "AutoMapper"],
      },
      {
        id: "task-tracker-extension",
        name: "Task Tracker Extension",
        badge: "Frontend Deep-Dive",
        role: "Frontend Developer",
        period: "Personal Project",
        category: "frontend",
        description:
          "Browser extension for personal task management built to deeply study and practice the design principles behind popular frontend libraries such as React Hook Form (RHF) and i18next—focusing on form state management, rendering performance, and internationalization.",
        highlights: [
          {
            title: "Library Internals Research",
            detail: "Practiced core architectural concepts behind React Hook Form (uncontrolled form performance) and i18next (modular internationalization).",
          },
          {
            title: "Lightweight UX & Performance",
            detail: "Crafted a fast, low-overhead task workflow directly accessible from the browser toolbar.",
          },
        ],
        tech: ["ReactJS", "TypeScript", "React Hook Form", "i18next", "HTML5", "CSS3"],
      },
    ],
    education: {
      school: "Posts and Telecommunications Institute of Technology (PTIT)",
      period: "09/2021 – 05/2026",
      major: "Major: Software Engineering",
      degree: "Bachelor of Engineering in Information Technology — GPA: 2.8",
      englishTitle: "English Proficiency",
      englishItems: [
        "TOEIC 675 (Reading & Listening)",
        "Proficient in reading technical documentation, API specifications, and project docs",
      ],
    },
    ui: {
      teamLabel: "Team size",
      responsibilitiesLabel: "Key Responsibilities",
      highlightsLabel: "Technical Highlights",
      expand: "Show details",
      collapse: "Collapse",
      noMatch: "No projects match the current filter.",
      resetFilters: "Reset filters",
      cmdPlaceholder: "Type a command or search (e.g. react, email, pdf, theme, vi)...",
      cmdNoResults: "No matching commands or items.",
      footerNote: "Digitized & crafted from Nguyen Quang Minh's CV.",
    },
  },
};
