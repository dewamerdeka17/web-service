"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { CtaButton } from "@/components/CtaButton";
import { buildWhatsAppUrl } from "@/data/site";

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Layanan", href: "#layanan" },
  { label: "Paket", href: "#paket" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" }
];

function getScrollTargetY(target: HTMLElement) {
  if (target.id === "kontak") {
    return document.documentElement.scrollHeight - window.innerHeight;
  }

  const navbarHeight =
    document.querySelector("[data-main-navbar]")?.getBoundingClientRect().height ?? 72;
  return Math.max(target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16, 0);
}

function smoothScrollToSection(target: HTMLElement) {
  const targetY = getScrollTargetY(target);
  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = 700;
  const startTime = performance.now();

  function easeInOutCubic(progress: number) {
    return progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  }

  function step(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    requestAnimationFrame(() => smoothScrollToSection(target));
  }, [pathname]);

  if (pathname.startsWith("/demo/")) return null;

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    if (pathname !== "/" || !href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    smoothScrollToSection(target);
    window.history.pushState(null, "", href);
  }

  return (
    <header
      data-main-navbar
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-glass-border bg-surface/80 shadow-lg shadow-black/20 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="section-shell flex min-h-20 items-center justify-between gap-4">
        <Link href="/" className="focus-ring rounded-xl">
          <BrandLogo />
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-glass-border bg-glass px-2 py-2 backdrop-blur-xl lg:flex">
          {navItems.map((item) => {
            const href = pathname === "/" ? item.href : `/${item.href}`;
            return (
              <Link
                key={item.href}
                href={href}
                scroll={false}
                onClick={(event) => handleNavClick(event, item.href)}
                className="focus-ring rounded-full px-4 py-2 text-sm font-semibold text-slate-400 transition-all duration-200 hover:bg-glass-light hover:text-white"
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <CtaButton href={buildWhatsAppUrl()} variant="whatsapp" className="min-h-10 px-4 py-2">
            <MessageCircle size={18} aria-hidden="true" />
            Konsultasi Gratis
          </CtaButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-glass-border bg-glass text-white backdrop-blur lg:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-glass-border bg-surface/95 backdrop-blur-2xl lg:hidden">
          <div className="section-shell grid gap-2 py-4">
            {navItems.map((item) => {
              const href = pathname === "/" ? item.href : `/${item.href}`;
              return (
                <Link
                  key={item.href}
                  href={href}
                  scroll={false}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="focus-ring rounded-xl px-3 py-3 font-semibold text-slate-300 transition hover:bg-glass-light hover:text-white"
                >
                  {item.label}
                </Link>
              );
            })}
            <CtaButton href={buildWhatsAppUrl()} variant="whatsapp" className="mt-2 w-full">
              <MessageCircle size={18} aria-hidden="true" />
              Konsultasi Gratis
            </CtaButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
