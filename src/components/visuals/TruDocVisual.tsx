"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "../MotionPrimitives";

interface ForensicFinding {
  id: "kerning" | "signature" | "metadata";
  code: string;
  title: string;
  engine: "Deterministic Engine" | "Gemini Vision API";
  severity: "HIGH" | "MEDIUM";
  coords: string;
  detail: string;
}

const FINDINGS: ForensicFinding[] = [
  {
    id: "kerning",
    code: "R-01",
    title: "Typography & Glyph Metric Drift",
    engine: "Deterministic Engine",
    severity: "HIGH",
    coords: "x:148 y:214 w:162 h:28",
    detail:
      "Embedded font subset mismatch detected on numeric compensation line compared to surrounding baseline glyph table.",
  },
  {
    id: "signature",
    code: "R-02",
    title: "Signature Region Composite Boundary",
    engine: "Gemini Vision API",
    severity: "HIGH",
    coords: "x:274 y:388 w:136 h:54",
    detail:
      "Multimodal vision pass flagged local background luminance shift and sharp rectangular edge artifacts around signatory block.",
  },
  {
    id: "metadata",
    code: "R-03",
    title: "Incremental PDF Revision Trail",
    engine: "Deterministic Engine",
    severity: "MEDIUM",
    coords: "obj:14 /Trailer",
    detail:
      "Document header indicates original payroll export while trailing incremental update references an external PDF editor.",
  },
];

const METADATA_ROWS = [
  { key: "PDF Version", value: "1.7 (2 incremental revisions)" },
  { key: "Original Producer", value: "Enterprise Payroll Export v4.2" },
  { key: "Modified With", value: "External Vector Editor (Post-export)" },
  { key: "Embedded Fonts", value: "3 primary + 1 mismatched subset" },
  { key: "Pipeline Stack", value: "pdfjs-dist → Express → Gemini Vision" },
];

const AUDIT_TRAIL = [
  { step: "01", event: "PDF ingested & hashed", module: "Upload Workflow" },
  {
    step: "02",
    event: "Deterministic object & font parser completed",
    module: "Forensic Core",
  },
  {
    step: "03",
    event: "Rendered page snapshots inspected via Vision API",
    module: "Gemini Pipeline",
  },
  {
    step: "04",
    event: "3 inspectable regions pinned for human review",
    module: "Review Queue",
  },
];

type TabKey = "findings" | "metadata" | "audit";

export function TruDocVisual() {
  const [selectedId, setSelectedId] = useState<ForensicFinding["id"]>("kerning");
  const [activeTab, setActiveTab] = useState<TabKey>("findings");

  const activeFinding =
    FINDINGS.find((f) => f.id === selectedId) ?? FINDINGS[0];

  const selectFinding = (id: ForensicFinding["id"]) => {
    setSelectedId(id);
    setActiveTab("findings");
  };

  const regionFrameClass = (id: ForensicFinding["id"]) => {
    const isSelected = activeFinding.id === id;
    return isSelected
      ? "border-2 border-olive bg-accent/25 shadow-[0_0_0_1px_rgba(199,219,100,0.85)]"
      : "border border-dashed border-ink/35 bg-transparent hover:border-olive hover:bg-accent/12";
  };

  const regionBadgeClass = (id: ForensicFinding["id"]) => {
    const isSelected = activeFinding.id === id;
    return isSelected
      ? "bg-obsidian text-accent"
      : "bg-ink/80 text-paper group-hover:bg-obsidian group-hover:text-accent";
  };

  return (
    <div className="overflow-hidden border border-ink/20 bg-obsidian text-paper shadow-[0_24px_60px_-30px_rgba(20,20,19,0.45)]">
      {/* Top Workstation Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-border bg-obsidian-surface px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/85">
            TRUDOC // FORENSIC WORKBENCH
          </span>
          <span className="hidden border-l border-obsidian-border pl-3 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/45 sm:inline">
            SAMPLE CASE · SYNTHETIC DATA
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Under Review · 3 Signals
          </span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Document Forensic Canvas */}
        <div className="dark-grid-bg relative border-b border-obsidian-border p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
          {/* Canvas Toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
            <span>PAGE 01 / 01 · PDFJS-DIST CANVAS</span>
            <span className="text-accent">CLICK REGION TO INSPECT</span>
          </div>

          {/* Document Sheet Mockup with Anchored DOM Forensic Regions */}
          <div className="relative mx-auto max-w-[470px] border border-paper/15 bg-[#F6F3EC] p-5 text-ink shadow-xl sm:p-7">
            {/* Subtle Coordinate Ruler Ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-0 right-0 flex justify-between px-2 font-mono text-[8px] text-paper/35"
            >
              <span>0px</span>
              <span>120</span>
              <span>240</span>
              <span>360</span>
              <span>480</span>
            </div>

            {/* Region R-03: Document Header / Metadata Block */}
            <button
              type="button"
              onClick={() => selectFinding("metadata")}
              aria-label="Inspect forensic finding R-03: Incremental PDF Revision Trail"
              className={`group relative block w-full cursor-pointer p-3 pt-4 text-left transition-all duration-200 ${regionFrameClass(
                "metadata"
              )}`}
            >
              <span
                className={`absolute -top-2.5 left-2 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] ${regionBadgeClass(
                  "metadata"
                )}`}
              >
                R-03 · HEADER
              </span>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        SYNTHETIC SPECIMEN · NOT REAL DATA
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold tracking-tight text-ink">
                    Employment &amp; Compensation Statement
                  </p>
                </div>
                <span className="border border-ink/20 bg-paper-elevated px-2 py-0.5 font-mono text-[9px] text-ink-secondary">
                  REF #904-A
                </span>
              </div>
            </button>

            {/* Document Metadata Fields */}
            <div className="mt-4 grid grid-cols-2 gap-3 px-1 text-[11px]">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted">
                  SUBJECT IDENTIFIER
                </p>
                <p className="mt-0.5 font-medium text-ink">
                  Sample Applicant (synthetic)
                </p>
              </div>
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted">
                  ISSUE DATE
                </p>
                <p className="mt-0.5 font-medium text-ink">14 Oct 2026</p>
              </div>
            </div>

            {/* Region R-01: Compensation Table Block */}
            <button
              type="button"
              onClick={() => selectFinding("kerning")}
              aria-label="Inspect forensic finding R-01: Typography & Glyph Metric Drift"
              className={`group relative mt-5 block w-full cursor-pointer p-3.5 pt-4 text-left transition-all duration-200 ${regionFrameClass(
                "kerning"
              )}`}
            >
              <span
                className={`absolute -top-2.5 left-2 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] ${regionBadgeClass(
                  "kerning"
                )}`}
              >
                R-01 · GLYPH DRIFT
              </span>
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                <span>Declared Annual Gross</span>
                <span>Status</span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <span className="font-mono text-sm font-semibold tracking-[0.04em] text-ink">
                  INR 18,40,000.00
                </span>
                <span className="font-mono text-[9px] text-ink-secondary">
                  CONFIRMED
                </span>
              </div>
            </button>

            {/* Body Copy Lines */}
            <div className="mt-4 space-y-2 px-1" aria-hidden="true">
              <div className="h-1.5 w-full bg-ink/12" />
              <div className="h-1.5 w-11/12 bg-ink/12" />
              <div className="h-1.5 w-4/5 bg-ink/12" />
            </div>

            {/* Footer & Region R-02: Signatory Block */}
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-ink/15 pt-5">
              <div className="px-1">
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted">
                  DOCUMENT HASH
                </p>
                <p className="mt-0.5 font-mono text-[9px] text-ink-secondary">
                  sha256:8f4a...c29e
                </p>
              </div>

              <button
                type="button"
                onClick={() => selectFinding("signature")}
                aria-label="Inspect forensic finding R-02: Signature Region Composite Boundary"
                className={`group relative cursor-pointer px-4 py-2.5 pt-3.5 text-right transition-all duration-200 ${regionFrameClass(
                  "signature"
                )}`}
              >
                <span
                  className={`absolute -top-2.5 left-2 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] ${regionBadgeClass(
                    "signature"
                  )}`}
                >
                  R-02 · SPLICE
                </span>
                <svg
                  viewBox="0 0 120 34"
                  className="ml-auto h-7 w-24 text-ink/80"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 26 C18 8, 28 30, 40 16 C50 6, 56 26, 70 18 C82 11, 95 22, 114 14"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted">
                  Authorized Signatory
                </p>
              </button>
            </div>
          </div>

          {/* Active Region Coordinate Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-obsidian-border bg-obsidian-surface/90 px-3.5 py-2 font-mono text-[10px]">
            <span className="text-paper/65">
              ACTIVE REGION:{" "}
              <strong className="text-accent">{activeFinding.code}</strong>
            </span>
            <span className="text-paper/50">{activeFinding.coords}</span>
          </div>
        </div>

        {/* Right: Inspector Panel */}
        <div className="flex flex-col justify-between bg-obsidian-surface/55 p-5 sm:p-6 lg:col-span-5">
          <div>
            {/* Panel Tabs */}
            <div
              role="tablist"
              aria-label="Forensic inspector panels"
              className="grid grid-cols-3 border border-obsidian-border bg-obsidian p-1 font-mono text-[10px] uppercase tracking-[0.12em]"
            >
              {(
                [
                  { key: "findings", label: "Findings (3)" },
                  { key: "metadata", label: "Metadata" },
                  { key: "audit", label: "Audit Trail" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  id={`trudoc-tab-${tab.key}`}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === tab.key}
                  aria-controls={`trudoc-panel-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`cursor-pointer px-2 py-2 text-center transition-colors ${
                    activeTab === tab.key
                      ? "bg-accent font-medium text-ink"
                      : "text-paper/60 hover:text-paper"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div
              id={`trudoc-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`trudoc-tab-${activeTab}`}
              className="mt-5 min-h-[290px]"
            >
              <AnimatePresence mode="wait">
                {activeTab === "findings" ? (
                  <motion.div
                    key="findings"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    {FINDINGS.map((finding) => {
                      const isSelected = finding.id === activeFinding.id;
                      return (
                        <button
                          key={finding.id}
                          type="button"
                          onClick={() => setSelectedId(finding.id)}
                          className={`w-full cursor-pointer border p-3.5 text-left transition-colors ${
                            isSelected
                              ? "border-accent/70 bg-obsidian"
                              : "border-obsidian-border bg-obsidian/45 hover:border-paper/30"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                            <span className="flex items-center gap-2">
                              <span
                                className={
                                  isSelected
                                    ? "font-semibold text-accent"
                                    : "text-paper/60"
                                }
                              >
                                {finding.code}
                              </span>
                              <span className="text-paper/45">
                                {finding.engine}
                              </span>
                            </span>
                            <span
                              className={`px-1.5 py-0.5 text-[9px] ${
                                finding.severity === "HIGH"
                                  ? "bg-accent/15 text-accent"
                                  : "bg-paper/10 text-paper/75"
                              }`}
                            >
                              {finding.severity}
                            </span>
                          </div>
                          <p className="mt-2 font-sans text-sm font-medium text-paper">
                            {finding.title}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-paper/65">
                            {finding.detail}
                          </p>
                        </button>
                      );
                    })}
                  </motion.div>
                ) : null}

                {activeTab === "metadata" ? (
                  <motion.div
                    key="metadata"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="divide-y divide-obsidian-border border border-obsidian-border bg-obsidian"
                  >
                    {METADATA_ROWS.map((row) => (
                      <div
                        key={row.key}
                        className="flex flex-col gap-1 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50">
                          {row.key}
                        </span>
                        <span className="font-mono text-xs text-paper/90">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                ) : null}

                {activeTab === "audit" ? (
                  <motion.div
                    key="audit"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-3 border border-obsidian-border bg-obsidian p-4"
                  >
                    {AUDIT_TRAIL.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-start gap-3 border-b border-obsidian-border/70 pb-3 last:border-b-0 last:pb-0"
                      >
                        <span className="font-mono text-[10px] text-accent">
                          {item.step}
                        </span>
                        <div className="flex-1">
                          <p className="text-xs font-medium text-paper">
                            {item.event}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45">
                            {item.module}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Architecture Footnote */}
          <div className="mt-5 border-t border-obsidian-border pt-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/45">
            PERN ARCHITECTURE · DETERMINISTIC + GEMINI VISION PIPELINE
          </div>
        </div>
      </div>
    </div>
  );
}
