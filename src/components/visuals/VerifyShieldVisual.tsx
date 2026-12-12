"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "../MotionPrimitives";

type PortalKey = "corporate" | "ops" | "candidate";

const PORTALS: Record<
  PortalKey,
  {
    label: string;
    tag: string;
    focus: string;
    modules: { name: string; status: string; note: string }[];
  }
> = {
  corporate: {
    label: "Public Platform",
    tag: "REVAMPED WEB",
    focus: "End-to-end corporate site redesign & critical rendering optimization",
    modules: [
      {
        name: "Initial Application Load",
        status: "-70% TIME",
        note: "Bundle, asset, and hydration optimization across initial entry path",
      },
      {
        name: "Security & Headers",
        status: "HARDENED",
        note: "Strict CSP/headers, sanitization, and request rate limiting",
      },
    ],
  },
  ops: {
    label: "Enterprise Portals",
    tag: "MULTI-PORTAL",
    focus: "Verification workflows, analytics dashboards, billing & invoicing",
    modules: [
      {
        name: "Verification & Reporting",
        status: "OPTIMIZED",
        note: "Improved dashboard visibility and database query execution",
      },
      {
        name: "Billing & Invoicing",
        status: "SHIPPED",
        note: "Structured enterprise invoicing and automated billing workflows",
      },
    ],
  },
  candidate: {
    label: "Candidate Outreach",
    tag: "IN-HOUSE SERVICE",
    focus: "Automated WhatsApp notification engine & candidate reminder pipeline",
    modules: [
      {
        name: "WhatsApp Dispatch Engine",
        status: "IN-HOUSE",
        note: "Event-driven notification delivery built and owned internally",
      },
      {
        name: "Reminder & Upload Checks",
        status: "VALIDATED",
        note: "Automated follow-up cadence paired with strict file validation",
      },
    ],
  },
};

const WORKFLOW_NODES = [
  "Case Trigger",
  "Sanitize & Validate",
  "WhatsApp Dispatch",
  "Reminder Cadence",
  "Portal Sync",
];

const SECURITY_CONTROLS = [
  "Input Sanitization",
  "Secure HTTP Headers",
  "Upload Validation",
  "Session Management",
  "Rate Limiting",
];

export function VerifyShieldVisual() {
  const [activePortal, setActivePortal] = useState<PortalKey>("corporate");
  const current = PORTALS[activePortal];

  return (
    <div className="border border-rule bg-paper-elevated">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper-recessed/70 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
          <span className="h-2 w-2 bg-olive" aria-hidden="true" />
          <span>VERIFYSHIELD // MULTI-PORTAL ARCHITECTURE</span>
        </div>
        <div
          role="tablist"
          aria-label="VerifyShield portal views"
          className="flex flex-wrap gap-1"
        >
          {(Object.keys(PORTALS) as PortalKey[]).map((key) => (
            <button
              key={key}
              id={`vs-tab-${key}`}
              role="tab"
              type="button"
              aria-selected={activePortal === key}
              aria-controls="vs-portal-panel"
              onClick={() => setActivePortal(key)}
              className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                activePortal === key
                  ? "border-ink bg-ink text-paper"
                  : "border-rule bg-paper text-ink-secondary hover:border-ink"
              }`}
            >
              {PORTALS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Verified Load Performance Callout + Active Portal Inspector */}
        <div className="border-b border-rule p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
          {/* Verified Outcome Metric Strip */}
          <div className="border border-ink/15 bg-paper p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                MEASURED ENGINEERING OUTCOME · INITIAL LOAD TIME
              </span>
              <span className="bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-ink">
                &minus;70% LOAD TIME
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] text-ink-muted">
                  <span>BASELINE INITIAL LOAD</span>
                  <span>100%</span>
                </div>
                <div className="h-2.5 w-full bg-paper-recessed">
                  <div className="h-full w-full bg-ink/25" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] text-ink">
                  <span className="font-medium">POST-REVAMP INITIAL LOAD</span>
                  <span className="font-semibold text-olive">30%</span>
                </div>
                <div className="h-2.5 w-full bg-paper-recessed">
                  <motion.div
                    initial={{ width: "100%" }}
                    whileInView={{ width: "30%" }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    className="h-full bg-olive"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Portal Detail */}
          <div
            id="vs-portal-panel"
            role="tabpanel"
            aria-labelledby={`vs-tab-${activePortal}`}
            className="mt-5"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePortal}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-olive">
                    {current.tag}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    ACTIVE VIEW
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-base font-medium text-ink">
                  {current.focus}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.modules.map((mod) => (
                    <div
                      key={mod.name}
                      className="border border-rule bg-paper p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-sm font-medium text-ink">
                          {mod.name}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-olive">
                          {mod.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {mod.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: WhatsApp Notification Flow & Security Spec */}
        <div className="flex flex-col justify-between bg-paper/70 p-5 sm:p-7 lg:col-span-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              IN-HOUSE WHATSAPP NOTIFICATION PIPELINE
            </p>
            <ol className="mt-3.5 space-y-2">
              {WORKFLOW_NODES.map((node, i) => (
                <li
                  key={node}
                  className="flex items-center gap-3 border border-rule bg-paper-elevated px-3 py-2"
                >
                  <span className="font-mono text-[10px] text-olive">
                    0{i + 1}
                  </span>
                  <span className="font-sans text-xs font-medium text-ink">
                    {node}
                  </span>
                  {i === 2 ? (
                    <span className="ml-auto bg-olive-soft px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-olive">
                      Core Service
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 border-t border-rule pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              SECURITY HARDENING CONTROLS
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SECURITY_CONTROLS.map((ctrl) => (
                <span
                  key={ctrl}
                  className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
