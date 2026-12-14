import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    template: '%s | شركة الوسام للمقاولات — ACC',
  },
  description:
    'شركة الوسام للمقاولات (تأسست عام 1423 هـ) — شركة وطنية سعودية رائدة في المقاولات العامة والمباني والبنية التحتية وتطوير المواقع التراثية والحدائق. نبني اليوم... لنصنع المستقبل.',
  keywords: [
    'شركة الوسام للمقاولات',
    'Al Wessam Contracting Company',
    'Al Wessam Contracting Co',
    'مقاولات السعودية',
    'مقاولات الباحة',
    'مقاولات عسير',
    'مقاولات بلجرشي',
    'تطوير المواقع التراثية',
    'مشاريع منصة اعتماد',
    'ACC Saudi Contracting',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    description: 'نبني اليوم... لنصنع المستقبل | Building Today, Shaping Tomorrow.',
    url: siteUrl,
    siteName: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    images: [
      {
        url: '/images/projects/01-al-hidn-1.jpg',
        width: 1100,
        height: 970,
        alt: 'شركة الوسام للمقاولات — Al Wessam Contracting Co.',
      },
    ],
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    description: 'نبني اليوم... لنصنع المستقبل | Building Today, Shaping Tomorrow.',
    images: ['/images/projects/01-al-hidn-1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: [
      'YeaTjdryBZj1z9Er3vQ31bL3yDZ2Vm-3qkPs1ShGvJs',
      'quGzzc1FJXYB2NvxkdMJBgJjRaMfe9sswfb-ZK6YxRc',
    ],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: 'شركة الوسام للمقاولات',
  alternateName: ['Al Wessam Contracting Co.', 'Al Wessam Contracting Company', 'ACC'],
  url: siteUrl,
  logo: `${siteUrl}/images/brand/logo.png`,
  image: `${siteUrl}/images/projects/01-al-hidn-1.jpg`,
  description:
    'شركة وطنية سعودية رائدة في المقاولات العامة والمباني والبنية التحتية وتطوير المواقع التراثية والحدائق منذ عام 1423 هـ.',
  foundingDate: '2002-09-15',
  telephone: '+966505643337',
  email: 'Alwessam7@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'شارع أبي محمد عبدالله التاجر، حي الرائد',
    addressLocality: 'بلجرشي',
    addressRegion: 'منطقة الباحة',
    postalCode: '65651',
    addressCountry: 'SA',
  },
  areaServed: ['Riyadh', 'Abha', 'Al-Baha', 'Saudi Arabia'],
  slogan: 'نبني اليوم... لنصنع المستقبل',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#0B3A6E] selection:text-white">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
