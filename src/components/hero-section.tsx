"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { CountUpMetric } from "@/components/ui/motion";
import { HeroVisual } from "@/components/hero-visual";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

const metrics = [
  { target: 3, decimals: 0, suffix: "", label: "Years Experience" },
  { target: 4, decimals: 0, suffix: "+", label: "Production Apps" },
  { target: 100, decimals: 0, suffix: "%", label: "Lighthouse SEO" },
  { target: 50, decimals: 0, suffix: "+", label: "Active Users" },
];

export function HeroSection() {
  return (
    <Section
      id="hero"
      number="01"
      sectionName="Overview"
      sectionMeta="MERN Stack · AI Systems · Next.js"
      spacing="lg"
      className="pt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* ── Left Side — Content ── */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 max-w-xl mx-auto lg:mx-0 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Status Pill */}
          <motion.div variants={heroItem}>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-bg-card border border-border-secondary shadow-[var(--shadow-sm)] mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11.5px] font-mono font-medium text-text-secondary tracking-wide">
                MERN Stack &amp; AI Software Engineer
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={heroItem}
            className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-bold tracking-tight text-text-primary leading-[1.12]"
          >
            Engineering scalable{" "}
            <span className="bg-gradient-to-r from-accent via-indigo-400 to-accent-secondary bg-clip-text text-transparent">
              SaaS platforms &amp; AI
            </span>{" "}
            web products.
          </motion.h1>

          {/* Supporting paragraph */}
          <motion.p
            variants={heroItem}
            className="mt-6 text-[15px] sm:text-[16.5px] text-text-secondary leading-[1.7] max-w-lg mx-auto lg:mx-0"
          >
            I&apos;m{" "}
            <span className="text-text-primary font-semibold">
              Ramji Chudasma
            </span>{" "}
            — a developer with 3 years of experience crafting full-stack
            React, Next.js, Node.js, TypeScript, and NestJS platforms with
            OpenAI, LangChain, LangGraph, RAG pipelines, and 100% Technical SEO.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <Button
              variant="primary"
              size="lg"
              id="hero-cta-projects"
              href="#projects"
              className="group"
            >
              <span>Explore Projects</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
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
            </Button>

            <Button
              variant="secondary"
              size="lg"
              id="hero-cta-contact"
              href="#contact"
            >
              Contact Me
            </Button>

            <Button
              variant="ghost"
              size="lg"
              id="hero-cta-resume"
              href="/Ramji-Chudasma-Mern-developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Ramji-Chudasma-Mern-developer.pdf"
              className="group"
            >
              <span>Resume</span>
              <svg
                className="w-4 h-4 text-text-tertiary group-hover:text-text-primary transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </Button>
          </motion.div>

          {/* Compact Impact Metrics */}
          <motion.div
            variants={heroItem}
            className="mt-10 pt-8 border-t border-border-primary w-full grid grid-cols-2 sm:grid-cols-4 gap-5"
          >
            {metrics.map((m) => (
              <div key={m.label} className="text-center lg:text-left">
                <div className="font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                  <CountUpMetric
                    target={m.target}
                    decimals={m.decimals}
                    suffix={m.suffix}
                  />
                </div>
                <div className="text-[11.5px] font-mono text-text-tertiary mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right Side — Interactive Architecture Showcase ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6 relative"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </Section>
  );
}
