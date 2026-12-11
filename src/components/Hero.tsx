"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";
import { Mail, FileText, ExternalLink } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function Hero() {
  const { language, t } = usePortfolio();
  const { personal } = portfolioData;

  const targetName = personal.name;
  const [displayText, setDisplayText] = useState(targetName);
  const isRunningRef = useRef(false);

  // Smooth, deliberate scramble effect (respects prefers-reduced-motion)
  const triggerScramble = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (isRunningRef.current) return;
    isRunningRef.current = true;

    let step = 0;
    const totalSteps = targetName.length * 2.5;

    const interval = setInterval(() => {
      setDisplayText(() =>
        targetName
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < step / 2.5) {
              return targetName[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (step >= totalSteps) {
        clearInterval(interval);
        setDisplayText(targetName);
        isRunningRef.current = false;
      }

      step += 1;
    }, 60);
  }, [targetName]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const initialTimer = setTimeout(() => {
      triggerScramble();
    }, 500);

    const intervalTimer = setInterval(() => {
      triggerScramble();
    }, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [triggerScramble]);

  return (
    <section id="home" className="pt-24 pb-10 sm:pt-28 sm:pb-14 scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
        {/* Left Column: Title, Subtitle, Bio, Pill Links */}
        <div className="md:col-span-8 flex flex-col space-y-5 sm:space-y-6 text-left">
          {/* Main Title */}
          <div className="space-y-2">
            <h1
              aria-label={targetName}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-neutral-900 dark:text-white transition-colors inline-flex items-baseline flex-wrap"
            >
              <span aria-hidden="true">{displayText}</span>
              <span
                aria-hidden="true"
                className="text-accent-text animate-blink font-mono font-light ml-1"
              >
                _
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs font-mono text-subtle tracking-wider uppercase">
              {personal.subtitle[language]}
            </p>
          </div>

          {/* Bio */}
          <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans max-w-prose">
            {personal.bio[language]}
          </p>

          {/* Pill Action Buttons: Primary [CURRÍCULO] + Secondary contact links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:pt-2">
            {/* Resume / Currículo (Primary CTA) */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[44px] sm:min-h-[38px] rounded-full text-xs font-mono font-semibold transition-all duration-200 border border-[#8c223f] bg-[#8c223f] text-white hover:bg-[#741b34] dark:border-[#e57899] dark:bg-[#e57899] dark:text-[#0d0d0d] dark:hover:bg-[#f08aa8] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.hero.badgeResume}</span>
              <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[44px] sm:min-h-[38px] rounded-full text-xs font-mono transition-all duration-200 border border-control-border bg-badge text-neutral-900 dark:text-neutral-100 hover:text-accent-text hover:border-accent-text hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Mail className="w-3.5 h-3.5 text-subtle group-hover:text-accent-text transition-colors" aria-hidden="true" />
              <span>{t.hero.badgeEmail}</span>
            </a>

            {/* LinkedIn */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[44px] sm:min-h-[38px] rounded-full text-xs font-mono transition-all duration-200 border border-control-border bg-badge text-neutral-900 dark:text-neutral-100 hover:text-accent-text hover:border-accent-text hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-subtle group-hover:text-accent-text transition-colors" aria-hidden="true" />
              <span>{t.hero.badgeLinkedin}</span>
            </a>

            {/* GitHub */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[44px] sm:min-h-[38px] rounded-full text-xs font-mono transition-all duration-200 border border-control-border bg-badge text-neutral-900 dark:text-neutral-100 hover:text-accent-text hover:border-accent-text hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FaGithub className="w-3.5 h-3.5 text-subtle group-hover:text-accent-text transition-colors" aria-hidden="true" />
              <span>{t.hero.badgeGithub}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Avatar with dashed border */}
        <div className="md:col-span-4 flex flex-col items-center md:items-end justify-center pt-2 md:pt-0">
          <div className="flex flex-col items-center space-y-3.5">
            <div className="relative p-1.5 rounded-full border-2 border-dashed border-control-border bg-card transition-all duration-300 hover:border-accent hover:shadow-[0_0_25px_rgba(201,75,112,0.2)]">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full overflow-hidden bg-badge">
                <Image
                  src={personal.avatarUrl}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover grayscale transition-all duration-500 ease-in-out hover:grayscale-0 hover:scale-105"
                  sizes="(max-width: 768px) 160px, 208px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
