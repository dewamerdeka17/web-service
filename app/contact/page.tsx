import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { SectionHeader } from "@/components/SectionHeader";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Dewa Web Service untuk konsultasi website UMKM lewat WhatsApp, email, atau sosial media."
};

export default function ContactPage() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Kontak"
          title="Ceritakan kebutuhan website kamu lewat WhatsApp."
          description="Tidak perlu paham teknis dulu. Kirim jenis usaha, contoh referensi, dan target halaman yang kamu butuhkan."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: "WhatsApp",
              value: siteConfig.whatsappDisplay,
              href: buildWhatsAppUrl()
            },
            {
              icon: Mail,
              title: "Email",
              value: siteConfig.email,
              href: `mailto:${siteConfig.email}`
            },
            {
              icon: MapPin,
              title: "Lokasi",
              value: siteConfig.location,
              href: "#"
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                className="focus-ring glass-card rounded-2xl p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow hover:border-accent-blue/20"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/15 text-accent-blue">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-2 break-words text-slate-400">{item.value}</p>
              </a>
            );
          })}
        </div>

        <div className="mt-12 glass-card rounded-2xl p-6 sm:p-8 sm:rounded-3xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-white">Siap mulai dari konsultasi gratis?</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                Kirim pesan singkat dan sebutkan jenis usaha kamu. Saya akan bantu pilih paket yang paling masuk akal untuk kebutuhan awal.
              </p>
            </div>
            <CtaButton href={buildWhatsAppUrl()} variant="whatsapp" className="w-full sm:w-auto">
              <Send size={19} aria-hidden="true" />
              Kirim WhatsApp
            </CtaButton>
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
