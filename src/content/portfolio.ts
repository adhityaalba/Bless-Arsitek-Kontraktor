import meta from "./generated/portfolio-meta.json";

export const categories = ["arsitek", "kontraktor", "interior", "komersial"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  category: Category;
  /** Nama pemilik seperti tertulis di situs lama; dipakai untuk judul "Rumah {owner}". */
  owner?: string;
  /** Kunci judul di dictionary untuk proyek tanpa nama pemilik. */
  titleKey?: "bathroom" | "karaoke" | "family" | "kids" | "dining" | "workshop" | "progressWo";
  w: number;
  h: number;
};

const sizes = meta as Record<string, { w: number; h: number }>;

const make = (slug: string, category: Category, rest: Pick<Project, "owner" | "titleKey">): Project => ({
  slug,
  category,
  ...rest,
  ...sizes[slug],
});

/** Urutan mengikuti portofolio di situs lama Bless. */
export const projects: Project[] = [
  make("rumah-mr-iwan", "arsitek", { owner: "Mr. Iwan" }),
  make("rumah-mr-panji", "arsitek", { owner: "Mr. Panji" }),
  make("rumah-mr-herdian", "arsitek", { owner: "Mr. Herdian" }),
  make("rumah-mrs-ulif", "arsitek", { owner: "Mrs. Ulif" }),
  make("rumah-mrs-nia", "arsitek", { owner: "Mrs. Nia" }),
  make("rumah-mr-priyo", "arsitek", { owner: "Mr. Priyo" }),
  make("rumah-mr-rifaul", "arsitek", { owner: "Mr. Rifaul" }),
  make("rumah-mrs-ida", "arsitek", { owner: "Mrs. Ida" }),
  make("rumah-mr-sandy", "arsitek", { owner: "Mr. Sandy" }),
  make("rumah-mr-pungky", "arsitek", { owner: "Mr. Pungky" }),
  make("rumah-mr-bayu", "arsitek", { owner: "Mr. Bayu" }),
  make("rumah-mr-isnuri", "arsitek", { owner: "Mr. Isnuri" }),
  make("rumah-mr-leo", "arsitek", { owner: "Mr. Leo" }),
  make("rumah-mr-sri-hartono", "arsitek", { owner: "Mr. Sri Hartono" }),
  make("rumah-mr-dewangga", "arsitek", { owner: "Mr. Dewangga" }),
  make("rumah-mr-andik", "arsitek", { owner: "Mr. Andik" }),
  make("rumah-mrs-siti", "arsitek", { owner: "Mrs. Siti" }),
  make("rumah-mr-puji", "arsitek", { owner: "Mr. Puji" }),
  make("rumah-mr-bilqis", "arsitek", { owner: "Mr. Bilqis" }),
  make("rumah-mr-naja", "arsitek", { owner: "Mr. Naja" }),
  make("rumah-mrs-siti-kediri", "arsitek", { owner: "Mrs. Siti" }),
  make("rumah-ibu-hesty", "arsitek", { owner: "Ibu Hesty" }),
  make("rumah-mr-yayang", "arsitek", { owner: "Mr. Yayang" }),
  make("rumah-bu-eva", "arsitek", { owner: "Bu Eva" }),
  make("rumah-mr-edy", "arsitek", { owner: "Mr. Edy" }),
  make("rumah-ibu-siti", "arsitek", { owner: "Ibu Siti" }),
  make("rumah-bapak-yusron", "arsitek", { owner: "Bapak Yusron" }),
  make("progres-rumah-mr-wo", "kontraktor", { titleKey: "progressWo" }),
  make("interior-kamar-mandi", "interior", { titleKey: "bathroom" }),
  make("interior-ruang-karaoke", "interior", { titleKey: "karaoke" }),
  make("interior-ruang-keluarga", "interior", { titleKey: "family" }),
  make("interior-kamar-anak", "interior", { titleKey: "kids" }),
  make("interior-ruang-makan", "interior", { titleKey: "dining" }),
  make("komersial-bengkel-mobil", "komersial", { titleKey: "workshop" }),
];

export const projectBySlug = (slug: string): Project => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown project: ${slug}`);
  return found;
};

export const projectImage = (slug: string) => `/images/portfolio/${slug}.jpg`;

/** Enam karya untuk beranda; urutan menentukan posisi di grid. */
export const featuredSlugs = [
  "rumah-mr-dewangga",
  "rumah-mr-yayang",
  "interior-kamar-mandi",
  "rumah-mr-bayu",
  "komersial-bengkel-mobil",
  "rumah-mr-herdian",
] as const;

/** Video animasi 3D di kanal YouTube Bless; judul dari kanal tersebut. */
export const videos = [
  { id: "vHbQGZRLyP8", title: "Desain Rumah Modern Minimalis 2 Lantai" },
  { id: "TVlnnYkvT6s", title: "Desain Rumah Modern Neoclassical" },
  { id: "VrBn-eyq4IE", title: "Rumah American Classic 2 Lantai" },
  { id: "5a5igpTmQtI", title: "Desain Kos Eksklusif 2 Lantai" },
  { id: "Thd-Bqt7tOI", title: "Desain Kantor Minimalis Modern 3 Lantai" },
  { id: "9H-_1sNeMlY", title: "Inspirasi Ruko 1 Lantai Modern" },
] as const;
