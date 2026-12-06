"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import {
  Reveal,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/motion";

const experienceList = [
  {
    period: "02/2025 — Present",
    role: "MERN Stack Developer",
    company: "Saturncube Technology",
    current: true,
    summary:
      "Architecting AI/LLM apps with OpenAI APIs, LangChain, LangGraph, LangSmith, and RAG alongside scalable React, Next.js, Node.js, and NestJS platforms across 5+ live projects.",
  },
  {
    period: "12/2023 — 02/2025",
    role: "Frontend Developer",
    company: "Celloip Technology",
    current: false,
    summary:
      "Built Electron.js SIP communication clients, real-time Socket.IO chat interfaces, and modular React UI libraries.",
  },
  {
    period: "02/2023 — 11/2023",
    role: "Frontend Developer Internship",
    company: "Frontend Development Training",
    current: false,
    summary:
      "Mastered modern React.js, TypeScript, responsive layouts, RESTful API integration, and state management.",
  },
];

const educationList = [
  {
    year: "2023",
    degree: "Bachelor of Engineering",
    institution: "Gujarat Technological University",
    score: "CGPA: 8.03",
  },
  {
    year: "2020",
    degree: "Diploma Engineering",
    institution: "Gujarat Technological University",
    score: "CGPA: 8.76",
  },
];

const skillGroups = [
  {
    label: "Frontend Stack",
    accent: "text-indigo-600 dark:text-indigo-400",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "Redux & Hooks",
      "Electron.js",
      "Responsive Design",
    ],
  },
  {
    label: "Backend & Database",
    accent: "text-emerald-600 dark:text-emerald-400",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "MongoDB",
      "RESTful APIs",
      "JWT Authentication",
    ],
  },
  {
    label: "AI, LLMs & Real-Time",
    accent: "text-cyan-600 dark:text-cyan-400",
    items: [
      "OpenAI APIs",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "RAG Pipelines",
      "AI Agents",
      "Socket.IO",
      "SIP.js / WebSockets",
      "Git & GitHub",
    ],
  },
  {
    label: "SEO & UI Libraries",
    accent: "text-amber-600 dark:text-amber-400",
    items: [
      "Technical SEO",
      "On-Page SEO",
      "Semantic HTML & Schema",
      "Material UI (MUI)",
      "Tailwind CSS",
      "Ant Design",
      "Bootstrap",
      "shadcn/ui",
    ],
  },
];

export function AboutSection() {
  return (
    <Section
      id="about"
      number="03"
      sectionName="About & Stack"
      sectionMeta="3 Years · Full-Stack & AI"
      spacing="lg"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Background"
          title="About, Experience & Tech Stack"
          description="Building responsive user interfaces, scalable full-stack platforms, and high-performance client-side experiences."
        />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Card */}
        <Reveal delay={0.05} className="lg:col-span-4">
          <SpotlightCard className="h-full rounded-2xl bg-bg-card border border-border-primary hover:border-border-hover p-6 sm:p-7 shadow-[var(--shadow-sm)]">
            <div className="h-full flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-20 h-20 rounded-2xl overflow-hidden bg-bg-tertiary border-2 border-accent/30 shadow-md relative shrink-0"
                  >
                    <Image
                      src="/images/profile.jpg"
                      alt="Ramji Chudasma"
                      width={240}
                      height={240}
                      className="w-full h-full object-cover object-top"
                      priority
                      quality={90}
                    />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-text-primary tracking-tight">
                      Ramji Chudasma
                    </h3>
                    <p className="text-[13px] font-medium text-accent mt-0.5">
                      MERN Stack Developer
                    </p>
                    <p className="text-[12px] font-mono text-text-tertiary mt-1">
                      Ahmedabad, Gujarat, India
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-[13.5px] text-text-secondary leading-relaxed pt-2 border-t border-border-primary">
                  <p>
                    Results-driven MERN Stack Developer with 3 years of experience building scalable web applications and SaaS products using React.js, Next.js, Node.js, TypeScript, and NestJS.
                  </p>
                  <p>
                    Experienced in AI/LLM development with OpenAI APIs, LangChain, LangGraph, LangSmith, and RAG pipelines, alongside technical SEO, JWT auth, and reusable UI architecture.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-6 mt-6 border-t border-border-primary">
                <a
                  href="mailto:ramjichudasma456@gmail.com"
                  className="px-3 py-1.5 rounded-lg bg-bg-tertiary hover:bg-bg-elevated border border-border-primary text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  Email
                </a>
                <a
                  href="https://github.com/ramjichudasma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-bg-tertiary hover:bg-bg-elevated border border-border-primary text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/ramji-chudasma-57147a228"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-bg-tertiary hover:bg-bg-elevated border border-border-primary text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="/Ramji-Chudasma-Mern-developer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Ramji-Chudasma-Mern-developer.pdf"
                  className="px-3 py-1.5 rounded-lg bg-accent-subtle border border-accent-border text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors ml-auto"
                >
                  Resume ↗
                </a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Experience + Education Bento */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Work Experience */}
          <Reveal delay={0.1}>
            <SpotlightCard className="h-full rounded-2xl bg-bg-card border border-border-primary hover:border-border-hover p-6 sm:p-7 shadow-[var(--shadow-sm)]">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-[11px] font-mono font-semibold text-text-tertiary uppercase tracking-[0.15em]">
                  Work Experience
                </h4>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                  3 Years
                </span>
              </div>

              <div className="space-y-6 border-l border-border-secondary pl-5">
                {experienceList.map((exp) => (
                  <div key={exp.period} className="relative">
                    <div
                      className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-bg-secondary ${
                        exp.current
                          ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)] animate-pulse"
                          : "bg-text-tertiary"
                      }`}
                    />
                    <p className="text-[11px] font-mono text-text-tertiary">
                      {exp.period}
                    </p>
                    <p className="text-[14px] font-bold text-text-primary mt-0.5">
                      {exp.role}
                    </p>
                    <p className="text-[12.5px] font-medium text-accent mt-0.5">
                      {exp.company}
                    </p>
                    <p className="text-[12px] text-text-secondary leading-relaxed mt-1.5">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.16}>
            <SpotlightCard className="h-full rounded-2xl bg-bg-card border border-border-primary hover:border-border-hover p-6 sm:p-7 shadow-[var(--shadow-sm)]">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-[11px] font-mono font-semibold text-text-tertiary uppercase tracking-[0.15em]">
                      Education
                    </h4>
                    <span className="text-[11px] font-mono text-text-tertiary">
                      GTU
                    </span>
                  </div>

                  <div className="space-y-6 border-l border-border-secondary pl-5">
                    {educationList.map((edu) => (
                      <div key={edu.year} className="relative">
                        <div className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-bg-secondary" />
                        <p className="text-[11px] font-mono text-text-tertiary">
                          {edu.year}
                        </p>
                        <p className="text-[14px] font-bold text-text-primary mt-0.5">
                          {edu.degree}
                        </p>
                        <p className="text-[12.5px] text-text-secondary mt-0.5">
                          {edu.institution}
                        </p>
                        <span className="inline-block mt-2 text-[11px] font-mono font-semibold text-accent bg-accent-subtle border border-accent-border px-2 py-0.5 rounded">
                          {edu.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border-primary flex items-center justify-between text-xs text-text-secondary">
                  <span>Core Focus</span>
                  <span className="font-mono text-[11px] text-text-primary">
                    Full-Stack SaaS &amp; AI Systems
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Technical Stack Matrix */}
        <Reveal delay={0.12} className="lg:col-span-12">
          <div className="rounded-2xl bg-bg-card border border-border-primary p-6 sm:p-7 shadow-[var(--shadow-sm)]">
            <h4 className="text-[11px] font-mono font-semibold text-text-tertiary uppercase tracking-[0.15em] mb-5">
              Technical Skills &amp; Tooling
            </h4>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillGroups.map((group) => (
                <StaggerItem key={group.label}>
                  <div className="h-full p-4 rounded-xl bg-bg-tertiary/45 border border-border-primary hover:border-border-hover transition-colors">
                    <h5
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider mb-3 ${group.accent}`}
                    >
                      {group.label}
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ y: -2, scale: 1.03 }}
                          transition={{ duration: 0.15 }}
                          className="text-[11.5px] px-2.5 py-1 rounded-md bg-bg-secondary border border-border-primary text-text-secondary hover:text-text-primary hover:border-border-hover transition-colors cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function ServicesSection() {
  const cards = [
    {
      num: "01",
      title: "UI/UX & Component Systems",
      desc: "Pixel-perfect, accessible component libraries built with Tailwind CSS, Material UI, and shadcn/ui.",
      colorClass:
        "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "Responsive & Mobile-First",
      desc: "Fluid layouts engineered to render smoothly across mobile, tablet, and wide desktop screens.",
      colorClass:
        "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Performance Optimization",
      desc: "Code splitting, lazy loading, Next/Image optimization, and Core Web Vitals tuning.",
      colorClass:
        "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      num: "04",
      title: "API Integration & State",
      desc: "Robust RESTful API integration, WebSocket streams, and predictable state with Redux Toolkit.",
      colorClass:
        "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      num: "05",
      title: "Desktop & Real-Time Sync",
      desc: "Cross-platform Electron.js desktop applications with low-latency Socket.IO and SIP.js.",
      colorClass:
        "text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      num: "06",
      title: "Technical & On-Page SEO",
      desc: "Dynamic metadata, OpenGraph social cards, canonical tags, and structured JSON-LD schema.",
      colorClass:
        "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      num: "07",
      title: "SEO & 100% Web Vitals",
      desc: "Next.js SSR speed tuning, WebP/AVIF assets, dynamic sitemaps, and 100% Lighthouse SEO.",
      colorClass:
        "text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      num: "08",
      title: "OpenAI, LangChain & LangGraph",
      desc: "Engineering RAG pipelines, multi-step AI agent workflows with LangGraph, and LLM tracing/evaluation with LangSmith.",
      colorClass:
        "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-0a2 2 0 01-2-2v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ];

  return (
    <Section
      id="expertise"
      number="04"
      sectionName="Expertise"
      sectionMeta="8 Core Engineering Capabilities"
      spacing="lg"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Capabilities"
          title="Engineering Expertise"
          description="Core architectures, AI integrations, SEO practices, and frontend systems used to ship reliable web products."
        />
      </Reveal>
      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border-primary border border-border-primary rounded-2xl overflow-hidden shadow-[var(--shadow-sm)]">
        {cards.map((card) => (
          <StaggerItem key={card.num}>
            <SpotlightCard
              lift={false}
              className="h-full group p-5 sm:p-6 bg-bg-primary hover:bg-bg-secondary/90 transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 bg-accent group-hover:scale-x-100 transition-transform duration-300"
              />
              <div className="h-full flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`p-2.5 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${card.colorClass}`}
                  >
                    {card.icon}
                  </div>
                  <span className="text-[11px] font-mono text-text-tertiary group-hover:text-accent transition-colors">
                    {card.num}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h5 className="font-display text-[15px] font-bold text-text-primary tracking-tight">
                    {card.title}
                  </h5>
                  <p className="text-[12.5px] text-text-secondary leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Section>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
    general?: string;
  }>({});

  const copyEmail = () => {
    navigator.clipboard.writeText("ramjichudasma456@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
    } = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Required";
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Required";
      isValid = false;
    } else if (formData.message.length > 5000) {
      newErrors.message = "Too long";
      isValid = false;
    }

    const emailTrimmed = formData.email.trim();
    const phoneTrimmed = formData.phone.trim();

    if (!emailTrimmed && !phoneTrimmed) {
      newErrors.email = "Provide email or phone";
      newErrors.phone = "Provide email or phone";
      isValid = false;
    } else if (emailTrimmed && !/^\S+@\S+\.\S+$/.test(emailTrimmed)) {
      newErrors.email = "Invalid email";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!validateForm()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
          setFormData({ name: "", email: "", phone: "", message: "" });
        }, 3500);
      } else {
        const data = await res.json();
        setErrors({ general: data.error || "Something went wrong." });
        setStatus("error");
      }
    } catch {
      setErrors({ general: "Network error. Please try again later." });
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      number="05"
      sectionName="Contact"
      sectionMeta="Open to Opportunities · Ahmedabad, IST"
      spacing="lg"
      border
    >
      <Reveal>
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's Connect & Build Together"
          description="Have a SaaS product, AI integration, full-time opportunity, or engineering challenge to discuss? Reach out directly or send a message."
        />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Info Panel */}
        <Reveal delay={0.05} className="lg:col-span-5">
          <SpotlightCard className="h-full rounded-2xl bg-bg-card border border-border-primary hover:border-border-hover p-6 sm:p-8 shadow-[var(--shadow-sm)]">
            <div className="h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Opportunities
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                    Direct Contact Channels
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Prefer direct email or connecting on LinkedIn/GitHub? Use any of the channels below — I typically respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {/* Copyable Email Card */}
                  <div className="p-4 rounded-xl bg-bg-tertiary/60 border border-border-primary flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-text-tertiary block">
                        Email
                      </span>
                      <a
                        href="mailto:ramjichudasma456@gmail.com"
                        className="text-sm font-medium text-text-primary hover:text-accent transition-colors truncate block"
                      >
                        ramjichudasma456@gmail.com
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-secondary text-[11px] font-mono font-medium text-text-secondary hover:text-text-primary hover:border-border-hover transition-colors shrink-0 cursor-pointer"
                    >
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={copied ? "copied" : "copy"}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                        >
                          {copied ? "Copied!" : "Copy"}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>

                  {/* Phone Card */}
                  <div className="p-4 rounded-xl bg-bg-tertiary/60 border border-border-primary">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-text-tertiary block">
                      Phone
                    </span>
                    <a
                      href="tel:+919724832742"
                      className="text-sm font-medium text-text-primary hover:text-accent transition-colors"
                    >
                      +91 97248 32742
                    </a>
                  </div>

                  {/* Location Card */}
                  <div className="p-4 rounded-xl bg-bg-tertiary/60 border border-border-primary">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-text-tertiary block">
                      Location
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      Ahmedabad, Gujarat, India (IST)
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-3 gap-2.5 pt-6 mt-6 border-t border-border-primary">
                <a
                  href="https://github.com/ramjichudasma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-bg-tertiary/70 hover:bg-bg-elevated border border-border-primary text-center text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://linkedin.com/in/ramji-chudasma-57147a228"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-bg-tertiary/70 hover:bg-bg-elevated border border-border-primary text-center text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="/Ramji-Chudasma-Mern-developer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Ramji-Chudasma-Mern-developer.pdf"
                  className="py-2.5 px-3 rounded-xl bg-accent-subtle hover:bg-accent border border-accent-border text-center text-xs font-semibold text-accent hover:text-white transition-colors"
                >
                  Resume ↗
                </a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Right Form Card */}
        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="h-full rounded-2xl bg-bg-card border border-border-primary p-6 sm:p-8 shadow-[var(--shadow-md)]">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[360px] flex flex-col items-center justify-center text-center border border-emerald-500/25 bg-emerald-500/5 rounded-xl p-8"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-emerald-600 dark:text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h4 className="font-display text-lg font-bold text-text-primary">
                    Message Sent Successfully
                  </h4>
                  <p className="text-sm text-text-secondary mt-1.5 max-w-sm">
                    Thank you for reaching out. I&apos;ll review your message and respond shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {errors.general && (
                    <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-[13px] text-rose-400">
                      {errors.general}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2 sm:col-span-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[12.5px] font-medium text-text-secondary">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        {errors.name && (
                          <span className="text-[11px] text-rose-400">
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        className={`w-full bg-bg-input border rounded-xl px-4 py-3 text-[14px] text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all ${
                          errors.name
                            ? "border-rose-500/60"
                            : "border-border-secondary focus:border-accent focus:ring-2 focus:ring-accent/15"
                        }`}
                        placeholder="Your name"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[12.5px] font-medium text-text-secondary">
                          Email Address
                        </label>
                        {errors.email && (
                          <span className="text-[11px] text-rose-400">
                            {errors.email}
                          </span>
                        )}
                      </div>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email || errors.phone)
                            setErrors({
                              ...errors,
                              email: undefined,
                              phone: undefined,
                            });
                        }}
                        className={`w-full bg-bg-input border rounded-xl px-4 py-3 text-[14px] text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all ${
                          errors.email
                            ? "border-rose-500/60"
                            : "border-border-secondary focus:border-accent focus:ring-2 focus:ring-accent/15"
                        }`}
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[12.5px] font-medium text-text-secondary">
                          Phone Number
                        </label>
                        {errors.phone && (
                          <span className="text-[11px] text-rose-400">
                            {errors.phone}
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.email || errors.phone)
                            setErrors({
                              ...errors,
                              email: undefined,
                              phone: undefined,
                            });
                        }}
                        className={`w-full bg-bg-input border rounded-xl px-4 py-3 text-[14px] text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all ${
                          errors.phone
                            ? "border-rose-500/60"
                            : "border-border-secondary focus:border-accent focus:ring-2 focus:ring-accent/15"
                        }`}
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[12.5px] font-medium text-text-secondary">
                        Message <span className="text-accent">*</span>
                      </label>
                      {errors.message && (
                        <span className="text-[11px] text-rose-400">
                          {errors.message}
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      className={`w-full bg-bg-input border rounded-xl px-4 py-3 text-[14px] text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all resize-none ${
                        errors.message
                          ? "border-rose-500/60"
                          : "border-border-secondary focus:border-accent focus:ring-2 focus:ring-accent/15"
                      }`}
                      placeholder="Tell me about your project or role..."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-[11.5px] text-text-tertiary max-w-xs">
                      Your details are only used to reply to your inquiry.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={status === "loading"}
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-[14px] transition-colors shadow-[var(--shadow-accent)] disabled:opacity-50 flex items-center justify-center gap-2 min-w-[160px] cursor-pointer"
                    >
                      {status === "loading" ? "Sending..." : "Send Message"}
                      {status !== "loading" && (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border-primary bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="font-display font-bold text-sm text-text-primary">
            Ramji Chudasma
          </span>
          <span className="text-border-secondary">•</span>
          <span className="text-xs font-mono text-text-tertiary">
            MERN Stack &amp; AI Engineer
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs text-text-secondary">
          <Link href="/#projects" className="hover:text-text-primary transition-colors">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-text-primary transition-colors">
            About
          </Link>
          <Link href="/#expertise" className="hover:text-text-primary transition-colors">
            Expertise
          </Link>
          <Link href="/#contact" className="hover:text-text-primary transition-colors">
            Contact
          </Link>
        </div>

        <p className="text-[11px] font-mono text-text-tertiary">
          © {new Date().getFullYear()} Ramji Chudasma
        </p>
      </div>
    </footer>
  );
}
