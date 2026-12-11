"use client";

import React, { useState, useMemo, useEffect } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData, Project } from "@/data/portfolioData";
import { Search, FolderGit2, Star, GitFork, Code2 } from "lucide-react";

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

  // Fetch real-time GitHub data once on mount
  useEffect(() => {
    let active = true;

    async function fetchGitHubData() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) return;

        const data = await res.json();
        if (active && data && Array.isArray(data.repos)) {
          const liveReposMap = new Map<string, LiveGitHubRepo>();
          data.repos.forEach((repo: LiveGitHubRepo) => {
            liveReposMap.set(repo.name.toLowerCase(), repo);
          });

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
        }
      } catch (err) {
        console.warn("Could not sync with GitHub API:", err);
      }
    }

    fetchGitHubData();
    return () => {
      active = false;
    };
  }, []);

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
    <section id="projetos" className="py-10 sm:py-12 scroll-mt-20">
      {/* Clean Header */}
      <div className="mb-6 sm:mb-8 border-b border-border pb-3">
        <h2 className="text-2xl sm:text-[1.75rem] font-serif font-bold tracking-tight text-neutral-900 dark:text-white">
          {t.projects.title}
        </h2>
        <p className="text-xs font-mono text-subtle mt-1">
          {t.projects.subtitle}
        </p>
      </div>

      {/* Interactive Search Bar */}
      <div className="relative mb-6">
        <label htmlFor="project-search" className="sr-only">
          {t.projects.searchLabel}
        </label>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-subtle"
        >
          <Search className="w-4 h-4" />
        </div>
        <input
          id="project-search"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.projects.searchPlaceholder}
          className="w-full pl-10 pr-24 py-2.5 min-h-[44px] rounded-lg text-sm font-sans border border-control-border bg-card text-neutral-900 dark:text-white placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="absolute inset-y-0 right-0 px-3 min-h-[44px] flex items-center text-xs font-mono text-subtle hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text rounded-r-lg transition-colors"
          >
            {t.projects.clearSearch}
          </button>
        )}
      </div>

      {/* Single Column List (1 project per line) */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-control-border rounded-xl">
          <p className="text-sm font-sans text-subtle">
            {t.projects.noResults}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project: Project) => {
            const hasStats = project.stars > 0 || project.forks > 0;

            return (
              <article
                key={project.id}
                className="group p-5 sm:p-6 rounded-xl border border-card-border bg-card transition-all duration-200 hover:border-control-border hover:shadow-sm"
              >
                {/* Header: Human-Readable Title (h3) & Category */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1.5">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-neutral-900 dark:text-white leading-snug">
                    {project.title[language]}
                  </h3>

                  <span className="text-xs font-mono px-2.5 py-0.5 rounded border border-badge-border bg-badge text-neutral-800 dark:text-neutral-200 self-start shrink-0">
                    {project.category[language]}
                  </span>
                </div>

                {/* Secondary Mono Repo Identifier */}
                <div className="flex items-center gap-1.5 text-xs font-mono text-subtle mb-3">
                  <FolderGit2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.repo}</span>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base font-sans text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-prose mb-4">
                  {project.description[language]}
                </p>

                {/* Footer: Tech Tags, Optional Non-Zero Stats & Single Repository Action */}
                <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-0.5 rounded bg-badge border border-badge-border text-neutral-800 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats & Code Link */}
                  <div className="flex items-center gap-4 text-subtle shrink-0 self-end sm:self-auto">
                    {hasStats && (
                      <>
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.stars}</span>
                          <span className="sr-only">{t.projects.stars}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.forks}</span>
                          <span className="sr-only">{t.projects.forks}</span>
                        </span>
                      </>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.projects.viewCode} — ${project.title[language]}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-md text-xs font-mono font-medium text-accent-text hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.projects.viewCode}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
