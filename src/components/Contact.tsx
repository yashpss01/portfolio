"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="scroll-mt-16 bg-obsidian pt-24 pb-12 text-paper md:pt-32 md:pb-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          label="CONTACT"
          aside="START A CONVERSATION"
          dark
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          {/* Headline & Supporting Copy */}
          <Reveal className="lg:col-span-7">
            <h2 className="font-sans text-[clamp(2.5rem,6.5vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper">
              Have something{" "}
              <span className="font-serif font-normal italic text-accent">
                interesting
              </span>{" "}
              in mind?
            </h2>

            <p className="mt-7 max-w-xl font-sans text-lg leading-[1.6] text-paper/70 sm:text-xl">
              {portfolioData.contact.supporting}
            </p>
          </Reveal>

          {/* Direct Channels */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="divide-y divide-obsidian-border border-y border-obsidian-border">
              {portfolioData.contact.links.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <div
                    key={link.id}
                    className="group flex flex-wrap items-center justify-between gap-3 py-5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
                        <span>{link.label}</span>
                        {link.isPlaceholder ? (
                          <span className="border border-obsidian-border px-1.5 py-0.5 text-[9px] text-accent/85">
                            Placeholder URL
                          </span>
                        ) : null}
                      </div>
                      <a
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="mt-1 inline-flex items-center gap-2 break-all font-sans text-lg font-medium text-paper transition-colors hover:text-accent sm:text-xl"
                      >
                        <span>{link.displayValue}</span>
                        <span
                          aria-hidden="true"
                          className="text-sm text-paper/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        >
                          &#8599;
                        </span>
                      </a>
                    </div>

                    {link.copyValue ? (
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(link.copyValue!)}
                        className="cursor-pointer border border-obsidian-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75 transition-colors hover:border-accent hover:text-accent"
                      >
                        {copied ? "Copied" : "Copy"}
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Minimal Editorial Footer */}
        <div className="mt-20 flex flex-col gap-4 border-t border-obsidian-border pt-7 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-paper/85">
              {portfolioData.person.name}
            </span>
            <span aria-hidden="true">/</span>
            <span>&copy; {portfolioData.person.copyrightYear}</span>
          </div>

          <div className="flex items-center gap-6">
            <span>{portfolioData.person.location}</span>
            <a
              href="#top"
              className="text-paper/80 transition-colors hover:text-accent"
            >
              Back to top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
