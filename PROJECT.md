# Status proyek: Bless Arsitek & Kontraktor

## Identitas dan scope
- Nama tampilan: **Bless Arsitek & Kontraktor**. Folder: `ClientFromMaps/bless-arsitek-kontraktor/`.
- Kategori: jasa arsitek, kontraktor, interior dan eksterior. Lokasi: Kediri, Jawa Timur.
- Jenis pekerjaan: **redesign** website lama `https://blessarsitekkontraktor.com/`.
- Target pelanggan: pemilik lahan/rumah di Kediri, Blitar dan sekitarnya yang ingin bangun baru, renovasi, atau desain saja.
- Hook: "Dari garis pertama sampai kunci di tangan." Hero berubah dari sketsa menjadi visual 3D timbul mengikuti scroll.
- CTA utama: WhatsApp (konsultasi dan minta estimasi), ditambah form order yang menyusun pesan WhatsApp.
- Halaman: `/id`, `/en` (beranda), `/id/portofolio`, `/en/portofolio`. `/` dialihkan ke `/id`.
- Section beranda (revisi 13 Desember 2026): Hero sketsa→3D dengan rel di garis tengah, Tentang (satu tim satu pintu), Layanan, Empat gaya rumah, Karya + panel "Rumah ___", Tiap rumah punya nama, Kata klien, Lima masalah dicegah di gambar, Alur kerja, FAQ, Form order dan kontak.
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
- Izin Git itu hanya untuk init, remote, commit dan push ke `main` pada sesi tersebut (commit `92c6e4d`, desain pertama). Sesi baru perlu izin baru.
- 13 Desember 2026, revisi desain: user melampirkan brief rebuild clay.com dari 21st.dev dengan pesan **"inspirasi design. pastikan design jangan yg pasaran dan jangan terlihat ai slop"**. Dibaca sebagai: Clay hanya inspirasi prinsip (bukan kode, aset atau tampilannya), dan seluruh tampilan dirombak agar tidak generik. Scope, konten dan fakta tidak berubah. Revisi ini masuk di commit `1599850` (lihat catatan 14 Desember).
- 13–14 Desember 2026, revisi ketiga dan keempat: user menulis **"hero section dan nvabr masih jelek"**, lalu melampirkan tangkapan layar bagian nama dengan pesan **"bagian section ini jelek, ganti design lain. berikan dsign yg bagus dan full motion . dan berikan design yg tidak pasaran."** Hero, navbar dan bagian "Tiap rumah punya nama" didesain ulang; scope, konten dan fakta tidak berubah.
- 14 Desember 2026, izin Git: user menulis **"push ke develop kemudian merge ke main"**. Seluruh revisi di-commit sebagai `1599850` di branch baru `develop`, di-push, lalu `main` di-fast-forward ke commit itu dan di-push. Izin ini hanya untuk tindakan tersebut; sesi baru perlu izin baru.
- 14 Desember 2026: user menulis **"push commit develop"**; pembaruan catatan ini di-commit dan di-push ke `develop` saja (`main` tidak diubah).
- 14 Desember 2026: atas permintaan user dibuat video preview desktop (1920×1080, 60 fps, 71 detik) dari build produksi dan disimpan di folder Downloads user; video tidak masuk repo.

## Desain dan implementasi
Art direction revisi (13 Desember 2026): **"The place carries it"**, dibagikan oleh skill `design-taste-frontend` (seed 1198183806) dan dipilih karena garis tengahnya bisa membawa gagasan khas Bless.

Gagasan halaman: garis pertama yang ditarik arsitek menjadi rel di garis tengah layar yang membawa nama tiap rumah: Bless dulu, lalu Rumah Mr. Dewangga dan seterusnya, berakhir dengan nama pengunjung sendiri. Hal yang hidup: di akhir bagian Karya pengunjung mengetik namanya pada panel "Rumah ___"; daftar nama rumah lalu ditutup dengan "Rumah <nama>" dan tombol WhatsApp membawa nama serta ukuran lahannya.

- Palet tetap dari logo: batu `#e9e8e4`, batu-2 `#dedbd4`, tinta `#1a1917`, kertas `#f1f1ee`, emas `#e9a31a` (hanya untuk aksi dan satu bidang). Nada kartu gaya: jati `#6b5038`, beton `#5d5a54`, baja `#454d54`, kapur `#6e634d`. Bidang diatur lewat `[data-field="stone|tone|ink|gold"]`.
- Tipografi: satu keluarga, Archivo 400/600 lewat `next/font`. Lima ukuran: `--step-small`, `--step-body`, `--step-lead`, `--step-title`, `--step-head` (terukur 14/19/26/40/64 px di 1440). Tracking display −0,02em.
- Aturan rumah yang dipegang: tanpa eyebrow, tanpa penomoran 01/02, tanpa garis rambut atau kotak ber-outline, tanpa gradien (kecuali scrim netral di bawah teks pada foto hero), tanpa bayangan, tanpa monospace, tanpa kartu ikon, tanpa kaca. Satu bentuk tombol: emas datar, sudut siku.
- Komposisi per bagian: hero "rel di garis tengah" (rel 64 px membawa h1, satu kalimat, navigasi dan satu aksi; rel menempel di atas sebagai header) → Tentang (foto lebar, bidang emas berisi denah, fakta) → Layanan (baris pada satu sumbu, foto bergantian di margin kiri/kanan) → Empat gaya (kartu melintasi satu gambar yang ditahan) → Karya (sebaran longgar dengan jeda, ditutup panel "Rumah ___") → Tiap rumah punya nama (nama polos dalam kolom) → Kata klien → Lima masalah (pernyataan, tabel didorong ke kanan) → Alur kerja (kalimat menuruni tangga + rumah isometrik) → FAQ (pertanyaan di samping foto tinggi) → Kontak (kartu di atas foto) → Footer (separuh foto, separuh menu di bidang emas).
- Revisi kedua (13 Desember 2026, permintaan user: **"bagian gambar2 dibuat rapi bento … pinned scroll, scroll motion, … full motion rapi dan smooth"**): bagian gambar disusun sebagai bento satu kisi (`.bento` + `.tile` di `src/styles/sections.css`): Tentang (foto 8×2, denah emas, catatan, pita fakta), Karya (satu ubin utama, dua di sisinya, baris tiga, ubin catatan dan ubin "Rumah ___"), halaman Portofolio (pola enam ubin dengan ubin besar bergantian sisi; kelompok terakhir selalu menutup jadi persegi). Layanan memakai satu bingkai foto yang ditahan dan berganti mengikuti layanan yang dibaca. Sebaran longgar pada Karya dan foto margin pada Layanan dari revisi pertama tidak dipakai lagi.
- Revisi ketiga (hero + navbar): rel di garis tengah layar diganti navbar atas biasa (`.bar`): nama usaha, empat tautan dengan garis bawah yang tumbuh dan penanda emas untuk bagian yang sedang dibaca (scroll-spy), pilihan bahasa, satu tombol WhatsApp; bening di atas gambar hero, batu di bagian lain. Hero mendapat judul besar dua baris (`--step-hero`, khusus hero) "Lihat rumah Anda / sebelum dibangun.", satu kalimat, tombol WhatsApp dan tautan "Lihat karya"; judul masuk baris demi baris lalu naik dan memudar mengikuti gulir, digantikan keterangan tahap; meteran emas Sketsa → Visual 3D → Bangunan mengikuti gulir. Di layar tegak teks berdiri di bawah navbar dan meteran di kaki layar. h1 kini judul hero (nama usaha di navbar bukan h1 lagi).
- Revisi keempat (bagian nama): daftar kolom diganti **roda nama** (`NameWheel.tsx`). Panggung ditahan; 34 nama karya berputar pada silinder 3D mengikuti gulir, nama di garis tengah (penanda emas) menentukan foto rumah di bingkai, yang berganti dengan sapuan searah putaran. Baris terakhir adalah rumah pengunjung ("Lalu rumah Anda" atau "Rumah <nama>") dengan gambar sketsa. Di desktop roda di kiri dan bingkai 4:3 di kanan; di ponsel judul, foto, lalu roda. Di roda "Bengkel & showroom mobil" ditulis "Bengkel mobil" agar muat; keterangan foto tetap memakai judul lengkap.
- Tiga slot dibagikan ulang dengan alasan: Karya menjadi "sebaran longgar" (render klien hanya ±1,5–1,9 ribu px, tidak tajam bila dibentang penuh); Alur kerja menjadi "kalimat menuruni tangga" (tidak ada foto proses, rumah isometrik dipertahankan); Layanan menjadi "baris dengan foto di margin" (tidak ada gambar 4K kedua untuk bentang penuh).

Motion map:
| Bagian | Gerak | Fallback |
| --- | --- | --- |
| Hero | **Ditahan.** Three.js: sketsa disapu menjadi render, relief dari depth map, kamera mengayun; digerakkan scroll (pin 100lvh dalam jalur 280/320lvh) dan pointer. Judul masuk baris demi baris, lalu naik dan memudar; keterangan tahap bergantian tanpa bertumpuk; meteran tahap terisi mengikuti gulir | Tanpa WebGL: sapuan 2D `clip-path`. `prefers-reduced-motion`: slider banding sketsa/render, tanpa pin, judul diam |
| Navbar | Masuk berurutan saat halaman dibuka; garis bawah tautan tumbuh saat disorot; garis emas 3 px memanjang mengikuti jauhnya gulir; ikon menu berubah jadi silang | Navbar batu polos, selalu tak tembus |
| Layanan | **Ditahan** (≥64rem): bingkai foto menempel di kiri, foto berganti dengan sapuan saat layanan berikutnya sampai di tengah layar; penanda emas bergeser ke layanan aktif | Layar sempit atau tanpa JS: tiap layanan membawa fotonya sendiri |
| Empat gaya | **Ditahan** (≥64rem, tinggi ≥36rem): lintasan horizontal, kartu berputar `rotateY`, pembuka memudar di tempat | Grid dua kolom / satu kolom, tanpa pin |
| Bento (Tentang, Karya, Portofolio) | Ubin naik berjenjang, gambar tersingkap dari bawah (`clip-path`) lalu mengendap, parallax halus di dalam ubin | Gambar diam |
| Tiap rumah punya nama | **Ditahan** (tinggi layar ≥34rem, semua lebar): roda nama 3D (`rotateX` pada silinder) digerakkan gulir dengan sedikit "klik" di tiap nama; foto berganti dengan sapuan `clip-path` + skala mengendap, bingkai condong sesaat searah putaran; foto tetangga dimuat lebih dulu, keterangan berganti hanya setelah fotonya tampil | Tanpa pin: dinding nama (semua terbaca) + satu foto |
| Lima masalah | Coretan pada risiko muncul setelah baris masuk | Coretan statis |
| Alur kerja | **Ditahan** (≥64rem bila panggung muat): tiap potong gulir menyalakan satu kalimat dan menambah satu tahap rumah isometrik (lahan → patok → rangka → dinding → atap dan lampu) | Tidak ditahan: model mengikuti kalimat yang masuk layar; reduced motion: tanpa pin |
| Kontak | **Ditahan** (desktop): foto render menempel, kartu form bergulir di atasnya | Foto di atas kartu |
| Umum | `[data-reveal]` berjenjang lewat IntersectionObserver (juga untuk elemen yang baru dipasang, mis. hasil filter portofolio); umpan balik tekan/hover/fokus pada semua kontrol | Kelas `html.motion` tidak dipasang, semua konten tampak |

Motion ditulis tanpa pustaka animasi. `src/lib/follow.ts` menghaluskan semua gerak yang mengikuti gulir (nilai teredam dalam satu loop rAF yang berhenti saat diam, tanpa membajak scroll); dipakai oleh `MotionLayer.tsx` (parallax, garis navbar), `StyleTrack.tsx` dan `NameWheel.tsx`. `gsap` sudah dicopot dari dependensi.

Performa hero: poster sketsa tampil dulu; adegan 3D disiapkan saat browser senggang setelah `load` (atau saat interaksi pertama), tekstur di-decode lewat `ImageBitmap`, diunggah satu per frame, shader dikompilasi async. Set tekstur dipilih menurut orientasi, DPR dan kemampuan perangkat (lanskap 1600/2560/3840, potret 900/1440/2160).

Locale: `src/content/dictionaries/id.ts` (sumber tipe `Dict`) dan `en.ts`; default ID. Rute `src/app/[lang]/`. Metadata, hreflang, pesan WA dan label form tersedia di dua bahasa.

Stack aktual: Next.js 16.5.1 (App Router, Turbopack, `cacheComponents`), React 19.3.1, TypeScript, Tailwind 4.3.3 (hanya `@import`; styling memakai CSS token sendiri), three 0.187. Package manager npm. Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `node scripts/build-assets.mjs` (membangun ulang turunan gambar dari `assets/source`).

File utama:
- `src/content/business.ts` (kontak, alamat, sosial, angka), `src/content/portfolio.ts`, `src/content/dictionaries/`.
- `src/components/hero/` (`HeroStage.tsx`, `heroScene.ts`), `src/components/sections/` (`Header.tsx` = navbar, `Hero.tsx`, `ServiceRows.tsx`, `StyleTrack.tsx`, `ProcessStack.tsx`, `Names.tsx` + `NameWheel.tsx`), `src/lib/follow.ts`, `src/components/work/` (`GuestHouse.tsx`, `GuestName.tsx`), `src/lib/guest.ts`, `src/components/motion/MotionLayer.tsx`.
- `src/styles/hero.css`, `sections.css`, `process.css`; token di `src/app/[lang]/globals.css`.
- `src/lib/whatsapp.ts` (validasi nomor dan penyusun pesan).

## Referensi inspirasi yang disetujui
Diperiksa 13 Desember 2026:
- Superdesign, "One Product That Travels the Whole Page": `https://p.superdesign.dev/draft/439b88db-318a-4245-bb14-932b64ba7984`. Diambil: satu objek yang berubah sepanjang scroll. Adaptasi: rumah yang sama dari sketsa menjadi bangunan.
- Superdesign, "Mosaic Grid Architecture Style": `https://p.superdesign.dev/draft/d920e8cf-1030-472b-92cc-5bf9453149b5`. Diambil: grid asimetris untuk karya. Adaptasi: susunan portofolio dengan keterangan bernomor.
- Website lama klien: sumber konten dan gambar, bukan acuan visual.
- Brief 21st.dev tentang clay.com (dilampirkan user, 13 Desember 2026), dipakai sebagai inspirasi prinsip saja: satu gagasan yang dibawa ke semua bagian, bidang warna utuh, tipe besar dengan sedikit ukuran, dan satu hal yang bisa dimainkan pengunjung. Tidak ada kode, aset, susunan atau tampilan Clay yang disalin.
Belum diperiksa: Pinterest dan Motionsite. Tidak ada aset referensi yang disalin.

## Aset dan kredit
- Manifest: `docs/asset-manifest.json`. Ledger Higgsfield: `docs/higgsfield-ledger.json`.
- Higgsfield: **0 dari 15 kredit terpakai**, tidak ada job tertunda.
- mcp-image (model gemini-3-pro-image): 8 gambar (2 render hero, 2 sketsa hero hasil edit dari render, 4 maket gaya). Biaya ditagihkan ke kunci Gemini milik user dan tidak terlihat dari sesi ini.
- Depth map hero dihitung lokal (Depth Anything V2 Small lewat `@huggingface/transformers`), tanpa biaya.
- Downloads: 8 file hasil sesi sudah disalin ke `assets/source/generated/`, diverifikasi, lalu file sumbernya dihapus. Tidak ada pembersihan lain.
- Visual hero dan maket gaya adalah ilustrasi dan diberi keterangan di halaman; gambar portofolio adalah karya Bless.

## Verifikasi dan preview
Dijalankan 13 Desember 2026 pada desain revisi:
- `npm run lint`: lolos, 0 masalah. `npx tsc --noEmit`: lolos. `npm run build`: lolos, 4 halaman statis (`/id`, `/en`, `/id/portofolio`, `/en/portofolio`).
- Inspector `design-taste-frontend` (Chrome nyata, 1440/768/390): desain lama 16 FAIL, 6 WARN. Setelah revisi kedua (bento + pinned scroll), pada build produksi: `/id` **0 FAIL, 4 WARN**, `/en` 0 FAIL, 3 WARN, `/id/portofolio` 0 FAIL, 3 WARN. Lint sumbernya 0 FAIL. WARN yang dipertahankan: tidak ada video (hero adalah adegan WebGL hidup), nama di rel tetap terlihat sepanjang halaman (rel adalah header), judul kartu gaya melintasi gambar yang ditahan dan kartunya menyentuh tepi layar (memang komposisi lintasan), h1 portofolio berupa nama halaman (kalimat penjelasnya ada tepat di sampingnya).
- Lighthouse (lewat Chrome DevTools MCP) pada build produksi, beranda mobile: Aksesibilitas 100, Best Practices 100, SEO 100 (62 audit lolos, 0 gagal). **Skor performa desain revisi belum diukur** (alat ukur performa tidak diizinkan berjalan di sesi ini); angka 92 mobile berasal dari desain pertama.
- Tangkapan layar ditinjau setelah revisi kedua: desktop 1440×900 (Tentang, Layanan, Empat gaya, Karya, Alur kerja pada enam posisi pin), tablet 768×1024, ponsel 390×844, halaman portofolio (desktop dan ponsel), reduced motion di desktop. Tidak ada overflow horizontal di 1440 dan 390.
- Perilaku, dengan `window.open` diganti penangkap URL: panel "Rumah ___" mengubah tautan di daftar nama menjadi "Rumah Bu Ratna" dan menyusun pesan WA dengan nama + ukuran lahan; form pesanan memvalidasi nama dan lokasi, fokus pindah ke kolom pertama yang salah, pesan tersusun benar; menu ponsel buka, tutup dan Escape berjalan. **Tidak ada pesan WhatsApp yang dikirim.**
- Console build produksi: tanpa error, warning atau issue.
- Revisi ketiga dan keempat (hero, navbar, roda nama), diperiksa 14 Desember 2026 pada build produksi: `npm run lint` 0 masalah, `npx tsc --noEmit` lolos, `npm run build` lolos, lint desain 0 FAIL. Inspector: `/id` **0 FAIL, 4 WARN**, `/en` 0 FAIL, 4 WARN, `/id/portofolio` 0 FAIL, 2 WARN. WARN baru yang dipertahankan: judul hero berdiri di atas gambar hero (memang komposisinya, di atas scrim netral). Judul hero 2 baris di 1440/768/390 dan terukur muat di 320 dan 360. Lighthouse MCP beranda mobile: Aksesibilitas 100, Best Practices 100, SEO 100 (62 lolos, 0 gagal); console tanpa pesan. Uji perilaku lolos: tautan roda berubah jadi "Rumah Bu Ratna", fokus keyboard pada tautan itu menggulir roda ke nama terakhir, form dan menu ponsel berjalan, satu h1 per halaman, tanpa overflow horizontal. Tangkapan layar ditinjau: hero desktop/tablet/ponsel (ID dan EN), reduced motion desktop dan ponsel, ponsel 320 dan 360, roda nama di 1440, 1024, 768, 390, 360, 320. **Tidak ada pesan WhatsApp yang dikirim.** Skor performa tetap belum diukur.
- Preview lokal: `http://localhost:3210/id` (dev server, berjalan di latar; sempat di-restart sekali saat revisi karena cache resolver menyimpan file CSS yang hilang).

Belum dilakukan: skor performa Lighthouse untuk desain revisi, uji di perangkat fisik, Safari/iOS, Firefox, pemeriksaan keyboard menyeluruh, lanskap ponsel.
Blocker publikasi: belum ada deploy; domain dan `NEXT_PUBLIC_SITE_URL` perlu diputuskan; asumsi di atas perlu konfirmasi pemilik.

## Handoff sesi berikut
Status: **review**.
- Selesai: seluruh scope yang disetujui, optimasi performa hero, dokumentasi dan manifest; revisi desain "The place carries it", bento + pinned scroll, hero + navbar baru, roda nama (commit `1599850` di `develop` dan `main`; desain pertama di commit `92c6e4d`).
- Berikutnya: konfirmasi pemilik (email, handle YouTube, jam layanan, izin gambar), uji perangkat nyata, lalu deploy bila diminta.
- Keputusan terbuka: `graphify-out/` di-ignore atau di-commit; perlu tidaknya CMS untuk portofolio.
