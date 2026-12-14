export type ProjectStatus = "completed" | "in-progress" | "archived";

export type ProjectPlatform = "web" | "mobile" | "backend";

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  domain: string;
  role: string;
  context: string;
  challenge: string;
  contribution: string;
  outcomes: string[];
  technologies: string[];
  highlights: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  status: ProjectStatus;
  platform: ProjectPlatform;
  showcaseImages: Array<{
    src: string;
    alt: string;
  }>;
  order: number;
  /** Kept in source data, omitted from the site until it should be published. */
  hidden?: boolean;
};

const projectCatalog: Project[] = [
  {
    id: "live-sport-website",
    slug: "live-sport-website",
    title: "Live Sports Website",
    shortDescription:
      "A live sports website providing real-time match scores and updates under peak traffic.",
    overview:
      "Developed a live sports website providing real-time match scores and updates. Focused on building responsive, high-performance front-end components and optimizing live data rendering to ensure a smooth experience during peak traffic.",
    domain: "Sports / Live Data",
    role: "Frontend Engineer - live interface delivery and performance under realtime load",
    context:
      "A sports audience product that needed reliable live scores and updates when traffic and refresh volume spike.",
    challenge:
      "Keep live score rendering responsive and stable while handling realtime updates at peak load.",
    contribution:
      "Built responsive, high-performance frontend components and optimized live data rendering for realtime match updates.",
    outcomes: [
      "Delivered a live sports experience with realtime match scores and updates.",
      "Improved perceived responsiveness during peak traffic through frontend rendering optimizations.",
      "Established reusable interface patterns suited to high-frequency live data surfaces.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WebSockets"],
    highlights: [
      "Built real-time match score and update surfaces for live sports viewing.",
      "Optimized live data rendering for smoother peak-traffic experiences.",
      "Shipped responsive, high-performance frontend components for sports audiences.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/live-sport-website/01-cover.webp",
        alt: "Live Sports Website showcase screenshot 1",
      },
    ],
    order: 4,
  },
  {
    id: "short-video-streaming-platform",
    slug: "short-video-streaming-platform",
    title: "Short Video Streaming Platform",
    shortDescription:
      "A TikTok-like short-video web platform with vertical playback, engagement, and infinite feed flows.",
    overview:
      "A modern short-video streaming platform built to replicate the experience of TikTok, featuring seamless vertical video playback, interactive engagement, and dynamic feed algorithms. The platform is designed with a focus on speed, scalability, and user experience, enabling creators to upload and share short videos while viewers can scroll infinitely, like, comment, and follow in real-time.",
    domain: "Media / Social Video",
    role: "Frontend Engineer - short-video playback and engagement interface delivery",
    context:
      "A consumer streaming product that needed TikTok-like browsing, creator publishing, and interactive engagement on the web.",
    challenge:
      "Deliver fluid vertical video playback and infinite-feed interaction without sacrificing speed or clarity.",
    contribution:
      "Built the streaming frontend around vertical playback, infinite scroll feeds, and realtime engagement surfaces.",
    outcomes: [
      "Shipped a short-video web experience with seamless vertical playback.",
      "Enabled interactive engagement flows for like, comment, and follow interactions.",
      "Structured frontend patterns for scalable feed and creator content surfaces.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Zustand",
    ],
    highlights: [
      "Built a TikTok-like short-video streaming experience for the web.",
      "Focused on speed, scalability, and infinite-feed user experience.",
      "Supported creator publishing alongside realtime viewer engagement.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/short-video-streaming-platform/01-cover.webp",
        alt: "Short Video Streaming Platform showcase screenshot 1",
      },
    ],
    order: 10,
  },
  {
    id: "digica-academy-lms",
    slug: "digica-academy-lms",
    title: "Digica Academy LMS",
    shortDescription:
      "A Learning Management System frontend for Digica Academy's online learning programs.",
    overview:
      "Built the frontend of a Learning Management System for Digica Academy. Focused on reusable and modular UI components, client-side data handling with mock data and local storage, and responsive interfaces designed to enhance the learning experience.",
    domain: "EdTech / Learning Platform",
    role: "Frontend Engineer - ownership of LMS UI architecture and feature delivery",
    context:
      "An online learning platform that needed a maintainable frontend foundation for course discovery, progress, and day-to-day learning flows.",
    challenge:
      "Ship a modular LMS interface that could grow with new learning features without becoming fragile or inconsistent.",
    contribution:
      "Designed and implemented a reusable UI system, client-side data handling patterns, and responsive learning interfaces for Digica Academy.",
    outcomes: [
      "Established a modular component foundation for scalable LMS feature development.",
      "Delivered responsive learning interfaces that keep course content easy to navigate across devices.",
      "Introduced client-side data patterns that support local persistence and iterative frontend delivery.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
    ],
    highlights: [
      "Developed the frontend of a Learning Management System for an online learning platform.",
      "Built reusable and modular UI components to support scalable feature development.",
      "Implemented client-side data handling using mock data and local storage.",
      "Designed responsive and user-friendly interfaces to enhance the learning experience.",
    ],
    githubUrl: "https://github.com/jordyandreas/digica-academy-lms",
    liveUrl: "https://digica-academy-lms.vercel.app",
    status: "completed",
    platform: "web",
    hidden: true,
    showcaseImages: [
      {
        src: "/projects/digica-academy-lms/01-cover.webp",
        alt: "Digica Academy LMS showcase screenshot 1",
      },
      {
        src: "/projects/digica-academy-lms/02-showcase.webp",
        alt: "Digica Academy LMS showcase screenshot 2",
      },
      {
        src: "/projects/digica-academy-lms/03-showcase.webp",
        alt: "Digica Academy LMS showcase screenshot 3",
      },
      {
        src: "/projects/digica-academy-lms/04-showcase.webp",
        alt: "Digica Academy LMS showcase screenshot 4",
      },
      {
        src: "/projects/digica-academy-lms/05-showcase.webp",
        alt: "Digica Academy LMS showcase screenshot 5",
      },
    ],
    order: 6,
  },
  {
    id: "digica-academy",
    slug: "digica-academy",
    title: "Digica Academy",
    shortDescription:
      "A landing page for Digica Academy's live and upcoming data bootcamps, with instructor profiles and articles.",
    overview:
      "Built the public landing page for Digica Academy, where learners browse live and upcoming bootcamps in SQL, data analytics, and data science. The page covers how a cohort works, curriculum tracks, practitioner instructors, alumni stories, and short articles before someone registers.",
    domain: "EdTech / Bootcamp",
    role: "Frontend Engineer - Digica Academy landing page",
    context:
      "Digica Academy needed a public site for prospective learners to compare ongoing and upcoming bootcamps, meet instructors, and read practical articles.",
    challenge:
      "Present several bootcamp tracks, cohort schedules, and supporting stories on one page while keeping registration easy to find.",
    contribution:
      "Built the landing sections for programs, curriculum, instructors, alumni, and the academy journal, with clear paths to register.",
    outcomes: [
      "Gave learners one page to compare upcoming and live cohorts, including dates, session counts, and pricing.",
      "Placed practitioner instructors and alumni career stories next to the curriculum.",
      "Added an articles section for short reads on SQL, analytics, data science, and career prep.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    highlights: [
      "Built a landing page for Digica Academy's live and upcoming data and tech bootcamps.",
      "Showcased cohort cards for SQL, data analytics, and data science programs, with schedule and registration.",
      "Presented curriculum tracks, a four-step learning flow, and practitioner instructor profiles.",
      "Included alumni stories and an articles journal for prospective learners.",
    ],
    githubUrl: "https://github.com/jordyandreas/digica-academy-lms",
    liveUrl: "https://www.digica-academy.web.id",
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/digica-academy-lms/01-cover.webp",
        alt: "Digica Academy hero inviting learners to study data and tech with industry practitioners",
      },
      {
        src: "/projects/digica-academy-lms/02-showcase.webp",
        alt: "About Digica Academy with alumni hiring logos and program stats",
      },
      {
        src: "/projects/digica-academy-lms/03-showcase.webp",
        alt: "Upcoming bootcamp cards with cohort dates, session counts, pricing, and registration",
      },
      {
        src: "/projects/digica-academy-lms/04-showcase.webp",
        alt: "How the bootcamp works, from picking a program to finishing with portfolio proof",
      },
      {
        src: "/projects/digica-academy-lms/05-showcase.webp",
        alt: "Data Science Bootcamp curriculum grouped into foundations, analysis, machine learning, and capstone",
      },
      {
        src: "/projects/digica-academy-lms/06-showcase.webp",
        alt: "Learning approach covering projects, mentor feedback, and an industry-driven curriculum",
      },
      {
        src: "/projects/digica-academy-lms/07-showcase.webp",
        alt: "Digica Academy instructor profiles from data roles at companies such as Gojek, DANA, and Grab",
      },
      {
        src: "/projects/digica-academy-lms/08-showcase.webp",
        alt: "Alumni stories of bootcamp graduates who moved into data roles",
      },
      {
        src: "/projects/digica-academy-lms/09-showcase.webp",
        alt: "Academy journal articles on career prep, data science, and analytics",
      },
      {
        src: "/projects/digica-academy-lms/10-showcase.webp",
        alt: "Closing call to action to view programs or chat on WhatsApp, with the site footer",
      },
    ],
    order: 6,
  },
  {
    id: "ulaman-bali-hotel-website",
    slug: "ulaman-bali-hotel-website",
    title: "Ulaman Bali Hotel Website",
    shortDescription:
      "A modern, responsive hotel landing page inspired by Ulaman Eco Resort.",
    overview:
      "Developed a modern, responsive landing page inspired by Ulaman Eco Resort. Focused on elegant UI, smooth animations, and optimized performance through reusable components and clean architecture.",
    domain: "Hospitality / Marketing Site",
    role: "Frontend Engineer - end-to-end landing page implementation",
    context:
      "A hospitality brand experience that needed a premium, responsive landing page with polished motion and clean architecture.",
    challenge:
      "Balance elegant visual presentation with performant, reusable frontend patterns.",
    contribution:
      "Built the landing page UI, animation layer, and component structure with a focus on clarity and maintainability.",
    outcomes: [
      "Delivered a premium, responsive hospitality landing experience.",
      "Combined polished motion with reusable components and clean architecture.",
      "Kept the frontend structured for continued iteration without sacrificing performance.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Developed a modern, responsive landing page inspired by Ulaman Eco Resort.",
      "Focused on elegant UI and smooth animations to deliver a premium feel.",
      "Optimized performance through reusable components and clean architecture.",
    ],
    githubUrl: "https://github.com/jordyandreas/ulaman-website-project",
    liveUrl: "https://ulaman-bali-hotel.vercel.app",
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/ulaman-bali-hotel-website/01-cover.webp",
        alt: "Ulaman Bali Hotel Website showcase screenshot 1",
      },
      {
        src: "/projects/ulaman-bali-hotel-website/02-showcase.webp",
        alt: "Ulaman Bali Hotel Website showcase screenshot 2",
      },
      {
        src: "/projects/ulaman-bali-hotel-website/03-showcase.webp",
        alt: "Ulaman Bali Hotel Website showcase screenshot 3",
      },
    ],
    order: 9,
  },
  {
    id: "digica-finance-dashboard",
    slug: "digica-finance-dashboard",
    title: "Digica Finance Dashboard",
    shortDescription:
      "A production finance dashboard with search, sorting, and data workflows built for maintainable day-to-day ops.",
    overview:
      "Built a production finance dashboard with search, sorting, and data handling features. Focused on clean UI and modular component design for long-term maintainability in live use.",
    domain: "FinTech / Dashboard",
    role: "Frontend Engineer - production dashboard delivery and data interaction patterns",
    context:
      "A finance-facing product that needed clear data interaction patterns and a maintainable UI for real operational use.",
    challenge:
      "Ship reliable search, sorting, and data handling without sacrificing modular design or production readiness.",
    contribution:
      "Implemented the dashboard interface and modular component patterns for data-driven finance workflows in production.",
    outcomes: [
      "Delivered a production finance dashboard with search and sorting flows.",
      "Established modular UI patterns suited to ongoing product iteration.",
      "Kept data-handling interactions clear and maintainable for live operational use.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "TanStack Query",
      "Zustand",
      "Radix UI",
    ],
    highlights: [
      "Built a production finance dashboard with search, sorting, and data handling features.",
      "Focused on clean UI and modular component design for maintainability.",
      "Used Supabase as the backend with TanStack Query and Zustand for client state.",
    ],
    githubUrl: "https://github.com/jordyandreas/digica-finance-dashboard",
    liveUrl: null,
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/digica-finance-dashboard/01-cover.webp",
        alt: "Digica Finance Dashboard showcase screenshot 1",
      },
    ],
    order: 5,
  },
  {
    id: "video-call-dashboard-suite",
    slug: "video-call-dashboard-suite",
    title: "Video Call Dashboard Suite",
    shortDescription:
      "Modular Turborepo dashboard suite with shared UI and auth across Admin, Agency, and Referral apps.",
    overview:
      "Established a modular frontend architecture for a video-call platform's internal tools - Admin (ops & transactions), Agency (talent & income), and Referral (campaigns & withdrawals) - delivered as a Turborepo monorepo with shared UI, auth, and data-fetching foundations.",
    domain: "Media / Internal Tools",
    role: "Frontend Engineer - modular monorepo architecture and shared UI/auth delivery",
    context:
      "A video-call platform needed separate internal surfaces for ops, agency talent management, and referral campaigns without duplicating UI systems or authentication.",
    challenge:
      "Keep three domain dashboards independently shippable while sharing one design system, auth layer, and maintainable frontend architecture.",
    contribution:
      "Designed and implemented the Turborepo/pnpm monorepo structure, shared UI and auth packages, and the Admin, Agency, and Referral dashboard apps on top of that foundation.",
    outcomes: [
      "Established modular frontend architecture across Admin, Agency, and Referral dashboards.",
      "Shared UI and auth foundations reduced duplication and kept product delivery consistent.",
      "Structured the suite as a Turborepo monorepo for scalable, multi-app frontend delivery.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Turborepo",
      "MUI",
      "Tailwind CSS",
      "TanStack Query",
      "NextAuth",
      "React Hook Form",
      "Zod",
    ],
    highlights: [
      "Established modular frontend architecture with a Turborepo setup.",
      "Shared UI and auth across Admin, Agency, and Referral dashboards.",
      "Used TanStack Query, NextAuth, and React Hook Form/Zod for data and forms.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/video-call-dashboard-suite/01-cover.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 1",
      },
      {
        src: "/projects/video-call-dashboard-suite/02-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 2",
      },
      {
        src: "/projects/video-call-dashboard-suite/03-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 3",
      },
      {
        src: "/projects/video-call-dashboard-suite/04-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 4",
      },
      {
        src: "/projects/video-call-dashboard-suite/05-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 5",
      },
      {
        src: "/projects/video-call-dashboard-suite/06-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 6",
      },
      {
        src: "/projects/video-call-dashboard-suite/07-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 7",
      },
      {
        src: "/projects/video-call-dashboard-suite/08-showcase.webp",
        alt: "Video Call Dashboard Suite showcase screenshot 8",
      },
    ],
    order: 2,
  },
  {
    id: "1on1-video-call-website",
    slug: "1on1-video-call-website",
    title: "1-on-1 Video Call Website",
    shortDescription:
      "Browser-based talent platform with multi-step KYC onboarding, real-time video calls, chat, earnings management, and withdrawals.",
    overview:
      "Browser-based talent platform with multi-step KYC onboarding, real-time video calls, chat, earnings management, and withdrawals. Built on a Next.js BFF architecture with Agora and Firebase for realtime communication.",
    domain: "Media / Talent Platform",
    role: "Frontend Engineer - talent platform, realtime calling, and BFF-integrated flows",
    context:
      "Talent hosts needed a browser platform for onboarding, live calls, chat, and payout workflows on a video-call product.",
    challenge:
      "Combine multi-step KYC, Agora realtime media/chat, and earnings/withdrawal flows behind a clear Next.js BFF architecture.",
    contribution:
      "Built the talent platform web experience with KYC onboarding, Agora video/chat, Firebase realtime patterns, and earnings/withdrawal surfaces.",
    outcomes: [
      "Shipped a talent platform covering KYC, live calls, chat, earnings management, and withdrawals.",
      "Integrated Agora RTC/Chat and Firebase realtime through a Next.js BFF architecture.",
      "Kept complex host workflows structured with typed forms, query state, and UI primitives.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth",
      "Axios",
      "TanStack Query",
      "Zustand",
      "Zod",
      "React Hook Form",
      "shadcn/ui",
      "Agora RTC",
      "Agora Chat",
      "Firebase",
      "WebSocket",
    ],
    highlights: [
      "Built a browser talent platform with multi-step KYC onboarding.",
      "Integrated realtime video calls and chat with Agora and Firebase.",
      "Supported earnings management and withdrawals through a Next.js BFF architecture.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/1on1-video-call-website/01-cover.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 1",
      },
      {
        src: "/projects/1on1-video-call-website/02-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 2",
      },
      {
        src: "/projects/1on1-video-call-website/03-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 3",
      },
      {
        src: "/projects/1on1-video-call-website/04-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 4",
      },
      {
        src: "/projects/1on1-video-call-website/05-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 5",
      },
      {
        src: "/projects/1on1-video-call-website/06-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 6",
      },
      {
        src: "/projects/1on1-video-call-website/07-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 7",
      },
      {
        src: "/projects/1on1-video-call-website/08-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 8",
      },
      {
        src: "/projects/1on1-video-call-website/09-showcase.webp",
        alt: "1-on-1 Video Call Website showcase screenshot 9",
      },
    ],
    order: 1,
  },
  {
    id: "nurtory",
    slug: "nurtory",
    title: "Nurtory",
    shortDescription:
      "A Nurtory web dashboard for pregnancy and early childhood, from vitamins and kicks to feeding, pumping, diapers, and growth.",
    overview:
      "Nurtory is the web dashboard that keeps a child's story from pregnancy through the early years. During pregnancy it stores the baby's profile and due date, then tracks daily vitamins, a Baby Plus listening program, kick counts, and water intake. After birth it logs feeding, pumping, diapers, sleep, and growth for weight, height, and head circumference, with extra notes for solids, medicine, toilet training, and milestones.",
    domain: "Health / Pregnancy and Child Care",
    role: "Frontend Engineer - Nurtory pregnancy and child-care web dashboard",
    context:
      "Parents needed one place to follow daily pregnancy habits, then keep logging feeding, pumping, diapers, sleep, and growth after the baby arrives.",
    challenge:
      "Make frequent pregnancy and child-care logs fast to enter while still showing useful summaries for today, the last 7 days, and the last 30 days.",
    contribution:
      "Built the Nurtory dashboard for pregnancy profiles, vitamin and kick tracking, and child activity history, including feeding, pumping, diapers, sleep, and growth.",
    outcomes: [
      "Gave expecting parents a home for the baby's profile, due date, vitamins, Baby Plus progress, kicks, and water intake.",
      "Showed a child home with today's feeding, pumping, diaper, and sleep totals next to the latest measurements.",
      "Added feeding, pumping, and diaper histories with today, 7-day, and 30-day summaries.",
      "Surfaced growth trends for weight, height, and head circumference, including the change since the last measurement.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Supabase",
    ],
    highlights: [
      "Built a pregnancy home for the baby's profile, due date, vitamins, Baby Plus, kicks, and water.",
      "Logged feeding, pumping, diapers, and sleep, with filters and a daily history.",
      "Showed today, 7-day, and 30-day summaries, plus growth changes for weight, height, and head size.",
    ],
    githubUrl: "https://github.com/jordyandreas/monitoring-baby-dashboard",
    liveUrl: "https://nurtory.vercel.app",
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/nurtory/02-showcase.webp",
        alt: "Nurtory pregnancy home for saving the baby's name, gender, and due date",
      },
      {
        src: "/projects/nurtory/03-showcase.webp",
        alt: "Nurtory pregnancy dashboard with Baby Plus, vitamins, kicks, and water intake",
      },
      {
        src: "/projects/nurtory/04-showcase.webp",
        alt: "Nurtory daily vitamin list with today's checklist",
      },
      {
        src: "/projects/nurtory/05-showcase.webp",
        alt: "Nurtory Baby Plus listening program with overall progress",
      },
      {
        src: "/projects/nurtory/06-showcase.webp",
        alt: "Nurtory water intake log with a daily summary against a 2.1 to 3 liter target",
      },
      {
        src: "/projects/nurtory/07-showcase.webp",
        alt: "Nurtory kick counter for logging a kick now or adding one manually",
      },
      {
        src: "/projects/nurtory/08-showcase.webp",
        alt: "Nurtory child home with profile, measurements, and today's feeding, pumping, diaper, and sleep totals",
      },
      {
        src: "/projects/nurtory/09-showcase.webp",
        alt: "Nurtory feeding form for breastfeeding, bottle, or formula, with side and duration",
      },
      {
        src: "/projects/nurtory/10-showcase.webp",
        alt: "Nurtory daily activity history filtered across feeding, pumping, diapers, and sleep",
      },
      {
        src: "/projects/nurtory/11-showcase.webp",
        alt: "Nurtory extra logs for sleep, solids, medicine, toilet training, family meals, and milestones",
      },
      {
        src: "/projects/nurtory/12-showcase.webp",
        alt: "Nurtory feeding summary with today's totals and a calendar history",
      },
      {
        src: "/projects/nurtory/13-showcase.webp",
        alt: "Nurtory diaper summary for pee and poop, with a daily history",
      },
      {
        src: "/projects/nurtory/14-showcase.webp",
        alt: "Nurtory pumping summary with session count and volume",
      },
      {
        src: "/projects/nurtory/15-showcase.webp",
        alt: "Nurtory growth summary for weight, height, and head circumference, with a form to add a measurement",
      },
    ],
    order: 7,
  },
  {
    id: "personal-portfolio-website",
    slug: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    shortDescription:
      "A personal portfolio showcasing frontend work, experience, and engineering craft with clear structure, data-driven content, and polished motion.",
    overview:
      "Built a personal portfolio to showcase frontend work, experience, and engineering principles - with clear information architecture, reusable data-driven content, and polished motion.",
    domain: "Personal Brand / Marketing Site",
    role: "Frontend Engineer - end-to-end portfolio product delivery",
    context:
      "Needed a polished personal site to present case studies, experience, and contact paths to recruiters and engineering leaders.",
    challenge:
      "Keep project storytelling clear and maintainable while shipping polished motion, accessibility, and a reliable contact experience.",
    contribution:
      "Designed and built the multi-page portfolio with typed data-driven content, motion with reduced-motion support, and a validated contact form.",
    outcomes: [
      "Delivered a multi-page portfolio with home, projects, about, and contact flows.",
      "Structured content as typed data for easy project and experience updates.",
      "Shipped polished motion with reduced-motion support and a validated contact form.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "React Hook Form",
      "Zod",
    ],
    highlights: [
      "Built a personal portfolio for project case studies, experience, and contact flows.",
      "Used typed data-driven content to keep projects and experience easy to update.",
      "Added motion with reduced-motion support and a validated contact form.",
    ],
    githubUrl: "https://github.com/jordyandreas/portfolio",
    liveUrl: "https://jordyandreas-dev.vercel.app",
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/personal-portfolio-website/01-cover.webp",
        alt: "Personal Portfolio Website showcase screenshot 1",
      },
      {
        src: "/projects/personal-portfolio-website/02-showcase.webp",
        alt: "Personal Portfolio Website showcase screenshot 2",
      },
      {
        src: "/projects/personal-portfolio-website/03-showcase.webp",
        alt: "Personal Portfolio Website showcase screenshot 3",
      },
      {
        src: "/projects/personal-portfolio-website/04-showcase.webp",
        alt: "Personal Portfolio Website showcase screenshot 4",
      },
      {
        src: "/projects/personal-portfolio-website/05-showcase.webp",
        alt: "Personal Portfolio Website showcase screenshot 5",
      },
      {
        src: "/projects/personal-portfolio-website/06-showcase.webp",
        alt: "Personal Portfolio Website showcase screenshot 6",
      },
    ],
    order: 8,
  },
  {
    id: "namea-company-profile-website",
    slug: "namea-company-profile-website",
    title: "Namea - Company Profile Website",
    shortDescription:
      "A responsive company profile website showcasing services, projects, and brand identity with interactive animations and a contact form.",
    overview:
      "Built a responsive company profile website showcasing services, projects, and brand identity with interactive animations and a contact form.",
    domain: "Corporate / Marketing Site",
    role: "Frontend Engineer - company profile delivery and interactive brand presentation",
    context:
      "Namea needed a polished company profile website to present its services, showcase projects, and strengthen brand presence online.",
    challenge:
      "Balance a clear company narrative, interactive brand motion, and a reliable contact flow without sacrificing responsiveness or maintainability.",
    contribution:
      "Built the website interface, animation layer, and validated contact form experience using a reusable Next.js component structure.",
    outcomes: [
      "Delivered a responsive company profile website for services, project showcases, and brand storytelling.",
      "Used interactive motion to strengthen the site's presentation without compromising clarity.",
      "Implemented a validated contact form to support lead capture and outreach.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lottie",
      "React Hook Form",
      "Zod",
      "shadcn/ui",
    ],
    highlights: [
      "Built a responsive company profile website with service and project showcase sections.",
      "Added interactive animations with Framer Motion and Lottie to support brand presentation.",
      "Implemented a validated contact form with React Hook Form and Zod.",
    ],
    githubUrl: null,
    liveUrl: "https://nkt-lp.vercel.app",
    status: "completed",
    platform: "web",
    showcaseImages: [
      {
        src: "/projects/namea-company-profile-website/01-cover.webp",
        alt: "Namea - Company Profile Website showcase screenshot 1",
      },
      {
        src: "/projects/namea-company-profile-website/02-showcase.webp",
        alt: "Namea - Company Profile Website showcase screenshot 2",
      },
      {
        src: "/projects/namea-company-profile-website/03-showcase.webp",
        alt: "Namea - Company Profile Website showcase screenshot 3",
      },
      {
        src: "/projects/namea-company-profile-website/04-showcase.webp",
        alt: "Namea - Company Profile Website showcase screenshot 4",
      },
      {
        src: "/projects/namea-company-profile-website/05-showcase.webp",
        alt: "Company Profile Website showcase screenshot 5",
      },
    ],
    order: 3,
  },
  {
    id: "maybank-finance-app-v2",
    slug: "maybank-finance-app-v2",
    title: "Maybank Finance App - Revamp to V2",
    shortDescription:
      "A V2 revamp of the Maybank Finance app, expanding delivery from Android-only to iOS as well.",
    overview:
      "Revamped Maybank Finance Apps to version 2.0 so the product could be used on iOS, after previously supporting Android only. Focused on React Native delivery and shared mobile patterns across platforms.",
    domain: "FinTech / Consumer Finance",
    role: "Mobile Developer - V2 revamp and cross-platform delivery",
    context:
      "A consumer finance app that needed a V2 rebuild and iOS support while preserving Android continuity.",
    challenge:
      "Bring a previously Android-only finance app to iOS through a shared React Native architecture.",
    contribution:
      "Contributed to the V2 revamp with React Native and Redux-based mobile patterns for iOS and Android delivery.",
    outcomes: [
      "Expanded Maybank Finance app availability from Android-only to iOS.",
      "Supported a V2 product revamp with shared React Native architecture.",
      "Strengthened cross-platform delivery consistency for consumer finance workflows.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Redux",
      "React Navigation",
      "REST API",
    ],
    highlights: [
      "Revamped Maybank Finance Apps to version 2.0.",
      "Extended the product from Android-only to iOS support.",
      "Delivered shared mobile interface patterns with React Native.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "mobile",
    showcaseImages: [
      {
        src: "/projects/maybank-finance-app-v2/01-cover.webp",
        alt: "Maybank Finance App - Revamp to V2 showcase screenshot 1",
      },
    ],
    order: 6,
  },
  {
    id: "maybank-vospay-loan-app",
    slug: "maybank-vospay-loan-app",
    title: "Vospay - Loan Apps Internal Maybank",
    shortDescription:
      "An internal installment management app for Maybank employees.",
    overview:
      "An internal installment management app for Maybank employees. Provides features for installment applications, loan simulations, and payment tracking.",
    domain: "FinTech / Internal Tools",
    role: "Mobile Developer - installment and loan workflow interfaces",
    context:
      "An internal Maybank product that needed clear flows for installment applications, loan simulations, and payment tracking.",
    challenge:
      "Deliver reliable internal mobile workflows for installment applications and payment tracking.",
    contribution:
      "Built React Native interfaces for loan simulation, installment applications, and payment tracking.",
    outcomes: [
      "Delivered an internal installment management experience for Maybank users.",
      "Supported loan simulations and payment tracking in a shared mobile app.",
      "Kept installment application flows clear and maintainable for internal use.",
    ],
    technologies: [
      "React Native",
      "JavaScript",
      "Redux",
      "React Navigation",
      "REST API",
    ],
    highlights: [
      "Built installment application, loan simulation, and payment tracking features.",
      "Supported internal Maybank employee installment workflows.",
      "Delivered the experience with React Native and JavaScript.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "mobile",
    showcaseImages: [
      {
        src: "/projects/maybank-vospay-loan-app/01-cover.webp",
        alt: "Vospay - Loan Apps Internal Maybank showcase screenshot 1",
      },
    ],
    order: 7,
  },
  {
    id: "nurtory-flutter",
    slug: "nurtory-flutter",
    title: "Nurtory",
    shortDescription:
      "A Flutter mobile companion for Nurtory pregnancy and early childcare tracking across feeding, sleep, growth, and daily logs.",
    overview:
      "Nurtory on Flutter brings the pregnancy and early childcare experience to mobile. Parents can log feeding, pumping, diapers, sleep, and growth on the go, with reusable Flutter UI flows designed for fast daily logging and clear summaries.",
    domain: "Health / Pregnancy and Child Care",
    role: "Mobile Developer - Nurtory Flutter pregnancy and childcare companion",
    context:
      "Parents needed a mobile companion to Nurtory for quick daily logging away from the web dashboard.",
    challenge:
      "Keep frequent pregnancy and childcare logs fast on mobile while staying consistent with the Nurtory product experience.",
    contribution:
      "Building the Flutter app for pregnancy and early childcare tracking, including reusable logging flows and summary surfaces for parents.",
    outcomes: [
      "Bringing Nurtory pregnancy and childcare tracking to iOS and Android with Flutter.",
      "Designing reusable mobile UI flows for fast daily logging.",
      "Keeping summaries clear for feeding, sleep, growth, and related childcare activities.",
    ],
    technologies: ["Flutter", "Dart"],
    highlights: [
      "Building a cross-platform Nurtory companion for pregnancy and early childcare tracking.",
      "Designing reusable Flutter UI flows for fast daily logging.",
      "Surfacing clear parent-facing summaries across feeding, sleep, and growth.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "in-progress",
    platform: "mobile",
    showcaseImages: [],
    order: 1,
  },
  {
    id: "una-indonesia",
    slug: "una-indonesia",
    title: "Una Indonesia",
    shortDescription:
      "A digital insurance mobile app for comparing products, managing policies, claims, Asurisan community protection, and online donations.",
    overview:
      "Una Indonesia is a cross-platform insurance app built with Angular, Ionic, and Capacitor. It helps individuals, businesses, and communities compare and buy insurance, manage policies and claims digitally, join Asurisan community protection, and donate through Giving.",
    domain: "InsurTech / Consumer Mobile",
    role: "Mobile Developer - insurance, Asurisan, and donation flows",
    context:
      "Una Darma Indonesia needed a mobile product that made insurance discovery, policy management, community protection, and donations accessible in one app.",
    challenge:
      "Deliver coherent insurance commerce, claims, Asurisan, and donation flows across iOS and Android with a shared Ionic codebase.",
    contribution:
      "Built Ionic/Angular mobile interfaces for product comparison, policy purchase, claims tracking, Asurisan community protection, and donation features with Capacitor-based delivery.",
    outcomes: [
      "Shipped a digital insurance app covering product comparison, purchase, and claims.",
      "Delivered Asurisan community protection and Giving donation features for SME and community users.",
      "Supported cross-platform delivery with Ionic, Capacitor, and REST API integrations.",
    ],
    technologies: [
      "Angular",
      "Ionic",
      "TypeScript",
      "RxJS",
      "REST API",
      "Capacitor",
      "GitLab",
    ],
    highlights: [
      "Built digital insurance flows for product comparison, policy purchase, and claims.",
      "Delivered Asurisan and donation features for SME and community users.",
      "Shipped cross-platform iOS/Android delivery with Ionic and Capacitor.",
    ],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.asurisan.una",
    status: "completed",
    platform: "mobile",
    showcaseImages: [],
    order: 2,
  },
  {
    id: "edot-superapp",
    slug: "edot-superapp",
    title: "eDOT SuperApp",
    shortDescription:
      "A React Native multi-service SuperApp combining eChat messaging, eShop social commerce, and shared digital services.",
    overview:
      "eDOT SuperApp is a cross-platform multi-service mobile platform that brings messaging, social commerce, and shared digital services into one experience. Work covered eChat, eShop store management for business and personal sellers, SSO across services, social networking features, and performance/stability improvements with Redux and GraphQL.",
    domain: "Consumer SuperApp / Social Commerce",
    role: "Mobile Developer - SuperApp modules, SSO, and performance",
    context:
      "eDOT needed a single mobile SuperApp so users could chat, sell, shop, and access digital services without jumping between separate products.",
    challenge:
      "Keep multi-service modules coherent while improving authentication continuity, seller workflows, and runtime performance at scale.",
    contribution:
      "Contributed to eChat, eShop, and shared digital services; implemented SSO and centralized account management; added social posting, following, and media sharing; and optimized Redux/GraphQL query handling with stronger error handling.",
    outcomes: [
      "Enabled business and personal users to create and manage stores inside the eShop module.",
      "Implemented SSO authentication and centralized account management for seamless cross-service access.",
      "Reduced average load time by 30% and increased app stability by 35% through state, query, and error-handling improvements.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Redux",
      "GraphQL",
      "Axios",
      "OAuth 2.0",
      "JWT",
      "React Navigation",
      "Git",
    ],
    highlights: [
      "Contributed to eDOT SuperApp across eChat, eShop, and shared digital services.",
      "Implemented SSO and centralized account management for seamless cross-service access.",
      "Optimized Redux and GraphQL handling to cut load time by 30% and raise stability by 35%.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "mobile",
    showcaseImages: [],
    order: 3,
  },
  {
    id: "masjidqu",
    slug: "masjidqu",
    title: "Masjidqu",
    shortDescription:
      "A React Native mosque companion app for prayer times, nearby mosques, Qibla, digital infaq, and community activities.",
    overview:
      "Masjidqu is a cross-platform mobile app that helps Muslims start and stay consistent with daily worship. It combines prayer schedules and reminders, nearby mosque discovery with ratings and reviews, Qibla direction, digital infaq, and mosque activity surfaces in a clean React Native experience.",
    domain: "Religion / Lifestyle Mobile",
    role: "Mobile Developer - worship companion flows and location-aware mosque discovery",
    context:
      "Muslim users needed a single mobile companion for prayer timing, mosque discovery, donations, and community engagement without jumping across multiple tools.",
    challenge:
      "Combine location-aware mosque discovery, accurate prayer schedules, Qibla guidance, and donation flows into one coherent mobile experience.",
    contribution:
      "Built the React Native app around prayer dashboards, mosque discovery cards, Qibla compass, digital infaq CTAs, and community engagement surfaces with shared navigation and state patterns.",
    outcomes: [
      "Shipped a worship companion covering prayer times, reminders, and next-prayer countdown.",
      "Enabled nearby mosque discovery with distance, ratings, and review signals.",
      "Supported Qibla guidance and digital infaq pathways for mosque contributions.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "React Navigation",
      "Redux",
      "Axios",
      "REST API",
      "Firebase",
      "Google Maps",
      "Push Notifications",
      "Payment Gateway",
    ],
    highlights: [
      "Built prayer-time dashboards with reminders and next-prayer countdown.",
      "Added nearby mosque discovery with ratings, distance, and review context.",
      "Supported Qibla compass and digital infaq donation flows in React Native.",
    ],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.namea.masjidqu",
    status: "completed",
    platform: "mobile",
    showcaseImages: [
      {
        src: "/projects/masjidqu/01-cover.webp",
        alt: "Masjidqu brand splash and logo showcase screenshot 1",
      },
      {
        src: "/projects/masjidqu/02-showcase.webp",
        alt: "Masjidqu prayer times and mosque discovery app showcase screenshot 2",
      },
    ],
    order: 4,
  },
  {
    id: "video-call-apps",
    slug: "video-call-apps",
    title: "Video Call Apps",
    shortDescription:
      "Cross-platform React Native apps for callers and talent hosts with Agora video, chat, and top-up flows.",
    overview:
      "Cross-platform React Native apps for callers and talent hosts - Agora video calling, WebSocket signaling, real-time chat, Google Sign-In, and top-up via Google Play Billing and Midtrans.",
    domain: "Media / Consumer Mobile",
    role: "Mobile Developer - caller/talent apps, realtime media, and payments",
    context:
      "A video-call marketplace that needed separate caller and talent host apps with reliable realtime media, chat, and top-up.",
    challenge:
      "Deliver cross-platform calling, signaling, chat, and payments without fracturing the mobile experience.",
    contribution:
      "Built React Native experiences for callers and talent hosts with Agora RTC/Chat, WebSocket signaling, Firebase, and payment gateway integrations.",
    outcomes: [
      "Shipped caller and talent host apps with Agora video calling and realtime chat.",
      "Integrated WebSocket signaling and Firebase for live session coordination.",
      "Supported top-up via Google Play Billing and Midtrans.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Agora RTC",
      "Agora Chat",
      "WebSocket",
      "Firebase",
      "Payment Gateway",
      "React Navigation",
      "Axios",
    ],
    highlights: [
      "Built cross-platform caller and talent host apps in React Native.",
      "Integrated Agora video calling, chat, and WebSocket signaling.",
      "Supported Google Sign-In and top-up via Play Billing and Midtrans.",
    ],
    githubUrl: null,
    liveUrl: null,
    status: "completed",
    platform: "mobile",
    showcaseImages: [],
    order: 5,
  },
  {
    id: "master-owner-app",
    slug: "master-owner-app",
    title: "Master Owner App",
    shortDescription:
      "A React Native Expo app for listing owners and cats, favorites, sorting, and selecting a master owner.",
    overview:
      "A cross-platform mobile app built with React Native and Expo that lists owners and their cats, supports sorting, persistent favorites via AsyncStorage, and selecting a master owner synced with a REST API. UI follows a Figma design with reusable components, React Navigation, and Context-based state.",
    domain: "Assessment / Mobile",
    role: "Mobile Developer - Expo app, navigation, and API-synced state",
    context:
      "A mobile assessment product that needed a Figma-faithful owner/cat listing experience with favorites and master-owner selection.",
    challenge:
      "Match the design system while keeping favorites persistent and master-owner selection synced to a REST API.",
    contribution:
      "Built the Expo app with reusable components, React Navigation, AsyncStorage favorites, Context state, and REST API sync for master owner selection.",
    outcomes: [
      "Delivered a cross-platform owner/cat listing experience from a Figma design.",
      "Supported sorting, persistent favorites, and master-owner selection.",
      "Covered critical flows with Jest tests around reusable components and state.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Navigation",
      "AsyncStorage",
      "React Context",
      "Jest",
      "REST API",
    ],
    highlights: [
      "Built a React Native Expo app from a Figma design.",
      "Persisted favorites with AsyncStorage and synced master owner via REST API.",
      "Used React Navigation and Context-based state with reusable components.",
    ],
    githubUrl: "https://github.com/jordyandreas/master-owner-app",
    liveUrl: null,
    status: "completed",
    platform: "mobile",
    showcaseImages: [],
    order: 8,
  },
  {
    id: "wallet-disbursement-service",
    slug: "wallet-disbursement-service",
    title: "Wallet Disbursement Service",
    shortDescription:
      "A Go HTTP service that deducts wallet balance and records bank disbursements safely.",
    overview:
      "A Go HTTP service that deducts wallet balance and records bank disbursements with thread-safe in-memory storage.",
    domain: "FinTech / Backend",
    role: "Backend Engineer - wallet deduction and disbursement API",
    context:
      "A wallet product that needed a reliable service to deduct balances and record bank disbursements.",
    challenge:
      "Keep wallet deductions and disbursement records correct under concurrent access.",
    contribution:
      "Built a Gin-based Go REST service with thread-safe in-memory storage for wallet balance and disbursement records.",
    outcomes: [
      "Delivered an HTTP service for wallet deduction and bank disbursement recording.",
      "Used thread-safe in-memory storage for concurrent-safe operations.",
      "Exposed a clear REST API surface with Gin.",
    ],
    technologies: ["Go", "Gin", "REST API"],
    highlights: [
      "Built a Go HTTP service for wallet deductions and bank disbursements.",
      "Implemented thread-safe in-memory storage for concurrent access.",
      "Exposed the workflow through a Gin REST API.",
    ],
    githubUrl: "https://github.com/jordyandreas/wallet-disbursement-service",
    liveUrl: null,
    status: "completed",
    platform: "backend",
    showcaseImages: [],
    order: 1,
  },
  {
    id: "master-owner-api",
    slug: "master-owner-api",
    title: "Master Owner API",
    shortDescription:
      "An Express.js REST API for owners and cats with sorting, master-owner selection, and file-backed persistence.",
    overview:
      "A structured Express.js REST API built for a mobile assessment. It manages owners and their cats, supports sorting, selecting a master owner, and persists data with a file-backed JSON database. Includes modular routing, validation, error handling, and full unit/integration tests.",
    domain: "Assessment / Backend",
    role: "Backend Engineer - REST API, validation, and test coverage",
    context:
      "A mobile assessment needed a backend that could manage owners/cats, sorting, and master-owner selection with reliable persistence and tests.",
    challenge:
      "Keep the API modular and well-tested while using a simple file-backed JSON database.",
    contribution:
      "Built the Express API with LowDB persistence, Joi validation, modular routing, error handling, and Jest/Supertest coverage.",
    outcomes: [
      "Delivered a REST API for owners, cats, sorting, and master-owner selection.",
      "Persisted data with a file-backed JSON database via LowDB.",
      "Covered the service with unit and integration tests using Jest and Supertest.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "LowDB",
      "Joi",
      "Jest",
      "Supertest",
    ],
    highlights: [
      "Built a structured Express.js REST API for a mobile assessment.",
      "Added modular routing, Joi validation, and error handling.",
      "Covered unit and integration paths with Jest and Supertest.",
    ],
    githubUrl: "https://github.com/jordyandreas/master-owner-api",
    liveUrl: null,
    status: "completed",
    platform: "backend",
    showcaseImages: [],
    order: 2,
  },
];

export const projects: Project[] = projectCatalog.filter(
  (project) => project.hidden !== true,
);

export function getProjectsByPlatform(platform: ProjectPlatform): Project[] {
  return projects
    .filter((project) => project.platform === platform)
    .sort((projectA, projectB) => projectA.order - projectB.order);
}

export function getPreviewProjects(
  platform: ProjectPlatform,
  limit = 3,
): Project[] {
  return getProjectsByPlatform(platform).slice(0, limit);
}
