"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "../MotionPrimitives";

interface ShapFeature {
  name: string;
  impact: number; // -1 to +1 illustrative attribution direction
  note: string;
}

interface ApplicantSample {
  id: "a" | "b";
  label: string;
  ruleGate: string;
  modelTier: string;
  summary: string;
  features: ShapFeature[];
}

const SAMPLES: Record<"a" | "b", ApplicantSample> = {
  a: {
    id: "a",
    label: "Illustrative Case A",
    ruleGate: "PASSED POLICY GATES",
    modelTier: "FAVORABLE RISK BAND",
    summary:
      "Consistent cash-flow regularity and utility punctuality outweigh thin traditional bureau depth.",
    features: [
      {
        name: "Utility & Bill Punctuality",
        impact: 0.78,
        note: "Positive SHAP contribution",
      },
      {
        name: "Monthly Cash-Flow Stability",
        impact: 0.62,
        note: "Positive SHAP contribution",
      },
      {
        name: "Savings Retention Ratio",
        impact: 0.34,
        note: "Moderate positive driver",
      },
      {
        name: "Thin Traditional Credit File",
        impact: -0.26,
        note: "Offset by alternative signals",
      },
    ],
  },
  b: {
    id: "b",
    label: "Illustrative Case B",
    ruleGate: "POLICY REVIEW FLAG",
    modelTier: "ELEVATED RISK BAND",
    summary:
      "High income volatility and recent obligation spikes surface explicitly for human underwriting review.",
    features: [
      {
        name: "Income Volatility Index",
        impact: -0.74,
        note: "Primary risk contributor",
      },
      {
        name: "Debt-to-Inflow Ratio",
        impact: -0.58,
        note: "Negative SHAP contribution",
      },
      {
        name: "Utility & Bill Punctuality",
        impact: 0.36,
        note: "Partial mitigating factor",
      },
      {
        name: "Account Tenure Stability",
        impact: 0.22,
        note: "Minor positive driver",
      },
    ],
  },
};

const SERVICES = [
  { name: "Next.js", role: "Explainability UI" },
  { name: "Node.js", role: "Orchestration API" },
  { name: "FastAPI + scikit-learn", role: "RF & SHAP Inference" },
  { name: "PostgreSQL + Docker", role: "Persistence & Runtime" },
];

export function AltCredVisual() {
  const [sampleKey, setSampleKey] = useState<"a" | "b">("a");
  const sample = SAMPLES[sampleKey];

  return (
    <div className="border border-rule bg-paper-elevated">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper-recessed/70 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
          <span className="h-2 w-2 bg-olive" aria-hidden="true" />
          <span>ALTCRED // SHAP EXPLAINABILITY MATRIX</span>
        </div>

        <div
          role="tablist"
          aria-label="Illustrative credit profiles"
          className="flex gap-1"
        >
          {(["a", "b"] as const).map((key) => (
            <button
              key={key}
              id={`altcred-tab-${key}`}
              role="tab"
              type="button"
              aria-selected={sampleKey === key}
              aria-controls="altcred-shap-panel"
              onClick={() => setSampleKey(key)}
              className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                sampleKey === key
                  ? "border-ink bg-ink text-paper"
                  : "border-rule bg-paper text-ink-secondary hover:border-ink"
              }`}
            >
              {SAMPLES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Bar */}
      <div className="grid grid-cols-1 divide-y divide-rule border-b border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-5 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            STAGE 01 · RULES
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-ink">
            {sample.ruleGate}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            STAGE 02 · RANDOM FOREST
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-olive">
            {sample.modelTier}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            STAGE 03 · INTERPRETABILITY
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-ink">
            SHAP FEATURE ATTRIBUTION
          </p>
        </div>
      </div>

      {/* SHAP Diverging Bar Chart */}
      <div
        id="altcred-shap-panel"
        role="tabpanel"
        aria-labelledby={`altcred-tab-${sampleKey}`}
        className="p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="max-w-xl font-sans text-sm text-ink-secondary">
            {sample.summary}
          </p>
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em]">
            <span className="flex items-center gap-1.5 text-ink-secondary">
              <span className="h-2 w-2 bg-olive" aria-hidden="true" />
              Positive Impact
            </span>
            <span className="flex items-center gap-1.5 text-ink-secondary">
              <span className="h-2 w-2 bg-ink" aria-hidden="true" />
              Risk Pressure
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {sample.features.map((feat) => {
            const isPositive = feat.impact >= 0;
            const magnitudePct = Math.round(Math.abs(feat.impact) * 100);
            return (
              <div
                key={feat.name}
                className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <p className="font-sans text-sm font-medium text-ink">
                    {feat.name}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted">
                    {feat.note}
                  </p>
                </div>

                {/* Diverging Bar Track */}
                <div className="grid grid-cols-2 items-center gap-0 sm:col-span-7">
                  {/* Negative half */}
                  <div className="flex h-6 items-center justify-end border-r border-ink/35 bg-paper pr-1">
                    {!isPositive ? (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${magnitudePct}%` }}
                        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                        className="h-3.5 bg-ink"
                      />
                    ) : null}
                  </div>
                  {/* Positive half */}
                  <div className="flex h-6 items-center justify-start bg-paper pl-1">
                    {isPositive ? (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${magnitudePct}%` }}
                        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                        className="h-3.5 bg-olive"
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Multi-Service Topology Strip */}
        <div className="mt-7 grid grid-cols-2 gap-2 border-t border-rule pt-5 sm:grid-cols-4">
          {SERVICES.map((svc) => (
            <div key={svc.name} className="border border-rule bg-paper px-3 py-2.5">
              <p className="font-mono text-[11px] font-medium text-ink">
                {svc.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                {svc.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
