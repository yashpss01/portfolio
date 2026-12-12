"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import {
  EDITORIAL_EASE,
  HairlineRule,
  Reveal,
  SectionHeader,
} from "./MotionPrimitives";
import { TruDocVisual } from "./visuals/TruDocVisual";
import { VerifyShieldVisual } from "./visuals/VerifyShieldVisual";
import { AltCredVisual } from "./visuals/AltCredVisual";

function renderProjectVisual(id: ProjectItem["id"]) {
  switch (id) {
    case "trudoc":
      return <TruDocVisual />;
    case "verifyshield":
      return <VerifyShieldVisual />;
    case "altcred":
      return <AltCredVisual />;
  }
}

function ProjectSpread({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="py-16 first:pt-2 md:py-24"
    >
      {/* Top Editorial Spread Header */}
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="bg-ink px-2 py-0.5 text-paper">
                PROJECT {project.number}
              </span>
              <span className="text-olive font-medium">{project.category}</span>
            </div>

            <div className="mt-4 flex items-baseline gap-5">
              <span
                aria-hidden="true"
                className="hidden font-sans text-[clamp(3.5rem,6vw,5.5rem)] font-light leading-none tracking-[-0.05em] text-ink/18 select-none sm:inline"
              >
                {project.number}
              </span>
              <h3
                id={`project-title-${project.id}`}
                className="font-sans text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.04em] text-ink"
              >
                {project.title}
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
          </div>
        </div>
      </Reveal>

      {/* Interactive Product Interface Composition */}
      <Reveal delay={0.1} className="mt-10 md:mt-12">
        {renderProjectVisual(project.id)}
      </Reveal>

      {/* Contributions, Outcomes, and Tech Stack Grid */}
      <Reveal delay={0.14} className="mt-10 md:mt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Specific Contributions */}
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

          {/* Outcomes + Stack + Expandable Case Study Trigger */}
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
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-olive"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    &#8599;
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls={`case-study-${project.id}`}
                className="group inline-flex cursor-pointer items-center gap-3 border border-ink bg-transparent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>
                  {expanded
                    ? "Close architectural notes"
                    : "Explore case study & architecture"}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-block transition-transform duration-300 ${
                    expanded ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Expandable Architectural Case Study Panel */}
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            id={`case-study-${project.id}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <div className="mt-10 border border-ink/20 bg-paper-elevated p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-olive">
                  CASE DOSSIER // {project.title}
                </span>
                <span className="text-ink-muted">
                  ENGINEERING &amp; PRODUCT NOTES
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h5 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    PROBLEM CONTEXT
                  </h5>
                  <p className="mt-3 text-sm leading-[1.65] text-ink-secondary">
                    {project.caseStudy.context}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h5 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    SYSTEM ARCHITECTURE
                  </h5>
                  <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-ink-secondary">
                    {project.caseStudy.architecture.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-olive"
                        >
                          &mdash;
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <h5 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    ENGINEERING EXECUTION
                  </h5>
                  <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-ink-secondary">
                    {project.caseStudy.contributions.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-olive"
                        >
                          &mdash;
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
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
