"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";
import { Mail, FileText, ExternalLink } from "lucide-react";
import { FaSpotify, FaLinkedin, FaGithub } from "react-icons/fa";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function Hero() {
  const { language, t } = usePortfolio();
  const { personal } = portfolioData;

  const targetName = personal.name;
  const [displayText, setDisplayText] = useState(targetName);
  const isRunningRef = useRef(false);

  // Smooth, deliberate scramble effect
  const triggerScramble = useCallback(() => {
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
            // Resolve letter progressively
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
    }, 60); // Slower, more deliberate speed (60ms)
  }, [targetName]);

  useEffect(() => {
    // Initial scramble on page mount after brief delay
    const initialTimer = setTimeout(() => {
      triggerScramble();
    }, 500);

    // Repeats once every 1 minute (60,000ms)
    const intervalTimer = setInterval(() => {
      triggerScramble();
    }, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [triggerScramble]);

  return (
    <section id="home" className="pt-24 pb-14 sm:pt-32 sm:pb-24 scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
        {/* Left Column: Title, Subtitle, Bio, Pill Links */}
        <div className="md:col-span-8 flex flex-col space-y-5 sm:space-y-6 text-left">
          {/* Main Title */}
          <div className="space-y-2">
            <h1
              onClick={triggerScramble}
              className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-neutral-900 dark:text-white select-none transition-colors whitespace-nowrap inline-flex items-baseline cursor-pointer"
            >
              <span>{displayText}</span>
              <span className="text-[#c94b70] dark:text-[#d65d82] animate-blink font-mono font-light ml-1">
                _
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[11px] sm:text-xs font-mono text-neutral-500 dark:text-neutral-400 tracking-wider uppercase">
              {personal.subtitle[language]}
            </p>
          </div>

          {/* Enxuta e objetiva Bio em Poppins */}
          <p className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans max-w-2xl">
            {personal.bio[language]}
          </p>

          {/* Pill Action Buttons: [EMAIL], [LINKEDIN], [GITHUB], [CURRÍCULO] */}
          <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-2">
            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="group inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono transition-all duration-200 border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 hover:text-[#8c223f] dark:hover:text-[#d65d82] hover:border-[#c94b70]/50 dark:hover:border-[#c94b70]/50 hover:-translate-y-0.5"
            >
              <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70 group-hover:opacity-100 group-hover:text-[#c94b70]" />
              <span>{t.hero.badgeEmail}</span>
            </a>

            {/* LinkedIn */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono transition-all duration-200 border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 hover:text-[#8c223f] dark:hover:text-[#d65d82] hover:border-[#c94b70]/50 dark:hover:border-[#c94b70]/50 hover:-translate-y-0.5"
            >
              <FaLinkedin className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70 group-hover:opacity-100 group-hover:text-[#c94b70]" />
              <span>{t.hero.badgeLinkedin}</span>
            </a>

            {/* GitHub */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono transition-all duration-200 border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 hover:text-[#8c223f] dark:hover:text-[#d65d82] hover:border-[#c94b70]/50 dark:hover:border-[#c94b70]/50 hover:-translate-y-0.5"
            >
              <FaGithub className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70 group-hover:opacity-100 group-hover:text-[#c94b70]" />
              <span>{t.hero.badgeGithub}</span>
            </a>

            {/* Resume / Currículo */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono transition-all duration-200 border border-neutral-400 dark:border-neutral-700 bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:border-[#c94b70]/50 hover:text-[#8c223f] dark:hover:text-[#d65d82] hover:-translate-y-0.5"
            >
              <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-80 group-hover:opacity-100 group-hover:text-[#c94b70]" />
              <span>{t.hero.badgeResume}</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* Right Column: Avatar with dashed border + Larger Size */}
        <div className="md:col-span-4 flex flex-col items-center md:items-end justify-center pt-2 md:pt-0">
          <div className="flex flex-col items-center space-y-3.5">
            {/* Avatar Frame: circular, thin dashed border, slightly larger with subtle masculine rose hover glow */}
            <div className="relative p-1.5 rounded-full border-2 border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 transition-all duration-300 hover:border-[#c94b70] hover:shadow-[0_0_25px_rgba(201,75,112,0.2)]">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                <Image
                  src={personal.avatarUrl}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover grayscale contrast-110 transition-all duration-500 ease-in-out hover:grayscale-0 hover:scale-105"
                  sizes="(max-width: 768px) 160px, 208px"
                />
              </div>
            </div>

            {/* Spotify Badge in pill format (Temporariamente desativado para reutilização futura com a API) */}
            {/*
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono border border-neutral-300 dark:border-neutral-800 bg-neutral-100/90 dark:bg-neutral-900/90 backdrop-blur-sm text-neutral-600 dark:text-neutral-400 max-w-[220px]">
              <FaSpotify className="w-3 h-3 text-emerald-500 shrink-0" />
              <span className="truncate">{personal.spotify.statusText[language]}</span>
              <span className="flex space-x-0.5 items-end h-2 shrink-0 opacity-70">
                <span className="w-0.5 h-1 bg-emerald-500 animate-pulse"></span>
                <span className="w-0.5 h-2 bg-emerald-500 animate-pulse delay-75"></span>
                <span className="w-0.5 h-1 bg-emerald-500 animate-pulse delay-150"></span>
              </span>
            </div>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
