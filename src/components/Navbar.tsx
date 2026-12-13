"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const COLLAPSED_WIDTH = 76;
const EXPANDED_WIDTH = 268;

const SPRING_RAIL = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.85,
};

const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
};

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const isHome = pathname === "/";
  const isWorkSubpage = pathname.startsWith("/work/");
  const activeProjectSlug = isWorkSubpage ? pathname.replace("/work/", "") : "";
  const activeProject = portfolioData.projects.find(
    (p) => p.id === activeProjectSlug
  );

  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#top");
  const [puneTime, setPuneTime] = useState<string>("");
  const [scrollPct, setScrollPct] = useState<number>(0);

  const isExpanded = pinned || hovered || focusWithin;

  // Smooth spring scroll progress spine
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const pct = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setScrollPct((prev) => (prev === pct ? prev : pct));
  });

  // Live Pune IST clock
  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: portfolioData.availability.timezone,
        }).format(now);
        setPuneTime(`${formatted} IST`);
      } catch {
        setPuneTime("UTC+5:30");
      }
    };
    formatTime();
    const timer = window.setInterval(formatTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Active section tracking
  useEffect(() => {
    if (!isHome) {
      setActiveSection(isWorkSubpage ? "#work" : "");
      return;
    }

    const ids = ["top", "work", "experience", "about", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.2, 0.45] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, isWorkSubpage]);

  // Escape closes mobile drawer & collapses unpinned keyboard focus
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setFocusWithin(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const availabilityText = portfolioData.availability.activelyLooking
    ? portfolioData.availability.activeLabel
    : portfolioData.availability.neutralLabel;

  const resolveHref = (hashHref: string) =>
    isHome ? hashHref : `/${hashHref}`;

  return (
    <>
      {/* ================================================================ */}
      {/* DESKTOP KINETIC VERTICAL SIDEBAR (md+)                           */}
      {/* ================================================================ */}
      <motion.aside
        aria-label="Primary sidebar navigation"
        initial={false}
        animate={{
          width: isExpanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH,
        }}
        transition={
          prefersReducedMotion ? { duration: 0.01 } : SPRING_RAIL
        }
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setHoveredHref(null);
        }}
        onFocusCapture={(e) => {
          if (e.target.matches(":focus-visible")) {
            setFocusWithin(true);
          }
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
        className={`fixed inset-y-0 left-0 z-50 hidden flex-col justify-between overflow-hidden border-r border-rule bg-paper/95 backdrop-blur-md md:flex ${
          isExpanded
            ? "shadow-[18px_0_48px_-24px_rgba(20,20,19,0.22)]"
            : ""
        }`}
      >
        {/* Continuous vertical scroll-progress spine along right border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-[2px] bg-rule/50"
        >
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? scrollYProgress : smoothProgress,
              transformOrigin: "top",
            }}
            className="h-full w-full bg-olive"
          />
        </div>

        {/* TOP: Identity Monogram -> Expanded Wordmark + Pin Control */}
        <div className="relative border-b border-rule px-[18px] py-5">
          <div className="flex items-center">
            {isHome ? (
              <a
                href="#top"
                aria-label="Yash Pratap Singh Solanki — Back to top"
                className="group flex shrink-0 items-center gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink font-sans text-base font-bold tracking-[-0.04em] text-accent transition-colors duration-200 group-hover:bg-olive group-hover:text-paper">
                  Y.
                </span>
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isExpanded ? 1 : 0,
                    x: isExpanded ? 0 : -10,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  className="whitespace-nowrap pr-10"
                >
                  <span className="block font-sans text-base font-bold tracking-[-0.04em] text-ink">
                    {portfolioData.person.wordmark}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                    Software Engineer
                  </span>
                </motion.div>
              </a>
            ) : (
              <Link
                href="/"
                aria-label="Yash Pratap Singh Solanki — Home"
                className="group flex shrink-0 items-center gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink font-sans text-base font-bold tracking-[-0.04em] text-accent transition-colors duration-200 group-hover:bg-olive group-hover:text-paper">
                  Y.
                </span>
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isExpanded ? 1 : 0,
                    x: isExpanded ? 0 : -10,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  className="whitespace-nowrap pr-10"
                >
                  <span className="block font-sans text-base font-bold tracking-[-0.04em] text-ink">
                    {portfolioData.person.wordmark}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                    Back to index
                  </span>
                </motion.div>
              </Link>
            )}

            {/* Pin / Collapse Toggle (anchored right when expanded so it never squeezes Y.) */}
            <motion.button
              type="button"
              onClick={(e) => {
                if (pinned) {
                  setPinned(false);
                  setFocusWithin(false);
                  e.currentTarget.blur();
                } else {
                  setPinned(true);
                }
              }}
              aria-pressed={pinned}
              aria-label={pinned ? "Unpin sidebar" : "Pin sidebar open"}
              title={pinned ? "Unpin sidebar" : "Pin sidebar open"}
              initial={false}
              animate={{
                opacity: isExpanded ? 1 : 0,
                scale: isExpanded ? 1 : 0.85,
              }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
              className={`absolute right-4 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border font-mono text-[10px] transition-colors ${
                pinned
                  ? "border-ink bg-ink text-accent"
                  : "border-rule bg-paper-elevated text-ink-secondary hover:border-ink hover:text-ink"
              } ${isExpanded ? "pointer-events-auto" : "pointer-events-none"}`}
            >
              <span aria-hidden="true">{pinned ? "×" : "→"}</span>
            </motion.button>
          </div>
        </div>

        {/* CENTER: Kinetic Numbered Navigation Items */}
        <nav
          aria-label="Primary navigation"
          className="flex flex-1 flex-col justify-center px-3 py-6"
        >
          <ul
            className="space-y-1.5"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {portfolioData.navigation.map((item, idx) => {
              const isActive = activeSection === item.href;
              const isHoveredItem = hoveredHref === item.href;
              const href = resolveHref(item.href);
              const indexStr = String(idx + 1).padStart(2, "0");

              return (
                <li key={item.href} className="relative">
                  {/* Gliding Magnetic Hover Backdrop */}
                  {isHoveredItem ? (
                    <motion.span
                      layoutId="sidebar-hover-spotlight"
                      transition={
                        prefersReducedMotion ? { duration: 0.01 } : SPRING_PILL
                      }
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border border-rule bg-paper-elevated"
                    />
                  ) : null}

                  {/* Gliding Acid-Olive Active Indicator Bar */}
                  {isActive ? (
                    <motion.span
                      layoutId="sidebar-active-indicator"
                      transition={
                        prefersReducedMotion ? { duration: 0.01 } : SPRING_PILL
                      }
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 z-10 w-[3px] bg-olive"
                    />
                  ) : null}

                  <Link
                    href={href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`group relative z-10 flex items-center gap-3.5 px-2.5 py-3 transition-colors ${
                      isActive
                        ? "text-ink"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {/* Index Number Badge (always visible even when collapsed) */}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[11px] font-medium tracking-[0.06em] transition-colors duration-200 ${
                        isActive
                          ? "bg-accent text-ink"
                          : "border border-rule/80 bg-paper text-ink-muted group-hover:border-ink/40 group-hover:text-ink"
                      }`}
                    >
                      {indexStr}
                    </span>

                    {/* Staggered Label + Directional Arrow when Expanded */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isExpanded ? 1 : 0,
                        x: isExpanded ? 0 : -12,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.26,
                        delay:
                          prefersReducedMotion || !isExpanded
                            ? 0
                            : idx * 0.035,
                        ease: EDITORIAL_EASE,
                      }}
                      className="flex min-w-0 flex-1 items-center justify-between whitespace-nowrap"
                    >
                      <span className="font-sans text-[15px] font-medium tracking-[-0.01em] transition-transform duration-200 group-hover:translate-x-0.5">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-mono text-[11px] transition-all duration-200 ${
                          isActive
                            ? "translate-x-0 text-olive opacity-100"
                            : "-translate-x-1 text-ink-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      >
                        &rarr;
                      </span>
                    </motion.div>
                  </Link>

                  {/* Subpage indicator under Work when reading a Case Study */}
                  {item.href === "#work" && activeProject && isExpanded ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="overflow-hidden pl-14 pr-3 pb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-olive">
                        <span aria-hidden="true">&#8627;</span>
                        <span>{activeProject.title}</span>
                      </span>
                    </motion.div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* BOTTOM: Vertical Rotated Spine Status (Collapsed) <-> Full Status & Links (Expanded) */}
        <div className="relative border-t border-rule px-4 py-5">
          {/* Collapsed Vertical Graphic Spine */}
          <motion.div
            aria-hidden={isExpanded}
            initial={false}
            animate={{
              opacity: isExpanded ? 0 : 1,
            }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
            className={`flex flex-col items-center gap-4 ${
              isExpanded ? "pointer-events-none absolute inset-x-0 bottom-5" : ""
            }`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {portfolioData.availability.activelyLooking ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-60" />
              ) : null}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-olive" />
            </span>

            <span
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted select-none"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              PUNE · IN
            </span>

            <span className="font-mono text-[10px] tabular-nums text-ink-secondary">
              {String(scrollPct).padStart(2, "0")}%
            </span>
          </motion.div>

          {/* Expanded Status, Reading Depth & Direct Channels */}
          <motion.div
            aria-hidden={!isExpanded}
            initial={false}
            animate={{
              opacity: isExpanded ? 1 : 0,
              y: isExpanded ? 0 : 8,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.26,
              delay: prefersReducedMotion || !isExpanded ? 0 : 0.06,
              ease: EDITORIAL_EASE,
            }}
            className={`space-y-4 whitespace-nowrap ${
              isExpanded ? "" : "pointer-events-none hidden"
            }`}
          >
            {/* Status & Live Time */}
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                <span className="truncate">{availabilityText}</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                <span>{puneTime || "UTC+5:30"}</span>
                <span className="tabular-nums text-olive">
                  {String(scrollPct).padStart(2, "0")}% READ
                </span>
              </div>
            </div>

            {/* Quick External Channels */}
            <div className="flex items-center gap-2 border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.12em]">
              {portfolioData.contact.links.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="border border-rule bg-paper-elevated px-2 py-1 text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.aside>

      {/* ================================================================ */}
      {/* MOBILE TOP BAR + LEFT SLIDE-OUT VERTICAL DRAWER (< md)           */}
      {/* ================================================================ */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/94 backdrop-blur-md md:hidden">
        <div className="flex h-14 items-center justify-between px-5">
          {isHome ? (
            <a
              href="#top"
              className="flex items-center gap-2.5 font-sans text-base font-bold tracking-[-0.04em] text-ink"
              aria-label="Yash Pratap Singh Solanki — Back to top"
            >
              <span className="flex h-7 w-7 items-center justify-center bg-ink text-xs text-accent">
                Y.
              </span>
              <span>{portfolioData.person.wordmark}</span>
            </a>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2.5 font-sans text-base font-bold tracking-[-0.04em] text-ink"
              aria-label="Yash Pratap Singh Solanki — Home"
            >
              <span className="flex h-7 w-7 items-center justify-center bg-ink text-xs text-accent">
                Y.
              </span>
              <span>{portfolioData.person.wordmark}</span>
            </Link>
          )}

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tabular-nums text-ink-muted">
              {String(scrollPct).padStart(2, "0")}%
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-vertical-sidebar"
              aria-label={
                mobileOpen ? "Close navigation sidebar" : "Open navigation sidebar"
              }
              className="inline-flex items-center gap-2 border border-rule bg-paper-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span
                  className={`block h-px w-3.5 bg-ink transition-transform ${
                    mobileOpen ? "translate-y-[2.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-3.5 bg-ink transition-transform ${
                    mobileOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Scroll Progress Bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-rule/40">
          <motion.div
            style={{
              scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
              transformOrigin: "left",
            }}
            className="h-full w-full bg-olive"
          />
        </div>
      </header>

      {/* Mobile Vertical Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-obsidian/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-vertical-sidebar"
              aria-label="Mobile navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={
                prefersReducedMotion ? { duration: 0.01 } : SPRING_RAIL
              }
              className="fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[82vw] flex-col justify-between border-r border-rule bg-paper px-6 pt-20 pb-8 shadow-2xl md:hidden"
            >
              <div>
                <div className="mb-6 flex items-center gap-2 border-b border-rule pb-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
                  <span
                    className="h-2 w-2 rounded-full bg-olive"
                    aria-hidden="true"
                  />
                  <span>{availabilityText}</span>
                </div>

                <ul className="space-y-2">
                  {portfolioData.navigation.map((item, idx) => {
                    const isActive = activeSection === item.href;
                    return (
                      <motion.li
                        key={item.href}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, x: -16 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.045,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        <Link
                          href={resolveHref(item.href)}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between border-l-2 py-2.5 pl-4 font-sans text-2xl font-medium tracking-[-0.02em] transition-colors ${
                            isActive
                              ? "border-olive text-ink"
                              : "border-transparent text-ink-secondary hover:border-rule hover:text-ink"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span
                            className={`px-1.5 py-0.5 font-mono text-[11px] ${
                              isActive
                                ? "bg-accent text-ink"
                                : "text-ink-muted"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-3 border-t border-rule pt-5">
                {puneTime ? (
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Pune, India · {puneTime}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  {portfolioData.contact.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="border border-rule bg-paper-elevated px-2.5 py-1.5 text-ink-secondary"
                      >
                        {link.label} &#8599;
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
