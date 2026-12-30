import { faqs, services, site } from "@/content/site";
import { hasWhatsApp } from "@/lib/whatsapp";

const org = `${site.url}/#organization`;
const website = `${site.url}/#website`;

// حقائق موجودة في الصفحة بس. الأرقام والآراء التجريبية مش هنا عن قصد.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": org,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` },
      description: site.description,
      areaServed: { "@type": "Country", name: "Egypt" },
      knowsAbout: services.map((s) => s.title),
      ...(site.social.length > 0 && { sameAs: site.social }),
      ...(hasWhatsApp && {
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${site.whatsapp}`,
          contactType: "sales",
          availableLanguage: "Arabic",
        },
      }),
    },
    {
      "@type": "WebSite",
      "@id": website,
      name: site.name,
      url: site.url,
      inLanguage: "ar-EG",
      publisher: { "@id": org },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      name: site.title,
      url: site.url,
      description: site.description,
      inLanguage: "ar-EG",
      isPartOf: { "@id": website },
      about: { "@id": org },
    },
    ...services.map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.text,
      provider: { "@id": org },
      areaServed: { "@type": "Country", name: "Egypt" },
    })),
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      inLanguage: "ar-EG",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
