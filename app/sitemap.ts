import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog-posts";
import { locations } from "@/lib/locations-data";
import { materialGuides } from "@/lib/roofing-material-guides";
import { publicArticleSlug } from "@/lib/article-slugs";
import { prisma } from "@/lib/prisma";
import { blackFridayOffer, christmasSeason } from "@/lib/promo";
import { durationSeconds, watchPagePath, watchPageVideos } from "@/lib/videos-data";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ??
  "https://www.godspromisealuminiumroofing.com";

// Articles and store products come from the database, so a build-time snapshot
// goes stale the moment either is added in /admin. Regenerate at most hourly —
// well inside how often crawlers re-fetch a sitemap, so on-demand revalidation
// on publish would buy nothing.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    ...materialGuides.map(({ slug }) => ({ url: `${BASE_URL}/resources/${slug}` })),
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products/stone-coated`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/pricing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Listed only while the offer runs; lib/promo.ts switches it off.
    ...(blackFridayOffer.enabled
      ? [
          {
            url: `${BASE_URL}${blackFridayOffer.path}`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    // Listed only while the Christmas look is on (siteSeason in lib/promo.ts).
    ...(christmasSeason.enabled
      ? [
          {
            url: `${BASE_URL}/christmas`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.5,
          },
        ]
      : []),
    {
      url: `${BASE_URL}/roof-calculator`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/store`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/articles`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/dealers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/delivery`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/reviews`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/resources`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/warranty`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const publishedProducts = await prisma.product.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });
  const productRoutes: MetadataRoute.Sitemap = publishedProducts.map((product) => ({
    url: `${BASE_URL}/store/${product.slug}`,
    lastModified: product.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // /articles is the CMS-backed set (prisma.blogPost, written in /admin);
  // /blog above is the hardcoded set in lib/blog-posts.ts. Different content,
  // different slugs — no overlap.
  const publishedArticles = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });
  const articleRoutes: MetadataRoute.Sitemap = publishedArticles.map((article) => ({
    url: `${BASE_URL}/articles/${publicArticleSlug(article.slug)}`,
    lastModified: article.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const locationRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/locations`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...locations.map((loc) => ({
      url: `${BASE_URL}/locations/${loc.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  // Watch pages carry the <video:video> extension, so Google can find each
  // clip even before it renders the page.
  const videoRoutes: MetadataRoute.Sitemap = watchPageVideos().map((video) => ({
    url: `${BASE_URL}${watchPagePath(video)}`,
    lastModified: new Date(video.uploadDate),
    changeFrequency: "monthly" as const,
    priority: 0.75,
    videos: [
      {
        title: video.title,
        description: video.description,
        thumbnail_loc: `${BASE_URL}${video.thumbnail}`,
        content_loc: `${BASE_URL}${video.contentUrl}`,
        duration: durationSeconds(video.duration),
        publication_date: video.uploadDate,
        family_friendly: "yes" as const,
      },
    ],
  }));

  return [
    ...staticRoutes,
    ...videoRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...articleRoutes,
    ...locationRoutes,
  ];
}
