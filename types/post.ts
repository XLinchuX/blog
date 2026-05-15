export interface PostFrontmatter {
  title: string;
  date: string;
  slug: string;
  tags: string[];
  category: string;
  excerpt: string;
  cover?: string;
  draft?: boolean;
}

export interface Post {
  frontmatter: PostFrontmatter;
  content: string;
  html: string;
  readingTime: number;
  slug: string;
}

export interface PostSummary {
  title: string;
  slug: string;
  date: string;
  tags: string[];
  category: string;
  excerpt: string;
  readingTime: number;
  cover?: string;
}

export interface PaginatedResult {
  posts: PostSummary[];
  totalPages: number;
  currentPage: number;
  totalPosts: number;
}

export interface TagCount {
  tag: string;
  count: number;
}

export interface CategoryCount {
  category: string;
  count: number;
}

export interface SearchData {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  category: string;
  date: string;
  plainText: string;
}
