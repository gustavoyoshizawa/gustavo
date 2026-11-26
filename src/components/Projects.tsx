"use client";

import React, { useState, useMemo, useEffect } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData, Project } from "@/data/portfolioData";
import { Search, FolderGit2, Star, GitFork, ExternalLink, Code2, RefreshCw } from "lucide-react";

interface LiveGitHubRepo {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  topics?: string[];
}

export default function Projects() {
  const { language, t } = usePortfolio();
  const { projects: initialProjects } = portfolioData;

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLiveSync, setIsLiveSync] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  // Fetch real-time GitHub data via our Next.js Route Handler
  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) return;

        const data = await res.json();
        if (data && Array.isArray(data.repos)) {
          const liveReposMap = new Map<string, LiveGitHubRepo>();
          data.repos.forEach((repo: LiveGitHubRepo) => {
            liveReposMap.set(repo.name.toLowerCase(), repo);
          });

          // Merge live stats (stars, forks, url) with curated portfolio data
          setProjects((prev) =>
            prev.map((proj) => {
              const live = liveReposMap.get(proj.repo.toLowerCase());
              if (live) {
                return {
                  ...proj,
                  stars: live.stars,
                  forks: live.forks,
                  githubUrl: live.htmlUrl,
                };
              }
              return proj;
            })
          );

          setIsLiveSync(true);
          const now = new Date();
          setLastSyncTime(
            now.toLocaleTimeString(language === "pt" ? "pt-BR" : "en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })
          );
        }
      } catch (err) {
        console.warn("Could not sync with GitHub API:", err);
      }
    }

    fetchGitHubData();
  }, [language]);

  const filteredProjects = useMemo(() => {
    if (!searchTerm.trim()) return projects;
    const term = searchTerm.toLowerCase().trim();

    return projects.filter((project) => {
      const title = project.title[language].toLowerCase();
      const desc = project.description[language].toLowerCase();
      const repo = project.repo.toLowerCase();
      const techs = project.technologies.some((tech) =>
        tech.toLowerCase().includes(term)
      );

      return (
        title.includes(term) ||
        desc.includes(term) ||
        repo.includes(term) ||
        techs
      );
    });
  }, [projects, searchTerm, language]);

  return (
    <section id="projetos" className="py-12 sm:py-16 scroll-mt-20">
      {/* Clean Header with Live API Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-neutral-300 dark:border-neutral-800 pb-3 mb-6 sm:mb-8 gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.projects.title}
          </h2>
          <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-1">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Live GitHub Status Badge */}
        {isLiveSync && (
          <div className="inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-mono text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 px-2.5 py-1 rounded-full self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>GitHub Live Sync</span>
            {lastSyncTime && (
              <span className="text-neutral-400 dark:text-neutral-500">
                • {lastSyncTime}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Interactive Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.projects.searchPlaceholder}
          className="w-full pl-10 pr-16 py-2 rounded-lg text-xs sm:text-sm font-sans border border-neutral-300 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121212] text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:border-[#c94b70]/60 dark:focus:border-[#c94b70]/60 transition-colors"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-mono text-neutral-400 hover:text-[#c94b70]"
          >
            [CLEAR]
          </button>
        )}
      </div>

      {/* Single Column List (1 project per line) */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-neutral-300 dark:border-neutral-800 rounded-xl">
          <p className="text-xs sm:text-sm font-sans text-neutral-500">
            {t.projects.noResults}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="group p-5 sm:p-6 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-[#121212] transition-all duration-200 hover:border-neutral-400 dark:hover:border-neutral-700 hover:shadow-sm"
            >
              {/* Header: Repo, Category, External Link */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 mb-2.5">
                <div className="flex items-center space-x-2">
                  <FolderGit2 className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-[#c94b70] transition-colors shrink-0" />
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-mono font-bold text-neutral-900 dark:text-white hover:text-[#8c223f] dark:hover:text-[#d65d82] hover:underline inline-flex items-center space-x-1.5 transition-colors"
                  >
                    <span>{project.repo}</span>
                    <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-800 bg-neutral-200/50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 self-start sm:self-auto">
                  {project.category[language]}
                </span>
              </div>

              {/* Title & Description in Crimson Text & Poppins */}
              <div className="mb-3.5">
                <h4 className="text-sm sm:text-base font-serif font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                  {project.title[language]}
                </h4>
                <p className="text-xs sm:text-sm font-sans text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {project.description[language]}
                </p>
              </div>

              {/* Footer: Tech Tags, Stars, Forks & Code Link */}
              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/80 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Stars, Forks & Link */}
                <div className="flex items-center space-x-4 text-neutral-500 shrink-0 self-end sm:self-auto">
                  <span className="flex items-center space-x-1">
                    <Star className="w-3 h-3" />
                    <span>{project.stars}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <GitFork className="w-3 h-3" />
                    <span>{project.forks}</span>
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-neutral-700 dark:text-neutral-300 hover:text-[#8c223f] dark:hover:text-[#d65d82] transition-colors"
                  >
                    <Code2 className="w-3 h-3" />
                    <span className="text-[11px] underline underline-offset-4">{t.projects.viewCode}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
