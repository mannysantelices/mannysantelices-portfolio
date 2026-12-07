import { SERVICES, ServiceSummary } from './services.data';

export interface NavLink {
  readonly label: string;
  /** Router path with a leading slash. */
  readonly path: string;
}

function toNavLink(service: ServiceSummary): NavLink {
  return { label: service.name, path: `/${service.path}` };
}

export const HOME_LINK: NavLink = { label: 'Home', path: '/' };
export const BLOG_LINK: NavLink = { label: 'Blog', path: '/blog' };
export const ABOUT_LINK: NavLink = { label: 'About', path: '/about' };
/** Footer only: one case study does not earn a header slot (ux spec section 4). */
export const CASE_STUDY_LINK: NavLink = {
  label: 'Case study',
  path: '/case-studies/own-site-rebuild',
};

/** Header links, in order. The wordmark links home. */
export const PRIMARY_NAV_LINKS: readonly NavLink[] = [...SERVICES.map(toNavLink), ABOUT_LINK, BLOG_LINK];
export const FOOTER_NAV_LINKS: readonly NavLink[] = [
  HOME_LINK,
  ...PRIMARY_NAV_LINKS,
  CASE_STUDY_LINK,
];

/** Footer only. A static folder outside the router, so `href` is relative to <base href>. */
export const LAB_LINK = { label: 'PetWorld (lab project)', href: 'petworld/' } as const;

export const FOOTER_SERVICE_LINKS: readonly NavLink[] = SERVICES.map(toNavLink);
export const FOOTER_COMPANY_LINKS: readonly NavLink[] = [HOME_LINK, ABOUT_LINK, BLOG_LINK, CASE_STUDY_LINK];

export const CONTACT_LABEL: string = 'Contact';
/** Fragment ids owned by the shell. Link to them as the current route plus the fragment. */
export const CONTACT_FRAGMENT: string = 'contact';
export const MAIN_FRAGMENT: string = 'main';
