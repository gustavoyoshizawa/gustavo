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
    <section id="certificacoes" className="py-10 sm:py-12 scroll-mt-20">
      {/* Clean Header */}
      <div className="mb-6 sm:mb-8 border-b border-border pb-3">
        <h2 className="text-2xl sm:text-[1.75rem] font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
          {t.certifications.title}
        </h2>
        <p className="text-xs font-mono text-subtle mt-1">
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
              className="p-4 sm:p-5 rounded-xl border border-card-border bg-card transition-all duration-200 hover:border-control-border hover:shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              {/* Left: Icon, Title & Issuer */}
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-lg border border-badge-border bg-badge shrink-0">
                  {isAws ? (
                    <FaAws
                      className="w-5 h-5 text-amber-800 dark:text-amber-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <GraduationCap
                      className="w-5 h-5 text-neutral-800 dark:text-neutral-200"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs font-mono text-subtle mt-0.5">
                    {item.issuer}
                  </p>
                </div>
              </div>

              {/* Right: Period, Status Badge & Verification Link */}
              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 text-xs font-mono shrink-0 pl-14 sm:pl-0">
                <span className="text-subtle">{item.period}</span>

                <span className="text-xs px-2.5 py-0.5 rounded border border-badge-border bg-badge text-neutral-800 dark:text-neutral-200 font-medium">
                  {item.status[language]}
                </span>

                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.certifications.verifyButton} — ${item.name}`}
                    className="inline-flex items-center min-h-[44px] sm:min-h-[32px] px-2 py-1 rounded text-xs font-mono text-accent-text hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
                  >
                    {t.certifications.verifyButton}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
