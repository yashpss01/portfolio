"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function TechnicalToolkit() {
  return (
    <section
      id="toolkit"
      aria-label="Technical toolkit"
      className="scroll-mt-20 pt-24 pb-16 md:pt-32 md:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="TECHNICAL TOOLKIT"
          aside="SYSTEMS & STACK"
          title="Tools I build and ship with."
        />

        <div className="grid grid-cols-1 border-t border-l border-rule md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.toolkit.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.04}
              className="group flex flex-col border-r border-b border-rule bg-paper p-6 transition-colors duration-300 hover:bg-paper-elevated sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-olive">{group.index}</span>
                  <span className="text-ink-muted">
                    {group.items.length} TOOLS
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-medium tracking-[-0.025em] text-ink">
                  {group.category}
                </h3>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-rule bg-paper-elevated px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors duration-200 group-hover:border-ink/25 group-hover:text-ink"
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
