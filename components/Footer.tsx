"use client";

import { usePathname } from "next/navigation";
import { CinematicFooter } from "@/components/ui/motion-footer";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/demo/")) return null;

  return <CinematicFooter />;
}