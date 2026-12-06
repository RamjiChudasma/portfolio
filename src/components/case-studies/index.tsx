"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { projects } from "@/data/projects";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function CaseStudiesSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <Section
      id="projects"
      number="02"
      sectionName="What I've Built"
      sectionMeta={`${projects.length} Production Systems · Architecture`}
      spacing="lg"
    >
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            eyebrow="Engineering Work"
            title="What I've Built"
            description="Enterprise web platforms, AI SaaS products, cross-platform desktop clients, and SEO-engineered applications. Explore the system architecture, problem statements, and deliverables."
            className="!mb-0"
          />

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-bg-card border border-border-primary self-start lg:self-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-text-primary"
                      : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-bg-elevated border border-border-secondary shadow-sm -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <motion.div layout className="space-y-6 sm:space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const hasLiveUrl = project.links?.live && project.links.live !== "#";
            const displayNum = String(
              projects.findIndex((p) => p.id === project.id) + 1
            ).padStart(2, "0");

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.985 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  spotlightColor={`${project.accent}22`}
                  className="bg-bg-card backdrop-blur-md border border-border-primary hover:border-border-hover hover:bg-bg-card-hover rounded-2xl transition-colors duration-300 shadow-[var(--shadow-md)] group"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    style={{ backgroundColor: project.accent }}
                  />

                  <article className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Column: Summary, Problem/Solution & Actions */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-text-tertiary">
                            {displayNum}
                          </span>
                          <span className="text-border-secondary">/</span>
                          <span
                            className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md border"
                            style={{
                              color: project.accent,
                              backgroundColor: `${project.accent}14`,
                              borderColor: `${project.accent}35`,
                            }}
                          >
                            {project.category}
                          </span>
                          <span className="text-[11px] font-mono text-text-tertiary ml-auto">
                            {project.modules.length} Modules
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-text-primary tracking-tight group-hover:text-accent transition-colors">
                          <Link href={`/projects/${project.id}`}>{project.title}</Link>
                        </h3>

                        <p className="text-sm text-text-secondary leading-relaxed">
                          {project.overview || project.description}
                        </p>

                        {project.solution && (
                          <div className="p-4 rounded-xl bg-bg-tertiary/55 border border-border-primary space-y-1.5">
                            <span className="text-[10.5px] font-mono uppercase tracking-widest text-text-tertiary block">
                              Architecture &amp; Outcome
                            </span>
                            <p className="text-[13px] text-text-secondary leading-relaxed">
                              {project.solution}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Tech Stack & Action Row */}
                      <div className="space-y-5 pt-5 border-t border-border-primary">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <Badge
                              key={t}
                              className="text-[11px] font-mono py-0.5 px-2.5 bg-bg-tertiary/80 text-text-secondary border border-border-primary"
                            >
                              {t}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href={`/projects/${project.id}`}
                            className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-accent hover:bg-accent-hover transition-all px-5 py-2.5 rounded-xl shadow-[var(--shadow-accent)] group/btn"
                          >
                            <span>Explore Case Study</span>
                            <svg
                              className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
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

                          {hasLiveUrl && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary bg-bg-tertiary/80 hover:bg-bg-elevated border border-border-secondary px-4 py-2.5 rounded-xl transition-all"
                            >
                              <span>Live Site</span>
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
                    </div>

                    {/* Right Column: Core Modules & Deliverables (Content-Only) */}
                    <div className="lg:col-span-5 rounded-xl bg-bg-secondary/70 border border-border-primary p-5 space-y-4">
                      <div className="flex items-center justify-between border-b border-border-primary pb-3">
                        <span className="text-[10.5px] font-mono font-semibold uppercase tracking-widest text-text-tertiary">
                          Core Modules Built
                        </span>
                        <span className="text-[10.5px] font-mono text-text-tertiary">
                          Top {Math.min(4, project.modules.length)} of {project.modules.length}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {project.modules.slice(0, 4).map((mod, mIdx) => (
                          <div
                            key={mod.id}
                            className="p-3 rounded-lg bg-bg-tertiary/50 border border-border-primary/80 space-y-1"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                                style={{
                                  color: project.accent,
                                  backgroundColor: `${project.accent}18`,
                                }}
                              >
                                {String(mIdx + 1).padStart(2, "0")}
                              </span>
                              <h4 className="text-[12.5px] font-semibold text-text-primary truncate">
                                {mod.title}
                              </h4>
                            </div>
                            <p className="text-[11.5px] text-text-secondary leading-relaxed line-clamp-2">
                              {mod.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
