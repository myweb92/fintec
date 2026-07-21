export type Category = 'News & Trends' | 'Reviews & Comparisons' | 'Guides & Tutorials';

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ad' }
  | { type: 'affiliate'; text: string; link: string; disclaimer?: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  markdown?: string;
  category: Category;
  author: string;
  date: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
}
