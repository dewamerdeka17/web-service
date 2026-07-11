# Custom Domain Setup

1. Pilih domain canonical final dan hindari mengganti domain berulang.
2. Tambahkan domain ke project Vercel yang benar dan verifikasi DNS.
3. Isi `SITE_URL=https://domain-final` pada Production Environment Variables.
4. Redirect varian `www`/non-`www` dan domain `vercel.app` ke canonical dengan satu hop.
5. Redeploy, lalu cek canonical, Open Graph, sitemap, robots, dan JSON-LD.
6. Perbarui Search Console dan analytics jika origin berubah.
