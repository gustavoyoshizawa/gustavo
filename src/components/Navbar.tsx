"use client";

import React, { useState, useEffect } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { language, toggleLanguage, theme, toggleTheme, t } = usePortfolio();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "carreira", "certificacoes", "projetos"];
      const scrollPos = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[92%] max-w-2xl">
      <nav
        className={`flex items-center justify-between px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full transition-all duration-300 ${
          theme === "dark"
            ? "bg-neutral-900/85 border border-neutral-800 text-neutral-300 shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
            : "bg-white/90 border border-neutral-200 text-neutral-700 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
        } backdrop-blur-md`}
      >
        {/* Navigation Items */}
        <div className="flex items-center space-x-0.5 sm:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-[10px] sm:text-xs font-mono px-2 sm:px-3 py-1 rounded-full transition-colors duration-200 ${
                  isActive
                    ? theme === "dark"
                      ? "text-white bg-neutral-800 font-semibold"
                      : "text-black bg-neutral-200/90 font-semibold"
                    : theme === "dark"
                    ? "text-neutral-400 hover:text-[#d65d82] hover:bg-neutral-800/50"
                    : "text-neutral-600 hover:text-[#8c223f] hover:bg-neutral-100"
                }`}
              >
                <span className="hidden sm:inline">{link.label}</span>
                <span className="inline sm:hidden">{link.shortLabel}</span>
              </a>
            );
          })}
        </div>

        {/* Action Controls: Language & Theme */}
        <div className="flex items-center space-x-1 sm:space-x-2 pl-1.5 sm:pl-2.5 border-l border-neutral-300 dark:border-neutral-800">
          {/* Language Switcher with High Contrast & Masculine Rose Accent */}
          <button
            onClick={toggleLanguage}
            title={t.nav.langToggle}
            aria-label={t.nav.langToggle}
            className={`text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded transition-all duration-200 flex items-center space-x-1 ${
              theme === "dark"
                ? "bg-neutral-800 hover:bg-neutral-750 text-neutral-200 border border-neutral-700"
                : "bg-neutral-100 hover:bg-neutral-200/90 text-neutral-800 border border-neutral-300"
            }`}
          >
            <span
              className={
                language === "pt"
                  ? "font-bold text-[#8c223f] dark:text-[#d65d82]"
                  : "text-neutral-500 dark:text-neutral-400 opacity-60"
              }
            >
              PT
            </span>
            <span className="text-neutral-400 dark:text-neutral-600">/</span>
            <span
              className={
                language === "en"
                  ? "font-bold text-[#8c223f] dark:text-[#d65d82]"
                  : "text-neutral-500 dark:text-neutral-400 opacity-60"
              }
            >
              EN
            </span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            title={t.nav.themeToggle}
            aria-label={t.nav.themeToggle}
            className={`p-1 sm:p-1.5 rounded-full transition-colors duration-200 ${
              theme === "dark"
                ? "text-neutral-300 hover:text-white hover:bg-neutral-800"
                : "text-neutral-700 hover:text-black hover:bg-neutral-100"
            }`}
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-800 transition-transform duration-300 -rotate-12" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
