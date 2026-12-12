import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { ExternalLinkButton } from "@/components/ExternalLinkButton";
import {
  HairlineRule,
  Reveal,
  SectionHeader,
} from "@/components/MotionPrimitives";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Case study not found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study | ${portfolioData.person.name}`,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { caseStudy } = project;
  const currentIndex = portfolioData.projects.findIndex(
    (p) => p.id === project.id
  );
  const prevProject =
    portfolioData.projects[
      (currentIndex - 1 + portfolioData.projects.length) %
        portfolioData.projects.length
    ];
  const nextProject =
    portfolioData.projects[(currentIndex + 1) % portfolioData.projects.length];

  const hasOwned = caseStudy.owned.length > 0;

  return (
    <>
      <Navbar />
      <div className="md:pl-[76px]">
        <main
          id="main-content"
          className="bg-paper pt-20 pb-20 sm:pt-24 md:pt-12 md:pb-28"
        >
        <div id="top" className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Top Breadcrumb Rail */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 font-mono text-[11px] uppercase tracking-[0.15em]">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:-translate-x-1"
              >
                &larr;
              </span>
              <span>Back to selected work</span>
            </Link>
            <span className="text-ink-muted">
              CASE STUDY {project.number} / 0{portfolioData.projects.length}
            </span>
          </div>

          {/* Case Study Header */}
          <header className="pt-10 pb-12 md:pt-14 md:pb-16">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="bg-ink px-2.5 py-1 text-paper">
                PROJECT {project.number}
              </span>
              <span className="font-medium text-olive">{project.category}</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="font-sans text-[clamp(2.85rem,7.5vw,6.75rem)] font-medium leading-[0.94] tracking-[-0.042em] text-ink">
                  {project.title}
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="font-sans text-lg leading-[1.6] text-ink-secondary sm:text-xl">
                  {project.summary}
                </p>

                {project.links && project.links.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {project.links.map((link) => (
                      <ExternalLinkButton key={link.href} {...link} />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Attribution / Scope Disclosure Notice (when present) */}
            {caseStudy.note ? (
              <div
                role="note"
                className="mt-8 border-l-2 border-olive bg-paper-elevated px-5 py-4 sm:px-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-olive">
                  AUTHORSHIP &amp; ATTRIBUTION
                </p>
                <p className="mt-1.5 max-w-3xl font-sans text-sm leading-[1.65] text-ink-secondary sm:text-[15px]">
                  {caseStudy.note}
                </p>
              </div>
            ) : null}

            {/* Metadata Strip */}
            <dl className="mt-10 grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="py-4 sm:pr-6 lg:py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  PERIOD
                </dt>
                <dd className="mt-1.5 font-sans text-sm font-medium text-ink">
                  {caseStudy.period}
                </dd>
              </div>
              <div className="py-4 sm:pl-6 lg:px-6 lg:py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  CONTEXT
                </dt>
                <dd className="mt-1.5 font-sans text-sm font-medium text-ink">
                  {caseStudy.context}
                </dd>
              </div>
              <div className="py-4 sm:border-t sm:border-rule sm:pr-6 lg:border-t-0 lg:px-6 lg:py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  MY ROLE
                </dt>
                <dd className="mt-1.5 font-sans text-sm font-medium text-ink">
                  {project.role}
                </dd>
              </div>
              <div className="py-4 sm:border-t sm:border-rule sm:pl-6 lg:border-t-0 lg:pl-6 lg:py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  TEAM
                </dt>
                <dd className="mt-1.5 font-sans text-sm font-medium text-ink">
                  {caseStudy.team}
                </dd>
              </div>
            </dl>
          </header>

          {/* Interactive Interface Illustration with Visible Disclosure */}
          <Reveal>
            <ProjectVisual id={project.id} note={project.visualNote} />
          </Reveal>

          {/* 01 / Problem & Stack */}
          <section className="py-20 md:py-24" aria-label="Problem context">
            <SectionHeader
              index="01"
              label="PROBLEM & CONTEXT"
              aside="WHY IT EXISTS"
            />
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="space-y-5 lg:col-span-7">
                {caseStudy.problem.map((para, idx) => (
                  <p
                    key={para}
                    className={
                      idx === 0
                        ? "font-sans text-xl leading-[1.5] font-medium tracking-[-0.015em] text-ink sm:text-2xl"
                        : "font-sans text-base leading-[1.7] text-ink-secondary sm:text-lg"
                    }
                  >
                    {para}
                  </p>
                ))}
              </Reveal>

              <Reveal
                delay={0.08}
                className="border-t border-rule pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  TECHNOLOGY STACK
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-rule bg-paper-elevated px-3 py-1.5 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          {/* 02 / Ownership & Contributions */}
          <section className="py-16 md:py-20" aria-label="Scope and contributions">
            <SectionHeader
              index="02"
              label="SCOPE & OWNERSHIP"
              aside={hasOwned ? "OWNED VS. CONTRIBUTED" : "MY CONTRIBUTIONS"}
            />

            {hasOwned ? (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <Reveal className="border border-rule bg-paper-elevated p-6 sm:p-8 lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-olive">OWNED END-TO-END</span>
                    <span className="text-ink-muted">
                      {String(caseStudy.owned.length).padStart(2, "0")} AREAS
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {caseStudy.owned.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-[1.65] text-ink sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-olive"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  delay={0.08}
                  className="border border-rule bg-paper p-6 sm:p-8 lg:col-span-6"
                >
                  <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-ink-secondary">
                      CONTRIBUTED ALONGSIDE TEAM
                    </span>
                    <span className="text-ink-muted">
                      {String(caseStudy.contributed.length).padStart(2, "0")}{" "}
                      AREAS
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {caseStudy.contributed.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-[1.65] text-ink-secondary sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ink/40"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            ) : (
              <Reveal className="border border-rule bg-paper-elevated p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-olive">
                    MY CONTRIBUTIONS TO THE TEAM PROJECT
                  </span>
                  <span className="text-ink-muted">
                    {String(caseStudy.contributed.length).padStart(2, "0")} AREAS
                  </span>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {caseStudy.contributed.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-ink sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-olive"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </section>

          {/* 03 / Architecture & Execution Flow */}
          <section className="py-16 md:py-20" aria-label="System architecture">
            <SectionHeader
              index="03"
              label="SYSTEM ARCHITECTURE"
              aside="LAYERS & DATA FLOW"
            />

            {/* Layer Table */}
            <Reveal>
              <div className="divide-y divide-rule border-y border-rule">
                {caseStudy.architecture.map((row, idx) => (
                  <div
                    key={row.layer}
                    className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                  >
                    <div className="flex items-baseline gap-3 lg:col-span-3">
                      <span className="font-mono text-[11px] text-olive">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                        {row.layer}
                      </h3>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="font-mono text-xs text-ink-secondary">
                        {row.tech}
                      </p>
                    </div>
                    <div className="lg:col-span-6">
                      <p className="text-sm leading-[1.65] text-ink-secondary sm:text-[15px]">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Pipeline Flow */}
            <Reveal delay={0.1} className="mt-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                END-TO-END FLOW
              </p>
              <ol className="mt-4 grid grid-cols-1 border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-5">
                {caseStudy.flow.map((item, idx) => (
                  <li
                    key={item.step}
                    className="border-r border-b border-rule bg-paper-elevated p-5"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-olive">
                        STEP {String(idx + 1).padStart(2, "0")}
                      </span>
                      {idx < caseStudy.flow.length - 1 ? (
                        <span aria-hidden="true" className="text-ink-muted">
                          &rarr;
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 font-sans text-base font-medium text-ink">
                      {item.step}
                    </p>
                    <p className="mt-1.5 text-xs leading-[1.6] text-ink-secondary">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          {/* 04 / Key Engineering Decisions */}
          <section className="py-16 md:py-20" aria-label="Engineering decisions">
            <SectionHeader
              index="04"
              label="KEY DECISIONS"
              aside="TRADE-OFFS & RATIONALE"
            />
            <div className="grid grid-cols-1 border-t border-l border-rule md:grid-cols-2">
              {caseStudy.decisions.map((decision, idx) => (
                <Reveal
                  key={decision.title}
                  delay={idx * 0.05}
                  className="border-r border-b border-rule bg-paper p-6 sm:p-8"
                >
                  <span className="font-mono text-[11px] text-olive">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-sans text-xl font-medium tracking-[-0.02em] text-ink">
                    {decision.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {decision.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 05 / Outcomes */}
          <section className="py-16 md:py-20" aria-label="Outcomes">
            <SectionHeader
              index="05"
              label="OUTCOMES"
              aside="WHAT SHIPPED"
            />
            <Reveal>
              <ul className="divide-y divide-rule border-y border-rule">
                {caseStudy.outcomes.map((outcome, idx) => (
                  <li
                    key={outcome}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-[11px] text-olive sm:col-span-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="font-sans text-base font-medium leading-[1.6] text-ink sm:col-span-11 sm:text-lg">
                      {outcome}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {/* Previous / Next Case Study Navigation */}
          <nav aria-label="Other case studies" className="pt-8">
            <HairlineRule />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href={`/work/${prevProject.id}`}
                className="group border border-rule bg-paper-elevated p-6 transition-colors hover:border-ink"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  &larr; PREVIOUS CASE STUDY
                </p>
                <p className="mt-2 font-sans text-2xl font-medium tracking-[-0.03em] text-ink transition-colors group-hover:text-olive">
                  {prevProject.number} · {prevProject.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                  {prevProject.category}
                </p>
              </Link>

              <Link
                href={`/work/${nextProject.id}`}
                className="group border border-rule bg-paper-elevated p-6 text-left transition-colors hover:border-ink sm:text-right"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  NEXT CASE STUDY &rarr;
                </p>
                <p className="mt-2 font-sans text-2xl font-medium tracking-[-0.03em] text-ink transition-colors group-hover:text-olive">
                  {nextProject.number} · {nextProject.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                  {nextProject.category}
                </p>
              </Link>
            </div>
          </nav>
        </div>
        </main>
        <Contact />
      </div>
    </>
  );
}
