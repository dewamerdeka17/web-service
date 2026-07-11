import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioCard } from "@/components/PortfolioCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioProjects } from "@/data/portfolio";

export function PortfolioPreview() {
  return (
    <section id="portfolio" className="relative scroll-mt-24 bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />

      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeader
            eyebrow="Portfolio"
            title="Contoh website untuk berbagai jenis usaha lokal."
            description="Gunakan demo ini sebagai gambaran struktur halaman, katalog, dan CTA yang bisa dibuat."
          />
          <Link
            href="/portfolio"
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-glass-border bg-glass px-5 py-3 text-sm font-bold text-slate-300 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-glass-light hover:text-white"
          >
            Lihat semua
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {portfolioProjects.slice(0, 4).map((project, index) => (
            <Reveal key={project.slug} delay={0.06 * (index % 2)}>
              <PortfolioCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
