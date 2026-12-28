export type ProjectItem = {
  title: string;
  key: string;
  description: string;
  type: string;
  /** Set when the product now ships under Repol Industries instead of me personally. */
  publisher?: "Repol Industries";
  link?: string;
  repo?: string;
  cover?: string;
  featured?: boolean;
  archived?: boolean;
  technology: string[];
};

const Projects: ProjectItem[] = [
  {
    title: "Crawl Tester",
    key: "crawl_tester",
    description:
      "Aggressive crawler simulator for load-testing your own site. It finds the sitemap, plans every URL, hits them all in parallel, and compares the first minutes of the run against the last minutes.",
    type: "personal",
    repo: "https://github.com/mrepol742/crawl-tester",
    featured: true,
    technology: ["Java"],
  },
  {
    title: "Crawl Guard",
    key: "crawl_guard",
    description:
      "Keeps crawlers from overloading MySQL. No database tables, no settings page.",
    type: "personal",
    repo: "https://github.com/mrepol742/crawl-guard",
    featured: true,
    technology: ["PHP", "WordPress Plugin"],
  },
  {
    title: "Savage 🔥",
    key: "savage",
    description:
      "Lightweight customizable anonymous messaging platform built with NextJs.",
    type: "community",
    link: "https://savage.hallofcodes.org",
    repo: "https://github.com/hallofcodes/savage",
    featured: true,
    technology: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "LLMS.txt Lite",
    key: "llms_txt_lite",
    description:
      "LLMs.txt Lite is a lightweight WordPress plugin that serves an llms.txt file and Markdown copies of your pages, sending AI agents to the clean text version while visitors and search engines keep seeing your normal site.",
    type: "personal",
    repo: "https://github.com/mrepol742/llms-txt-lite",
    featured: true,
    technology: ["PHP", "WordPress Plugin", "LLMS.txt"],
  },
  {
    title: "Hall of Codes",
    key: "hall_of_codes",
    description:
      "A community for developers, creatives, and problem-solvers. It’s where ideas turn into projects, and projects turn into opportunities to learn and collaborate.",
    type: "community",
    link: "https://www.hallofcodes.org",
    repo: "https://github.com/hallofcodes/hallofcodes",
    cover: "/images/hall-of-codes.webp",
    technology: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "WISP",
    key: "wisp",
    description:
      "Publicly available disease statistics from reputable sources, each shown with its source, definition, and reporting period",
    type: "community",
    link: "https://wisp.hallofcodes.org",
    repo: "https://github.com/hallofcodes/wisp",
    cover: "/images/wisp.webp",
    technology: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "AISkillHub",
    publisher: "Repol Industries",
    key: "aiskillhub",
    description:
      "A multi-tenant platform for discovering, testing, publishing, and managing digital tools, workflows, templates, and downloadable resources.",
    type: "personal",
    link: "https://aiskillhub.dev",
    cover: "/images/aiskillhub.webp",
    featured: true,
    technology: ["Laravel", "React", "TypeScript", "Tailwind CSS", "AWS S3"],
  },
  {
    title: "Orynth",
    key: "project_orynth",
    description:
      "A centralized digital music platform offering curated remix content through a subscription-based access model managed by administrators.",
    type: "client",
    featured: false,
    technology: ["Laravel", "Blade", "Bootstrap", "Cloudflare R2"],
  },
  {
    title: "Caldris",
    key: "project_caldris",
    description:
      "An in-progress enterprise asset management platform with role-based access control, asset tracking, and assignment workflows, integrated with AWS Cognito for authentication and SSO.",
    type: "client",
    featured: false,
    technology: ["Laravel", "Angular", "Tailwind CSS", "AWS Cognito"],
  },
  {
    title: "Zevora",
    key: "project_zevora",
    description:
      "A web-based e-commerce platform that enables creators and vendors to distribute digital music content while allowing users to discover trending remixes and featured tracks.",
    type: "client",
    featured: false,
    technology: ["Laravel", "Blade", "Bootstrap", "AWS S3"],
  },
  {
    title: "Nuvex",
    key: "project_nuvex",
    description:
      "A client-focused backend integration project involving payment processing implementation and structured database architecture for order management workflows.",
    type: "client",
    featured: false,
    technology: ["PayPal API"],
  },
  {
    title: "Talven",
    key: "project_talven",
    description:
      "An Android-based restaurant ordering application connected to a centralized backend system for streamlined menu management and customer order processing.",
    type: "client",
    featured: false,
    technology: ["Java", "Express.js"],
  },
  {
    title: "Elaris",
    key: "project_elaris",
    description:
      "An Android educational application designed to help users learn creative crafting techniques through guided tutorials, video lessons, project tracking, and interactive note-taking features.",
    type: "client",
    featured: false,
    technology: ["Java"],
  },
  {
    title: "Veltrix",
    key: "project_veltrix",
    description:
      "A modern and efficient AI-powered e-commerce platform tailored for small to medium-sized businesses, specifically built with Laravel, enabling seamless setup and cost-effective web hosting.",
    type: "venture",
    featured: true,
    technology: ["Laravel", "Blade", "React", "Tailwind CSS"],
  },
  {
    title: "Protocol Discussion Platform",
    key: "protocol_discussion_platform",
    description:
      "A content-first discussion platform where users can post structured protocols, create discussion threads, and engage through comments, reviews, and voting — with intelligent search and filtering powered by Typesense.",
    type: "personal",
    repo: "https://github.com/mrepol742/protocol-discussion-platform",
    featured: false,
    technology: ["Laravel", "React", "TypeScript", "Typesense", "Tailwind CSS"],
    cover: "/images/protocol-discussion-platform.webp",
  },
  {
    title: "Devpulse",
    key: "devpulse",
    description:
      "Turn your daily coding activity into competitive, shareable leaderboards. Track productivity, motivate your team, and visualize real developer impact.",
    type: "community",
    link: "https://devpulse.hallofcodes.org",
    repo: "https://github.com/hallofcodes/devpulse",
    cover: "/images/devpulse.webp",
    featured: false,
    technology: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Project Canis TG",
    key: "project_canis_tg",
    description:
      "An extension of the Canis project adapted specifically for Telegram, bringing its features into the chat platform.",
    type: "personal",
    repo: "https://github.com/mrepol742/project-canis-tg",
    featured: false,
    technology: ["TypeScript"],
  },
  {
    title: "Project Canis",
    key: "project_canis",
    description:
      "A multi-account WhatsApp bot built in TypeScript that handles everything from group commands and instant media downloads to an agentic AI that can search the web, write and run code, and deliver files. All through a single chat message.",
    type: "personal",
    link: "/canis-agent",
    cover: "/images/canis-5.webp",
    featured: true,
    technology: ["TypeScript"],
  },
  {
    title: "Ulisha Store Next",
    key: "ulisha_store_next",
    description:
      "A modern and efficient e-commerce solution tailored for startups, enabling seamless setup and free hosting on Vercel and Supabase Cloud.",
    type: "venture",
    link: "https://ulishastore.com",
    repo: "https://github.com/ulisha-limited/ulisha-store-next",
    featured: false,
    technology: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    title: "Devops Capstone Project",
    key: "devops_capstone",
    description:
      "Completed as part of the IBM Devops Capstone Project on Coursera.",
    type: "personal",
    link: "https://github.com/mrepol742/devops-capstone-project",
    featured: false,
    technology: ["JavaScript"],
    archived: true,
  },
  {
    title: "Point of Sale",
    key: "point_of_sale",
    description:
      "A lightweight, web-based and offline-capable POS system built for flawless performance, supporting multi-department roles and full functionality.",
    type: "personal",
    link: "/point-of-sale",
    featured: false,
    technology: ["Laravel", "JavaScript", "React", "Bootstrap"],
    cover: "/images/point-of-sale-1.webp",
  },
  {
    title: "Axleshift Freight Management",
    key: "axleshift_freight",
    description:
      "A freight management services. Providing Businesses with cutting-edge platform, security, and reliability.",
    type: "personal",
    link: "/axleshift-freight-management",
    featured: false,
    technology: ["JavaScript", "React", "Node.js", "MongoDB", "Bootstrap"],
    cover: "/images/axleshift-3.webp",
  },
  {
    title: "Second Chance Backend Nodejs Capstone",
    key: "second_chance_capstone",
    description:
      "Completed as part of the IBM JavaScript Back-End Capstone Project on Coursera.",
    repo: "https://github.com/mrepol742/secondchance-backend-nodejs-capstone",
    type: "personal",
    featured: false,
    technology: ["JavaScript"],
    archived: true,
  },
  {
    title: "LGU Management System",
    key: "lgu_ms",
    description: "A Project for Project Management class.",
    repo: "https://github.com/lgu-ms/lgu-ms",
    type: "personal",
    featured: false,
    technology: ["PHP"],
    archived: true,
  },
  {
    title: "Project Orion",
    key: "project_orion",
    description:
      "Meet the lightning-fast Facebook Messenger chatbot, seamlessly managing multiple accounts with access to 271 commands.",
    type: "personal",
    link: "/orion-chatbot",
    cover: "/images/orion-1.webp",
    featured: true,
    technology: ["JavaScript"],
    archived: true,
  },
  {
    title: "Online Catering System",
    key: "online_catering",
    description: "A Project for HCI Subject.",
    type: "personal",
    repo: "https://github.com/mrepol742/Online-Catering-System",
    featured: false,
    technology: ["PHP"],
    archived: true,
  },
  {
    title: "Room Rental System",
    key: "room_rental",
    description: "A Project for Web Dev Subject.",
    type: "personal",
    repo: "https://github.com/mrepol742/Room-Rental-System",
    featured: false,
    technology: ["PHP"],
    archived: true,
  },
  {
    title: "Webvium Browser",
    publisher: "Repol Industries",
    key: "webvium_browser",
    description:
      "A lightweight, fast, and privacy-focused Android web browser built entirely from scratch to deliver a secure and efficient browsing experience. Designed to balance speed, security, and functionality, it aims to provide all the essential features of modern browsers while staying minimal and resource-friendly.",
    type: "personal",
    link: "https://www.webvium.com/browser",
    cover: "/images/webvium-banner.webp",
    featured: true,
    technology: ["Java"],
  },
  {
    title: "Webvium VPN",
    publisher: "Repol Industries",
    key: "webvium_vpn",
    description:
      "A free 200 KB Android VPN app that connects to public OpenVPN, SOCKS and HTTP servers, or to a server of your own. No account needed.",
    type: "personal",
    link: "https://www.webvium.com/vpn",
    featured: true,
    technology: ["Java"],
    cover: "/images/webviumvpn-banner.webp",
  },
];

export default Projects;
