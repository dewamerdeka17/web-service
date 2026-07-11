import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { MockupCard } from "@/components/MockupCard";
import type { PortfolioProject } from "@/data/portfolio";

type PortfolioCardProps = {
  project: PortfolioProject;
};

export function PortfolioCard({ project }: PortfolioCardProps) {
  const isExternalDemo = project.demoUrl.startsWith("http");
  const demoLinkClass =
    "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-glass-border bg-glass px-4 py-2 text-sm font-bold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-glass-light hover:text-white";

  return (
    <article className="group glass-card rounded-3xl p-3 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow hover:border-accent-blue/20 sm:p-4">
      <MockupCard project={project} />
      <div className="mt-5 px-1 pb-1 sm:mt-6">
        <span className="rounded-full bg-accent-blue/15 px-3 py-1 text-xs font-bold text-accent-blue">
          {project.category}
        </span>
        <h3 className="mt-4 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-3 leading-7 text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-glass-strong px-3 py-1 text-xs font-bold text-slate-400"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href={`/portfolio/${project.slug}`}
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-navy-500 to-navy-600 px-4 py-2 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
          >
            Detail project
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          {isExternalDemo ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className={demoLinkClass}>
              Demo
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          ) : (
            <Link href={project.demoUrl} className={demoLinkClass}>
              Demo
              <ExternalLink size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}