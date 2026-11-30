import { BOOK_CALL_LABEL } from '../../shared/book-call/book-call.copy';
import { FOUNDER } from '../../core/site/founder.data';
import { BUSINESS_NAME } from '../../core/site/site.config';
import { HeroCopy, SectionCopy } from '../../shared/content.model';

/** `/about/` wording from marketing's copy deck (`about.*`). The founder is named here only. */
export const ABOUT_HERO: HeroCopy = {
  pageId: 'about',
  h1: `About ${BUSINESS_NAME}`,
  lede: `${BUSINESS_NAME} builds websites, improves existing ones and advises teams running software on AWS. We work remotely with clients worldwide.`,
  primaryLabel: BOOK_CALL_LABEL,
  secondaryLabel: 'See our tools',
  secondaryFragment: 'tools',
};

export const ABOUT_BACKGROUND_SECTION: SectionCopy = {
  id: 'background',
  heading: 'Our engineering background',
};

export const ABOUT_BACKGROUND_PARAGRAPHS: readonly string[] = [
  'AWS is the platform we know best. Our background covers back-end services, front-end applications, infrastructure as code, deployment pipelines and databases, so a website and the infrastructure under it can be looked at together: how it is hosted, how it is secured and what it costs to run.',
  'We use AI coding tools in our work. Every change is reviewed by a person for security, availability and cost before it is delivered.',
];

export const ABOUT_FOUNDER_LINE = `${BUSINESS_NAME} was founded by ${FOUNDER.name}, a software architect, DevOps engineer and web developer.`;

/** The live site's wording, unchanged. Shown once on the whole site; never a link. */
export const ABOUT_CREDENTIAL: string = 'AWS Certified Developer';

export const ABOUT_TOOLS_SECTION: SectionCopy = {
  id: 'tools',
  tag: 'Tools',
  heading: 'Tools and platforms we work with',
  note: 'One list, grouped by where each tool sits. It is a list of what we use, not of partnerships.',
};

export const ABOUT_RELATED_SECTION: SectionCopy = {
  id: 'related',
  heading: 'Our services',
};
