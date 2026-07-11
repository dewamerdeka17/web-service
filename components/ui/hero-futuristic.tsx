"use client";

import { CheckCircle2, Globe2, MessageCircle, MousePointer2, SearchCheck, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const featureCards = [
  { label: "Mobile First", icon: Smartphone, className: "left-[4%] top-[18%] rotate-[-8deg]" },
  { label: "WhatsApp CTA", icon: MessageCircle, className: "right-[5%] top-[24%] rotate-[7deg]" },
  { label: "Fast Loading", icon: Zap, className: "left-[10%] bottom-[24%] rotate-[6deg]" },
  { label: "SEO Ready", icon: SearchCheck, className: "right-[10%] bottom-[28%] rotate-[-6deg]" },
  { label: "Trust Badge", icon: ShieldCheck, className: "left-1/2 top-[8%] -translate-x-1/2 rotate-[2deg]" }
];

export function FuturisticHeroVisual({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-[-12%] top-12 z-0 mx-auto hidden h-[620px] max-w-7xl opacity-80 blur-[0.2px] md:block lg:top-0 lg:h-[760px]",
        className
      )}
    >
      <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),rgba(16,185,129,0.08)_38%,transparent_68%)] blur-3xl" />
      <div className="absolute inset-x-[10%] top-[18%] h-[58%] rounded-[3rem] border border-blue-400/10 bg-[linear-gradient(120deg,rgba(59,130,246,0.08),rgba(16,185,129,0.08)),repeating-linear-gradient(90deg,rgba(96,165,250,0.11)_0_1px,transparent_1px_56px),repeating-linear-gradient(0deg,rgba(96,165,250,0.09)_0_1px,transparent_1px_56px)] opacity-70 [mask-image:radial-gradient(circle,black,transparent_72%)]" />

      <div className="absolute left-1/2 top-[48%] w-[min(760px,78vw)] -translate-x-1/2 -translate-y-1/2 animate-float rounded-[2rem] border border-white/10 bg-surface-raised/35 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:rounded-[2.5rem] lg:p-4">
        <div className="overflow-hidden rounded-[1.45rem] border border-white/10 bg-navy-950/70 lg:rounded-[2rem]">
          <div className="flex items-center gap-2 border-b border-white/10 bg-black/20 px-4 py-3">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-yellow-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
            <div className="ml-3 flex h-8 flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100/50">
              <Globe2 className="size-3" />
              dewawebservice.id/umkm
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-[1.15fr_0.85fr] lg:p-7">
            <div className="rounded-3xl bg-gradient-to-br from-blue-500/20 via-navy-900 to-emerald-500/10 p-5">
              <div className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-blue-100/70">
                Website usaha
              </div>
              <div className="mt-10 h-5 w-4/5 rounded-full bg-white/50" />
              <div className="mt-4 h-3 w-3/5 rounded-full bg-blue-100/20" />
              <div className="mt-8 flex gap-3">
                <div className="h-11 w-36 rounded-2xl bg-whatsapp shadow-glow-green" />
                <div className="h-11 w-28 rounded-2xl border border-white/10 bg-white/10" />
              </div>
            </div>

            <div className="grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-white/35" />
                    <div className="mt-3 h-2 w-32 rounded-full bg-white/15" />
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                    <CheckCircle2 className="size-5" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-24 rounded-2xl border border-white/10 bg-white/[0.045]" />
                <div className="h-24 rounded-2xl border border-white/10 bg-white/[0.045]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {featureCards.map(({ label, icon: Icon, className: cardClassName }) => (
        <div
          key={label}
          className={cn(
            "absolute hidden items-center gap-2 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-blue-50/80 shadow-3d backdrop-blur-xl sm:flex",
            cardClassName
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200">
            <Icon className="size-4" />
          </span>
          {label}
        </div>
      ))}

      <div className="absolute right-[21%] top-[52%] hidden rotate-[-12deg] rounded-2xl border border-white/10 bg-whatsapp/90 px-5 py-3 text-sm font-black text-white shadow-glow-green backdrop-blur sm:flex">
        <MessageCircle className="mr-2 size-5" />
        Chat WhatsApp
      </div>
      <MousePointer2 className="absolute left-[64%] top-[66%] hidden size-9 rotate-[-18deg] text-white/40 drop-shadow-2xl sm:block" />
    </div>
  );
}

export default FuturisticHeroVisual;
