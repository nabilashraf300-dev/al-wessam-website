import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'شركة الوسام للمقاولات',
  title: {
    default: 'شركة الوسام للمقاولات | المقاولات العامة وتطوير المواقع التراثية بالسعودية — ACC',
    template: '%s | شركة الوسام للمقاولات — ACC',
  },
  description:
    'شركة الوسام للمقاولات (تأسست عام 1423 هـ) — شركة وطنية سعودية مصنفة بالدرجة الرابعة والخامسة ومعتمدة على منصة اعتماد، متخصصة في المقاولات العامة، المباني، البنية التحتية، التكسية الحجرية، وتطوير المواقع التراثية بالباحة وعسير والرياض.',
  keywords: [
    'شركة الوسام للمقاولات',
    'شركة الوسام للمقاولات بلجرشي',
    'شركة الوسام للمقاولات الباحة',
    'مقاولات الباحة',
    'مقاولات عسير',
    'مقاولات أبها',
    'مقاولات الرياض',
    'تطوير المواقع التراثية السعودية',
    'شركة مقاولات مصنفة اعتماد',
    'أعمال التكسية الحجرية',
    'القطع الصخري والرشية الخرسانية',
    'فندق بني هلال',
    'سكوير الخيالية المندق',
    'Al Wessam Contracting Company',
    'Al Wessam Contracting Co',
    'Saudi General Contractor',
    'ACC Saudi Arabia',
  ],
  authors: [{ name: 'شركة الوسام للمقاولات — Al Wessam Contracting Co.', url: siteUrl }],
  creator: 'شركة الوسام للمقاولات',
  publisher: 'شركة الوسام للمقاولات',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: 'شركة الوسام للمقاولات | Al Wessam Contracting Co. (ACC)',
    description:
      'نبني اليوم... لنصنع المستقبل | Building Today, Shaping Tomorrow. خبرة منذ 1423 هـ في المقاولات العامة والتطوير التراثي والبنية التحتية بالمملكة العربية السعودية.',
    url: siteUrl,
    siteName: 'شركة الوسام للمقاولات',
    images: [
      {
        url: '/images/brand/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'شركة الوسام للمقاولات — نبني اليوم لنصنع المستقبل | Al Wessam Contracting Co.',
      },
    ],
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    description:
      'نبني اليوم... لنصنع المستقبل | شركة وطنية سعودية رائدة في المقاولات العامة وتطوير المواقع التراثية منذ 1423 هـ.',
    images: ['/images/brand/og-banner.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: [
      'YeaTjdryBZj1z9Er3vQ31bL3yDZ2Vm-3qkPs1ShGvJs',
      'quGzzc1FJXYB2NvxkdMJBgJjRaMfe9sswfb-ZK6YxRc',
    ],
  },
};

const siteGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'شركة الوسام للمقاولات',
      alternateName: ['Al Wessam Contracting Co.', 'Al Wessam Contracting Company', 'ACC'],
      description: 'الموقع الإلكتروني الرسمي لشركة الوسام للمقاولات بالمملكة العربية السعودية.',
      inLanguage: ['ar-SA', 'en-US'],
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
    },
    {
      '@type': ['GeneralContractor', 'LocalBusiness', 'Organization'],
      '@id': `${siteUrl}/#organization`,
      name: 'شركة الوسام للمقاولات',
      legalName: 'شركة الوسام للمقاولات شركة شخص واحد',
      alternateName: ['Al Wessam Contracting Co.', 'Al Wessam Contracting Company', 'ACC'],
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/brand/logo.png`,
        width: 580,
        height: 220,
      },
      image: `${siteUrl}/images/brand/og-banner.jpg`,
      description:
        'شركة وطنية سعودية رائدة منذ عام 1423 هـ (2002 م) في المقاولات العامة، المباني والإنشاءات، تطوير المواقع التراثية، الحدائق والمنتزهات، التكسية الحجرية، البنية التحتية ودرء أخطار السيول، والأنشطة الهندسية المتخصصة وفق نظام الجودة ISO 9001:2015.',
      foundingDate: '2002-09-15',
      slogan: 'نبني اليوم... لنصنع المستقبل',
      telephone: '+966505643337',
      email: 'Alwessam7@gmail.com',
      taxID: '311109963300003',
      identifier: '7012624875',
      founder: {
        '@type': 'Person',
        name: 'محمد بن علي بن مسعود الغامدي',
        jobTitle: 'رئيس مجلس الإدارة والمدير العام',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'شارع أبي محمد عبدالله التاجر، حي الرائد',
        addressLocality: 'بلجرشي',
        addressRegion: 'منطقة الباحة',
        postalCode: '65651',
        addressCountry: 'SA',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 19.8594,
        longitude: 41.5572,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '08:00',
          closes: '17:00',
        },
      ],
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'منطقة الباحة' },
        { '@type': 'City', name: 'بلجرشي' },
        { '@type': 'City', name: 'المندق' },
        { '@type': 'AdministrativeArea', name: 'منطقة عسير' },
        { '@type': 'City', name: 'أبها' },
        { '@type': 'City', name: 'الرياض' },
        { '@type': 'Country', name: 'المملكة العربية السعودية' },
      ],
      knowsAbout: [
        'المقاولات العامة',
        'مشاريع المباني والإنشاءات',
        'تطوير المواقع التراثية',
        'الحدائق والمنتزهات',
        'أعمال التكسية الحجرية',
        'معالجة التشوه البصري',
        'البنية التحتية ودرء أخطار السيول',
        'صيانة وتشغيل المرافق',
        'القطع الصخري',
        'الرشية الخرسانية Shotcrete',
        'أعمال الجابيون',
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'شهادة تصنيف مقدمي خدمات المدن — الدرجة الرابعة والخامسة (وزارة البلديات والإسكان)',
          credentialCategory: 'Government Contractor Classification',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'عضوية الهيئة السعودية للمقاولين (SCA #106110611)',
          credentialCategory: 'Professional Membership',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'نظام إدارة الجودة ISO 9001:2015 (ACC-QMS-POL-01)',
          credentialCategory: 'Quality Management System',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+966505643337',
        email: 'Alwessam7@gmail.com',
        contactType: 'customer service',
        availableLanguage: ['Arabic', 'English'],
        areaServed: 'SA',
      },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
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
