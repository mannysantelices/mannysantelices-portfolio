import {
  Component, ElementRef, OnDestroy, afterNextRender, computed, inject, input, signal, viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { ThemeService } from '../../core/theme/theme.service';

const DEMOS = {
  agentworld: { title: 'Santelices AgentWorld', src: 'agentworld/demo.html' },
  petworld: { title: 'PetWorld', src: 'petworld/demo.html' },
} as const;

@Component({
  selector: 'app-project-demo-page',
  template: `
    <h1 class="visually-hidden">{{ demo().title }}</h1>
    <iframe
      #frame
      [title]="demo().title + ' interactive demo'"
      [src]="source()"
      [class.game]="project() === 'petworld'"
      [style.height.px]="documentHeight()"
      [style.color-scheme]="theme.isDark() ? 'dark' : 'light'"
      (load)="resizeToContent()"
    ></iframe>
  `,
  styleUrl: './project-demo-page.scss',
})
export class ProjectDemoPage implements OnDestroy {
  private readonly frame = viewChild.required<ElementRef<HTMLIFrameElement>>('frame');
  private readonly sanitizer = inject(DomSanitizer);
  private observer?: ResizeObserver;

  readonly project = input.required<keyof typeof DEMOS>();
  protected readonly demo = computed(() => DEMOS[this.project()]);
  protected readonly source = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.demo().src));
  protected readonly theme = inject(ThemeService);
  protected readonly documentHeight = signal<number | null>(null);

  constructor() {
    afterNextRender(() => this.resizeToContent());
  }

  protected resizeToContent(): void {
    this.observer?.disconnect();
    this.documentHeight.set(null);
    if (this.project() === 'petworld') return;

    const frame = this.frame().nativeElement;
    const content = frame.contentDocument?.querySelector('main');
    const view = frame.contentWindow;
    if (!content || !view) return;

    const measure = () => {
      const bottomMargin = Number.parseFloat(view.getComputedStyle(content).marginBottom);
      this.documentHeight.set(Math.ceil(content.getBoundingClientRect().bottom + bottomMargin));
    };
    measure();
    this.observer = new ResizeObserver(measure);
    this.observer.observe(content);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
