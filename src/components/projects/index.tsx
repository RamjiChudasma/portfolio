"use client";

import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <Section id="projects" spacing="lg" border size="wide">
      <SectionHeader
        title="PROJECTS"
        description="Enterprise web platforms, interactive AI services, desktop applications, and SEO-optimized software built with modern JavaScript tools. Click any card to explore full project details."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mt-6 sm:mt-10">
        {projects.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`} className="flex flex-col group">
            <Card 
              id={`project-${project.id}`}
              variant="default"
              hover
              padding="none"
              className="flex flex-col h-full overflow-hidden border border-border-primary/40 bg-[#111111]/30 hover:bg-[#111111]/70 transition-all duration-300 group-hover:border-slate-700/80"
            >
              {/* Visual Showcase (top half) */}
              <div className={`flex items-center justify-center bg-gradient-to-br ${project.color} border-b border-border-primary/30 h-[260px] relative overflow-hidden ${project.fullView ? 'p-0' : 'p-6 sm:p-8'}`}>
                {/* Inner mockup / image */}
                {project.fullView && project.heroImage ? (
                  <div className="w-full h-full relative overflow-hidden">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover object-top scale-[1.01] group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full bg-[#18181b] border border-white/[0.05] rounded-lg p-3 flex flex-col justify-between font-sans select-none text-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.4)] group-hover:scale-[1.02] transition-transform duration-300">
                    <div className="flex justify-between items-center pb-2 border-b border-white/[0.05]">
                      <span className="font-bold text-white tracking-wide">{project.title}</span>
                      <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[8px] font-bold">
                        {project.category}
                      </span>
                    </div>
                    {project.heroImage && (
                      <div className="relative w-full flex-1 my-1.5 rounded overflow-hidden">
                        <Image
                          src={project.heroImage}
                          alt={project.title}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-400">
                      <span>Click to view details</span>
                      <span className="text-blue-400 font-semibold">View Case Study ↗</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content Details (bottom half) */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Header info */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-blue-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                      <span>View Details</span>
                      <span>↗</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-white tracking-tight transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[13px] text-text-secondary leading-relaxed font-normal line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border-primary/20">
                  {project.tech.map((tag) => (
                    <Badge 
                      key={tag} 
                      className="text-[9.5px] font-bold py-0.5 px-2 bg-white/[0.03] text-slate-300 border border-white/[0.05]"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}

