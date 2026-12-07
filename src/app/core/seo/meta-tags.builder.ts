import { MetaDefinition } from '@angular/platform-browser';

import { BUSINESS_NAME, SITE_URL, SOCIAL_IMAGE, SocialImage } from '../site/site.config';
import { PageMeta } from './page-meta.model';

const ROBOTS_CONTENT: string = 'index, follow';
const TWITTER_CARD: string = 'summary_large_image';

function openGraphTags(meta: PageMeta, canonical: string, image: SocialImage): MetaDefinition[] {
  return [
    { property: 'og:type', content: meta.ogType ?? 'website' },
    { property: 'og:site_name', content: BUSINESS_NAME },
    { property: 'og:title', content: meta.title },
    { property: 'og:description', content: meta.description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: `${SITE_URL}${image.path}` },
    { property: 'og:image:width', content: String(image.width) },
    { property: 'og:image:height', content: String(image.height) },
    { property: 'og:image:type', content: image.type },
    { property: 'og:image:alt', content: image.alt },
  ];
}

function twitterTags(meta: PageMeta, image: SocialImage): MetaDefinition[] {
  return [
    { name: 'twitter:card', content: TWITTER_CARD },
    { name: 'twitter:title', content: meta.title },
    { name: 'twitter:description', content: meta.description },
    { name: 'twitter:image', content: `${SITE_URL}${image.path}` },
    { name: 'twitter:image:alt', content: image.alt },
  ];
}

/** Every per-route meta tag except the title, the canonical link and the JSON-LD. */
export function buildMetaTags(meta: PageMeta, canonical: string): MetaDefinition[] {
  const image = meta.image ?? SOCIAL_IMAGE;
  return [
    { name: 'description', content: meta.description },
    { name: 'robots', content: ROBOTS_CONTENT },
    ...openGraphTags(meta, canonical, image),
    ...twitterTags(meta, image),
  ];
}

/** `article:published_time` for an article; `null` tells the caller to remove the tag. */
export function articlePublishedTag(meta: PageMeta): MetaDefinition | null {
  if (!meta.publishedDate) {
    return null;
  }
  return { property: 'article:published_time', content: meta.publishedDate };
}

/** An empty value emits no tag at all: no placeholder verification tag may ship. */
export function buildVerificationTags(googleValue: string, bingValue: string): MetaDefinition[] {
  const tags: MetaDefinition[] = [];
  if (googleValue !== '') {
    tags.push({ name: 'google-site-verification', content: googleValue });
  }
  if (bingValue !== '') {
    tags.push({ name: 'msvalidate.01', content: bingValue });
  }
  return tags;
}
