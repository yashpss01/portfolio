"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function About() {
  const { paragraphs, education } = portfolioData.about;

  return (
    <section
      id="about"
      aria-label="About"
      className="scroll-mt-16 py-16 md:scroll-mt-6 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader index="03" label="ABOUT" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Concise Personal Narrative */}
          <Reveal className="lg:col-span-7">
            <p className="font-sans text-[clamp(1.55rem,2.8vw,2.35rem)] font-medium leading-[1.22] tracking-[-0.025em] text-ink">
              {paragraphs[0]}
            </p>

            <div className="mt-6 space-y-4 text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {paragraphs.slice(1).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>

          {/* Compact Education Card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border border-rule bg-paper-elevated p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-rule pb-3.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-olive">EDUCATION</span>
                <span className="text-ink-muted">{education.period}</span>
              </div>

              <div className="mt-5">
                <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1.5 font-sans text-sm text-ink-secondary sm:text-base">
                  {education.institution}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {education.location}
                </p>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-rule pt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  CGPA
                </span>
                <span className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                  {education.cgpa}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
