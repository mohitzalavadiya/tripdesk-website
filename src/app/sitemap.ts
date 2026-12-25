import { MetadataRoute } from 'next';
import { CANONICAL_SITE_URL } from '@/lib/constants';
import { FEATURE_SLUGS } from '@/lib/featuresData';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1.0 },
    { path: '/features', changeFrequency: 'weekly' as const, priority: 0.9 },
    ...FEATURE_SLUGS.map((slug) => ({
      path: `/features/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { path: '/how-it-works', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/request-demo', changeFrequency: 'monthly' as const, priority: 0.85 },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/faq', changeFrequency: 'monthly' as const, priority: 0.75 },
    { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  const currentDate = new Date().toISOString();

  return staticRoutes.map((r) => ({
    url: `${CANONICAL_SITE_URL}${r.path}`,
    lastModified: currentDate,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
