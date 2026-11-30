import { HeroPageId } from './page-id';

/** Light artwork gets a raised frame in dark theme; dark artwork gets an inner outline in light. */
export type ImageTone = 'light' | 'dark';

/** One hero image, rendered as WebP with a JPEG fallback from `public/assets/img/`. */
export interface HeroImage {
  /** File prefix: `assets/img/<name>-<width>.webp|.jpg`. Also the CSS hook for aspect ratio. */
  readonly name: string;
  /** Rendition widths that exist on disk, smallest first. */
  readonly widths: readonly number[];
  /** Intrinsic size of the largest rendition used for layout (prevents layout shift). */
  readonly width: number;
  readonly height: number;
  readonly tone: ImageTone;
  /** Describes what the image shows; never claims it is the founder. */
  readonly alt: string;
}

export const HERO_IMAGE_SIZES: string =
  '(min-width: 1200px) 520px, (min-width: 860px) 45vw, calc(100vw - 40px)';

/** Pages with responsive artwork. The home page uses the original vector mark. */
export type ImagePageId = Exclude<HeroPageId, 'home'> | 'case-study-own-site';

function conceptImage(name: string, tone: ImageTone, alt: string): HeroImage {
  return { name: `${name}-hero-v2`, widths: [360, 500], width: 500, height: 450, tone, alt };
}

export const HERO_IMAGES: Readonly<Record<ImagePageId, HeroImage>> = {
  'website-creation': conceptImage(
    'creation',
    'light',
    'Illustration of the same website layout on a laptop and phone.',
  ),
  'website-improvement': conceptImage(
    'improvement',
    'dark',
    'Illustrative performance dashboard with a line chart and website audit cards.',
  ),
  'devsecops-consulting': conceptImage(
    'devsecops',
    'dark',
    'Three connected modules representing code, a security check, and a cloud release.',
  ),
  about: conceptImage(
    'about',
    'light',
    'Illustrated studio desk with a monitor, lamp, and notebooks.',
  ),
  'case-study-own-site': conceptImage(
    'case-study',
    'dark',
    'Illustrative before-and-after comparison of two website layouts.',
  ),
};

/** `srcset` for one format, e.g. `assets/img/creation-480.webp 480w, ...`. */
export function heroSrcset(image: HeroImage, extension: 'webp' | 'jpg'): string {
  const entries: string[] = [];
  for (const width of image.widths) {
    entries.push(`assets/img/${image.name}-${width}.${extension} ${width}w`);
  }
  return entries.join(', ');
}

/** The JPEG used as `src` for browsers without `<picture>`/`srcset` support. */
export function heroFallbackSrc(image: HeroImage): string {
  return `assets/img/${image.name}-${image.width}.jpg`;
}
