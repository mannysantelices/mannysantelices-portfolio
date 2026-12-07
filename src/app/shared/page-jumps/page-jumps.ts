import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CurrentRouteService } from '../../core/navigation/current-route.service';
import { BlogPageId, PageId, ProjectPageId } from '../../core/site/page-id';

interface PageJump {
  readonly fragment: string;
  readonly label: string;
}

type PageWithJumps = Exclude<PageId, ProjectPageId | BlogPageId>;

const PAGE_JUMPS: Readonly<Record<PageWithJumps, readonly PageJump[]>> = {
  home: [
    { fragment: 'start', label: 'Paid Snapshots' },
    { fragment: 'how-we-work', label: 'How we work' },
    { fragment: 'work', label: 'Our work' },
  ],
  'website-creation': [
    { fragment: 'who-it-is-for', label: 'Who it’s for' },
    { fragment: 'how-it-starts', label: 'Project steps' },
    { fragment: 'care', label: 'Ongoing care' },
  ],
  'website-improvement': [
    { fragment: 'start', label: 'Website Snapshot' },
    { fragment: 'how-it-starts', label: 'Project steps' },
    { fragment: 'work', label: 'Case study' },
  ],
  'devsecops-consulting': [
    { fragment: 'start', label: 'AWS Security Snapshot' },
    { fragment: 'what-you-receive', label: 'Deliverables' },
    { fragment: 'how-it-starts', label: 'Project steps' },
  ],
  about: [
    { fragment: 'background', label: 'Our background' },
    { fragment: 'remote', label: 'Working together' },
    { fragment: 'related', label: 'Our services' },
  ],
  'case-study-own-site': [
    { fragment: 'approach', label: 'The approach' },
    { fragment: 'what-changed', label: 'What changed' },
    { fragment: 'results', label: 'Measured results' },
  ],
};

@Component({
  selector: 'app-page-jumps',
  imports: [RouterLink],
  template: `
    <nav class="page-jumps wrap" aria-label="On this page">
      <span class="page-jumps-label" aria-hidden="true">On this page</span>
      <ul>
        @for (link of links(); track link.fragment) {
          <li><a [routerLink]="path()" [fragment]="link.fragment">{{ link.label }}</a></li>
        }
      </ul>
    </nav>
  `,
})
export class PageJumps {
  readonly pageId = input.required<PageWithJumps>();
  protected readonly path = inject(CurrentRouteService).path;
  protected readonly links = computed(() => PAGE_JUMPS[this.pageId()]);
}
