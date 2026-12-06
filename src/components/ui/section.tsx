"use client";

import { clsx } from "clsx";
import { motion } from "framer-motion";

const EASE_DRAW: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
  number?: string;
  sectionName?: string;
  sectionMeta?: string;
  size?: "default" | "narrow" | "wide";
  spacing?: "none" | "sm" | "md" | "lg" | "xl";
  border?: boolean;
  framed?: boolean;
}

const spacingClasses = {
  none: "py-0",
  sm: "py-8 sm:py-10",
  md: "py-12 sm:py-16",
  lg: "py-14 sm:py-20",
  xl: "py-18 sm:py-24",
} as const;

export function Section({
  children,
  className,
  innerClassName,
  id,
  number,
  sectionName,
  sectionMeta,
  spacing = "lg",
  border = false,
  framed = true,
}: SectionProps) {
  if (!framed) {
    return (
      <section
        id={id}
        className={clsx(
          "scroll-mt-20 relative",
          spacingClasses[spacing],
          border && "border-b border-border-primary",
          className
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={clsx("scroll-mt-16 relative", className)}
    >
      {/* Full-width top hairline rule that draws in on scroll */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.7, ease: EASE_DRAW }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-border-primary"
      />

      {/* Framed architectural container */}
      <div className="relative mx-auto max-w-7xl border-x border-border-primary">
        {/* Top corner crosshair ticks */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE_DRAW }}
          className="tick tick-half z-[31] -top-[5px] -left-[6px]"
        />
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, delay: 0.2, ease: EASE_DRAW }}
          className="tick tick-half z-[31] -top-[5px] -right-[5px]"
        />

        {/* Sticky Section Namer Bar — pins under Navbar (top-16) */}
        {sectionName && (
          <div className="sticky top-16 z-30 border-b border-border-primary bg-bg-primary/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE_DRAW }}
              className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10"
            >
              <p className="hud-label text-text-secondary flex items-center">
                {number && (
                  <>
                    <span className="text-accent font-bold">{number}</span>
                    <span aria-hidden="true" className="mx-2.5 text-text-tertiary">
                      /
                    </span>
                  </>
                )}
                <span className="text-text-primary">{sectionName}</span>
              </p>

              {sectionMeta && (
                <p className="hud-label hidden text-text-tertiary sm:block">
                  {sectionMeta}
                </p>
              )}
            </motion.div>
          </div>
        )}

        {/* Section Content */}
        <div
          className={clsx(
            "px-5 sm:px-8 lg:px-10",
            spacingClasses[spacing],
            innerClassName
          )}
        >
          {children}
        </div>
      </div>

      {border && (
        <div className="w-full border-b border-border-primary" aria-hidden="true" />
      )}
    </section>
  );
}

/* ── Section Header — display title + subtitle ── */

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={clsx("mb-10 sm:mb-12 space-y-3", className)}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-subtle border border-accent-border text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
