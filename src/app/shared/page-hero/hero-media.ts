import { Component, OnInit, computed, inject, input } from '@angular/core';

import { HeroPreloadService } from '../../core/media/hero-preload.service';
import {
  HERO_IMAGE_SIZES,
  HeroImage,
  heroFallbackSrc,
  heroSrcset,
} from '../../core/site/hero-images.data';

@Component({
  selector: 'figure[appHeroMedia]',
  host: {
    class: 'hero-media',
    '[attr.data-tone]': 'image().tone',
  },
  template: `
    <picture>
      <source type="image/webp" [attr.srcset]="webpSrcset()" [attr.sizes]="sizes" />
      <img
        [src]="fallbackSrc()"
        [attr.srcset]="jpegSrcset()"
        [attr.sizes]="sizes"
        [alt]="image().alt"
        [width]="image().width"
        [height]="image().height"
        fetchpriority="high"
        decoding="async"
      />
    </picture>
  `,
})
export class HeroMedia implements OnInit {
  private readonly heroPreload = inject(HeroPreloadService);
  readonly image = input.required<HeroImage>();

  protected readonly sizes = HERO_IMAGE_SIZES;
  protected readonly webpSrcset = computed(() => heroSrcset(this.image(), 'webp'));
  protected readonly jpegSrcset = computed(() => heroSrcset(this.image(), 'jpg'));
  protected readonly fallbackSrc = computed(() => heroFallbackSrc(this.image()));

  ngOnInit(): void {
    this.heroPreload.apply(this.image());
  }
}
