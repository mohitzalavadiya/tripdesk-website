import { MetadataRoute } from 'next';
import { CANONICAL_SITE_URL } from '@/lib/constants';
import { FEATURE_SLUGS } from '@/lib/featuresData';
import { BLOG_ARTICLES } from '@/lib/blogData';

const RELEASE_DATE = '2026-12-25';
const SEO_PAGES_DATE = '2027-01-01';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1.0, lastModified: SEO_PAGES_DATE },
    { path: '/travel-agency-management-software', changeFrequency: 'weekly' as const, priority: 0.95, lastModified: SEO_PAGES_DATE },
    { path: '/travel-agency-crm', changeFrequency: 'weekly' as const, priority: 0.9, lastModified: SEO_PAGES_DATE },
    { path: '/travel-quotation-and-itinerary-management', changeFrequency: 'weekly' as const, priority: 0.9, lastModified: SEO_PAGES_DATE },
    { path: '/product', changeFrequency: 'weekly' as const, priority: 0.9, lastModified: RELEASE_DATE },
    { path: '/solutions', changeFrequency: 'monthly' as const, priority: 0.85, lastModified: RELEASE_DATE },
    { path: '/features', changeFrequency: 'weekly' as const, priority: 0.9, lastModified: RELEASE_DATE },
    ...FEATURE_SLUGS.map((slug) => ({
      path: `/features/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      lastModified: SEO_PAGES_DATE,
    })),
    { path: '/how-it-works', changeFrequency: 'monthly' as const, priority: 0.8, lastModified: RELEASE_DATE },
    { path: '/resources', changeFrequency: 'weekly' as const, priority: 0.8, lastModified: RELEASE_DATE },
    { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.8, lastModified: RELEASE_DATE },
    ...BLOG_ARTICLES.map((article) => ({
      path: `/blog/${article.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      lastModified: article.publishedAt,
    })),
    { path: '/request-demo', changeFrequency: 'monthly' as const, priority: 0.85, lastModified: RELEASE_DATE },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.7, lastModified: RELEASE_DATE },
    { path: '/faq', changeFrequency: 'monthly' as const, priority: 0.75, lastModified: RELEASE_DATE },
    { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.7, lastModified: SEO_PAGES_DATE },
    { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: '2026-12-30' },
    { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: '2026-12-30' },
    { path: '/cookies', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: RELEASE_DATE },
    { path: '/data-deletion', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: '2026-12-30' },
  ];

  return staticRoutes.map((r) => ({
    url: `${CANONICAL_SITE_URL}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
