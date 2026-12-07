import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PIP_ARTICLE } from '../../core/site/blog.data';

@Component({
  selector: 'app-blog-index',
  imports: [RouterLink],
  templateUrl: './blog-index.html',
  styleUrl: './blog.scss',
})
export class BlogIndex {
  protected readonly post = PIP_ARTICLE;
}
