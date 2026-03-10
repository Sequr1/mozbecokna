import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Sanity client configuration
// Replace these with your actual Sanity project credentials
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your-project-id',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// GROQ queries for fetching data from Sanity
export const queries = {
  // Pages
  page: `*[_type == "page" && slug.current == $slug][0]{
    title,
    slug,
    seo,
    blocks
  }`,

  // Blog posts
  blogPosts: `*[_type == "blogPost"] | order(publishedAt desc){
    title,
    slug,
    category,
    excerpt,
    mainImage,
    publishedAt,
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180)
  }`,

  blogPost: `*[_type == "blogPost" && slug.current == $slug][0]{
    title,
    slug,
    category,
    body,
    mainImage,
    publishedAt,
    seo
  }`,

  // Projects
  projects: `*[_type == "project"] | order(_createdAt desc){
    title,
    slug,
    description,
    windowType,
    photos,
    review
  }`,

  project: `*[_type == "project" && slug.current == $slug][0]{
    title,
    slug,
    description,
    windowType,
    photos,
    review
  }`,

  // Reviews
  reviews: `*[_type == "review"] | order(_createdAt desc){
    clientName,
    text,
    photo,
    rating
  }`,

  // FAQ
  faqItems: `*[_type == "faq"] | order(order asc){
    question,
    answer,
    category
  }`,
};
