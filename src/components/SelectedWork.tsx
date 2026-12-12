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
      className="py-16 first:pt-2 md:py-24"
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
                className="hidden select-none font-sans text-[clamp(3.5rem,6vw,5.5rem)] font-light leading-none tracking-[-0.05em] text-ink/18 sm:inline"
              >
                {project.number}
              </span>
              <h3
                id={`project-title-${project.id}`}
                className="font-sans text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.04em] text-ink"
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

      {/* Interface illustration */}
      <Reveal delay={0.1} className="mt-10 md:mt-12">
        <ProjectVisual id={project.id} note={project.visualNote} />
      </Reveal>

      {/* Contributions, outcomes, stack */}
      <Reveal delay={0.14} className="mt-10 md:mt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              KEY CONTRIBUTIONS
            </h4>
            <ul className="mt-4 space-y-3">
              {project.keyContributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm leading-[1.65] text-ink-secondary sm:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-olive"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-rule pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                OUTCOMES
              </h4>
              <ul className="mt-4 space-y-2.5">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="font-sans text-sm font-medium leading-[1.55] text-ink sm:text-[15px]"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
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

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/work/${project.id}`}
                className="group inline-flex items-center gap-3 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-olive"
              >
                <span>Read the full case study</span>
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
      className="scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="SELECTED WORK"
          aside="03 FEATURED SYSTEMS"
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
