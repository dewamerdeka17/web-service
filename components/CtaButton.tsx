"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost" | "danger";
  className?: string;
};

const variantClass = {
  primary:
    "bg-gradient-to-b from-navy-500 to-navy-600 text-white shadow-glow hover:-translate-y-0.5 hover:shadow-glow-lg active:translate-y-0 active:shadow-glow",
  secondary:
    "border border-glass-border bg-glass text-slate-200 shadow-soft backdrop-blur hover:-translate-y-0.5 hover:bg-glass-light hover:text-white hover:border-white/15",
  whatsapp:
    "bg-gradient-to-b from-green-500 to-green-600 text-white shadow-glow-green hover:-translate-y-0.5 hover:from-green-400 hover:to-green-500 active:translate-y-0",
  ghost:
    "text-slate-400 hover:text-white hover:bg-glass-light",
  danger:
    "bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/20 hover:-translate-y-0.5"
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  className = ""
}: CtaButtonProps) {
  const isExternal = href.startsWith("http");
  const classes = `focus-ring glow-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-center text-sm font-bold transition-all duration-300 ${variantClass[variant]} ${className}`;
  const eventName = href.includes("wa.me") ? "whatsapp_click" : href.includes("paket") || href.includes("harga") ? "pricing_view" : href.includes("portfolio") ? "portfolio_view" : "consultation_click";
  const onClick = () => trackEvent(eventName, { destination: href });

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
