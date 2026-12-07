import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { PIP_ARTICLE } from './core/site/blog.data';

interface RouteExpectation {
  readonly url: string;
  readonly heading: string;
}

const EXPECTED_ROUTES: readonly RouteExpectation[] = [
  { url: '/', heading: 'Better websites and DevSecOps on AWS' },
  { url: '/website-creation', heading: 'Website creation' },
  { url: '/website-improvement', heading: 'Website improvement' },
  { url: '/devsecops-consulting', heading: 'DevSecOps consulting' },
  { url: '/about', heading: 'About Santelices Systems' },
  { url: '/storyhouse', heading: 'Santelices Storyhouse' },
  { url: '/case-studies/own-site-rebuild', heading: 'improving our own website' },
];

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] });
  });

  for (const expected of EXPECTED_ROUTES) {
    it(`renders one h1 at ${expected.url}`, async () => {
      const harness = await RouterTestingHarness.create(expected.url);
      const element = harness.routeNativeElement as HTMLElement;
      const headings = element.querySelectorAll('h1');

      expect(headings.length).toBe(1);
      expect(headings[0].textContent).toContain(expected.heading);
    });

    it(`has no skipped heading level and no bare fragment link at ${expected.url}`, async () => {
      const harness = await RouterTestingHarness.create(expected.url);
      const element = harness.routeNativeElement as HTMLElement;

      expect(element.querySelectorAll('h2').length).toBeGreaterThan(0);
      expect(element.querySelectorAll('h5, h6').length).toBe(0);
      expect(element.querySelectorAll('a[href^="#"]').length).toBe(0);

      const isStoryhouse = expected.url === '/storyhouse';
      const jumpLabel = isStoryhouse ? 'Browse series' : 'On this page';
      const jumps = element.querySelectorAll<HTMLAnchorElement>(`nav[aria-label="${jumpLabel}"] a`);
      expect(jumps.length).toBe(isStoryhouse ? 2 : 3);
      for (const jump of jumps) {
        const destination = new URL(jump.href);
        expect(destination.pathname.replace(/\/$/, '')).toBe(expected.url.replace(/\/$/, ''));
        expect(destination.hash).not.toBe('');
        expect(element.querySelector(destination.hash)).not.toBeNull();
      }
    });
  }

  it('links the blog index and Storyhouse to the production article', async () => {
    const harness = await RouterTestingHarness.create('/blog');
    const articleLink = () =>
      harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
        `a[href$="${PIP_ARTICLE.path}"]`,
      );

    expect(articleLink()?.textContent).toContain(PIP_ARTICLE.title);

    await harness.navigateByUrl('/storyhouse');
    expect(articleLink()?.textContent).toContain('How we made this episode');

    await harness.navigateByUrl(PIP_ARTICLE.path);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(PIP_ARTICLE.title);
  });

  it.each([
    ['/agentworld', 'Santelices AgentWorld', 'agentworld/demo.html'],
    ['/petworld', 'PetWorld', 'petworld/demo.html'],
  ])('renders the titled demo at %s', async (url, title, src) => {
    const harness = await RouterTestingHarness.create(url);
    const element = harness.routeNativeElement as HTMLElement;
    const demo = element.querySelector('iframe');

    expect(element.querySelector('h1')?.textContent).toBe(title);
    expect(demo?.getAttribute('title')).toBe(title + ' interactive demo');
    expect(demo?.getAttribute('src')).toBe(src);
  });

  it('shows a recovery page for unknown paths', async () => {
    const harness = await RouterTestingHarness.create('/old-link');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Page not found');
  });
});
