"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolioData";

type Language = "pt" | "en";
type Theme = "dark" | "light";

interface PortfolioContextType {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  t: (typeof portfolioData)["translations"]["pt"];
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    // Read saved language or default to pt
    const savedLang = localStorage.getItem("portfolio_lang") as Language;
    if (savedLang === "pt" || savedLang === "en") {
      setLanguageState(savedLang);
      document.documentElement.lang = savedLang === "pt" ? "pt-BR" : "en";
    } else {
      document.documentElement.lang = "pt-BR";
    }

    // Read saved theme or default to dark
    const savedTheme = localStorage.getItem("portfolio_theme") as Theme;
    if (savedTheme === "light" || savedTheme === "dark") {
      setThemeState(savedTheme);
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else {
      // Default dark
      document.documentElement.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const toggleLanguage = () => {
    const nextLang: Language = language === "pt" ? "en" : "pt";
    setLanguageState(nextLang);
    localStorage.setItem("portfolio_lang", nextLang);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio_lang", lang);
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(nextTheme);
    localStorage.setItem("portfolio_theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("portfolio_theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const t = portfolioData.translations[language];

  return (
    <PortfolioContext.Provider
      value={{
        language,
        theme,
        toggleLanguage,
        setLanguage,
        toggleTheme,
        setTheme,
        t,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
