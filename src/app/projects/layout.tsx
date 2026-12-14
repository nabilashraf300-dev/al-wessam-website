import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  title: 'معرض المشاريع | فندق بني هلال، سكوير الخيالية، ومشاريع منصة اعتماد',
  description:
    'استعرض مشاريع شركة الوسام للمقاولات الجارية قيد التنفيذ (فندق بني هلال 98%، سكوير الخيالية المندق 40%) و20 مشروعاً منفّذاً بالصور الحقيقية و14 عقداً حكومياً على منصة اعتماد.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'معرض مشاريع شركة الوسام للمقاولات (ACC)',
    description:
      'سجل مشاريع حقيقية في الباحة وعسير وبلجرشي والمندق وبني هلال مع 14 عقداً حكومياً موثقاً على منصة اعتماد.',
    url: `${siteUrl}/projects`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'مشاريعنا', item: `${siteUrl}/projects` },
  ],
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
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
