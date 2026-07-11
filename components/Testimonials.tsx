import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section className="relative bg-surface py-20 sm:py-28 lg:py-32">
      <div className="section-divider absolute inset-x-0 top-0" />

      <div className="section-shell">
        <SectionHeader
          eyebrow="Skenario demo"
          title="Dibuat untuk membantu calon pelanggan lebih cepat percaya."
          description="Contoh kebutuhan dan sudut pandang dari jenis usaha yang dekat dengan target UMKM dan jasa lokal—bukan testimoni client terverifikasi."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="glass-card rounded-3xl p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow hover:border-accent-blue/20"
            >
              <Quote size={26} className="text-accent-blue" aria-hidden="true" />
              <p className="mt-5 leading-7 text-slate-300">{item.quote}</p>
              <div className="mt-6">
                <h3 className="font-bold text-white">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
