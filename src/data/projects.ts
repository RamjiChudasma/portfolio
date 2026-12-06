export interface ProjectModule {
  id: string;
  title: string;
  desc: string;
  features: string[];
  image?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  overview?: string;
  problem?: string;
  solution?: string;
  tech: string[];
  links: { github: string; live: string };
  color: string;
  accent: string;
  fullView?: boolean;
  heroImage?: string;
  modules: ProjectModule[];
}

export const projects: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot Platform (MyChatBuddy)",
    category: "AI SaaS Platform",
    description: "An AI-powered customer support SaaS platform using OpenAI APIs, LangChain, LangGraph, LangSmith, and RAG pipelines—enabling businesses to build context-aware assistants trained on website content, PDF/PPT/DOCX docs, and plain text, with an embeddable JS widget, admin governance, Razorpay billing, and real-time analytics.",
    overview: "MyChatBuddy is a multi-tenant AI customer support platform built with React.js, Next.js, Node.js, TypeScript, LangChain, LangGraph, LangSmith, and OpenAI APIs. It allows businesses to train custom AI chatbots using RAG pipelines on website content, documents (PDF/PPT/DOCX), and plain text, embed a single-script JS widget on any site, capture leads, and manage Razorpay subscriptions.",
    problem: "Traditional customer support portals rely on static FAQs or rigid decision trees that fail to answer complex, context-specific customer queries, leading to long resolution wait times and high operational support costs.",
    solution: "A scalable AI SaaS platform featuring LangChain RAG retrieval pipelines, multi-step LangGraph AI agent workflows, LangSmith LLM tracing & evaluation, multi-source training (crawled websites, PDF/PPT/DOCX, plain text), a single-script embeddable JS widget, admin governance console, visitor geo-analytics, and automated Razorpay billing.",
    tech: ["React.js", "Next.js", "Node.js", "TypeScript", "LangChain", "LangGraph", "LangSmith", "RAG", "OpenAI APIs", "Razorpay"],
    links: { github: "https://github.com/ramjichudasma", live: "https://app.mychatbuddy.saturncube.com/" },
    color: "from-emerald-600/10 to-teal-600/5",
    accent: "#10b981",
    heroImage: "/images/projects/ai-chatbot/landing-hero.png",
    modules: [

      {
        id: "landing-portal",
        title: "MyChatBuddy Landing & Conversion Portal",
        desc: "High-converting product landing page introducing 24/7 automated customer support, multi-source AI training, custom widget styling, and instant registration.",
        image: "/images/projects/ai-chatbot/landing-hero.png",
        features: [
          "Conversion-focused landing page showcasing 24/7 automated customer support capabilities",
          "Multi-source AI model training highlights (PDF/DOCX documents, multi-page website crawlers)",
          "Instant free trial onboarding CTA for client registrations"
        ]
      },
      {
        id: "widget-embed",
        title: "Embeddable JS Widget Generator (`window.AIWidget`)",
        desc: "Generates custom JavaScript embedding code snippets for seamless one-line integration into third-party client websites and web applications.",
        image: "/images/projects/ai-chatbot/client-widget.png",
        features: [
          "Lightweight one-line JavaScript snippet generation (`window.AIWidget` configuration)",
          "Customizable widget branding, bubble icon, color scheme, and position offsets",
          "Data allocation metrics and widget script status tracking"
        ]
      },
      {
        id: "client-general",
        title: "Client Panel - Bot Setup & Custom Messaging",
        desc: "Client configuration console to define chatbot identity, company connections, custom domain binding, welcome messages, detail prompts, and fallback responses.",
        image: "/images/projects/ai-chatbot/client-general-settings.png",
        features: [
          "Bot identity setup including bot name, company connection URL, and domain mapping",
          "Custom messaging flows (Welcome message, Detail prompts, Skip buttons, Thanks messages)",
          "Widget behavior settings (reminder triggers, minimum balance enforcement)"
        ]
      },
      {
        id: "website-training",
        title: "Multi-Page Website Crawler & LangChain RAG Engine",
        desc: "Automated website training and RAG pipeline using LangChain and OpenAI APIs to crawl client domains, manage sublinks, and retrieve context-aware answers.",
        image: "/images/projects/ai-chatbot/client-website-sources.png",
        features: [
          "LangChain RAG (Retrieval-Augmented Generation) pipelines paired with OpenAI APIs",
          "Multi-step AI agent workflows engineered with LangGraph for business-specific conversational logic",
          "LangSmith integration for tracing, debugging, monitoring, and evaluating LLM workflows"
        ]
      },
      {
        id: "doc-training",
        title: "Document & Plain-Text Knowledge Engine (PDF / PPT / DOCX)",
        desc: "Knowledge upload portal allowing businesses to ingest PDFs, PPTs, DOCX files, and plain text into vector indexes for context-aware support assistants.",
        image: "/images/projects/ai-chatbot/client-document-sources.png",
        features: [
          "Drag-and-drop ingestion supporting PDF, PPT, DOCX, and plain-text knowledge sources",
          "Context chunking and vector indexing for accurate RAG retrieval",
          "Document status indicators, usage/credit limits, and storage allocation management"
        ]
      },

      {
        id: "leads-transcript",
        title: "Lead Capture & Live Chat Transcripts",
        desc: "Captures visitor contact information, guest details, and full interactive chat transcripts to review customer questions and conversion performance.",
        image: "/images/projects/ai-chatbot/client-leads-transcript.png",
        features: [
          "Automated lead capture collecting visitor names, emails, and phone numbers",
          "Interactive chat transcript viewer displaying full customer query logs and AI replies",
          "Searchable guest conversation history with resolution tags"
        ]
      },
      {
        id: "client-analytics",
        title: "Real-Time Visitor Analytics & Geolocation World Map",
        desc: "Comprehensive analytics dashboard featuring guest vs. authenticated user metrics and an interactive OpenStreetMap to track visitor locations globally.",
        image: "/images/projects/ai-chatbot/client-analytics.png",
        features: [
          "Interactive OpenStreetMap visualizing visitor geolocations across the globe",
          "Traffic breakdowns comparing guest visitors vs authenticated user sessions",
          "Total chat volume, token usage metrics, and response speed analytics"
        ]
      },
      {
        id: "superadmin-clients",
        title: "Super Admin - Client & Credit Management Console",
        desc: "Administrative hub for managing client accounts, inspecting AI model parameters, configuring commission rates, and allocating API credits.",
        image: "/images/projects/ai-chatbot/super-admin-clients.png",
        features: [
          "Client account management with active/inactive status toggles",
          "Granular client detail inspection (commission %, AI model selector, file size limits)",
          "Manual credit allocation dialog to top-up client API balances"
        ]
      },
      {
        id: "superadmin-transactions",
        title: "Super Admin - Transactions & Credit Purchases",
        desc: "Centralized administrative ledger for tracking all client credit purchases, Razorpay Order/Payment IDs, dual currency amounts (USD/INR), and payment status verification.",
        image: "/images/projects/ai-chatbot/transaction.png",
        features: [
          "Real-time transaction log monitoring for all client credit top-up purchases",
          "Detailed Razorpay integration tracking Order IDs, Payment IDs, and Card payment methods",
          "Dual currency financial reporting (USD and INR equivalent) with Status filters (SUCCESS / PENDING)"
        ]
      }
    ]
  },
  {
    id: "pms",
    title: "Project Management System (PMS)",
    category: "Enterprise Web Platform",
    description: "An enterprise workspace management platform featuring drag-and-drop Kanban workboards, real-time Socket.IO chat, granular RBAC permissions (Admin, HR, Dev, Designer), automated payroll & leaves tracking, financial ledgers, and Git access controls supporting 50+ active users.",
    overview: "PMS is an all-in-one web portal designed to streamline software project delivery, internal team communication, HR attendance, automated payroll calculations, and developer Git repository security controls for modern software agencies.",
    problem: "Software teams suffer from operational fragmentation when managing tasks, team chats, employee attendance, payroll calculations, and Git permissions across separate unconnected tools.",
    solution: "A unified enterprise platform with drag-and-drop Kanban workboards, Socket.IO real-time chat channels, multi-tier RBAC security controls, automated payroll calculations, and single-click Git access revocation.",
    tech: ["React.js", "Node.js", "Socket.IO", "Express.js", "Material UI", "Redux Toolkit", "MongoDB"],
    links: { github: "https://github.com/ramjichudasma", live: "http://dev.saturncube.com/pms_web/admin/" },
    color: "from-rose-600/10 to-pink-600/5",
    accent: "#f43f5e",
    fullView: true,
    heroImage: "/images/projects/PMS.png",
    modules: [
      {
        id: "kanban-workboard",
        title: "Agile Kanban WorkBoard & Task Tracking",
        desc: "Interactive Kanban task management board supporting drag-and-drop workflow state transitions, priority flags, subtask checklists, due dates, and client-filtered project selection.",
        image: "/images/projects/pms/workboard.png",
        features: [
          "Drag-and-drop task card manipulation across customizable sprint stages (e.g. In Progress, Testing, Completed)",
          "Project selector modal with instant client filters and search box functionality",
          "Task prioritization tags (High, Medium, Low), assignee avatars, subtask checklists, and due dates"
        ]
      },
      {
        id: "realtime-chat",
        title: "Socket.IO Workspace Channels & Direct Messaging",
        desc: "Real-time communication portal providing instant direct messaging, automated project group channels, unread counters, and search filtering supporting 50+ concurrent active users.",
        image: "/images/projects/pms/chat.png",
        features: [
          "Sub-second text messaging and file attachments delivered via Socket.IO WebSockets",
          "Automated project group channels created dynamically upon project setup",
          "Custom tab filters for chat organization (All, Group, Single, Unread, Mention, Archive)"
        ]
      },
      {
        id: "project-list",
        title: "Projects Hub & Budget Tracking",
        desc: "Centralized directory of all company projects displaying client names, overall budgets, released payments, status toggles, and edit actions.",
        image: "/images/projects/pms/project-list.png",
        features: [
          "Comprehensive list of active/inactive client projects with status toggles",
          "Real-time budget release tracking and pending payment summaries",
          "Search and filtering by client, team member, project status, and title"
        ]
      },
      {
        id: "team-log-history",
        title: "Team Log History & Effort Analytics",
        desc: "In-depth effort logging matrix allowing managers to review logged work hours filtered by role, member, project, and status.",
        image: "/images/projects/pms/team-log-history.png",
        features: [
          "Granular team effort log table broken down by date range and project",
          "Role-based log filtering (Admin, Developer, Designer, QA)",
          "Exportable effort audit reports and monthly performance tracking"
        ]
      },
      {
        id: "milestone-history",
        title: "Milestone Budget Release History",
        desc: "Financial tracking view mapping monthly milestone budget releases across fiscal years for accurate revenue forecasting.",
        image: "/images/projects/pms/milestone-history.png",
        features: [
          "Monthly milestone release matrix mapped across 12 calendar months",
          "Yearly fiscal overview chevrons and project budget allocations",
          "Client release status verification indicators"
        ]
      },
      {
        id: "team-rbac",
        title: "Team Directory & Role-Based Access Control (RBAC)",
        desc: "Comprehensive employee records directory with custom permission matrices governing access for Admin, HR, Developer, and Designer roles, plus session termination controls.",
        image: "/images/projects/pms/clients.png",
        features: [
          "Granular read/write module permissions matrix (Projects, Clients, Team, Salary, Leaves, Financial, Reports, Settings)",
          "Multi-tab employee edit profile forms (Details, Bank Details, Document Manager, Rich Text HR Notes)",
          "One-click active session termination and status toggles for administrative security"
        ]
      },
      {
        id: "payroll-salary",
        title: "Automated Payroll & Salary Verification Engine",
        desc: "Payroll administration system calculating base salaries, addition bonuses, deduction items (taxes/unpaid leaves), and payment verification workflows.",
        image: "/images/projects/pms/summary.png",
        features: [
          "Monthly net payable salary calculation engine: Base Salary + Additions - Deductions",
          "3-step verification workflow status toggles (Hold -> Verified -> Paid)",
          "Multi-month salary structure configuration with addition/deduction dialog logs"
        ]
      },
      {
        id: "hr-leaves",
        title: "HR Leave Administration & Effort Logging",
        desc: "Employee leave request management system supporting multi-tier leave types, leave balance tracking, and daily report effort logs.",
        image: "/images/projects/pms/daily-report.png",
        features: [
          "Leave application submission and approval workflows for Casual Leave, Sick Leave, and LWP",
          "Daily work report effort log table with role filters and date chevrons",
          "Bulk leave allocation pop-up modal to assign leaves across multiple selected team members"
        ]
      },
      {
        id: "git-security",
        title: "Git Repository Access Governance Console",
        desc: "Administrative security console for inspecting and managing developer repository access permissions across GitLab and GitHub.",
        image: "/images/projects/pms/git-access.png",
        features: [
          "User autocomplete selector mapping connected project repositories (e.g. REACT-NODE-PMS-WEB)",
          "Single-click 'Revoke Access' for individual repositories or 'Revoke All Project Access'",
          "Real-time access state synchronization with Git hosting APIs"
        ]
      },
      {
        id: "finance-ledger",
        title: "Executive Summary & Financial Ledger",
        desc: "Integrated financial accounting dashboard tracking income streams, operational expenses, cash balance, and 12-month expense matrices.",
        image: "/images/projects/pms/summary.png",
        features: [
          "Side-by-side Income and Expense tables with real-time net cash balance calculation",
          "Annual Expense History matrix mapping expense categories across 12 calendar months (Jan-Dec)",
          "Daily team log summary combined with project budget release summaries"
        ]
      }
    ]
  },
  {
    id: "desktop-comm",
    title: "Desktop Communication Application",
    category: "Desktop Client",
    description: "A cross-platform desktop application built with Electron.js, Socket.IO, SIP.js, and WebSockets supporting audio/video calling, real-time chat, call history with low-latency communication, and customizable settings.",
    overview: "A desktop softphone and communication suite designed for low-latency corporate communication, combining SIP VoIP calling, video conferencing, real-time text chat, and presence status indicators.",
    problem: "Corporate remote teams struggle with separate VoIP dialers and chat applications that consume heavy system RAM and lack unified contact presence.",
    solution: "An Electron.js desktop application incorporating SIP.js for low-latency audio/video calling, WebSockets for instant messaging, and a customizable hardware settings module.",
    tech: ["Electron.js", "Socket.IO", "SIP.js", "WebSockets", "TypeScript"],
    links: { github: "https://github.com/ramjichudasma", live: "#" },
    color: "from-amber-600/10 to-yellow-600/5",
    accent: "#fbbf24",
    heroImage: "/images/projects/pms/workboard.png",
    modules: [
      {
        id: "calling",
        title: "Audio/Video Calling & SIP Engine",
        desc: "Developed a cross-platform desktop application supporting audio/video calling, real-time chat, and call history with low-latency communication.",
        features: [
          "SIP.js integration combined with WebSockets for low-latency voice/video call session initiation",
          "Active call controls (Mute, Hold, Video Toggle, Keypad, Call Transfer)",
          "Detailed call history logs with duration counters and status indicators"
        ]
      },
      {
        id: "settings",
        title: "Customizable Settings & Device Configuration",
        desc: "Built a customizable settings module for call preferences, ringtone selection, and hardware audio/video device configuration.",
        features: [
          "Device configuration for microphone, speaker, and webcam selection",
          "Ringtone selection with audio volume preferences",
          "Call forwarding options and auto-answer preference toggles"
        ]
      },
      {
        id: "chat-sync",
        title: "Real-Time Desktop Messaging & Presence",
        desc: "Instant messaging module enabling real-time text chat, file attachments, and presence status indicators synchronized across Electron clients.",
        features: [
          "Socket.IO real-time text communication with attachment transfer",
          "Presence status states (Available, Away, Busy, Offline) broadcasted via WebSockets",
          "Native desktop OS notification toasts for incoming calls and messages"
        ]
      }
    ]
  },
  {
    id: "corporate-website",
    title: "Corporate Website with Technical SEO",
    category: "Web Application",
    description: "Developed and maintained SaturnCube Technologies' official corporate website using Next.js, React.js, TypeScript, and Tailwind CSS, achieving a 100% SEO score in Google Lighthouse through technical SEO, SSR, Core Web Vitals optimizations, and a full multi-page content architecture covering services, portfolio case studies, about, blog, and contact.",
    overview: "SaturnCube's corporate website (https://www.saturncube.com/) is a modern Next.js portal positioning the company as a top Web and Mobile App Development partner since 2014. It covers 5 Core Services (App Development, Web Development, UI/UX Design, API Integration, Digital Marketing), a filterable portfolio showcase of 10+ client case studies, a technology stack matrix (React, Next, TypeScript, Node, Laravel, MongoDB, AWS), flexible hiring models, a blog, and a multi-location contact form with WhatsApp and QR code quick-access widgets.",
    problem: "Legacy corporate websites suffer from slow initial page loads, poor mobile responsiveness, and unoptimized metadata — weakening organic search ranking, reducing lead conversions, and failing to accurately represent the company's engineering capabilities to enterprise clients.",
    solution: "Implemented Next.js Server-Side Rendering (SSR), automated OpenGraph/JSON-LD schema metadata, dynamic sitemap.xml generation, semantic HTML5 architecture, Core Web Vitals tuning (LCP, CLS), responsive Tailwind CSS layouts, a filterable portfolio grid by service category, and full-page SEO coverage across all routes — achieving a 100% Google Lighthouse SEO score.",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Technical SEO", "SSR", "JSON-LD"],
    links: { github: "https://github.com/ramjichudasma", live: "https://www.saturncube.com/" },
    color: "from-blue-600/10 to-indigo-600/5",
    accent: "#3b82f6",
    heroImage: "/images/projects/corporate-website/hero.png",
    modules: [
      {
        id: "technical-seo",
        title: "Technical SEO & Dynamic Metadata Optimization",
        desc: "Comprehensive page-level technical SEO architecture featuring dynamic title tags, meta descriptions, canonical URLs, and dynamic sitemap.xml generation for search engine indexing.",
        image: "/images/projects/corporate-website/hero.png",
        features: [
          "Dynamic meta title and description tags tailored per route for organic search targeting",
          "Canonical URL tag injection to prevent duplicate content indexing across dynamic query parameters",
          "Automated dynamic sitemap.xml and robots.txt generation for search engine web crawlers"
        ]
      },
      {
        id: "schema-markup",
        title: "Structured Data & JSON-LD Schema Markup",
        desc: "Rich snippet optimization using JSON-LD schema markup (Organization, LocalBusiness, BreadcrumbList, Article) enabling search engine crawlers to parse structured business entity data.",
        image: "/images/projects/corporate-website/services.png",
        features: [
          "JSON-LD Organization and LocalBusiness schema markup for enhanced search engine rich results",
          "BreadcrumbList structured data schema for clear URL navigation hierarchy in Google Search",
          "Article and Service schema markup for high-CTR search engine snippet previews"
        ]
      },
      {
        id: "og-social",
        title: "OpenGraph & Social Sharing Media (OG Images)",
        desc: "Dynamic OpenGraph (og:image, og:title, og:description) and Twitter Card metadata generation providing optimized visual media card previews when sharing links across social platforms.",
        image: "/images/projects/corporate-website/portfolio.png",
        features: [
          "Dynamic OpenGraph image generation and metadata tags for LinkedIn, Facebook, and WhatsApp",
          "Custom Twitter Card markup (summary_large_image) for Twitter/X post rendering",
          "High-resolution social sharing image fallbacks across all corporate website routes"
        ]
      },
      {
        id: "ssr-performance",
        title: "Server-Side Rendering (SSR) & Core Web Vitals (100% Lighthouse)",
        desc: "Next.js Server-Side Rendering (SSR) architecture optimized for instant initial page loads, fast Largest Contentful Paint (LCP), minimal Cumulative Layout Shift (CLS), and 100% Lighthouse SEO score.",
        image: "/images/projects/corporate-website/tech-stack.png",
        features: [
          "Next.js Server-Side Rendering (SSR) for instantaneous server HTML generation and indexing",
          "Next/Image WebP/AVIF image format optimization with lazy loading for all visual media",
          "Core Web Vitals tuning achieving 100% Google Lighthouse SEO and performance scores"
        ]
      },
      {
        id: "cms-display",
        title: "Headless CMS Content Delivery & Dynamic Display",
        desc: "Headless CMS integration for dynamic rendering of corporate services, portfolio project showcases, client case studies, and blog articles.",
        image: "/images/projects/corporate-website/about.png",
        features: [
          "Dynamic content rendering for service listings, client case studies, and technical blog posts",
          "Filterable work showcase grid categorized by mobile app, web development, and design services",
          "Modular reusable component architecture built with Next.js and Tailwind CSS"
        ]
      },
      {
        id: "analytics-adsense",
        title: "Google Analytics 4 & AdSense Event Tracking",
        desc: "Integration of Google Analytics 4 (GA4) and Google AdSense custom event tracking to collect visitor interaction data, CTA button clicks, lead form submissions, and traffic analytics.",
        image: "/images/projects/corporate-website/contact.png",
        features: [
          "Google Analytics 4 (GA4) custom event tracking for form submissions, CTA clicks, and user journeys",
          "Google AdSense event tracking integration for ad performance and monetization analytics",
          "Privacy-compliant cookie consent management and event data collection pipeline"
        ]
      }
    ]
  }
];
