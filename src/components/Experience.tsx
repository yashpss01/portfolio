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
                  {/* Left: company + role timeline */}
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                      {item.period}
                    </p>
                    <h3 className="mt-4 font-sans text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                      {item.company}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                      {item.legalName} · {item.location}
                    </p>

                    <ol
                      aria-label={`Roles at ${item.company}`}
                      className="relative mt-8 space-y-6 border-l border-rule pl-6"
                    >
                      {item.roles.map((role) => (
                        <li key={role.title + role.period} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute top-1.5 -left-[29px] h-2.5 w-2.5 ${
                              role.current
                                ? "bg-olive ring-4 ring-olive-soft"
                                : "border border-ink/40 bg-paper"
                            }`}
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-sans text-base font-medium text-ink">
                              {role.title}
                            </p>
                            <span
                              className={`px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                                role.current
                                  ? "bg-olive-soft text-olive"
                                  : "border border-rule text-ink-secondary"
                              }`}
                            >
                              {role.type}
                            </span>
                            {role.current ? (
                              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-olive">
                                · Current
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                            {role.period}
                          </p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-8 flex flex-wrap gap-1.5">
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

                  {/* Right: outcome narrative */}
                  <div className="lg:col-span-8 lg:border-l lg:border-rule lg:pl-12">
                    <p className="max-w-2xl font-sans text-lg leading-[1.6] text-ink sm:text-xl">
                      {item.summary}
                    </p>

                    <ul className="mt-8 divide-y divide-rule border-y border-rule">
                      {item.highlights.map((highlight, idx) => (
                        <li
                          key={highlight.area}
                          className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                        >
                          <span className="font-mono text-[11px] text-olive sm:col-span-1">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="sm:col-span-11">
                            <p className="font-sans text-[15px] font-medium tracking-[-0.01em] text-ink">
                              {highlight.area}
                            </p>
                            <p className="mt-1 text-sm leading-[1.65] text-ink-secondary sm:text-[15px]">
                              {highlight.detail}
                            </p>
                          </div>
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
