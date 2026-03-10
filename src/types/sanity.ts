// Sanity CMS Schema Types

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
}

export interface SEOFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
}

export interface Page {
  _id: string;
  title: string;
  slug: { current: string };
  seo?: SEOFields;
  blocks?: any[];
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  category: string;
  excerpt?: string;
  body?: any[];
  mainImage?: SanityImage;
  publishedAt: string;
  seo?: SEOFields;
  estimatedReadingTime?: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  windowType: string;
  photos: SanityImage[];
  review?: {
    clientName: string;
    text: string;
    rating: number;
  };
}

export interface Review {
  _id: string;
  clientName: string;
  text: string;
  photo?: SanityImage;
  rating: number;
}

export interface FAQItem {
  _id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

// Sanity Studio Schema Definitions (for reference)
// These would be placed in your Sanity Studio project

/*
// schemas/page.ts
export default {
  name: 'page',
  title: 'Pages',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'blocks', title: 'Page Blocks', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text' },
        { name: 'ogImage', title: 'OG Image', type: 'image' },
      ],
    },
  ],
};

// schemas/blogPost.ts
export default {
  name: 'blogPost',
  title: 'Blog Posts',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['vybor-okon', 'montazh', 'ceny', 'problemy'] } },
    { name: 'excerpt', title: 'Excerpt', type: 'text' },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    { name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } },
    { name: 'publishedAt', title: 'Published At', type: 'datetime' },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', type: 'string' },
        { name: 'metaDescription', type: 'text' },
        { name: 'ogImage', type: 'image' },
      ],
    },
  ],
};

// schemas/project.ts
export default {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'windowType', title: 'Window Type', type: 'string' },
    { name: 'photos', title: 'Photos', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    {
      name: 'review',
      title: 'Client Review',
      type: 'object',
      fields: [
        { name: 'clientName', type: 'string' },
        { name: 'text', type: 'text' },
        { name: 'rating', type: 'number', validation: (Rule: any) => Rule.min(1).max(5) },
      ],
    },
  ],
};

// schemas/review.ts
export default {
  name: 'review',
  title: 'Reviews',
  type: 'document',
  fields: [
    { name: 'clientName', title: 'Client Name', type: 'string' },
    { name: 'text', title: 'Review Text', type: 'text' },
    { name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } },
    { name: 'rating', title: 'Rating', type: 'number', validation: (Rule: any) => Rule.min(1).max(5) },
  ],
};

// schemas/faq.ts
export default {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'question', title: 'Question', type: 'string' },
    { name: 'answer', title: 'Answer', type: 'text' },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['prices', 'installation', 'quality', 'service'] } },
    { name: 'order', title: 'Order', type: 'number' },
  ],
};
*/
