/** One id per route. Route data carries it so shared services can look a page up. */
export type PageId =
  | 'home'
  | 'website-creation'
  | 'website-improvement'
  | 'devsecops-consulting'
  | 'about'
  | 'case-study-own-site'
  | 'storyhouse'
  | 'agentworld'
  | 'petworld'
  | 'blog'
  | 'pip-production';

export type BlogPageId = 'blog' | 'pip-production';

export type ProjectPageId = Extract<PageId, 'storyhouse' | 'agentworld' | 'petworld'>;

/** Pages that open with the shared image hero. */
export type HeroPageId = Exclude<PageId, 'case-study-own-site' | ProjectPageId | BlogPageId>;
