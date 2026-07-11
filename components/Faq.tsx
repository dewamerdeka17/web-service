"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative scroll-mt-24 bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mesh-blob left-1/4 top-0 h-56 w-56 bg-violet-500/5 animate-pulse-glow" />

      <div className="section-shell relative">
        <SectionHeader
          eyebrow="FAQ"
          title="Pertanyaan yang biasanya muncul sebelum membuat website."
          description="Jawaban dibuat sederhana supaya calon client yang belum teknis tetap nyaman mengambil keputusan."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 lg:mt-14">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={item.question}
                className={`overflow-hidden rounded-2xl border p-5 transition-all duration-500 sm:rounded-3xl sm:p-6 ${
                  isOpen
                    ? "border-accent-blue/30 bg-glass-light shadow-glow"
                    : "border-glass-border bg-glass hover:border-accent-blue/15 hover:bg-glass-light"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="focus-ring flex w-full items-center justify-between gap-3 rounded-xl text-left text-base font-bold text-white sm:gap-4"
                >
                  {item.question}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-accent-blue/20 text-accent-blue"
                        : "bg-glass-strong text-slate-400"
                    }`}
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-4 leading-7 text-slate-400">{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}