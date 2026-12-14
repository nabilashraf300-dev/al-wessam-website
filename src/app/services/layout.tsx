import type { Metadata } from 'next';
import { coreServices, specializedActivities } from '@/data/services';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  title: 'خدماتنا | المقاولات العامة، التطوير التراثي، التكسية الحجرية والقطع الصخري',
  description:
    '8 قطاعات رئيسية و9 أنشطة فنية متخصصة: المباني والإنشاءات، المقاولات العامة، تطوير المواقع التراثية، الحدائق والمنتزهات، التكسية الحجرية، معالجة التشوه البصري، القطع الصخري، الرشية الخرسانية، والجابيون.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'خدمات شركة الوسام للمقاولات والأنشطة الفنية المتخصصة',
    description:
      'حلول هندسية وإنشائية وجيوتقنية متكاملة للمشاريع الحكومية والخاصة في الباحة وعسير والرياض.',
    url: `${siteUrl}/services`,
  },
};

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'خدماتنا', item: `${siteUrl}/services` },
      ],
    },
    {
      '@type': 'Service',
      serviceType: 'المقاولات العامة والإنشاءات والتطوير التراثي',
      provider: {
        '@type': 'GeneralContractor',
        name: 'شركة الوسام للمقاولات',
        url: siteUrl,
      },
      areaServed: ['منطقة الباحة', 'منطقة عسير', 'الرياض', 'المملكة العربية السعودية'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'خدمات وأنشطة شركة الوسام للمقاولات',
        itemListElement: [
          ...coreServices.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title.ar,
              alternateName: s.title.en,
              description: s.description.ar,
            },
          })),
          ...specializedActivities.map((a) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: a.title.ar,
              alternateName: a.title.en,
              description: a.description.ar,
            },
          })),
        ],
      },
    },
  ],
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      {children}
    </>
  );
}
