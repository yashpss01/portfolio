"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="scroll-mt-16 py-16 md:scroll-mt-6 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader index="02" label="EXPERIENCE" />

        {portfolioData.experience.map((item) => (
          <Reveal key={item.id}>
            <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Company & Role Progression */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-olive">
                  {item.period}
                </p>
                <h3 className="mt-3 font-sans text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                  {item.company}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  {item.legalName} · {item.location}
                </p>

                <ol
                  aria-label={`Roles at ${item.company}`}
                  className="relative mt-6 space-y-5 border-l border-rule pl-5"
                >
                  {item.roles.map((role) => (
                    <li key={role.title + role.period} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute top-1.5 -left-[25px] h-2.5 w-2.5 ${
                          role.current
                            ? "bg-olive ring-4 ring-olive-soft"
                            : "border border-ink/40 bg-paper"
                        }`}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-sans text-[15px] font-medium text-ink">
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
                      </div>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        {role.period}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Right: One-sentence overview + 3 concise achievements + project cross-reference */}
              <div className="lg:col-span-8 lg:border-l lg:border-rule lg:pl-12">
                <p className="max-w-2xl font-sans text-lg leading-[1.55] text-ink sm:text-xl">
                  {item.summary}
                </p>

                <ul className="mt-6 divide-y divide-rule border-y border-rule">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={highlight.area}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline"
                    >
                      <span className="font-mono text-[11px] text-olive sm:col-span-1">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="sm:col-span-11">
                        <p className="font-sans text-[15px] font-medium tracking-[-0.01em] text-ink">
                          {highlight.area}
                        </p>
                        <p className="mt-1 text-sm leading-[1.6] text-ink-secondary">
                          {highlight.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                {item.projectRef ? (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-secondary">
                    <p>{item.projectRef.note}</p>
                    <Link
                      href={item.projectRef.href}
                      className="editorial-link shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:text-olive"
                    >
                      {item.projectRef.label} &rarr;
                    </Link>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
