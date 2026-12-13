"use client";

import React from "react";
import Link from "next/link";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { HairlineRule, Reveal, SectionHeader } from "./MotionPrimitives";
import { ProjectVisual } from "./visuals/ProjectVisual";
import { ExternalLinkButton } from "./ExternalLinkButton";

function ProjectSpread({ project }: { project: ProjectItem }) {
  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="py-14 first:pt-2 md:py-20"
    >
      {/* Spread header */}
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="bg-ink px-2 py-0.5 text-paper">
                PROJECT {project.number}
              </span>
              <span className="font-medium text-olive">{project.category}</span>
            </div>

            <div className="mt-4 flex items-baseline gap-5">
              <span
                aria-hidden="true"
                className="hidden select-none font-sans text-[clamp(3.25rem,5.5vw,5rem)] font-light leading-none tracking-[-0.05em] text-ink/18 sm:inline"
              >
                {project.number}
              </span>
              <h3
                id={`project-title-${project.id}`}
                className="font-sans text-[clamp(2.4rem,5.8vw,4.75rem)] font-medium leading-[0.94] tracking-[-0.04em] text-ink"
              >
                <Link
                  href={`/work/${project.id}`}
                  className="transition-colors hover:text-olive"
                >
                  {project.title}
                </Link>
              </h3>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-base leading-[1.6] text-ink-secondary sm:text-lg">
              {project.summary}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              ROLE · {project.role}
            </p>
            {project.credit ? (
              <p className="mt-1.5 inline-block border-l-2 border-olive pl-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                {project.credit}
              </p>
            ) : null}
          </div>
        </div>
      </Reveal>

      {/* Existing interactive visual demonstration */}
      <Reveal delay={0.08} className="mt-8 md:mt-10">
        <ProjectVisual id={project.id} note={project.visualNote} />
      </Reveal>

      {/* Unified contributions + stack & case study */}
      <Reveal delay={0.12} className="mt-8 md:mt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Single concise contributions block (+ verified outcome when applicable) */}
          <div className="lg:col-span-7">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              CONTRIBUTIONS
            </h4>

            {project.verifiedOutcome ? (
              <div className="mt-3.5 inline-flex flex-wrap items-center gap-2.5 border border-ink/15 bg-paper-elevated px-3.5 py-2">
                <span className="bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Verified Outcome
                </span>
                <span className="font-sans text-sm font-medium text-ink">
                  {project.verifiedOutcome}
                </span>
              </div>
            ) : null}

            <ul className="mt-4 space-y-2.5">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.6] text-ink-secondary sm:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-olive"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack + Case study navigation */}
          <div className="flex flex-col justify-between gap-6 border-t border-rule pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                TECHNOLOGIES
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/work/${project.id}`}
                className="group inline-flex items-center gap-3 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-olive"
              >
                <span>Case study &amp; architecture</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
              {project.links?.map((link) => (
                <ExternalLinkButton key={link.href} {...link} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-label="Selected work"
      className="scroll-mt-16 py-20 md:scroll-mt-6 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="SELECTED WORK"
          aside="03 FEATURED PROJECTS"
          title="Selected engineering & applied AI products."
        />

        <div>
          {portfolioData.projects.map((project, idx) => (
            <React.Fragment key={project.id}>
              {idx > 0 ? <HairlineRule /> : null}
              <ProjectSpread project={project} />
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
