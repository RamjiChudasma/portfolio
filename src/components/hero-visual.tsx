"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface SystemTab {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  metric: string;
  metricLabel: string;
  desc: string;
  stack: string[];
  pipeline: string[];
  codeLine: string;
  accentHex: string;
  badgeClass: string;
}

const systemTabs: SystemTab[] = [
  {
    id: "ai-saas",
    label: "AI SaaS",
    title: "MyChatBuddy AI Engine",
    subtitle: "LangChain RAG, LangGraph & LangSmith",
    metric: "24/7",
    metricLabel: "Autonomous RAG",
    desc: "Builds RAG pipelines with LangChain & OpenAI, multi-step LangGraph agent workflows, and LangSmith tracing, delivered via a single-script JS widget with Razorpay billing.",
    stack: ["Next.js", "LangChain", "LangGraph", "LangSmith"],
    pipeline: ["Crawl Docs", "RAG Vector", "Agent Flow", "Live Widget"],
    codeLine: "window.AIWidget.init({ tenant: 'enterprise', rag: true })",
    accentHex: "#10b981",
    badgeClass:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
  },
  {
    id: "pms",
    label: "Enterprise PMS",
    title: "Workspace & Payroll Suite",
    subtitle: "Kanban, RBAC & Real-Time Channels",
    metric: "50+",
    metricLabel: "Concurrent Users",
    desc: "Unifies drag-and-drop sprint boards, Socket.IO messaging, multi-tier RBAC governance, automated payroll engines, and one-click Git access revocation.",
    stack: ["React.js", "Socket.IO", "Redux Toolkit", "MongoDB"],
    pipeline: ["Kanban Sync", "WS Broadcast", "RBAC Guard", "Payroll Run"],
    codeLine:
      "socket.to(projectRoom).emit('board:update', { status: 'Verified' })",
    accentHex: "#6366f1",
    badgeClass:
      "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25",
  },
  {
    id: "desktop",
    label: "Desktop SIP",
    title: "Electron Softphone Client",
    subtitle: "Low-Latency VoIP & Native Presence",
    metric: "<40ms",
    metricLabel: "Signal Latency",
    desc: "Cross-platform desktop client powered by Electron.js, SIP.js, and WebSockets for audio/video calling, hardware audio routing, and OS notifications.",
    stack: ["Electron.js", "SIP.js", "WebSockets", "TypeScript"],
    pipeline: ["SIP Register", "ICE Media", "Call Session", "Sync Logs"],
    codeLine:
      "sipSession.invite({ audio: true, video: true, iceRestart: true })",
    accentHex: "#f59e0b",
    badgeClass:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25",
  },
  {
    id: "seo",
    label: "Technical SEO",
    title: "Next.js SSR Architecture",
    subtitle: "Core Web Vitals & Schema Markup",
    metric: "100%",
    metricLabel: "Lighthouse SEO",
    desc: "Server-rendered corporate platform engineered with JSON-LD structured data, dynamic OpenGraph cards, canonical routing, and sub-second LCP.",
    stack: ["Next.js SSR", "TypeScript", "JSON-LD", "Tailwind CSS"],
    pipeline: ["SSR Render", "Schema Inject", "Edge Cache", "100% Vitals"],
    codeLine: "export const metadata: Metadata = { alternates: { canonical } }",
    accentHex: "#06b6d4",
    badgeClass:
      "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/25",
  },
];

export function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [step, setStep] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 180,
    damping: 22,
  });

  const active = systemTabs[activeIndex];

  const handleSelectTab = (idx: number) => {
    setActiveIndex(idx);
    setStep(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % systemTabs.length);
      setStep(0);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const total = active.pipeline.length;
    const timer = setInterval(() => {
      setStep((prev) => (prev < total - 1 ? prev + 1 : prev));
    }, 1150);
    return () => clearInterval(timer);
  }, [activeIndex, active.pipeline.length]);

  return (
    <div
      className="relative w-full max-w-[560px] mx-auto select-none [perspective:1200px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Ambient Halo */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.24, 0.34, 0.24] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-6 rounded-3xl blur-3xl pointer-events-none transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${active.accentHex}38 0%, transparent 70%)`,
        }}
      />

      {/* Main Window Shell with subtle 3D pointer tilt */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-2xl bg-bg-card backdrop-blur-xl border border-border-secondary shadow-[var(--shadow-lg)] overflow-hidden"
      >
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between px-4 py-3 bg-bg-chrome border-b border-border-primary">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-[11px] font-mono text-text-tertiary">
              architecture.inspector
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-tertiary">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: active.accentHex }}
            />
            <span>{isPaused ? "PAUSED" : "LIVE"}</span>
          </div>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="flex items-center gap-1 p-2 bg-bg-secondary/60 border-b border-border-primary overflow-x-auto">
          {systemTabs.map((tab, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(idx)}
                className={`relative flex-1 min-w-fit px-3 py-1.5 rounded-lg text-[11.5px] font-mono font-medium transition-colors cursor-pointer ${
                  selected
                    ? "text-text-primary"
                    : "text-text-tertiary hover:text-text-secondary"
                }`}
              >
                {selected && (
                  <motion.div
                    layoutId="hero-tab-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-bg-elevated border border-border-secondary shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(3px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between h-full space-y-5"
            >
              {/* Title + Metric Callout */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[10.5px] font-mono font-semibold border ${active.badgeClass}`}
                  >
                    {active.subtitle}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary mt-2.5 tracking-tight">
                    {active.title}
                  </h3>
                </div>

                <div className="text-right shrink-0 px-3 py-2 rounded-xl bg-bg-tertiary/70 border border-border-primary">
                  <div
                    className="font-display text-lg sm:text-xl font-bold leading-none"
                    style={{ color: active.accentHex }}
                  >
                    {active.metric}
                  </div>
                  <div className="text-[10px] font-mono text-text-tertiary mt-1">
                    {active.metricLabel}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[13.5px] text-text-secondary leading-relaxed">
                {active.desc}
              </p>

              {/* Code Snippet Strip */}
              <div className="px-3.5 py-2.5 rounded-xl bg-bg-chrome border border-border-primary font-mono text-[11.5px] text-text-secondary flex items-center gap-2.5 overflow-x-auto">
                <span className="text-accent select-none">&gt;_</span>
                <code className="whitespace-nowrap text-text-primary/90">
                  {active.codeLine}
                </code>
              </div>

              {/* Stack Pills */}
              <div className="flex flex-wrap gap-2">
                {active.stack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * i, duration: 0.25 }}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-bg-tertiary text-text-secondary border border-border-primary"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Pipeline Progress */}
              <div className="pt-3 border-t border-border-primary">
                <div className="flex items-center justify-between gap-2">
                  {active.pipeline.map((stage, idx) => {
                    const isDone = idx < step;
                    const isCurrent = idx === step;
                    return (
                      <React.Fragment key={stage}>
                        <div className="flex flex-col items-center gap-1.5 min-w-[60px]">
                          <motion.div
                            animate={{
                              scale: isCurrent ? 1.12 : 1,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border transition-colors duration-300"
                            style={{
                              borderColor:
                                isDone || isCurrent
                                  ? active.accentHex
                                  : "var(--border-secondary)",
                              backgroundColor:
                                isDone || isCurrent
                                  ? `${active.accentHex}1f`
                                  : "var(--bg-primary)",
                              color:
                                isDone || isCurrent
                                  ? active.accentHex
                                  : "var(--text-tertiary)",
                              boxShadow: isCurrent
                                ? `0 0 14px ${active.accentHex}55`
                                : "none",
                            }}
                          >
                            {isDone ? "✓" : idx + 1}
                          </motion.div>
                          <span
                            className={`text-[10px] font-mono text-center leading-tight ${
                              isDone || isCurrent
                                ? "text-text-primary font-semibold"
                                : "text-text-tertiary"
                            }`}
                          >
                            {stage}
                          </span>
                        </div>
                        {idx < active.pipeline.length - 1 && (
                          <div className="flex-1 h-[2px] bg-border-primary rounded-full overflow-hidden -mt-4">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: active.accentHex }}
                              initial={{ width: "0%" }}
                              animate={{ width: idx < step ? "100%" : "0%" }}
                              transition={{ duration: 0.45, ease: "easeInOut" }}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
