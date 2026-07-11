import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-surface py-24">
      <div className="section-shell text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1.5 text-sm font-bold text-accent-blue backdrop-blur">
          404
        </p>
        <h1 className="mt-5 text-4xl font-extrabold text-white">Halaman tidak ditemukan</h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
          Link yang kamu buka belum tersedia atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="focus-ring mt-8 inline-flex rounded-2xl bg-gradient-to-b from-navy-500 to-navy-600 px-6 py-3 font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-lg"
        >
          Kembali ke beranda
        </Link>
      </div>
    </section>
  );
}