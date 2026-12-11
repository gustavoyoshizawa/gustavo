"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";
import { Calendar, MapPin } from "lucide-react";

export default function Career() {
  const { language, t } = usePortfolio();
  const { career } = portfolioData;

  return (
    <section id="carreira" className="py-10 sm:py-12 scroll-mt-20">
      {/* Clean & Authentic Header */}
      <div className="mb-6 sm:mb-8 border-b border-border pb-3">
        <h2 className="text-2xl sm:text-[1.75rem] font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
          {t.career.title}
        </h2>
        <p className="text-xs font-mono text-subtle mt-1">
          {t.career.subtitle}
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-5 sm:pl-7 border-l border-border space-y-6 sm:space-y-8 ml-2">
        {career.map((item) => (
          <div key={item.company} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-control-border flex items-center justify-center group-hover:border-accent transition-all duration-300">
              <div className="w-1.5 h-1.5 rounded-full bg-control-border group-hover:bg-accent transition-colors" />
            </div>

            {/* Content Container */}
            <div className="p-5 sm:p-6 rounded-xl border border-card-border bg-card transition-all duration-200 hover:border-control-border hover:shadow-sm">
              {/* Header: Company, Role & Metadata */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-3.5">
                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-neutral-900 dark:text-white">
                    {item.company}
                  </h3>
                  <p className="text-sm font-sans text-neutral-700 dark:text-neutral-300 font-medium">
                    {item.role[language]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-subtle mt-1 sm:mt-0">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.period[language]}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              {/* Responsibilities & Achievements in Poppins font */}
              <ul className="space-y-2.5 mb-4">
                {item.bullets[language].map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-sm sm:text-base font-sans text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-prose flex items-start"
                  >
                    <span
                      aria-hidden="true"
                      className="text-accent-text mr-2.5 select-none font-mono"
                    >
                      ›
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="pt-3 border-t border-border">
                <span className="text-xs font-mono text-subtle uppercase tracking-wider block mb-2">
                  {t.career.techStack}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-0.5 rounded border border-badge-border bg-badge text-neutral-800 dark:text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
