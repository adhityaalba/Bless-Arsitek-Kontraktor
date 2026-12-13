/**
 * Fakta usaha Bless Arsitek & Kontraktor.
 * Sumber: materi pemilik, situs lama blessarsitekkontraktor.com, Google Maps
 * dan Instagram, dicek 13 Desember 2026. Jangan menambah klaim tanpa sumber.
 */
export const business = {
  name: "Bless Arsitek & Kontraktor",
  shortName: "Bless Kontraktor",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://blessarsitekkontraktor.com",
  /** Nomor WhatsApp utama: sama di link wa.me Instagram, situs lama dan Google Maps. */
  whatsapp: "6285176965609",
  whatsappDisplay: "0851-7696-5609",
  whatsappSecondary: "6285606725609",
  whatsappSecondaryDisplay: "0856-0672-5609",
  email: "blesskontraktor@gmail.com",
  address: {
    street: "Jl. Mayor Bismo No. 279",
    area: "Semampir, Kec. Kota",
    city: "Kediri",
    region: "Jawa Timur",
    postalCode: "64121",
  },
  geo: { lat: -7.7944462, lng: 112.0094123 },
  mapsUrl: "https://maps.app.goo.gl/nkApL6gNzUqUrHqt8",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.956353020488!2d112.00941230000001!3d-7.7944462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78579e7d171915%3A0xc259f859b31dac69!2sBless%20Kontraktor!5e0!3m2!1sid!2sid!4v1762187066556!5m2!1sid!2sid",
  social: {
    instagram: "https://www.instagram.com/bless.arsitekdankontraktor/",
    tiktok: "https://www.tiktok.com/@bless.kontraktor",
    youtube: "https://www.youtube.com/@bless_kontraktor",
    facebook: "https://www.facebook.com/share/16dieoJsDn/",
  },
  instagramHandle: "@bless.arsitekdankontraktor",
  /** Google Maps, dicek 13 Desember 2026. */
  rating: { value: 4.8, count: 19 },
  /** Instagram, dicek 13 Desember 2026. */
  instagram: { followers: 10500, posts: 1152 },
} as const;

export const styleIds = ["tropis", "minimalis", "industrial", "classic"] as const;
export type StyleId = (typeof styleIds)[number];

export const styleImages: Record<StyleId, string> = {
  tropis: "/images/styles/tropis-modern.jpg",
  minimalis: "/images/styles/minimalis-modern.jpg",
  industrial: "/images/styles/industrial.jpg",
  classic: "/images/styles/classic-eropa.jpg",
};

/** Contoh ukuran lahan per gaya (lebar × panjang, meter) dari materi usaha. */
export const styleSizes: Record<StyleId, readonly (readonly [number, number])[]> = {
  tropis: [[8, 12], [12, 14], [12, 15], [12, 16]],
  minimalis: [[7, 14], [9, 14], [10, 12], [12, 15]],
  industrial: [[6, 12], [9, 12]],
  classic: [],
};

export const serviceIds = ["arsitek", "bangun", "renovasi", "interior", "komersial"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Gambar per layanan: seluruhnya karya atau dokumentasi Bless dari situs lama. */
export const serviceImages: Record<ServiceId, string> = {
  arsitek: "rumah-mr-isnuri",
  bangun: "progres-rumah-mr-wo",
  renovasi: "rumah-mr-sandy",
  interior: "interior-ruang-keluarga",
  komersial: "komersial-bengkel-mobil",
};
