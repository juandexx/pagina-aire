import { BUSINESS_CONFIG, FAQ_ITEMS, SERVICES } from '@/lib/business-config';

export function JsonLd() {
  const siteUrl =
    process.env.APP_URL?.replace(/\/$/, '') || 'https://ymirrefrigeraciones.com.ar';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HVACBusiness', 'AutoRepair'],
        '@id': `${siteUrl}/#business`,
        name: BUSINESS_CONFIG.name,
        url: siteUrl,
        telephone: BUSINESS_CONFIG.phoneDisplay,
        email: BUSINESS_CONFIG.email,
        image: `${siteUrl}${BUSINESS_CONFIG.images.hero}`,
        description:
          'Técnico matriculado en instalación, mantenimiento y reparación de aires acondicionados domésticos y del automotor en Río Cuarto y alrededores.',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Río Cuarto y alrededores, Córdoba, Argentina',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.city,
          addressRegion: BUSINESS_CONFIG.region,
          addressCountry: BUSINESS_CONFIG.country,
        },
        openingHoursSpecification: BUSINESS_CONFIG.hoursStructured.map((entry) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: entry.days,
          opens: entry.opens,
          closes: entry.closes,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de aire acondicionado doméstico y automotor',
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              areaServed: BUSINESS_CONFIG.coverage,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const jsonString = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
