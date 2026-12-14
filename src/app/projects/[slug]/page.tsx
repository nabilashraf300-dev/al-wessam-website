import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allProjects } from '@/data/projects';
import ProjectDetailClient from '@/components/ProjectDetailClient';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alwessam.com.sa';

export function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'المشروع غير موجود',
    };
  }

  const statusTag =
    project.status === 'in-progress'
      ? `قيد التنفيذ (${project.completion}%)`
      : 'مشروع منفّذ';
  const title = `${project.title.ar} — ${statusTag}`;
  const description = `${project.summary.ar} | الموقع: ${project.location.ar} | الجهة: ${project.client.ar} — تنفيذ شركة الوسام للمقاولات.`;
  const ogImage = project.images[0] || '/images/brand/og-banner.jpg';

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title.ar} | شركة الوسام للمقاولات`,
      description,
      url: `${siteUrl}/projects/${project.slug}`,
      images: [
        {
          url: ogImage,
          alt: project.title.ar,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'مشاريعنا', item: `${siteUrl}/projects` },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title.ar,
            item: `${siteUrl}/projects/${project.slug}`,
          },
        ],
      },
      {
        '@type': 'CreativeWork',
        name: project.title.ar,
        alternateName: project.title.en,
        description: project.summary.ar,
        url: `${siteUrl}/projects/${project.slug}`,
        image: project.images[0] ? `${siteUrl}${project.images[0]}` : `${siteUrl}/images/brand/og-banner.jpg`,
        creator: {
          '@type': 'GeneralContractor',
          name: 'شركة الوسام للمقاولات',
          url: siteUrl,
        },
        contentLocation: {
          '@type': 'Place',
          name: project.location.ar,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
