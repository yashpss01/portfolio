"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isWorkSubpage = pathname.startsWith("/work");

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [puneTime, setPuneTime] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  useEffect(() => {
    if (!isHome) {
      setActiveSection(isWorkSubpage ? "#work" : "");
      return;
    }

    const ids = ["work", "experience", "about", "contact"];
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
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, isWorkSubpage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-rule bg-paper/92 backdrop-blur-md"
          : "border-b border-transparent bg-paper/70 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Wordmark + Subtle Availability Indicator */}
        <div className="flex items-center gap-4 sm:gap-6">
          {isHome ? (
            <a
              href="#top"
              className="font-sans text-lg font-bold tracking-[-0.04em] text-ink transition-opacity hover:opacity-75"
              aria-label="Yash Pratap Singh Solanki — Back to top"
            >
              {portfolioData.person.wordmark}
            </a>
          ) : (
            <Link
              href="/"
              className="font-sans text-lg font-bold tracking-[-0.04em] text-ink transition-opacity hover:opacity-75"
              aria-label="Yash Pratap Singh Solanki — Home"
            >
              {portfolioData.person.wordmark}
            </Link>
          )}

          <div
            className="hidden items-center gap-2.5 border-l border-rule pl-4 sm:flex"
            aria-label={`Status: ${availabilityText}`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {portfolioData.availability.activelyLooking ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-60" />
              ) : null}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  portfolioData.availability.activelyLooking
                    ? "bg-olive"
                    : "bg-olive/70"
                }`}
              />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
              {availabilityText}
            </span>
            {puneTime ? (
              <span className="hidden font-mono text-[11px] tracking-[0.08em] text-ink-muted lg:inline">
                / {puneTime}
              </span>
            ) : null}
          </div>
        </div>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.href;
              const href = resolveHref(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={href}
                    className={`editorial-link font-mono text-[12px] uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? "font-medium text-ink"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <span
                        className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-olive"
                        aria-hidden="true"
                      />
                    ) : null}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center gap-2 border border-rule bg-paper-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink md:hidden"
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-b border-rule bg-paper md:hidden"
          >
            <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8">
              <div className="mb-5 flex items-center gap-2 border-b border-rule pb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                <span className="h-2 w-2 rounded-full bg-olive" aria-hidden="true" />
                <span>{availabilityText}</span>
                {puneTime ? (
                  <span className="ml-auto text-ink-muted">{puneTime}</span>
                ) : null}
              </div>
              <ul className="flex flex-col gap-3">
                {portfolioData.navigation.map((item, idx) => (
                  <li key={item.href}>
                    <Link
                      href={resolveHref(item.href)}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between py-2 font-sans text-2xl font-medium tracking-[-0.02em] text-ink transition-colors hover:text-olive"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-ink-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
