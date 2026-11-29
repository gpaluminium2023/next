import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { TikTokEmbed } from "@/components/tiktok-embed";
import { galleryVideos, hasWatchPage, videoObjectJsonLd, watchPagePath } from "@/lib/videos-data";
import { siteIdentity } from "@/lib/site-identity";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  title:
    "Project Gallery — Completed Roofing Jobs & Factory Tour | Gods Promise Aluminium",
  description:
    "See completed aluminium roofing projects, factory production and colour options from Gods Promise Aluminium — one of the best roofing companies in Lagos, Nigeria.",
  openGraph: {
    title:
      "Project Gallery | Completed Roofing Jobs & Factory Tour | Gods Promise Aluminium",
    description:
      "See completed aluminium roofing projects, factory production and colour options from Gods Promise Aluminium — one of the best roofing companies in Lagos, Nigeria.",
    url: "https://www.godspromisealuminiumroofing.com/gallery",
    type: "website",
  },
};

const galleryImages = [
  // Completed Roofs
  {
    category: "Completed Roof",
    src: "/gallery/latest/completed-roof.jpeg",
    alt: "Completed aluminium roofing project by Gods Promise Aluminium",
  },
  {
    category: "Completed Roof",
    src: "/gallery/latest/another-roof-completed.jpeg",
    alt: "Another completed aluminium roof installation in Nigeria",
  },
  {
    category: "Completed Roof",
    src: "/gallery/latest/another-bungalow-roof-completed.jpeg",
    alt: "Bungalow with completed aluminium roofing by Gods Promise Aluminium",
  },
  {
    category: "Completed Roof",
    src: "/gallery/latest/bungalow-roofing-just-completed.jpeg",
    alt: "Just completed bungalow roofing project in Lagos",
  },
  {
    category: "Completed Roof",
    src: "/gallery/latest/another-roofing-job-completed.jpeg",
    alt: "Finished roofing job supplied by Gods Promise Aluminium",
  },
  {
    category: "Completed Roof",
    src: "/gallery/latest/roof-view-of-just-roofed-building.jpeg",
    alt: "Roof view of a freshly roofed building with aluminium sheets",
  },
  // Roofing In Progress
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/roofing-in-progress.jpeg",
    alt: "Aluminium roofing installation in progress",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/roofing-in-progress-side-view.jpeg",
    alt: "Side view of an aluminium roofing installation in progress",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/roofing-in-progress-with-workers.jpeg",
    alt: "Workers installing aluminium roofing sheets on site",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/another-roofing.jpeg",
    alt: "Another roofing project underway with Gods Promise Aluminium sheets",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/another-roof-in-progress.jpeg",
    alt: "Roof installation in progress on a residential building",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/flat-roof-in-progress.jpeg",
    alt: "Flat roof aluminium sheet installation in progress",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/bungalow-roofing.jpeg",
    alt: "Bungalow roofing in progress with aluminium sheets",
  },
  {
    category: "Roofing In Progress",
    src: "/gallery/latest/another-bungalow.jpeg",
    alt: "Another bungalow roofing project in progress",
  },
  // Stone-Coated Tiles
  {
    category: "Stone-Coated Tiles",
    src: "/gallery/latest/another-stone-tiles.jpeg",
    alt: "Stone-coated roofing tiles installation by Gods Promise Aluminium",
  },
  {
    category: "Stone-Coated Tiles",
    src: "/gallery/latest/another-stone-tiles-roof.jpeg",
    alt: "Building with stone-coated tile roofing",
  },
  {
    category: "Stone-Coated Tiles",
    src: "/gallery/latest/another-stontiles-roof.jpeg",
    alt: "Stone-coated tile roof close-up",
  },
  {
    category: "Stone-Coated Tiles",
    src: "/gallery/latest/stonetiles-in-progress.jpeg",
    alt: "Stone-coated tile roofing installation in progress",
  },
  {
    category: "Stone-Coated Tiles",
    src: "/gallery/latest/stone-tiles-roofing-in-progress.jpeg",
    alt: "Stone tiles being installed on a residential roof",
  },
  // Roof Structure & Close-ups
  {
    category: "Roof Structure",
    src: "/gallery/latest/roof-closeup-shot.jpeg",
    alt: "Close-up of aluminium roofing sheet profile and finish",
  },
  {
    category: "Roof Structure",
    src: "/gallery/latest/building-with-roof-skeleton.jpeg",
    alt: "Building with roof timber skeleton ready for sheeting",
  },
  {
    category: "Roof Structure",
    src: "/gallery/latest/just-the-roof-skeleton.jpeg",
    alt: "Roof timber framework before aluminium sheet installation",
  },
  {
    category: "Roof Structure",
    src: "/gallery/latest/roof-wood-skeleton-closeup.jpeg",
    alt: "Close-up of roof wood framework and purlins",
  },
  // Factory & Production
  {
    category: "Factory & Production",
    src: "/gallery/latest/corrugation-machine.jpeg",
    alt: "Corrugation machine at Gods Promise Aluminium factory",
  },
  {
    category: "Factory & Production",
    src: "/gallery/latest/flatsheet-coils-on-a-truck.jpeg",
    alt: "Flatsheet aluminium coils loaded on a delivery truck",
  },
  {
    category: "Factory & Production",
    src: "/gallery/latest/flatsheet-sample-cuts.jpeg",
    alt: "Sample cuts of aluminium flatsheets at the factory",
  },
  // Team & Leadership
  {
    category: "Team & Leadership",
    src: "/gallery/latest/daniel-ceo.jpeg",
    alt: "Daniel, CEO of Gods Promise Aluminium",
  },
  {
    category: "Team & Leadership",
    src: "/gallery/latest/ceo-at-the-office-on-his-pc.jpeg",
    alt: "CEO at the Gods Promise Aluminium office",
  },
  {
    category: "Team & Leadership",
    src: "/gallery/latest/ceo-with-asian-client.jpeg",
    alt: "CEO of Gods Promise Aluminium with international client",
  },
  {
    category: "Team & Leadership",
    src: "/gallery/latest/ceo--asian-client-and-staff.jpeg",
    alt: "Gods Promise Aluminium CEO, client and staff at the factory",
  },
];

const videoJsonLd =
  galleryVideos.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: galleryVideos.map((video, index) => ({
          ...videoObjectJsonLd(video, siteIdentity.siteUrl),
          position: index + 1,
        })),
      }
    : null;

export default async function GalleryPage() {
  const featuredTikTokVideos = await prisma.featuredTikTokVideo.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="min-h-screen bg-background">
      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
      )}

      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="h-1 w-full bg-accent" />
        <div className="container px-4 mx-auto max-w-6xl py-16 md:py-20">
          <p className="text-accent text-xs uppercase tracking-widest font-heading font-bold mb-3">
            Gallery
          </p>
          <h1 className="font-heading uppercase font-bold text-4xl md:text-5xl lg:text-6xl text-balance mb-4">
            Project Gallery
          </h1>
          <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl">
            Real photos from our factory floor and completed roofing projects
            across Nigeria.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl py-6">
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-accent" />
              <span>1,000+ projects supplied and installed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-accent" />
              <span>Homes, churches, and commercial buildings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-accent" />
              <span>Lagos and across Nigeria</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-12 md:py-16">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="mb-8 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-accent text-xs uppercase tracking-widest font-heading font-bold mb-2">
                  Our Work
                </p>
                <h2 className="font-heading uppercase font-bold text-2xl md:text-3xl">
                  Recent Roofs &amp; Factory Shots
                </h2>
              </div>
              <Button
                asChild
                variant="outline"
                className="rounded-sm text-xs sm:text-sm"
              >
                <Link href="/products">View product details</Link>
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
              <p>
                Below you will find a selection of photographs taken at our
                factory in Alimosho, Lagos and from completed roofing
                projects we have supplied across Nigeria. These images show our
                production process, the quality of our aluminium roofing sheets
                and how they look once installed on real buildings — from
                private residences and duplexes to churches, schools and
                commercial properties.
              </p>
              <p>
                Every project featured here used materials produced or supplied
                by Gods Promise Aluminium, including long span sheets, step
                tiles, stone-coated tiles and roofing accessories. If you would
                like to see how a specific profile or colour looks on a building
                similar to yours, contact us and we can share additional photos
                or arrange a visit to a nearby completed project.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((item, index) => (
              <div
                key={item.src}
                className="group rounded-sm overflow-hidden border border-border bg-card"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading uppercase font-bold text-xs tracking-widest text-accent">
                      {item.category}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {item.alt}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground/60 shrink-0 ml-2">
                    #{index + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video gallery — self-hosted, indexable. Renders only once
          lib/videos-data.ts has real Cloudinary-hosted clips in it. */}
      {galleryVideos.length > 0 && (
        <section className="border-t border-border bg-secondary py-12 md:py-16">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="mb-8">
              <p className="text-accent text-xs uppercase tracking-widest font-heading font-bold mb-2">
                In Motion
              </p>
              <h2 className="font-heading uppercase font-bold text-2xl md:text-3xl">
                Factory &amp; Product Videos
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {galleryVideos.map((video) => (
                <div
                  key={video.id}
                  className="rounded-sm overflow-hidden border border-border bg-card"
                >
                  <video
                    src={video.contentUrl}
                    poster={video.thumbnail}
                    controls
                    preload="none"
                    className={
                      video.orientation === "portrait"
                        ? "aspect-9/16 w-full bg-black object-contain"
                        : "aspect-video w-full bg-black"
                    }
                  />
                  <div className="p-4">
                    <p className="font-heading uppercase font-bold text-xs tracking-widest text-accent">
                      {video.category}
                    </p>
                    <p className="text-sm font-medium mt-0.5">{video.title}</p>
                    {hasWatchPage(video) && (
                      <Link
                        href={watchPagePath(video)}
                        className="mt-2 inline-block text-xs text-accent underline"
                      >
                        {video.transcript ? "Watch with transcript" : "Watch with visual description"} &rarr;
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Follow us on TikTok — secondary social proof, not a substitute for
          the self-hosted videos above. Sourced from FeaturedTikTokVideo,
          managed at /admin/tiktok. Renders only once staff have featured
          at least one video there. */}
      {featuredTikTokVideos.length > 0 && (
        <section className="border-t border-border py-12 md:py-16">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="mb-8">
              <p className="text-accent text-xs uppercase tracking-widest font-heading font-bold mb-2">
                @{siteIdentity.tiktokHandle}
              </p>
              <h2 className="font-heading uppercase font-bold text-2xl md:text-3xl">
                Follow Us on TikTok
              </h2>
            </div>
            <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
              {featuredTikTokVideos.map((video) => (
                <TikTokEmbed
                  key={video.videoId}
                  videoId={video.videoId}
                  authorHandle={siteIdentity.tiktokHandle}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Strip */}
      <section className="bg-secondary py-10">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <h3 className="font-heading uppercase font-bold text-xl mb-2">
            Ready to Add Your Project to This Gallery?
          </h3>
          <p className="text-sm text-muted-foreground mb-6 text-balance">
            Share your building details, preferred roofing profile, and
            estimated roof size. We&apos;ll recommend the right aluminium
            roofing sheets, stone-coated tiles, and accessories for your
            project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              asChild
              className="rounded-sm bg-accent font-heading font-bold uppercase tracking-wide hover:bg-accent/90 w-full sm:w-auto"
            >
              <Link href="/contact">Request a Quote</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-sm w-full sm:w-auto"
            >
              <a href="tel:09150459964">Call Us Now</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
