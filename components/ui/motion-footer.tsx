"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { ArrowUp, Heart, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";


const footerLinks = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Paket", href: "/#paket" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontak", href: "/#kontak" }
];

const marqueeItems = [
  "Website UMKM",
  "Landing page cepat",
  "CTA WhatsApp",
  "Desain responsif",
  "Brand lebih dipercaya"
];

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  --footer-bg: #050914;
  --footer-surface: #070d1a;
  --footer-foreground: #f8fafc;
  --footer-muted: #94a3b8;
  --footer-border: rgba(255, 255, 255, 0.1);
  --footer-primary: #3b82f6;
  --footer-secondary: #10b981;
  --pill-bg-1: color-mix(in oklch, var(--primary) 9%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--secondary) 5%, transparent);
  --pill-border: rgba(255, 255, 255, 0.1);
  --pill-border-hover: rgba(59, 130, 246, 0.45);
  --pill-shadow: rgba(0, 0, 0, 0.55);
  --pill-highlight: rgba(255, 255, 255, 0.12);
}
@keyframes footer-breathe { 0% { transform: translate(-50%, -50%) scale(1); opacity: 0.55; } 100% { transform: translate(-50%, -50%) scale(1.12); opacity: 0.9; } }
@keyframes footer-scroll-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes footer-heartbeat { 0%, 100% { transform: scale(1); } 18%, 46% { transform: scale(1.18); } 32% { transform: scale(1); } }
.animate-footer-breathe { animation: footer-breathe 8s ease-in-out infinite alternate; }
.animate-footer-scroll-marquee { animation: footer-scroll-marquee 42s linear infinite; }
.animate-footer-heartbeat { animation: footer-heartbeat 2.2s cubic-bezier(0.25, 1, 0.5, 1) infinite; }
.footer-bg-grid {
  background-size: 64px 64px;
  background-image: linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 24%, black 74%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 24%, black 74%, transparent);
}
.footer-aurora { background: radial-gradient(circle at 50% 45%, rgba(59,130,246,0.24) 0%, rgba(16,185,129,0.10) 38%, rgba(11,17,32,0) 72%); }
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  border: 1px solid var(--pill-border);
  box-shadow: 0 18px 50px -22px var(--pill-shadow), inset 0 1px 1px var(--pill-highlight);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: border-color 0.35s ease, background 0.35s ease, color 0.35s ease, box-shadow 0.35s ease;
}
.footer-glass-pill:hover { border-color: var(--pill-border-hover); color: var(--footer-foreground); box-shadow: 0 22px 60px -24px rgba(59,130,246,0.6), inset 0 1px 1px var(--pill-highlight); }
.footer-giant-bg-text {
  font-size: clamp(5rem, 21vw, 18rem);
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.07em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(248,250,252,0.06);
  background: linear-gradient(180deg, rgba(248,250,252,0.1) 0%, transparent 64%);
  -webkit-background-clip: text;
  background-clip: text;
}
.footer-text-glow {
  background: linear-gradient(180deg, #ffffff 0%, rgba(248,250,252,0.68) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 22px rgba(59,130,246,0.18));
}
`;

type MagneticButtonProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

function MagneticButton<T extends React.ElementType = "button">({
  className,
  children,
  as,
  ...props
}: MagneticButtonProps<T>) {
  const Component = (as || "button") as React.ElementType;
  const localRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = localRef.current;
    if (!element) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
      element.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`;
    };

    const handleMouseLeave = () => {
      element.style.transform = "translate3d(0, 0, 0) scale(1)";
    };

    element.addEventListener("mousemove", handleMouseMove, { passive: true });
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <Component ref={localRef as React.Ref<HTMLElement>} className={cn("cursor-pointer transition-transform duration-300 will-change-transform", className)} {...props}>
      {children}
    </Component>
  );
}

const MarqueeItem = () => (
  <div className="flex items-center gap-10 px-5">
    {marqueeItems.map((item) => (
      <React.Fragment key={item}>
        <span>{item}</span>
        <span className="text-primary/60">✦</span>
      </React.Fragment>
    ))}
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const animatedNodes = [giantTextRef.current, headingRef.current, contentRef.current].filter(Boolean) as HTMLElement[];
    animatedNodes.forEach((node) => {
      node.style.opacity = "0";
      node.style.transform = "translate3d(0, 32px, 0) scale(0.98)";
      node.style.transition = "opacity 700ms ease, transform 700ms cubic-bezier(0.16, 1, 0.3, 1)";
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        animatedNodes.forEach((node, index) => {
          window.setTimeout(() => {
            node.style.opacity = "1";
            node.style.transform = "translate3d(0, 0, 0) scale(1)";
          }, index * 90);
        });
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div
        ref={wrapperRef}
        id="kontak" className="relative min-h-screen scroll-mt-24 w-full bg-[#050914] md:h-[105svh]"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer className="cinematic-footer-wrapper relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.13),transparent_42%),linear-gradient(180deg,#0b1120_0%,#070d1a_44%,#050914_100%)] text-[#f8fafc] md:fixed md:bottom-0 md:left-0 md:h-[105svh]">
          <div className="absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#0b1120] via-[#0b1120]/90 to-transparent" />
          <div className="footer-aurora pointer-events-none absolute left-1/2 top-1/2 z-0 h-[62vh] w-[82vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[82px]" />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0" />
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[3vh] left-1/2 z-0 hidden -translate-x-1/2 select-none whitespace-nowrap md:block"
          >
            DEWA WEB
          </div>

          <div className="absolute left-0 top-16 z-10 hidden w-full -rotate-2 scale-110 overflow-hidden border-y border-white/10 bg-[#0b1120]/70 py-4 shadow-2xl backdrop-blur-md md:block">
            <div className="flex w-max animate-footer-scroll-marquee text-xs font-bold uppercase tracking-[0.28em] text-[#94a3b8] md:text-sm">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-8 flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-6 pt-10 md:mt-28 md:px-10 md:pb-8 md:pt-16">
            <p className="mb-4 max-w-[22rem] rounded-full border border-white/10 bg-[#0b1120]/45 px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#94a3b8] backdrop-blur md:mb-5 md:max-w-none md:px-4 md:text-[11px] md:tracking-[0.28em]">
              {siteConfig.tagline}
            </p>
            <h2
              ref={headingRef}
              className="footer-text-glow max-w-4xl text-center text-[2.35rem] font-black leading-[0.95] tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Bikin website yang terasa siap dipercaya.
            </h2>

            <div ref={contentRef} className="mt-7 grid w-full gap-4 lg:mt-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="footer-glass-pill rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7">
                <p className="max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base">
                  {siteConfig.description} Saya bantu dari struktur, tampilan, sampai CTA WhatsApp agar calon pelanggan lebih mudah menghubungi kamu.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticButton
                    as="a"
                    href={buildWhatsAppUrl("Halo, saya ingin konsultasi pembuatan website UMKM")}
                    className="footer-glass-pill group flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-[#f8fafc] sm:px-8 sm:py-4"
                  >
                    <MessageCircle className="size-5 text-whatsapp" aria-hidden="true" />
                    Chat WhatsApp
                  </MagneticButton>
                  <MagneticButton
                    as="a"
                    href="/#portfolio"
                    className="footer-glass-pill rounded-full px-6 py-3 text-sm font-bold text-[#cbd5e1] hover:text-[#f8fafc] sm:px-8 sm:py-4"
                  >
                    Lihat hasil kerja
                  </MagneticButton>
                </div>
              </div>

              <div className="grid gap-2.5 text-sm text-[#cbd5e1] sm:grid-cols-2 lg:grid-cols-1">
                <a href={`mailto:${siteConfig.email}`} className="footer-glass-pill flex items-center gap-3 rounded-2xl px-4 py-3 hover:text-[#f8fafc]">
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
                <div className="footer-glass-pill flex items-center gap-3 rounded-2xl px-4 py-3">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </div>
                <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="footer-glass-pill flex items-center gap-3 rounded-2xl px-4 py-3 hover:text-[#f8fafc]">
                  <Instagram className="size-4 text-primary" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-20 flex w-full flex-col items-center justify-between gap-4 border-t border-white/10 bg-[#070d1a]/70 px-6 py-4 backdrop-blur-xl md:flex-row md:px-10 md:py-5">
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {footerLinks.map((item) => (
                <MagneticButton
                  key={item.href}
                  as="a"
                  href={item.href}
                  className="rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[#94a3b8] hover:text-[#f8fafc]"
                >
                  {item.label}
                </MagneticButton>
              ))}
            </div>

            <div className="flex flex-col items-center gap-3 text-center md:items-end md:text-right">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#94a3b8]">
                <span>Crafted with</span>
                <Heart className="animate-footer-heartbeat size-4 fill-current text-destructive" aria-hidden="true" />
                <span>by Dewa</span>
              </div>
              <div className="text-xs text-[#94a3b8]">© 2026 {siteConfig.name}. All rights reserved.</div>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="footer-glass-pill absolute -top-6 right-6 flex size-12 items-center justify-center rounded-full text-[#94a3b8] hover:text-[#f8fafc] md:static"
            >
              <ArrowUp className="size-5 transition-transform duration-300 group-hover:-translate-y-1.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
