import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  title: 'تواصل معنا | طلب عرض سعر أو استشارة مقاولات — بلجرشي، الباحة، أبها، الرياض',
  description:
    'تواصل مع شركة الوسام للمقاولات لطلبات عروض الأسعار والمناقصات الحكومية والخاصة: هاتف +966 50 564 3337، واتساب مباشر، البريد Alwessam7@gmail.com، المقر الرئيسي بلجرشي منطقة الباحة.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'تواصل مع شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    description:
      'اطلب دراسة فنية أو عرض سعر لمشروعك في الرياض أو أبها أو الباحة عبر النموذج الرسمي أو واتساب.',
    url: `${siteUrl}/contact`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'تواصل معنا', item: `${siteUrl}/contact` },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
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
