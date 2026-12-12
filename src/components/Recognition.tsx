"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Recognition() {
  const { recognition } = portfolioData;

  return (
    <section
      id="recognition"
      aria-label="Recognition"
      className="scroll-mt-20 pt-8 pb-24 md:pt-12 md:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          label="RECOGNITION"
          aside="VERIFIED REFERENCE"
        />

        <Reveal>
          <div className="grid grid-cols-1 gap-8 border border-rule bg-paper-elevated p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="bg-olive-soft px-2.5 py-1 text-olive">
                  {recognition.issuer}
                </span>
                <span className="text-ink-muted">DOCUMENT REFERENCE</span>
              </div>

              <h3 className="mt-5 font-sans text-2xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                {recognition.title}
              </h3>

              <p className="mt-3 max-w-2xl font-sans text-base leading-[1.65] text-ink-secondary">
                {recognition.description}
              </p>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Signed by {recognition.signatory} · {recognition.date}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 border-t border-rule pt-6 lg:col-span-4 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <a
                href={recognition.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-olive"
              >
                <span>Open Letter (PDF)</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
              </a>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted lg:text-right">
                Opens in a new tab
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
