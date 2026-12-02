export interface INewsItem {
  id: number;
  title: string;
  excerpt: string;
  url: string;
  imageUrl: string;
  category: string;
  author: string;
  published: Date;
  featured: boolean;
  readingMinutes: number;
}

export type NewsSource = 'pages' | 'list';
export type NewsView = 'hero' | 'magazine' | 'grid' | 'carousel' | 'list' | 'compact' | 'timeline';
