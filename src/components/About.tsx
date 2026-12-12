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
      className="scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="ABOUT"
          aside="PERSPECTIVE & EDUCATION"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Personal Narrative */}
          <Reveal className="lg:col-span-7">
            <p className="font-sans text-[clamp(1.65rem,3.1vw,2.65rem)] font-medium leading-[1.2] tracking-[-0.028em] text-ink">
              {paragraphs[0]}
            </p>

            <div className="mt-8 space-y-6 text-base leading-[1.75] text-ink-secondary sm:text-lg">
              {paragraphs.slice(1).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="mt-10 border-l-2 border-olive pl-5">
              <p className="font-serif text-xl italic leading-snug text-ink sm:text-2xl">
                &ldquo;Understanding the problem behind a feature matters just as
                much as shipping the code.&rdquo;
              </p>
            </div>
          </Reveal>

          {/* Editorial Education & Profile Ledger */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="border border-rule bg-paper-elevated p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-rule pb-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-olive">EDUCATION</span>
                <span className="text-ink-muted">{education.period}</span>
              </div>

              <div className="mt-6">
                <h3 className="font-sans text-2xl font-medium tracking-[-0.025em] text-ink">
                  {education.degree}
                </h3>
                <p className="mt-2 font-sans text-base text-ink-secondary">
                  {education.institution}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {education.location}
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-2 divide-x divide-rule border-t border-rule pt-6">
                <div className="pr-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    ACADEMIC STANDING
                  </dt>
                  <dd className="mt-1.5 font-sans text-3xl font-medium tracking-[-0.03em] text-ink">
                    {education.cgpa}
                  </dd>
                  <dd className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-olive">
                    CGPA
                  </dd>
                </div>

                <div className="pl-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    FOCUS AREAS
                  </dt>
                  <dd className="mt-2 space-y-1 font-mono text-xs text-ink-secondary">
                    <span className="block">Full-Stack Systems</span>
                    <span className="block">Applied AI / ML</span>
                    <span className="block">Product Engineering</span>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
