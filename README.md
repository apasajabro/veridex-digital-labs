# Veridex Digital Labs

Website profil PT Veridex Inovasi Digital, dibangun dengan Astro.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Build produksi menghasilkan situs statis di `dist/`. Tetapkan `VERIDEX_SITE_URL` ke origin HTTPS resmi di lingkungan build untuk mengaktifkan canonical URL, metadata gambar berbagi, sitemap, dan pengindeksan. Build tanpa variabel ini ditujukan untuk preview.

GitHub Actions memeriksa build pull request dan menerbitkan setiap push ke `main` melalui GitHub Pages di [veridexdigital.my.id](https://veridexdigital.my.id/). [Wireframe Beranda dan navigasi mobile](docs/wireframe.md) mencatat struktur halaman dan alur navigasi.
