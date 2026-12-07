import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PIP_ARTICLE } from '../../core/site/blog.data';
import { BLOG_LINK } from '../../core/site/nav.data';
import { BUSINESS_NAME } from '../../core/site/site.config';

@Component({
  selector: 'app-pip-production-article',
  imports: [RouterLink],
  templateUrl: './pip-production-article.html',
  styleUrl: './blog.scss',
})
export class PipProductionArticle {
  protected readonly blog = BLOG_LINK;
  protected readonly post = PIP_ARTICLE;
  protected readonly author = BUSINESS_NAME;
}
