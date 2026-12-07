import { SocialImage } from './site.config';

export const PIP_ARTICLE = {
  path: '/blog/is-this-ai-generated-pips-puddle-boat',
  title: 'Is This AI-Generated? How We Made Pip’s Puddle Boat',
  summary: 'A look at the shot plan, AI-assisted animation and voice generation, and the edit behind Santelices Storyhouse’s two-minute episode.',
  date: '2026-12-03',
  displayDate: 'December 3, 2026',
  image: {
    path: 'assets/blog/pips-puddle-boat-hero.webp',
    width: 1200,
    height: 800,
    type: 'image/webp',
    alt: 'Pip in yellow rain boots beside a leaf boat and a puddle, with an open storyboard notebook in the foreground.',
  } satisfies SocialImage,
} as const;
