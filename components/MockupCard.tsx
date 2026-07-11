import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio";

type MockupCardProps = {
  project: PortfolioProject;
  size?: "default" | "large";
};

export function MockupCard({ project, size = "default" }: MockupCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-glass-border bg-glass p-2 shadow-3d backdrop-blur sm:rounded-[1.5rem] sm:p-3">
      <div className="overflow-hidden rounded-xl border border-glass-border bg-surface-raised sm:rounded-[1.15rem]">
        <div className="flex items-center gap-2 border-b border-glass-border bg-surface px-3 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          <span className="ml-2 hidden flex-1 rounded-full bg-glass px-3 py-1.5 text-[11px] font-semibold text-slate-500 sm:block">
            dewawebservice.id/{project.slug}
          </span>
        </div>
        <div
          className={`relative overflow-hidden bg-surface ${
            size === "large" ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3] sm:aspect-[16/11]"
          }`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={
              size === "large"
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}