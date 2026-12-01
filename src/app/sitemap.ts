import type { MetadataRoute } from 'next';
import { getAllPostsMetadata } from '@/lib/posts';

// Generated from post frontmatter so that lastmod always matches the real post date.
// The previous hand-written public/sitemap.xml had a lastmod older than the posts.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kleislilabs.com').replace(/\/$/, '');

  const posts = getAllPostsMetadata();
  const newest = posts.length ? new Date(posts[0].date) : undefined;

  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/ai-readiness`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, lastModified: newest, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...pages, ...postEntries];
}
