import { gerardTileOffer } from "@/lib/gerard-tiles";
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { fiberglassSlug, legacyFiberglassSlug, publicArticleSlug } from '@/lib/article-slugs';
import { materialGuides } from '@/lib/roofing-material-guides';

import { prisma } from "@/lib/prisma";
import { ogImageUrl, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT } from "@/lib/og-image";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const dynamic = "force-dynamic";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getArticle(slug: string) {
  if (slug === legacyFiberglassSlug) permanentRedirect(`/articles/${fiberglassSlug}`);
  const findPublished = (lookupSlug: string) => prisma.blogPost.findUnique({
    where: { slug: lookupSlug, published: true },
    select: {
      slug: true,
      title: true,
      excerpt: true,
      coverImage: true,
      coverImageAlt: true,
      date: true,
      readingTimeMinutes: true,
      body: true,
    },
  });
  const row = await findPublished(slug) ?? (slug === fiberglassSlug ? await findPublished(legacyFiberglassSlug) : null);
  if (!row) return null;
  return {
    ...row,
    slug: publicArticleSlug(row.slug),
    date: row.date instanceof Date ? row.date.toISOString() : String(row.date),
    body: Array.isArray(row.body) ? (row.body as string[]) : [],
  };
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getArticle(slug);

  if (!post) {
    return { title: "Article | Gods Promise Aluminium" };
  }

  const url = `https://www.godspromisealuminiumroofing.com/articles/${post.slug}`;
  // `||` not `??` — a blank coverImage string should fall back to the logo too.
  // ogImageUrl caps the Cloudinary original at 1200x630 so the scraper isn't
  // asked to pull a full-size upload.
  const imageUrl = ogImageUrl(post.coverImage || "/logo.jpeg");
  const imageAlt = post.coverImageAlt || `${post.title} - Gods Promise Aluminium`;

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      locale: "en_NG",
      siteName: "Gods Promise Aluminium",
      publishedTime: post.date,
      images: [
        { url: imageUrl, alt: imageAlt, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getArticle(slug);

  if (!post) notFound();
  const relatedGuide = materialGuides.find((guide) => guide.articleSlug === post.slug);

  return (
    <div className="bg-linear-to-b from-primary/5 via-background to-background">
      <article className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <div className="mb-6 space-y-2">
          <Badge variant="secondary">Aluminium roofing</Badge>
          <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {post.title}
          </h1>
          <p className="text-xs text-muted-foreground">
            <span>
              {new Date(post.date).toLocaleDateString("en-NG", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
            {post.readingTimeMinutes && (
              <span>{` • ${post.readingTimeMinutes} min read`}</span>
            )}
          </p>
        </div>

        {post.coverImage && (
          <div className="mb-6 overflow-hidden rounded-xl border border-border/60 bg-muted">
            <div className="relative aspect-video w-full">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt ?? post.title}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        )}

        <Separator className="mb-6" />

        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          {post.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {relatedGuide && (
          <p className="mt-6 text-sm">
            <Link href={`/resources/${relatedGuide.slug}`} className="text-primary underline">{relatedGuide.title}</Link>
          </p>
        )}
        {post.slug === "water-connector-gutter-accessories-nigeria" && (
          <p className="mt-6 text-sm">
            <Link href="/blog/box-profile-gutter-quote-checklist" className="text-primary underline">
              Which gutter fittings should I include in my enquiry?
            </Link>
          </p>
        )}
        {post.slug === "quality-0-50-mm-gerard-roofing-sheets-available-in-lagos-nigeria" && (
          <section className="mt-6 space-y-3 text-sm">
            <h2 className="text-lg font-bold">What should I ask for when ordering in Lagos?</h2>
            <p>{gerardTileOffer} Specify the profile, colour and quantity. Ask for the effective cover area so you can compare it with a square-metre quote. For delivery outside Lagos, include the town and state.</p>
            <p><Link className="underline" href="/store/gerard-stone-coated-tiles">Check Gerard tile options</Link> or <Link className="underline" href="/blog/gerard-stone-coated-tiles-price-nigeria-2026">read the Gerard price guide</Link>.</p>
          </section>
        )}
        <p className="mt-8 text-sm">
          Need today&apos;s aluminium roofing sheet price in Lagos or anywhere in
          Nigeria? Visit our{" "}
          <Link href="/contact" className="text-primary underline">
            contact page
          </Link>{" "}
          to call us or request a WhatsApp quote.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/articles" className="text-primary underline">
            ← Back to all articles
          </Link>
        </p>
      </article>
    </div>
  );
}
