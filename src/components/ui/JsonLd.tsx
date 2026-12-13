import { business } from "@/content/business";
import type { Dict, Locale } from "@/content/dictionaries";

/** LocalBusiness JSON-LD: hanya fakta terverifikasi, tanpa rating. */
export function JsonLd({ lang, dict }: { lang: Locale; dict: Dict }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: business.name,
    alternateName: business.shortName,
    description: dict.meta.description,
    url: `${business.siteUrl}/${lang}`,
    image: `${business.siteUrl}/og.jpg`,
    telephone: `+${business.whatsapp}`,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.street}, ${business.address.area}`,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    areaServed: ["Kediri", "Blitar"],
    sameAs: Object.values(business.social),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
