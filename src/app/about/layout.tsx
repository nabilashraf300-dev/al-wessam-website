import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  title: 'من نحن | تاريخ ورؤية ومنهجية شركة الوسام للمقاولات منذ 1423 هـ',
  description:
    'تعرف على شركة الوسام للمقاولات (تأسست عام 1423 هـ / 2002 م) برئاسة محمد بن علي الغامدي: الرؤية والرسالة، القيم، منهجية التنفيذ، الهيكل التنظيمي، وسياسة الجودة ISO 9001:2015.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'من نحن | شركة الوسام للمقاولات (ACC)',
    description:
      'أكثر من 24 عاماً من الخبرة في المقاولات العامة وتطوير المواقع التراثية والإنشاءات الحكومية والخاصة بالمملكة العربية السعودية.',
    url: `${siteUrl}/about`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'من نحن', item: `${siteUrl}/about` },
  ],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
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
