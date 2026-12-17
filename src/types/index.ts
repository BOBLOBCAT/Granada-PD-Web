/** Shared types across the application */

/* --- Content --- */
export interface ArticleBase {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author?: string;
  coverImage?: string;
  tags?: string[];
}

export interface NewsArticle extends ArticleBase {
  type: 'news';
  related?: string[];
}

export interface GuideArticle extends ArticleBase {
  type: 'guide';
  readingTime?: number;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

export interface SupportArticle extends ArticleBase {
  type: 'support';
  faq?: boolean;
}

export interface NormativeDocument extends ArticleBase {
  type: 'normative';
  version: string;
  updatedAt: string;
  sections: string[];
}

export interface PatchNote {
  version: string;
  date: string;
  categories: PatchCategory[];
}

export interface PatchCategory {
  type: 'added' | 'changed' | 'fixed' | 'known';
  label: string;
  items: string[];
}

/* --- Campaign --- */
export interface Campaign {
  enabled: boolean;
  title: string;
  subtitle: string;
  image: string | null;
  startAt: string;
  endAt: string;
  theme: string;
}

/* --- Status --- */
export type ServiceStatus = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown';

export interface ServiceComponent {
  id: string;
  name: string;
  status: ServiceStatus;
}

/* --- Forms --- */
export interface FormState {
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}

/* --- Motion --- */
export type MotionDuration = 'micro' | 'fast' | 'base' | 'slow' | 'cinematic';
export type MotionEasing = 'standard' | 'emphasized' | 'expo' | 'enter' | 'exit';

export const durationMap: Record<MotionDuration, number> = {
  micro: 100,
  fast: 200,
  base: 400,
  slow: 600,
  cinematic: 1200,
};

export const easingMap: Record<MotionEasing, string> = {
  standard: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
  expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  enter: 'cubic-bezier(0.22, 1, 0.36, 1)',
  exit: 'cubic-bezier(0.54, 0, 0.5, 1)',
};
