# Baseline Audit SEO

Tanggal audit: 11 Juli 2026.

- Framework: Next.js 16 App Router, React 18, TypeScript, Tailwind CSS.
- Rendering: halaman marketing statis/SSG; katalog produk memiliki satu route dinamis.
- Baseline route: homepage, kontak, portfolio dan detail, empat demo, katalog demo, sitemap.
- Metadata: metadata global tersedia, tetapi metadata unik, canonical, Twitter, dan social preview belum merata.
- Sitemap: tersedia; robots.txt belum tersedia sebelum implementasi ini.
- Structured data: belum tersedia sebelum implementasi ini.
- Internal linking: navigasi utama tersedia, tetapi belum memiliki klaster layanan dan artikel.
- Image: portfolio memakai aset lokal; optimasi perlu terus dipantau pada konten baru.
- Mobile: overflow test sebelumnya lulus pada 320–1440 px.
- Accessibility: focus ring dan heading tersedia; form konsultasi belum tersedia sebelum implementasi.
- Dependency berat: Framer Motion dan Three.js perlu dipantau karena visual hero.
- Conversion: CTA WhatsApp tersedia; event analytics dan form belum tersedia sebelum implementasi.
- Baseline Lighthouse: belum dapat dijadikan data produksi stabil tanpa Chrome audit terhadap domain setelah deploy.
- Risiko: domain canonical pada PRD berbeda dari domain produksi yang aktif; gunakan `SITE_URL` saat domain final dipilih.
- Validasi awal: lint dan production build lulus sebelum perubahan SEO.

File utama yang berubah: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, data SEO, route layanan/blog/tools, komponen conversion/analytics, dan dokumentasi di folder ini.
