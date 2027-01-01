import type { Metadata } from 'next';
import { BRAND, CANONICAL_SITE_URL } from './constants';

export const DEFAULT_OG_IMAGE_URL = `${CANONICAL_SITE_URL}/images/product/product-dashboard-showcase.webp`;
export const DEFAULT_OG_IMAGE_ALT = 'Your Travel Desk Executive Dashboard Overview';

interface BuildPageMetadataOptions {
  /** Page title WITHOUT the trailing "| Your Travel Desk" suffix (applied by root layout template). */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/about" or "/features/crm". */
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: 'website' | 'article';
}

/**
 * Builds consistent page-level Metadata with explicit canonical, Open Graph,
 * and Twitter Card fields so child pages never inherit homepage OG values.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE_URL,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  imageWidth = 1600,
  imageHeight = 920,
  type = 'website',
}: BuildPageMetadataOptions): Metadata {
  const canonicalUrl = `${CANONICAL_SITE_URL}${path === '/' ? '' : path}`;
  const fullTitle = title.includes(BRAND.name) ? title : `${title} | ${BRAND.name}`;
  const absoluteImageUrl = image.startsWith('http') ? image : `${CANONICAL_SITE_URL}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: BRAND.name,
      images: [
        {
          url: absoluteImageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [absoluteImageUrl],
    },
  };
}
