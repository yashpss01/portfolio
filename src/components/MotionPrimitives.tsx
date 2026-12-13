"use client";

import React from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function EditorialMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.52,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function LineMaskReveal({
  children,
  className = "",
  delay = 0,
}: LineMaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`overflow-hidden pb-[0.16em] -mb-[0.16em] ${className}`}>
      <motion.div
        initial={
          prefersReducedMotion ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0.3 }
        }
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.62,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HairlineRule({
  className = "",
  delay = 0,
  dark = false,
}: {
  className?: string;
  delay?: number;
  dark?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={`h-px w-full ${
        dark ? "bg-obsidian-border" : "bg-rule"
      } ${className}`}
    />
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  title?: string;
  aside?: string;
  dark?: boolean;
}

export function SectionHeader({
  index,
  label,
  title,
  aside,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className={title ? "mb-12 md:mb-16" : "mb-9 md:mb-12"}>
      <HairlineRule dark={dark} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
        <div className="flex items-center gap-3">
          <span
            className={
              dark ? "text-accent font-medium" : "text-olive font-medium"
            }
          >
            {index}
          </span>
          <span className={dark ? "text-paper/35" : "text-ink-muted"}>/</span>
          <span className={dark ? "text-paper/80" : "text-ink-secondary"}>
            {label}
          </span>
        </div>
        {aside ? (
          <span className={dark ? "text-paper/50" : "text-ink-muted"}>
            {aside}
          </span>
        ) : null}
      </div>
      {title ? (
        <Reveal delay={0.08} className="mt-8 md:mt-10">
          <h2
            className={`max-w-4xl font-sans text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] ${
              dark ? "text-paper" : "text-ink"
            }`}
          >
            {title}
          </h2>
        </Reveal>
      ) : null}
    </div>
  );
}
