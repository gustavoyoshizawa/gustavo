"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const { t } = usePortfolio();
  const { personal } = portfolioData;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 sm:mt-24 border-t border-neutral-300 dark:border-neutral-800/80 pt-8 pb-14">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-500">
        {/* Simple clean copyright */}
        <p className="text-neutral-600 dark:text-neutral-400 text-center sm:text-left">
          © {currentYear} {personal.name}. {t.footer.rights}
        </p>

        {/* Clean text social links with masculine rose hover */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] sm:text-xs">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8c223f] dark:hover:text-[#d65d82] transition-colors"
          >
            [LINKEDIN]
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8c223f] dark:hover:text-[#d65d82] transition-colors"
          >
            [GITHUB]
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-[#8c223f] dark:hover:text-[#d65d82] transition-colors"
          >
            [EMAIL]
          </a>
          <a
            href={personal.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8c223f] dark:hover:text-[#d65d82] transition-colors"
          >
            [WHATSAPP]
          </a>
        </div>
      </div>
    </footer>
  );
}
