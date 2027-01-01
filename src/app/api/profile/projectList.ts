import type { ProjectData } from "@/components/Home/projects/types";

// "slug" is the page address: /projects/<slug>. Keep it unchanged once published.
export const projectList: ProjectData[] = [
  {
    slug: "svg-logo-animator",
    categories: ["website", "tools"],
    time: "2026",
    role: "Developer",
    title: "SVG Logo Animator",
    description: "A web app that generates animated SVG logos from uploaded SVG files.",
    image: "/img/portfolio/animate-svg-logo/svgmate_1.webp",
    imageList: ["/img/portfolio/animate-svg-logo/svgmate_2.webp"],
    links: [
      {
        icon: "website",
        url: "https://svgmate.muzakki.id",
        title: "SVG Logo Animator",
      },
    ],
    tags: ["React", "SVG", "Animation"],
  },
  {
    slug: "privacy-for-whatsapp-web",
    categories: ["browser-extension", "tools"],
    time: "2026",
    role: "Developer",
    title: "Privacy for WhatsApp Web (Auto Blur WA)",
    description:
      "Automatically blurs messages, media, names, and more, on WhatsApp Web until you hover. Actively maintained community fork.",
    image: "/img/portfolio/pfwa/pfwa_1.webp",
    imageList: ["/img/portfolio/pfwa/pfwa_2.webp", "/img/portfolio/pfwa/pfwa_3.webp"],
    links: [
      {
        icon: "website",
        url: "https://pfwa.muzakki.id",
        title: "Privacy Extension For WhatsApp™ Web (Classic)",
      },
      {
        icon: "website",
        url: "https://blurwa.muzakki.id",
        title: "Privacy for WhatsApp Web (Auto Blur WA)",
      },
    ],
    tags: ["Chrome Extension", "Firefox Extension", "Privacy"],
  },
  {
    slug: "the-khourt",
    categories: ["website"],
    time: "2025",
    role: "Fullstack Web Developer",
    title: "The Khourt - Booking Web App",
    description:
      "Developed the frontend of a mobile-first court booking web app based on Figma designs, translating UI/UX concepts into a production-ready interface. Collaborated with a UI/UX designer and backend developer in the company Qubic Ball to integrate backend APIs and implement core application features across the platform.",
    image: "/img/portfolio/thekhourt/web_thekhourt.webp",
    imageList: ["/img/portfolio/thekhourt/web_thekhourt_2.webp"],
    links: [
      {
        icon: "website",
        url: "https://kortova.muzakki.id",
        title: "Kortova - Demo Booking Web App",
      },
      {
        icon: "website",
        url: "https://thekhourt.com",
        title: "The Khourt - Court Booking Web App",
      },
    ],
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    slug: "ypsim",
    categories: ["website"],
    time: "2025",
    role: "Fullstack Web Developer",
    title: "Yayasan Perguruan Sultan Iskandar Muda",
    description:
      "I rebuilt the official site of Yayasan Perguruan Sultan Iskandar Muda, transforming it into a modern, responsive platform with Next.js and Tailwind CSS. I also created a custom CMS to let administrators easily manage content, announcements, and publications.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771062307/me/muzakki/portfolio/web_ypsim.webp",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "https://ypsim.com",
      },
    ],
    tags: ["Next.js", "Tailwind CSS", "CMS"],
  },
  {
    slug: "timer-countdown",
    categories: ["desktop-app", "tools"],
    time: "2024",
    role: "Fullstack Developer",
    title: "Timer Countdown",
    description:
      "A timer to be used at a presentation or a countdown to something. Using Tauri, it can be installed as a desktop app while still being available as a website.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068060/me/muzakki/portfolio/web_timer.webp",
    imageList: [],
    links: [
      {
        icon: "github",
        url: "https://github.com/aryomuzakki/tauri-timer-countdown",
      },
      {
        icon: "website",
        url: "https://timer.muzakki.id",
      },
    ],
    tags: ["Tauri", "Next.js", "React"],
  },
  {
    slug: "qr-generator-scanner",
    categories: ["website", "tools"],
    time: "2024",
    role: "Fullstack Web Developer",
    title: "QR Generator & Scanner",
    description:
      "This tool can generate QR codes with customizable colors, icons, shapes, and other settings. It can also scan a QR code with a camera or from an uploaded image.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068066/me/muzakki/portfolio/web_qrcode.webp",
    imageList: [
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068066/me/muzakki/portfolio/web_qrcode_scan.webp",
    ],
    links: [
      {
        icon: "github",
        url: "https://github.com/aryomuzakki/qr-code-generator",
      },
      {
        icon: "website",
        url: "https://qrcode.muzakki.id",
      },
    ],
    tags: ["Next.js", "QR Code"],
  },
  {
    slug: "wfd-rsa-2024",
    categories: ["website"],
    time: "2024",
    role: "Fullstack Web Developer",
    title: "WFD RSA 2024",
    description:
      "A landing page specialized for The 36th World Federation of the Deaf Regional Secretariat for Asia event in Yogyakarta. Built with HTML, Bootstrap, and mainly custom CSS.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_wfdrsa2024.webp",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "/project/wfdrsa2024/demo",
      },
    ],
    tags: ["HTML", "CSS", "Bootstrap", "Landing Page"],
  },
  {
    slug: "satya-terra-bhinneka-university",
    categories: ["website"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Satya Terra Bhinneka University",
    description:
      "This is a university website for Satya Terra Bhinneka University, one of our clients. I built this website using a premium template from Envato, updated the code to recent versions, and modified it as required. It has profile, faculty, blog/publication, and contact pages, and supports multiple languages.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_satyaterrabhinneka.webp",
    imageList: [
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068067/me/muzakki/portfolio/screencapture-satyaterrabhinneka-ac-id-2024-06-05-22_58_32.webp",
    ],
    links: [
      {
        icon: "website",
        url: "https://satyaterrabhinneka.ac.id",
      },
    ],
    tags: ["Next.js", "WordPress CMS", "Multi-language"],
  },
  {
    slug: "matakail-communication",
    categories: ["website"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Matakail Communication",
    description:
      "This is the main company website of an event organizer. I rebuilt an existing PHP website from scratch in Next.js, using a template from Envato. It has a company profile landing page, an about page, a portfolio page, and a contact form that sends the data to our Gmail and saves it to a spreadsheet.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/web_matakailcommunication.webp",
    imageList: [
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1717662684/me/muzakki/portfolio/screencapture-matakailcommunication-2024-06-05-22_59_24.webp",
    ],
    links: [
      {
        icon: "website",
        url: "https://matakailcommunication.com",
      },
    ],
    tags: ["Next.js", "Tailwind CSS", "Landing Page"],
  },
  {
    slug: "halal-center-indonesia",
    categories: ["website"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Halal Center Indonesia",
    description:
      "This is a company profile for Halal Center Indonesia, one of our clients. Features include a landing page, a blog, a contact form that fills a Google Spreadsheet, and multiple languages (Indonesian and English). The blog data is provided by WordPress.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_halalcenterindonesia.webp",
    imageList: [
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068069/me/muzakki/portfolio/screencapture-halal-center-indonesia-vercel-app-2024-06-05-22_58_57.webp",
    ],
    links: [
      {
        icon: "website",
        url: "", // halal-center-indonesia.muzakki.id has no DNS record
      },
    ],
    tags: ["Next.js", "WordPress CMS"],
  },
  {
    slug: "azisten",
    categories: ["website"],
    time: "2021",
    role: "Fullstack Web Developer",
    title: "Azisten",
    description:
      "This is a website for Azisten, a company my friends and I once tried to build to help people clean their rented homes. Features include a landing page, a price list, and an order form that connects to WhatsApp.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/web_azisten.webp",
    imageList: [
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/screencapture-web-archive-org-web-20210512035654-https-azisten-com-2024-06-08-19_35_40.webp",
    ],
    links: [
      {
        icon: "website",
        url: "https://web.archive.org/web/20210512035654/https://azisten.com/",
      },
    ],
    tags: ["HTML", "CSS", "Landing Page"],
  },
  {
    slug: "digital-registration-system",
    categories: ["website"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Digital Registration System",
    description: "An online registration system with check-in using QR tickets.",
    image: "",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "",
      },
    ],
    tags: ["QR Code", "Ticketing"],
  },
  {
    slug: "lucky-draw-spin-wheel",
    categories: ["website", "tools"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Lucky Draw - Spin Wheel",
    description: "A digital spin wheel to randomly pick a text.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_spinwheel.webp",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "",
      },
    ],
    tags: ["JavaScript", "Canvas"],
  },
  {
    slug: "lucky-draw-random-number",
    categories: ["website", "tools"],
    time: "2022",
    role: "Fullstack Web Developer",
    title: "Lucky Draw - Random Number",
    description: "Randomly picks a number with up to 3 digits.",
    image: "",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "",
      },
    ],
    tags: ["JavaScript", "Tools"],
  },
  {
    slug: "pdf-viewer",
    categories: ["website", "tools"],
    time: "2023",
    role: "Fullstack Web Developer",
    title: "PDF Viewer",
    description:
      "PDF viewer built with Next.js to read PDF files. You can see the document outline, jump to a page, zoom, download, and highlight text. Using this viewer component avoids issues caused by the IDM extension.",
    image:
      "https://res.cloudinary.com/aryomuzakki/image/upload/v1758047185/me/muzakki/portfolio/web_pdfviewer.webp",
    imageList: [],
    links: [
      {
        icon: "website",
        url: "/cv",
      },
    ],
    tags: ["Next.js", "Tools"],
  },
];

/*
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068060/me/muzakki/portfolio/web_timer.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_wfdrsa2024.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_spinwheel.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_satyaterrabhinneka.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068061/me/muzakki/portfolio/web_halalcenterindonesia.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/screencapture-web-archive-org-web-20210512035654-https-azisten-com-2024-06-08-19_35_40.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/web_matakailcommunication.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068062/me/muzakki/portfolio/web_azisten.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068063/me/muzakki/portfolio/web_pdfviewer.webphttps://res.cloudinary.com/aryomuzakki/image/upload/v1771068063/me/muzakki/portfolio/web_pdfviewer.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068066/me/muzakki/portfolio/web_qrcode.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068067/me/muzakki/portfolio/screencapture-satyaterrabhinneka-ac-id-2024-06-05-22_58_32.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068068/me/muzakki/portfolio/screencapture-matakailcommunication-2024-06-05-22_59_24.webphttps://res.cloudinary.com/aryomuzakki/image/upload/v1771068068/me/muzakki/portfolio/screencapture-matakailcommunication-2024-06-05-22_59_24.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068069/me/muzakki/portfolio/screencapture-halal-center-indonesia-vercel-app-2024-06-05-22_58_57.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771068066/me/muzakki/portfolio/web_qrcode_scan.webp
https://res.cloudinary.com/aryomuzakki/image/upload/v1771062307/me/muzakki/portfolio/web_ypsim.webp
*/
