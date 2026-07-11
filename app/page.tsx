import { Faq } from "@/components/Faq";
import { ContactCta } from "@/components/ContactCta";
import { Hero } from "@/components/Hero";
import { OrderSteps } from "@/components/OrderSteps";
import { PortfolioPreview } from "@/components/PortfolioPreview";
import { Pricing } from "@/components/Pricing";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="tentang" className="relative bg-surface py-20 sm:py-28 lg:py-32">
        <div className="section-divider absolute inset-x-0 top-0" />
        <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <SectionHeader
              eyebrow="Tentang jasa"
              title="Website sederhana yang dibuat untuk bantu usaha terlihat siap dipercaya."
              description="Saya membantu UMKM, toko kecil, dan personal brand membuat website rapi, cepat, dan mudah digunakan. Cocok untuk promosi usaha, katalog produk, dan meningkatkan kepercayaan pelanggan."
            />
          </Reveal>
          <Reveal delay={0.12} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Cepat", "Struktur jelas supaya calon pelanggan cepat paham usaha kamu."],
              ["Responsif", "Tampilan nyaman dibuka dari HP, tablet, laptop, dan desktop."],
              ["Mudah", "CTA WhatsApp dibuat menonjol agar konsultasi tidak ribet."]
            ].map(([title, text]) => (
              <div
                key={title}
                className="glass-card rounded-2xl p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow hover:border-accent-blue/20 sm:rounded-3xl"
              >
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Services />
      <Pricing />
      <PortfolioPreview />
      <OrderSteps />
      <Testimonials />
      <Faq />
      <ContactCta />
    </>
  );
}
