"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";
import { Calendar, MapPin } from "lucide-react";

export default function Career() {
  const { language, t } = usePortfolio();
  const { career } = portfolioData;

  return (
    <section id="carreira" className="py-12 sm:py-16 scroll-mt-20">
      {/* Clean & Authentic Header */}
      <div className="mb-8 sm:mb-10 border-b border-neutral-300 dark:border-neutral-800 pb-3">
        <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
          {t.career.title}
        </h2>
        <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-1">
          {t.career.subtitle}
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-5 sm:pl-7 border-l border-neutral-300 dark:border-neutral-800 space-y-8 sm:space-y-10 ml-2">
        {career.map((item) => (
          <div key={item.company} className="relative group">
            {/* Timeline Dot with subtle masculine rose hover */}
            <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-neutral-100 dark:bg-neutral-950 border-2 border-neutral-400 dark:border-neutral-700 flex items-center justify-center group-hover:border-[#c94b70] transition-all duration-300">
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 group-hover:bg-[#c94b70] transition-colors" />
            </div>

            {/* Content Container */}
            <div className="p-4 sm:p-6 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-[#121212] transition-all duration-200 hover:border-neutral-400 dark:hover:border-neutral-700">
              {/* Header: Company, Role & Metadata */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-white">
                    {item.company}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-neutral-600 dark:text-neutral-400 font-medium">
                    {item.role[language]}
                  </p>
                </div>

                <div className="flex items-center space-x-3 text-[11px] sm:text-xs font-mono text-neutral-500 dark:text-neutral-500 mt-1 sm:mt-0">
                  <span className="inline-flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    <span>{item.period[language]}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-neutral-400" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              {/* Responsibilities & Achievements in Poppins font */}
              <ul className="space-y-2 mb-4">
                {item.bullets[language].map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-xs sm:text-sm font-sans text-neutral-700 dark:text-neutral-300 leading-relaxed flex items-start"
                  >
                    <span className="text-[#c94b70] dark:text-[#d65d82] mr-2 select-none font-mono">
                      ›
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800/60">
                <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block mb-1.5">
                  {t.career.techStack}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-800 bg-neutral-200/50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300"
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
