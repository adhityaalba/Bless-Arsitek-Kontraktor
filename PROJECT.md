# Status proyek: Bless Arsitek & Kontraktor

## Identitas dan scope
- Nama tampilan: **Bless Arsitek & Kontraktor**. Folder: `ClientFromMaps/bless-arsitek-kontraktor/`.
- Kategori: jasa arsitek, kontraktor, interior dan eksterior. Lokasi: Kediri, Jawa Timur.
- Jenis pekerjaan: **redesign** website lama `https://blessarsitekkontraktor.com/`.
- Target pelanggan: pemilik lahan/rumah di Kediri, Blitar dan sekitarnya yang ingin bangun baru, renovasi, atau desain saja.
- Hook: "Dari garis pertama sampai kunci di tangan." Hero berubah dari sketsa menjadi visual 3D timbul mengikuti scroll.
- CTA utama: WhatsApp (konsultasi dan minta estimasi), ditambah form order yang menyusun pesan WhatsApp.
- Halaman: `/id`, `/en` (beranda), `/id/portofolio`, `/en/portofolio`. `/` dialihkan ke `/id`.
- Section beranda: A-01 Hero sketsa→3D, A-02 Satu pintu, A-03 Layanan, A-04 Ragam gaya, A-05 Portofolio, A-06 Sebelum membangun, A-07 Alur kerja, A-08 Kata klien, A-09 FAQ, A-10 Form order dan kontak.
- Website statis, tanpa CMS dan tanpa penyimpanan data pengunjung.

## Materi dan fakta
Sumber, diakses 13 Desember 2026:
- Dokumen profil dan 3 tangkapan layar Instagram dari user (layanan, gaya, FAQ, CTA, kontak).
- Website lama `https://blessarsitekkontraktor.com/` (dirender di browser; kontennya client-side).
- Google Maps `https://maps.app.goo.gl/nkApL6gNzUqUrHqt8`.
- Instagram `@bless.kontraktor`.

Fakta terverifikasi:
- WhatsApp admin utama 0851-7696-5609 (`6285176965609`), cocok antara dokumen user, website lama dan Maps. Admin 2: 0856-0672-5609.
- Alamat: Jl. Mayor Bismo No. 279, Semampir, Kec. Kota, Kediri, Jawa Timur 64121 (dokumen user dan Maps).
- Rating Google 4,8 dari 19 ulasan; Instagram 10,5 rb pengikut, 1.152 unggahan (angka per tanggal akses, ditampilkan dengan tanggal cek).
- 34 karya portofolio (27 desain arsitek bernama pemilik, 1 kontraktor, 5 interior, 1 komersial) dan 6 video YouTube, semua dari website lama.
- Tiga kutipan klien: Bapak Dani (testimoni di materi Bless), Syafira S. dan Cindy Z. (ulasan Google). Ejaan dirapikan, isi tidak diubah.

Asumsi yang dipakai dan belum dikonfirmasi pemilik:
- Email `blesskontraktor@gmail.com` (dokumen user). Tautan mailto di website lama menunjuk alamat lain, jadi perlu konfirmasi.
- YouTube `@bless_kontraktor` (dari Instagram), berbeda dari handle di website lama.
- Gambar portofolio dan logo diambil dari website lama milik klien dan dianggap boleh dipakai ulang.
- Jam layanan ditulis "konsultasi lewat WhatsApp setiap hari". Maps menulis "Buka 24 jam", tidak ditampilkan sebagai klaim.

Belum diketahui: harga/pricelist (tidak ditampilkan), legalitas/sertifikasi (tidak diklaim), domain akhir.
Catatan: ada satu ulasan negatif terbaru di Maps. Tidak dikutip dan tidak disembunyikan; tautan "Baca ulasan di Google Maps" mengarah ke semua ulasan.

## Persetujuan build
- 13 Desember 2026: ringkasan intake ditampilkan (scope di atas, palet, font, stack, Higgsfield tidak dipakai, tanpa deploy). Balasan user: **"run build loca"**.
- Tambahan user di tengah build: **"git@github.com:adhityaalba/Bless-Arsitek-Kontraktor.git push ke main"** dan **"local dev server jangan dimatikan , run in bg"**.
- Izin Git itu hanya untuk init, remote, commit dan push ke `main` pada sesi tersebut. Sesi baru perlu izin baru.

## Desain dan implementasi
Art direction "Dari garis ke bangunan": bahasa gambar kerja arsitek (nomor lembar A-01…A-10, garis dimensi, grid kertas, coretan pensil merah) dipadukan dengan foto senja yang hangat.

- Palet dari logo: arang `#1E1C19`, kertas `#F3EFE6`, emas `#E9A31A`, perak untuk aksen logo. Hijau WhatsApp `#177a45` hanya untuk tombol mengambang.
- Tipografi: Bodoni Moda (display, sumbu `opsz`) dan Instrument Sans (teks), lewat `next/font`. Skala di token `--fs-hero`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-small`, `--fs-label` pada `src/app/[lang]/globals.css`.
- Tema section: `data-theme="dark"` dan `data-theme="paper"` bergantian.

Motion map:
| Bagian | Gerak | Fallback |
| --- | --- | --- |
| Hero | Three.js: bidang ber-shader, sketsa disapu menjadi render, relief dari depth map, kamera mengayun, tepi sapuan menyala emas; digerakkan scroll (pin 100lvh dalam jalur 300/360lvh) dan pointer | Tanpa WebGL: sapuan 2D `clip-path`. `prefers-reduced-motion`: slider banding sketsa/render, tanpa pin |
| Satu pintu | Garis SVG digambar mengikuti scroll (GSAP ScrollTrigger scrub) | Garis langsung tampil |
| Ragam gaya | Maket miring 3D mengikuti pointer, garis dimensi berganti sesuai ukuran lahan | Tanpa tilt di layar sentuh |
| Portofolio | Mask reveal dan parallax halus (≥768 px) | Gambar langsung tampil |
| Sebelum membangun | Coretan pensil merah saat baris masuk viewport | Coretan statis |
| Alur kerja | Rumah isometrik CSS 3D tersusun per tahap (lahan → patok → rangka → dinding → atap dan lampu) | Model tahap akhir |
| Umum | `[data-reveal]` lewat IntersectionObserver + transisi CSS | Kelas `html.motion` tidak dipasang, semua konten tampak |

Performa hero: poster sketsa tampil dulu; adegan 3D disiapkan saat browser senggang setelah `load` (atau saat interaksi pertama), tekstur di-decode lewat `ImageBitmap`, diunggah satu per frame, shader dikompilasi async. Set tekstur dipilih menurut orientasi, DPR dan kemampuan perangkat (lanskap 1600/2560/3840, potret 900/1440/2160).

Locale: `src/content/dictionaries/id.ts` (sumber tipe `Dict`) dan `en.ts`; default ID. Rute `src/app/[lang]/`. Metadata, hreflang, pesan WA dan label form tersedia di dua bahasa.

Stack aktual: Next.js 16.5.1 (App Router, Turbopack, `cacheComponents`), React 19.3.1, TypeScript, Tailwind 4.3.3 (hanya `@import`; styling memakai CSS token sendiri), three 0.187, gsap 3.15. Package manager npm. Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `node scripts/build-assets.mjs` (membangun ulang turunan gambar dari `assets/source`).

File utama:
- `src/content/business.ts` (kontak, alamat, sosial, angka), `src/content/portfolio.ts`, `src/content/dictionaries/`.
- `src/components/hero/` (`HeroStage.tsx`, `heroScene.ts`), `src/components/sections/`, `src/components/motion/MotionLayer.tsx`.
- `src/styles/hero.css`, `sections.css`, `process.css`; token di `src/app/[lang]/globals.css`.
- `src/lib/whatsapp.ts` (validasi nomor dan penyusun pesan).

## Referensi inspirasi yang disetujui
Diperiksa 13 Desember 2026:
- Superdesign, "One Product That Travels the Whole Page": `https://p.superdesign.dev/draft/439b88db-318a-4245-bb14-932b64ba7984`. Diambil: satu objek yang berubah sepanjang scroll. Adaptasi: rumah yang sama dari sketsa menjadi bangunan.
- Superdesign, "Mosaic Grid Architecture Style": `https://p.superdesign.dev/draft/d920e8cf-1030-472b-92cc-5bf9453149b5`. Diambil: grid asimetris untuk karya. Adaptasi: susunan portofolio dengan keterangan bernomor.
- Website lama klien: sumber konten dan gambar, bukan acuan visual.
Belum diperiksa: Pinterest dan Motionsite. Tidak ada aset referensi yang disalin.

## Aset dan kredit
- Manifest: `docs/asset-manifest.json`. Ledger Higgsfield: `docs/higgsfield-ledger.json`.
- Higgsfield: **0 dari 15 kredit terpakai**, tidak ada job tertunda.
- mcp-image (model gemini-3-pro-image): 8 gambar (2 render hero, 2 sketsa hero hasil edit dari render, 4 maket gaya). Biaya ditagihkan ke kunci Gemini milik user dan tidak terlihat dari sesi ini.
- Depth map hero dihitung lokal (Depth Anything V2 Small lewat `@huggingface/transformers`), tanpa biaya.
- Downloads: 8 file hasil sesi sudah disalin ke `assets/source/generated/`, diverifikasi, lalu file sumbernya dihapus. Tidak ada pembersihan lain.
- Visual hero dan maket gaya adalah ilustrasi dan diberi keterangan di halaman; gambar portofolio adalah karya Bless.

## Verifikasi dan preview
Dijalankan 13 Desember 2026:
- `npm run lint`: lolos, 0 masalah. `npx tsc --noEmit`: lolos. `npm run build`: lolos, 4 halaman statis (`/id`, `/en`, `/id/portofolio`, `/en/portofolio`).
- Lighthouse 12 pada build produksi lokal: beranda mobile performa 92 (dua kali jalan; LCP 3,3 dtk, TBT 40–50 md, CLS 0), portofolio mobile 93, beranda desktop 100. Aksesibilitas 100, Best Practices 100, SEO 100 (beranda mobile diukur ulang setelah perbaikan label merek: 62 audit lolos, 0 gagal).
- Browser (Chrome): 1440×900, 1024×768, 768×1024, 390×844, 360×740 dan 844×390 lanskap; tidak ada overflow horizontal. Hero diperiksa pada tiga tahap scroll. Semua section beranda dan halaman portofolio ditinjau di desktop; di mobile ditinjau hero, satu pintu, gaya, portofolio, alur kerja, form dan menu.
- Reduced motion: slider banding muncul, tidak ada konten tersembunyi.
- Console: tanpa error atau warning. Satu catatan Chrome tentang gambar `fill` tanpa dimensi eksplisit (bawaan `next/image`, wadahnya punya rasio tetap).
- WhatsApp: semua tautan memakai `wa.me/6285176965609` (dan admin 2) dengan pesan ID/EN yang benar. Form diuji dengan `window.open` dimatikan: validasi nama dan lokasi berjalan, pesan tersusun benar. **Tidak ada pesan yang dikirim.**
- Preview lokal: `http://localhost:3210/id` (dev server).

Belum dilakukan: uji di perangkat fisik, Safari/iOS, Firefox; pemeriksaan keyboard menyeluruh; uji tablet per section.
Blocker publikasi: belum ada deploy; domain dan `NEXT_PUBLIC_SITE_URL` perlu diputuskan; asumsi di atas perlu konfirmasi pemilik.

## Handoff sesi berikut
Status: **review**.
- Selesai: seluruh scope yang disetujui, optimasi performa hero, dokumentasi dan manifest.
- Berikutnya: konfirmasi pemilik (email, handle YouTube, jam layanan, izin gambar), uji perangkat nyata, lalu deploy bila diminta.
- Keputusan terbuka: `graphify-out/` di-ignore atau di-commit; perlu tidaknya CMS untuk portofolio.
