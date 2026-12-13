# Bless Arsitek & Kontraktor

Website profil dan konversi WhatsApp untuk Bless Arsitek & Kontraktor (Kediri), tersedia dalam bahasa Indonesia (`/id`) dan Inggris (`/en`).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start    # menjalankan hasil build
npm run lint
```

`NEXT_PUBLIC_SITE_URL` (opsional) menentukan URL kanonik; bawaannya `https://blessarsitekkontraktor.com`.

## Mengubah isi

- Kontak, alamat, media sosial, angka rating: `src/content/business.ts`
- Teks ID/EN dan templat pesan WhatsApp: `src/content/dictionaries/`
- Daftar portofolio dan video: `src/content/portfolio.ts`
- Gambar: taruh sumber di `assets/source/`, lalu jalankan `node scripts/build-assets.mjs`

## Struktur

- `src/app/[lang]/` — layout, beranda, halaman portofolio
- `src/components/hero/` — hero sketsa → 3D (Three.js) dengan fallback 2D dan reduced-motion
- `src/components/sections/` — section beranda
- `src/styles/` — CSS per bagian; token desain di `src/app/[lang]/globals.css`
- `PROJECT.md` — fakta, persetujuan, keputusan desain, hasil verifikasi
- `docs/asset-manifest.json` — asal dan checksum setiap aset
