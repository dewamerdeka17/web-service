import { Reveal } from "@/components/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeaderProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-blue backdrop-blur sm:text-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-blue animate-pulse-glow" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-slate-400 sm:mt-5 sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
