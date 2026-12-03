import { RenderMode, ServerRoute } from '@angular/ssr';

import { routes } from './app.routes';

export const serverRoutes: ServerRoute[] = routes.map(({ path = '' }): ServerRoute =>
  path === '**' ? { path, renderMode: RenderMode.Client } : { path, renderMode: RenderMode.Prerender },
);
