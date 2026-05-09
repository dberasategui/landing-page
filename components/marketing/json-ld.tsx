import { getPublicSiteUrl } from "@/lib/env";
import { getSiteContent } from "@/lib/site";

export function JsonLd() {
  const site = getSiteContent();
  const url = getPublicSiteUrl();

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: site.brand.name,
        url,
        description: site.brand.tagline,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.brand.name,
        publisher: { "@id": `${url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
