import { Check, MessageCircle } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { pricingPackages } from "@/data/pricing";
import { buildWhatsAppUrl } from "@/data/site";

export function Pricing() {
  return (
    <section id="paket" className="relative scroll-mt-24 bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mesh-blob -left-32 top-1/3 h-80 w-80 bg-violet-500/6 animate-pulse-glow" />

      <div className="section-shell relative">
        <SectionHeader
          eyebrow="Paket harga"
          title="Mulai dari paket ringan, bisa naik sesuai kebutuhan."
          description="Harga dibuat transparan untuk membantu UMKM mulai punya website tanpa takut biaya awal terlalu besar."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:items-stretch">
          {pricingPackages.map((item, index) => (
            <Reveal
              key={item.name}
              delay={0.08 * index}
              className={item.highlighted ? "flex md:col-span-2 lg:col-span-1" : "flex"}
            >
              <article
                className={`relative flex w-full flex-col tilt-card rounded-3xl border p-6 transition-all duration-500 sm:p-8 ${
                item.highlighted
                  ? "border-accent-blue/40 bg-gradient-to-b from-navy-900/80 to-surface shadow-glow-lg lg:-mt-4 lg:mb-4"
                  : "border-glass-border bg-glass shadow-soft hover:shadow-glow hover:border-accent-blue/20"
              }`}
              >
              {item.highlighted ? (
                <span className="mb-4 w-fit rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-4 py-1.5 text-xs font-black uppercase tracking-wider text-white shadow-glow sm:absolute sm:right-6 sm:top-6 sm:mb-0">
                  Paling Populer
                </span>
              ) : null}
              <h3 className={`text-2xl font-extrabold text-white ${item.highlighted ? "sm:pr-32" : ""}`}>
                {item.name}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
              <p className="mt-7 text-4xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  {item.price}
                </span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <Check
                      size={18}
                      className={
                        item.highlighted
                          ? "mt-0.5 shrink-0 text-accent-emerald"
                          : "mt-0.5 shrink-0 text-accent-blue"
                      }
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <CtaButton
                href={buildWhatsAppUrl(`Halo saya tertarik dengan ${item.name}`)}
                variant={item.highlighted ? "whatsapp" : "secondary"}
                className="mt-8 w-full"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {item.ctaLabel}
              </CtaButton>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
