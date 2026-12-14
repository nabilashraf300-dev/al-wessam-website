import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  title: 'الشهادات والاعتمادات | تصنيف المقاولين، SCA، ISO 9001:2015 وقوى البلاتيني',
  description:
    'استعرض 12 شهادة ووثيقة رسمية لشركة الوسام للمقاولات: تصنيف وزارة البلديات والإسكان (الدرجة 4 و5)، عضوية الهيئة السعودية للمقاولين، ISO 9001:2015، السلامة المهنية GOSI (0 إصابات)، والتوطين البلاتيني.',
  alternates: {
    canonical: '/certifications',
  },
  openGraph: {
    title: 'الشهادات والأوراق النظامية | شركة الوسام للمقاولات',
    description:
      'اعتمادات حكومية سارية وتصنيف الدرجة 4 و5 وسجل سلامة صفري من الإصابات والمخالفات.',
    url: `${siteUrl}/certifications`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'الشهادات والاعتمادات', item: `${siteUrl}/certifications` },
  ],
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
