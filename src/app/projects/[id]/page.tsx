"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { Footer } from "@/components/about-contact";

function ProjectDetailContent({ project }: { project: Project }) {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    project.modules[0]?.id || ""
  );

  const activeIndex = project.modules.findIndex((m) => m.id === activeModuleId);
  const activeModule = project.modules[activeIndex];

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasLiveUrl = project.links?.live && project.links.live !== "#";

  const goPrevModule = () => {
    if (project.modules.length === 0) return;
    const prevIdx =
      (activeIndex - 1 + project.modules.length) % project.modules.length;
    setActiveModuleId(project.modules[prevIdx].id);
  };

  const goNextModule = () => {
    if (project.modules.length === 0) return;
    const nextIdx = (activeIndex + 1) % project.modules.length;
    setActiveModuleId(project.modules[nextIdx].id);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <main className="flex-1 pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-text-primary bg-bg-card border border-border-primary hover:border-border-hover px-3.5 py-2 rounded-xl transition-all group"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Back to Projects</span>
            </Link>

            <div className="flex items-center gap-3">
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 bg-bg-card border border-border-secondary hover:border-border-hover px-3.5 py-2 rounded-xl"
              >
                <span>GitHub</span>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              {hasLiveUrl && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-white bg-accent hover:bg-accent-hover transition-colors flex items-center gap-1.5 px-4 py-2 rounded-xl shadow-[var(--shadow-accent)]"
                >
                  <span>Live Preview</span>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Hero Header Section */}
          <Reveal className="space-y-6 border-b border-border-primary pb-10">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border"
                style={{
                  color: project.accent,
                  backgroundColor: `${project.accent}14`,
                  borderColor: `${project.accent}35`,
                }}
              >
                {project.category}
              </span>
              <span className="text-text-tertiary">•</span>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                Production Architecture
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-text-secondary max-w-4xl leading-relaxed">
              {project.overview || project.description}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tech.map((t) => (
                <Badge
                  key={t}
                  className="text-xs font-mono py-1 px-3 bg-bg-tertiary text-text-secondary border border-border-primary"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </Reveal>

          {/* Problem vs Solution Cards */}
          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal delay={0.05}>
                <SpotlightCard
                  spotlightColor="rgba(244, 63, 94, 0.14)"
                  className="h-full bg-bg-card border border-border-primary hover:border-border-hover rounded-2xl p-6 sm:p-8 space-y-3 shadow-[var(--shadow-sm)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <h3 className="text-[11px] font-mono font-semibold text-text-tertiary uppercase tracking-widest">
                      Problem Statement
                    </h3>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.problem}
                  </p>
                </SpotlightCard>
              </Reveal>

              <Reveal delay={0.12}>
                <SpotlightCard
                  spotlightColor="rgba(16, 185, 129, 0.14)"
                  className="h-full bg-bg-card border border-border-primary hover:border-border-hover rounded-2xl p-6 sm:p-8 space-y-3 shadow-[var(--shadow-sm)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <h3 className="text-[11px] font-mono font-semibold text-text-tertiary uppercase tracking-widest">
                      Technical Solution
                    </h3>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.solution}
                  </p>
                </SpotlightCard>
              </Reveal>
            </div>
          )}

          {/* Interactive Module Explorer (Content-Only) */}
          <div className="space-y-6 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
                  Interactive Module &amp; Architecture Explorer
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Select any module from the sidebar to inspect its engineering responsibilities, technical architecture, and delivered features.
                </p>
              </div>

              {/* Quick Prev / Next Module Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevModule}
                  className="px-3 py-1.5 rounded-lg bg-bg-card border border-border-secondary hover:border-border-hover text-xs font-mono text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  ← Prev
                </button>
                <span className="text-xs font-mono text-text-tertiary px-1.5">
                  {activeIndex + 1} / {project.modules.length}
                </span>
                <button
                  type="button"
                  onClick={goNextModule}
                  className="px-3 py-1.5 rounded-lg bg-bg-card border border-border-secondary hover:border-border-hover text-xs font-mono text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>

            <div className="bg-bg-card backdrop-blur-md border border-border-secondary rounded-2xl overflow-hidden shadow-[var(--shadow-lg)] flex flex-col md:flex-row min-h-[440px]">
              {/* Left Sidebar Module Selector */}
              <div className="w-full md:w-72 bg-bg-secondary/70 border-b md:border-b-0 md:border-r border-border-primary p-4 shrink-0 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto">
                <span className="hidden md:block text-[10.5px] font-mono text-text-tertiary uppercase tracking-widest px-2.5 mb-2">
                  Modules ({project.modules.length})
                </span>
                {project.modules.map((mod, idx) => {
                  const isActive = mod.id === activeModuleId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveModuleId(mod.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all shrink-0 md:shrink cursor-pointer flex items-start gap-2.5 ${
                        isActive
                          ? "bg-bg-elevated text-text-primary font-semibold shadow-sm border border-border-secondary"
                          : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60 border border-transparent"
                      }`}
                      style={
                        isActive ? { borderLeft: `3px solid ${project.accent}` } : {}
                      }
                    >
                      <span className="font-mono text-[10px] text-text-tertiary mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{mod.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Content Pane (Content-Only) */}
              <div className="flex-1 p-6 sm:p-8 lg:p-10 bg-bg-primary/40 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeModule ? (
                    <motion.div
                      key={activeModule.id}
                      initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full flex flex-col justify-between space-y-8"
                    >
                      <div className="space-y-6">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="text-[10.5px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                              style={{
                                color: project.accent,
                                backgroundColor: `${project.accent}18`,
                              }}
                            >
                              Module {String(activeIndex + 1).padStart(2, "0")} /{" "}
                              {String(project.modules.length).padStart(2, "0")}
                            </span>
                            <span className="text-[10.5px] font-mono text-text-tertiary">
                              #{activeModule.id}
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                            {activeModule.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                            {activeModule.desc}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-[10.5px] font-mono font-semibold text-text-tertiary uppercase tracking-[0.15em]">
                            Key Implementations &amp; Features
                          </h4>
                          <div className="grid grid-cols-1 gap-3">
                            {activeModule.features.map((feat, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-xl bg-bg-card border border-border-primary flex items-start gap-3"
                              >
                                <span
                                  className="text-[11px] font-mono font-bold px-2 py-0.5 rounded shrink-0 mt-0.5"
                                  style={{
                                    color: project.accent,
                                    backgroundColor: `${project.accent}15`,
                                  }}
                                >
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                                  {feat}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Module Navigation Strip */}
                      <div className="pt-5 border-t border-border-primary flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={goPrevModule}
                          className="text-xs font-mono text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          ← Previous Module
                        </button>
                        <button
                          type="button"
                          onClick={goNextModule}
                          className="text-xs font-mono text-accent hover:text-accent-hover font-semibold transition-colors cursor-pointer"
                        >
                          Next Module →
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full flex items-center justify-center text-text-tertiary text-xs"
                    >
                      Select a module to view implementation details.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Next Project Footer Bar */}
          <div className="border-t border-border-primary pt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link
              href="/#projects"
              className="text-xs font-mono text-text-secondary hover:text-text-primary transition-colors"
            >
              ← All Projects
            </Link>

            <Link
              href={`/projects/${nextProject.id}`}
              className="group flex items-center gap-4 bg-bg-card border border-border-primary hover:border-border-hover hover:bg-bg-card-hover p-4 sm:px-6 rounded-2xl transition-all shadow-[var(--shadow-sm)]"
            >
              <div className="text-right">
                <span className="text-[10px] font-mono text-text-tertiary uppercase tracking-widest block">
                  Next Case Study
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                  {nextProject.title}
                </span>
              </div>
              <svg
                className="w-5 h-5 text-text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}
