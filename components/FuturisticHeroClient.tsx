"use client";

import dynamic from "next/dynamic";

const FuturisticHeroVisual = dynamic(
  () => import("@/components/ui/hero-futuristic").then((module) => module.FuturisticHeroVisual),
  {
    ssr: false,
    loading: () => null
  }
);

export function FuturisticHeroClient({ className }: { className?: string }) {
  return <FuturisticHeroVisual className={className} />;
}
