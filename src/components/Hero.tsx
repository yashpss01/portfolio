"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE, LineMaskReveal } from "./MotionPrimitives";

const POSITIONING_ROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "AI/ML Enthusiast",
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between pt-20 pb-10 sm:pt-24 md:pt-10 sm:pb-12"
    >
      {/* Subtle architectural vertical margin lines on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1440px] px-12 lg:block"
      >
        <div className="h-full w-full border-x border-rule/45" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Strip */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 font-mono text-[11px] uppercase tracking-[0.16em]"
        >
          <p className="flex items-center gap-3 text-ink-secondary">
            <span className="inline-block h-1.5 w-1.5 bg-olive" aria-hidden="true" />
            <span>{portfolioData.hero.eyebrow}</span>
          </p>
          <p className="hidden text-ink-muted sm:block">
            18.5204° N · 73.8567° E — INDEX 2026
          </p>
        </motion.div>

        {/* Centerpiece Experimental Display Headline */}
        <div className="my-auto py-10 sm:py-14 lg:py-16">
          <h1 className="font-sans text-[clamp(3rem,8.8vw,8.5rem)] font-medium leading-[1.01] tracking-[-0.042em] text-ink">
            <LineMaskReveal delay={0.04}>
              <span className="block">Building things</span>
            </LineMaskReveal>

            <LineMaskReveal delay={0.1}>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-5 sm:mt-1.5 lg:pl-[9vw]">
                <span>for the</span>
                <span className="hidden font-serif text-[clamp(1.45rem,2.4vw,2.35rem)] font-normal italic tracking-normal text-ink-secondary md:inline">
                  — full-stack systems &amp; applied AI
                </span>
              </span>
            </LineMaskReveal>

            <LineMaskReveal delay={0.16}>
              <span className="mt-2 inline-block sm:mt-3">
                <span className="relative inline-block bg-accent px-3 pt-[0.04em] pb-[0.14em] text-ink sm:px-5">
                  digital world.
                </span>
              </span>
            </LineMaskReveal>
          </h1>
        </div>

        {/* Lower Editorial Split: Supporting Introduction + CTAs + Scroll Indicator */}
        <div>
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: "left" }}
            className="h-px w-full bg-rule"
          />

          <div className="grid grid-cols-1 gap-8 pt-7 md:grid-cols-12 md:items-end lg:pt-9">
            {/* Supporting Copy */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EDITORIAL_EASE }}
              className="md:col-span-6 lg:col-span-5"
            >
              <p className="max-w-xl font-sans text-lg leading-[1.55] text-ink-secondary sm:text-xl">
                {portfolioData.hero.introduction}
              </p>
              <ul
                aria-label="Professional positioning"
                className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-ink-muted"
              >
                {POSITIONING_ROLES.map((role) => (
                  <li
                    key={role}
                    className="inline-flex items-center gap-2 border border-rule/80 bg-paper-elevated px-2 py-0.5 text-ink-secondary"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 md:col-span-6 md:justify-end lg:col-span-5 lg:justify-start"
            >
              <a
                href={portfolioData.hero.primaryCta.href}
                className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-olive"
              >
                <span>{portfolioData.hero.primaryCta.label}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>

              <a
                href={portfolioData.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 border border-ink/30 bg-transparent px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-paper-elevated"
              >
                <span>{portfolioData.hero.secondaryCta.label}</span>
              </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EDITORIAL_EASE }}
              className="hidden items-center justify-end lg:col-span-2 lg:flex"
            >
              <a
                href="#work"
                aria-label="Scroll to selected work"
                className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
              >
                <span>Scroll</span>
                <span className="relative flex h-9 w-5 items-start justify-center border border-ink/30 pt-1.5">
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? { y: 0 }
                        : { y: [0, 12, 0] }
                    }
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="block h-2 w-0.5 bg-ink"
                  />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
