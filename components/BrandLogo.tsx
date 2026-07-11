import Image from "next/image";
import { siteConfig } from "@/data/site";

type BrandLogoProps = {
  showTagline?: boolean;
  className?: string;
};

export function BrandLogo({
  showTagline = false,
  className = ""
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-glass border border-glass-border shadow-soft sm:h-12 sm:w-12 sm:rounded-2xl">
        <Image
          src="/images/dewa-web-service-logo.svg"
          alt=""
          width={44}
          height={44}
          aria-hidden="true"
          className="h-9 w-9 sm:h-11 sm:w-11"
          priority
        />
      </span>
      <span className="min-w-0">
        <span className="block whitespace-nowrap text-lg leading-none tracking-normal sm:text-[1.35rem] text-white">
          <span className="font-extrabold">Dewa</span>{" "}
          <span className="font-medium text-slate-400">Web Service</span>
        </span>
        {showTagline ? (
          <span className="mt-1 block text-xs font-medium text-slate-500">
            Empowering Your Online Presence
          </span>
        ) : (
          <span className="sr-only">{siteConfig.name}</span>
        )}
      </span>
    </span>
  );
}