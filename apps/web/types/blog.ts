export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  featuredImages?: string[];
  seo: {
    title: string;
    description: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface BlogPreview {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  featuredImages?: string[];
  createdAt: string;
}

export interface RelatedBlog {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
  featuredImages?: string[];
  createdAt: string;
}

export interface BlogResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    blogs: BlogPreview[];
    pagination: Pagination;
  };
}

export interface SingleBlogResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    blog: Blog;
    relatedBlogs: RelatedBlog[];
  };
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}