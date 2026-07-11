import { ArrowRight, MessageCircle } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { FuturisticHeroClient } from "@/components/FuturisticHeroClient";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

const heroStats = [
  ["Cepat dimuat", "Struktur ringan"],
  ["Mobile-first", "Nyaman di HP"],
  ["SEO-ready", "Siap ditemukan"]
];

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#070d1a] px-0 pb-12 pt-14 sm:py-20 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-28"
    >
      <FuturisticHeroClient className="z-[2] opacity-60" />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.32)_0%,rgba(7,13,26,0.78)_48%,rgba(7,13,26,0.98)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-[#070d1a] via-[#070d1a]/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-[#070d1a] via-[#070d1a]/90 to-transparent" />
      <div className="mesh-blob left-1/2 top-1/2 z-[1] hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 bg-blue-500/10 blur-[96px] md:block" />

      <div className="section-shell relative z-10 flex flex-col items-center text-center">
        <h1 className="mx-auto mt-6 max-w-5xl text-balance text-[2.45rem] font-black leading-[0.95] tracking-[-0.065em] text-[#ffffff] drop-shadow-[0_8px_40px_rgba(0,0,0,0.72)] sm:text-6xl lg:text-7xl xl:text-8xl">
          <span className="bg-[linear-gradient(90deg,#ffffff_0%,#dbeafe_48%,#93c5fd_100%)] bg-clip-text text-transparent">
            {siteConfig.tagline}
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-pretty text-[15px] leading-7 text-[#dbeafe]/90 drop-shadow-[0_3px_20px_rgba(0,0,0,0.76)] sm:text-xl sm:leading-8">
          Bantu usaha kamu tampil rapi, cepat dipahami, dan mudah dihubungi lewat WhatsApp dengan
          website yang mobile-first dan siap dibagikan ke calon pelanggan.
        </p>

        <div className="mt-8 flex w-full max-w-xl flex-col justify-center gap-3 sm:flex-row">
          <CtaButton href={buildWhatsAppUrl()} variant="whatsapp" className="min-h-12 justify-center px-7">
            <MessageCircle size={19} aria-hidden="true" />
            Konsultasi Gratis
          </CtaButton>
          <CtaButton href="#portfolio" variant="secondary" className="min-h-12 justify-center px-7">
            Lihat Portfolio
            <ArrowRight size={18} aria-hidden="true" />
          </CtaButton>
        </div>

        <div className="mt-8 grid w-full max-w-3xl grid-cols-3 gap-1.5 text-xs sm:mt-12 sm:gap-3 sm:text-sm">
          {heroStats.map(([value, label]) => (
            <div
              key={value}
              className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.07] px-1.5 py-3 text-center shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.1] hover:shadow-glow sm:px-5 sm:py-5"
            >
              <p className="truncate bg-[linear-gradient(90deg,#ffffff,#93c5fd)] bg-clip-text text-[15px] font-extrabold text-transparent min-[390px]:text-lg sm:text-2xl">
                {value}
              </p>
              <p className="mt-1 text-[10px] font-semibold leading-4 text-[#cbd5e1] min-[390px]:text-[11px] sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
