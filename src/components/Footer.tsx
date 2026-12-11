"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const { t } = usePortfolio();
  const { personal } = portfolioData;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 sm:mt-12 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-subtle">
        {/* Simple clean copyright */}
        <p className="text-subtle text-center sm:text-left">
          © {currentYear} {personal.name}. {t.footer.rights}
        </p>

        {/* Clean text social links */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-2 rounded hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
          >
            [LINKEDIN]
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-2 rounded hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
          >
            [GITHUB]
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-2 rounded hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
          >
            [EMAIL]
          </a>
          <a
            href={personal.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-2 rounded hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
          >
            [WHATSAPP]
          </a>
        </div>
      </div>
    </footer>
  );
}
