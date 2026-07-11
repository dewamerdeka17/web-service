import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import { services as seoServices } from "@/data/seo";
import Link from "next/link";

export function Services() {
  return (
    <section id="layanan" className="relative scroll-mt-24 bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mesh-blob right-0 top-1/2 h-72 w-72 bg-blue-500/6 animate-pulse-glow" />

      <div className="section-shell relative">
        <SectionHeader
          eyebrow="Layanan"
          title="Pilih jenis website yang paling cocok untuk tahap usaha kamu."
          description="Fokusnya sederhana: informasi usaha jelas, tampilan rapi, dan calon pelanggan mudah menghubungi lewat WhatsApp."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={0.06 * (index % 3)}>
                <article className="group relative overflow-hidden tilt-card glass-card rounded-3xl p-6 shadow-soft hover:shadow-glow hover:border-accent-blue/30 sm:p-7">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-blue/10 text-accent-blue transition-all duration-300 group-hover:bg-accent-blue group-hover:text-white group-hover:shadow-glow">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{service.description}</p>
                  <p className="mt-6 text-sm font-bold text-accent-blue">Cocok untuk UMKM</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <nav aria-label="Semua layanan" className="mt-8 flex flex-wrap justify-center gap-3">
          {seoServices.map((service) => <Link className="focus-ring rounded-xl border border-glass-border px-4 py-2 text-sm font-semibold text-blue-200 hover:text-white" href={`/${service.slug}`} key={service.slug}>{service.title}</Link>)}
        </nav>
      </div>
    </section>
  );
}
