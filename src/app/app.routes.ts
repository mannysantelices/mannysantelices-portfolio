import { Routes } from '@angular/router';

import { PIP_ARTICLE } from './core/site/blog.data';
import { BLOG_LINK } from './core/site/nav.data';
import { PageId } from './core/site/page-id';
import { AboutPage } from './features/about/about-page';
import { BlogIndex } from './features/blog/blog-index';
import { PipProductionArticle } from './features/blog/pip-production-article';
import { CaseStudyPage } from './features/case-study/case-study-page';
import { DevsecopsConsultingPage } from './features/devsecops-consulting/devsecops-consulting-page';
import { HomePage } from './features/home/home-page';
import { NotFoundPage } from './features/not-found/not-found-page';
import { ProjectDemoPage } from './features/project-demo/project-demo-page';
import { StoryhousePage } from './features/storyhouse/storyhouse-page';
import { WebsiteCreationPage } from './features/website-creation/website-creation-page';
import { WebsiteImprovementPage } from './features/website-improvement/website-improvement-page';

interface PageRouteData {
  readonly pageId: PageId;
}

function pageData(pageId: PageId): PageRouteData {
  return { pageId };
}

// The host serves the prerendered recovery page with its 404 status. The wildcard matches
// the requested URL when Angular hydrates that page.
export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage, data: pageData('home') },
  { path: 'website-creation', component: WebsiteCreationPage, data: pageData('website-creation') },
  {
    path: 'website-improvement',
    component: WebsiteImprovementPage,
    data: pageData('website-improvement'),
  },
  {
    path: 'devsecops-consulting',
    component: DevsecopsConsultingPage,
    data: pageData('devsecops-consulting'),
  },
  { path: 'about', component: AboutPage, data: pageData('about') },
  { path: BLOG_LINK.path.slice(1), component: BlogIndex, data: pageData('blog') },
  { path: PIP_ARTICLE.path.slice(1), component: PipProductionArticle, data: pageData('pip-production') },
  { path: 'storyhouse', component: StoryhousePage, data: pageData('storyhouse') },
  {
    path: 'agentworld',
    component: ProjectDemoPage,
    data: { pageId: 'agentworld', project: 'agentworld' },
  },
  {
    path: 'petworld',
    component: ProjectDemoPage,
    data: { pageId: 'petworld', project: 'petworld' },
  },
  {
    path: 'case-studies/own-site-rebuild',
    component: CaseStudyPage,
    data: pageData('case-study-own-site'),
  },
  { path: 'not-found', component: NotFoundPage, title: 'Page not found' },
  { path: '**', component: NotFoundPage, title: 'Page not found' },
];
