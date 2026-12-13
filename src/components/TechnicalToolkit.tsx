"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function TechnicalToolkit() {
  return (
    <section
      id="toolkit"
      aria-label="Technical toolkit"
      className="scroll-mt-16 py-16 md:scroll-mt-6 md:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader index="04" label="TECHNICAL TOOLKIT" />

        <div className="grid grid-cols-1 border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.toolkit.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.03}
              className="group flex flex-col border-r border-b border-rule bg-paper p-5 transition-colors duration-300 hover:bg-paper-elevated sm:p-6"
            >
              <h3 className="font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors duration-200 group-hover:border-ink/25 group-hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
