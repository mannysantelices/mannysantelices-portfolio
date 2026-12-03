import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PAGE_META } from '../../core/seo/page-meta.data';
import { HERO_IMAGES } from '../../core/site/hero-images.data';
import { HOME_LINK } from '../../core/site/nav.data';
import { BookCall } from '../../shared/book-call/book-call';
import { HeroMedia } from '../../shared/page-hero/hero-media';
import { PageJumps } from '../../shared/page-jumps/page-jumps';
import { RichText } from '../../shared/rich-text/rich-text';
import { CASE_HERO } from './case-study.copy';

@Component({
  selector: 'app-case-study-hero',
  imports: [RouterLink, BookCall, HeroMedia, PageJumps, RichText],
  templateUrl: './case-study-hero.html',
})
export class CaseStudyHero {
  protected readonly image = HERO_IMAGES['case-study-own-site'];
  protected readonly copy = CASE_HERO;
  protected readonly homeLink = HOME_LINK;
  protected readonly breadcrumbLabel = PAGE_META['case-study-own-site'].breadcrumbLabel;
}
