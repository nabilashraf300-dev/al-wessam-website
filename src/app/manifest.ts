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
        src: '/icon.png',
        sizes: '256x256',
        type: 'image/png',
      },
    ],
  };
}
