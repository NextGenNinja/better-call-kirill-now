import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const now = new Date();

  const routes = ['/', '/about', '/services', '/portfolio', '/contacts'];

  return routes.map((r) => ({
    url: `${siteUrl}${r}`,
    lastModified: now,
    changeFrequency: r === '/' ? 'weekly' : 'monthly',
    priority: r === '/' ? 1 : 0.7
  }));
}
