import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { faqItems } from '@/data/faq';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.q.ar,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a.ar,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
