import { CheckCircle2, MessageCircle, PackageCheck } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { buildWhatsAppUrl } from "@/data/site";

export function ContactCta() {
  const benefits = ["Konsultasi gratis", "Tanpa kewajiban", "Harga mulai transparan"];

  return (
    <section id="konsultasi" className="relative scroll-mt-24 bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />

      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl border border-glass-border bg-gradient-to-br from-navy-950 via-navy-900 to-blue-800/50 p-6 text-white shadow-premium sm:p-10 lg:rounded-[2rem] lg:p-14">
          <div className="mesh-blob right-[-120px] top-[-120px] h-72 w-72 bg-blue-400/15" />
          <div className="mesh-blob bottom-[-120px] left-[-120px] h-72 w-72 bg-emerald-400/10" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-emerald backdrop-blur sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald animate-pulse-glow" />
                Kontak WhatsApp
              </p>
              <h2 className="mt-5 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">
                Siap bantu usaha kamu punya website yang rapi dan mudah dibagikan.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-blue-200/60 sm:text-lg">
                Kirim kebutuhan website kamu, seperti jenis usaha, halaman yang dibutuhkan, foto,
                dan contoh referensi.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-2 text-sm font-bold text-white backdrop-blur"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-accent-emerald"
                      aria-hidden="true"
                    />
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 sm:rounded-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-emerald backdrop-blur sm:text-sm">
                Mulai dari chat singkat
              </p>
              <p className="mt-4 text-xl font-extrabold sm:text-2xl">
                Ceritakan usaha kamu, saya bantu susun arah websitenya.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <CtaButton
                  href={buildWhatsAppUrl()}
                  variant="whatsapp"
                  className="w-full text-base"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Konsultasi Gratis via WhatsApp
                </CtaButton>
                <CtaButton href="#paket" variant="secondary" className="w-full">
                  <PackageCheck size={19} aria-hidden="true" />
                  Lihat Paket Harga
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
