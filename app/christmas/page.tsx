import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChristmasHero } from "@/components/christmas-hero";
import { DirectContactLines } from "@/components/direct-contact-lines";
import { christmasCategories } from "@/lib/christmas-categories";
import { blackFridayOffer, christmasSeason } from "@/lib/promo";
import { shareImage } from "@/lib/season-share";
import { siteIdentity } from "@/lib/site-identity";

const pageUrl = `${siteIdentity.siteUrl}/christmas`;
const title = `Merry Christmas from ${siteIdentity.brandName}`;
const description = `${christmasSeason.greeting} ${christmasSeason.subGreeting}. ${christmasSeason.blessing} ${christmasSeason.thanks}`;

export const metadata: Metadata = {
  alternates: { canonical: "/christmas" },
  title,
  description,
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  // Once the season is off the page stays reachable for shared links but
  // drops out of search.
  ...(christmasSeason.enabled ? {} : { robots: { index: false, follow: true } }),
};

const [enugu, imo] = ["enugu", "imo"].map(
  (slug) => siteIdentity.branches.find((b) => b.slug === slug)!,
);

// Everything below comes from siteIdentity so it can't drift from the
// verified address. The Imo branch has no street address on record.
const branches = [
  {
    id: "lagos",
    name: "Lagos",
    role: "Head office & factory",
    address: siteIdentity.address.formatted,
    phoneE164: siteIdentity.phoneE164,
    phoneDisplay: siteIdentity.phoneDisplay,
  },
  {
    id: "enugu",
    name: "Enugu",
    role: "Enugu State branch",
    address: `${enugu.streetAddress}, ${enugu.locality}`,
    phoneE164: enugu.phoneE164,
    phoneDisplay: enugu.phoneE164 === siteIdentity.phoneE164 ? siteIdentity.phoneDisplay : enugu.phoneE164,
  },
  {
    id: "imo",
    name: "Imo",
    role: "Imo State branch",
    address: `${imo.locality}, Imo State`,
    phoneE164: imo.phoneE164,
    phoneDisplay: imo.phoneE164 === siteIdentity.phoneE164 ? siteIdentity.phoneDisplay : imo.phoneE164,
  },
];

const shareText = `${christmasSeason.greeting} ${christmasSeason.subGreeting} from ${siteIdentity.brandName}! ${pageUrl}`;
const shareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

export default function ChristmasPage() {
  if (!christmasSeason.enabled) {
    return (
      <div className="min-h-screen bg-background">
        <section className="container mx-auto max-w-4xl px-4 py-16 md:py-20">
          <h1 className="font-heading mb-4 text-4xl font-bold uppercase md:text-5xl">
            Thank You for Trusting Us
          </h1>
          <p className="mb-6 text-muted-foreground">
            Our Christmas greeting has finished. See our current prices or
            contact us for a quote.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="rounded-sm bg-accent font-heading font-bold uppercase tracking-wide hover:bg-accent/90">
              <Link href="/pricing">View price list</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-sm font-heading font-bold uppercase tracking-wide">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <ChristmasHero compact />

      {/* Greeting */}
      <section aria-labelledby="greeting-heading" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-heading mb-3 text-xs font-bold uppercase tracking-[0.28em] text-accent">
            From all of us
          </p>
          <h2
            id="greeting-heading"
            className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight md:text-4xl"
          >
            {christmasSeason.thanks}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {christmasSeason.blessing} {christmasSeason.greeting}{" "}
            {christmasSeason.subGreeting} from everyone at {siteIdentity.brandName}.
          </p>
          <p className="mt-4 font-heading text-sm font-bold uppercase tracking-[0.2em] text-accent">
            {christmasSeason.motto}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="rounded-sm bg-[#25D366] font-heading font-bold uppercase tracking-wide text-[#08311a] hover:bg-[#25D366]/90">
              <a href={shareHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" aria-hidden="true" />
                Share this greeting on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section aria-labelledby="branches-heading" className="bg-secondary py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <p className="font-heading mb-2 text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Find us
          </p>
          <h2 id="branches-heading" className="font-heading text-2xl font-bold uppercase md:text-3xl">
            Our branches
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Opening hours over the holidays may differ, so please call or
            WhatsApp to confirm before you visit.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {branches.map((b) => (
              <li key={b.id} className="flex flex-col rounded-sm border border-border bg-card p-6">
                <h3 className="font-heading text-xl font-bold uppercase">{b.name}</h3>
                <p className="text-sm font-semibold text-accent">{b.role}</p>
                <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {b.address}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-semibold">
                  <a
                    href={`tel:${b.phoneE164}`}
                    className="inline-flex items-center gap-2 hover:text-accent"
                    aria-label={`Call ${b.name}: ${b.phoneDisplay}`}
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    {b.phoneDisplay}
                  </a>
                  <a
                    href={`${siteIdentity.whatsappUrl}?text=${encodeURIComponent(`Hello, I'd like to ask about roofing materials at your ${b.name} branch.`)}`}
                    className="inline-flex items-center gap-2 hover:text-accent"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Direct lines */}
      <section aria-labelledby="lines-heading" className="bg-background py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 id="lines-heading" className="font-heading mb-6 text-2xl font-bold uppercase md:text-3xl">
            Talk to us directly
          </h2>
          <DirectContactLines headingLevel="h3" />
        </div>
      </section>

      {/* Range */}
      <section aria-labelledby="range-heading" className="bg-primary py-14 text-primary-foreground md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <p className="font-heading mb-2 text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Quality roofing materials
          </p>
          <h2 id="range-heading" className="font-heading text-2xl font-bold uppercase md:text-3xl">
            Supply • Installation • Nationwide delivery
          </h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-sm bg-primary-foreground/15 sm:grid-cols-2">
            {christmasCategories.map((c) => (
              <li key={c.title} className="bg-primary">
                <Link
                  href={c.href}
                  className="group flex h-full items-center justify-between gap-4 p-6 transition-colors hover:bg-primary-foreground/5"
                >
                  <span>
                    <span className="font-heading block text-xl font-bold">{c.title}</span>
                    <span className="mt-1 block text-sm text-primary-foreground/70">{c.items}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          {blackFridayOffer.enabled && (
            <Link
              href={blackFridayOffer.path}
              className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-accent/60 bg-primary-foreground/5 px-5 py-4 transition-colors hover:bg-primary-foreground/10"
            >
              <span>
                <span className="font-heading text-lg font-bold uppercase">
                  {blackFridayOffer.name}: {blackFridayOffer.discountLabel}
                </span>
                <span className="ml-3 text-sm text-primary-foreground/75">
                  {blackFridayOffer.startsLabel} to {blackFridayOffer.endsLabel}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                See the offer <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
