const WIDTHS = { l: [1600, 2560, 3840], p: [900, 1440, 2160] } as const;

/** srcset untuk gambar hero: `l` lanskap 16:9, `p` potret 9:16. */
export const heroSrcSet = (kind: "sketch" | "render", orientation: "l" | "p") =>
  WIDTHS[orientation].map((w) => `/images/hero/${kind}-${orientation}-${w}.webp ${w}w`).join(", ");
