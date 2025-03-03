export interface IBlog {
  id: number;
  title: string;
  content: string;
  author: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  slug: string;
  isPublished: boolean;
}

export interface IBlogUpdate {
  title?: string;
  content?: string;
  author?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  slug?: string;
  isPublished?: boolean;
}
