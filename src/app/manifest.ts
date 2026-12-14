import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'شركة الوسام للمقاولات | Al Wessam Contracting Co.',
    short_name: 'الوسام للمقاولات',
    description:
      'شركة وطنية سعودية رائدة في المقاولات العامة والمباني والبنية التحتية وتطوير المواقع التراثية والحدائق منذ عام 1423 هـ.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#05162B',
    lang: 'ar',
    dir: 'rtl',
    icons: [
      {
        src: '/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
