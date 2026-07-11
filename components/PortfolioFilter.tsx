"use client";

import { useMemo, useState } from "react";
import { PortfolioCard } from "@/components/PortfolioCard";
import type { PortfolioProject } from "@/data/portfolio";

type PortfolioFilterProps = {
  projects: PortfolioProject[];
};

export function PortfolioFilter({ projects }: PortfolioFilterProps) {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects]
  );

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`focus-ring min-h-10 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
              category === activeCategory
                ? "bg-gradient-to-b from-navy-500 to-navy-600 text-white shadow-glow"
                : "border border-glass-border bg-glass text-slate-400 hover:bg-glass-light hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <PortfolioCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}