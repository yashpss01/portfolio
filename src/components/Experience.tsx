"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="EXPERIENCE"
          aside="PRODUCTION OWNERSHIP"
          title="Shipping across systems, portals, and product surfaces."
        />

        <div className="space-y-12">
          {portfolioData.experience.map((item) => (
            <Reveal key={item.id}>
              <article className="relative border-t border-rule pt-10 md:pt-12">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left Timeline Rail */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 bg-olive"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                        {item.period}
                      </span>
                    </div>

                    {item.continuation ? (
                      <p className="mt-2 pl-5.5 font-mono text-[11px] uppercase tracking-[0.12em] text-olive">
                        {item.continuation}
                      </p>
                    ) : null}

                    <div className="mt-6 pl-5.5">
                      <h3 className="font-sans text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                        {item.company}
                      </h3>
                      <p className="mt-1.5 font-sans text-base font-medium text-ink-secondary">
                        {item.role}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        {item.location}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-1.5 pl-5.5">
                      {item.pillars.map((pillar) => (
                        <span
                          key={pillar}
                          className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary"
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Outcome Narrative */}
                  <div className="lg:col-span-8 lg:border-l lg:border-rule lg:pl-12">
                    <p className="max-w-2xl font-sans text-lg leading-[1.6] text-ink sm:text-xl">
                      {item.summary}
                    </p>

                    <ul className="mt-8 divide-y divide-rule border-y border-rule">
                      {item.highlights.map((highlight, idx) => (
                        <li
                          key={highlight}
                          className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                        >
                          <span className="font-mono text-[11px] text-olive sm:col-span-1">
                            0{idx + 1}
                          </span>
                          <p className="text-sm leading-[1.65] text-ink-secondary sm:col-span-11 sm:text-[15px]">
                            {highlight}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
