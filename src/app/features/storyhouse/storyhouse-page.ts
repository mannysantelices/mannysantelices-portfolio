import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PIP_ARTICLE } from '../../core/site/blog.data';

@Component({
  selector: 'app-storyhouse-page',
  imports: [RouterLink],
  templateUrl: './storyhouse-page.html',
  styleUrl: './storyhouse-page.scss',
})
export class StoryhousePage {
  protected readonly productionArticlePath = PIP_ARTICLE.path;
}
