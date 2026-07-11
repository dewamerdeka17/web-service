import { MessageCircle } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { orderSteps } from "@/data/content";
import { buildWhatsAppUrl } from "@/data/site";

export function OrderSteps() {
  const phases = [
    { title: "Pahami kebutuhan", steps: orderSteps.slice(0, 2) },
    { title: "Siapkan materi", steps: orderSteps.slice(2, 4) },
    { title: "Bangun dan rapikan", steps: orderSteps.slice(4, 6) },
    { title: "Online dan selesai", steps: orderSteps.slice(6, 8) }
  ];

  return (
    <section className="relative bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mesh-blob -right-20 top-1/4 h-64 w-64 bg-cyan-500/6 animate-pulse-glow" />

      <div className="section-shell relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader
              eyebrow="Alur pemesanan"
              title="Proses dibuat jelas dari konsultasi sampai website online."
              description="Cocok untuk client yang belum paham teknis karena setiap tahap punya output yang mudah dicek."
            />
            <CtaButton href={buildWhatsAppUrl()} variant="whatsapp" className="mt-8 w-full sm:w-auto">
              <MessageCircle size={18} aria-hidden="true" />
              Mulai konsultasi
            </CtaButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {phases.map((phase, index) => (
              <Reveal key={phase.title} delay={0.06 * (index % 2)}>
                <article className="glass-card rounded-2xl p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow hover:border-accent-blue/20 sm:rounded-3xl">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-navy-500 to-navy-600 text-sm font-bold text-white shadow-glow sm:rounded-2xl">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{phase.title}</h3>
                  <div className="mt-3 space-y-3 border-l border-white/10 pl-4">
                    {phase.steps.map((step) => (
                      <div key={step.title}>
                        <p className="text-sm font-semibold text-slate-200">{step.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
