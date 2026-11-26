"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData, CredentialItem } from "@/data/portfolioData";
import { GraduationCap } from "lucide-react";
import { FaAws } from "react-icons/fa";

export default function Certifications() {
  const { language, t } = usePortfolio();
  const { credentials } = portfolioData;

  return (
    <section id="certificacoes" className="py-12 sm:py-16 scroll-mt-20">
      {/* Clean Header */}
      <div className="mb-6 sm:mb-8 border-b border-neutral-300 dark:border-neutral-800 pb-3">
        <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
          {t.certifications.title}
        </h2>
        <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-1">
          {t.certifications.subtitle}
        </p>
      </div>

      {/* Line-by-Line List (First Bachelor, then AWS certifications with AWS icon) */}
      <div className="space-y-3">
        {credentials.map((item: CredentialItem) => {
          const isAws = item.type === "aws";

          return (
            <div
              key={item.id}
              className="p-4 sm:p-4.5 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-[#121212] transition-all duration-200 hover:border-neutral-400 dark:hover:border-neutral-700 hover:shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              {/* Left: Icon, Title & Issuer */}
              <div className="flex items-center space-x-3.5 min-w-0">
                <div className="p-2 sm:p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-neutral-200/50 dark:bg-neutral-900 shrink-0">
                  {isAws ? (
                    <FaAws className="w-5 h-5 text-amber-500" />
                  ) : (
                    <GraduationCap className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-white truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
                    {item.issuer}
                  </p>
                </div>
              </div>

              {/* Right: Period & Status Badge */}
              <div className="flex items-center justify-between sm:justify-end space-x-3 text-xs font-mono shrink-0 pl-11 sm:pl-0">
                <span className="text-neutral-500 dark:text-neutral-400">
                  {item.period}
                </span>

                <span className="text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-800 bg-neutral-200/50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 font-medium">
                  {item.status[language]}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
