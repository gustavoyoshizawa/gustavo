"use client";

import React, { useState, useEffect } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { language, toggleLanguage, toggleTheme, t } = usePortfolio();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "carreira", "certificacoes", "projetos"];
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -55% 0px",
        threshold: [0, 0.2],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: "home", label: t.nav.home, shortLabel: t.nav.home },
    { id: "carreira", label: t.nav.career, shortLabel: t.nav.career },
    {
      id: "certificacoes",
      label: t.nav.certifications,
      shortLabel: language === "pt" ? "CERTIF." : "CERTS",
    },
    { id: "projetos", label: t.nav.projects, shortLabel: t.nav.projects },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[96%] sm:w-[92%] max-w-2xl">
      <nav
        aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}
        className="flex items-center justify-between gap-1 px-1.5 sm:px-4 py-1 sm:py-1.5 rounded-full border border-border bg-white/95 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300"
      >
        {/* Navigation Items */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 min-w-0">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`text-[10px] sm:text-xs font-mono px-1.5 sm:px-3 min-h-[36px] sm:min-h-[34px] inline-flex items-center justify-center rounded-full whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive
                    ? "text-neutral-950 dark:text-white bg-neutral-200 dark:bg-neutral-800 font-semibold"
                    : "text-subtle hover:text-accent-text hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                }`}
              >
                <span className="hidden sm:inline">{link.label}</span>
                <span className="inline sm:hidden">{link.shortLabel}</span>
              </a>
            );
          })}
        </div>

        {/* Action Controls: Language & Theme */}
        <div className="flex items-center gap-1 sm:gap-2 pl-1 sm:pl-2.5 border-l border-border shrink-0">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={t.nav.langToggle}
            aria-label={t.nav.langToggle}
            className="text-[11px] sm:text-xs font-mono px-2 min-h-[36px] sm:min-h-[34px] rounded-full transition-colors duration-200 inline-flex items-center gap-0.5 sm:gap-1 bg-badge hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 border border-control-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span
              className={
                language === "pt"
                  ? "font-bold text-accent-text"
                  : "text-subtle"
              }
            >
              PT
            </span>
            <span aria-hidden="true" className="text-subtle">/</span>
            <span
              className={
                language === "en"
                  ? "font-bold text-accent-text"
                  : "text-subtle"
              }
            >
              EN
            </span>
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            title={t.nav.themeToggle}
            aria-label={t.nav.themeToggle}
            className="group min-w-[36px] min-h-[36px] sm:min-w-[34px] sm:min-h-[34px] inline-flex items-center justify-center rounded-full transition-colors duration-200 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Sun
              className="hidden dark:block w-4 h-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
            <Moon
              className="block dark:hidden w-4 h-4 text-neutral-800 transition-transform duration-300 -rotate-12"
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>
    </header>
  );
}
