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
      className="scroll-mt-16 pt-10 pb-20 md:scroll-mt-6 md:pt-12 md:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader index="05" label="RECOGNITION" />

        <Reveal>
          <div className="grid grid-cols-1 gap-6 border border-rule bg-paper-elevated p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-block bg-olive-soft px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-olive">
                {recognition.issuer}
              </span>

              <h3 className="mt-4 font-sans text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                {recognition.title}
              </h3>

              <p className="mt-2.5 max-w-2xl font-sans text-sm leading-[1.65] text-ink-secondary sm:text-base">
                {recognition.description}
              </p>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Signed by {recognition.signatory} · {recognition.date}
              </p>
            </div>

            <div className="flex items-start border-t border-rule pt-5 lg:col-span-4 lg:justify-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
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
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
