import Link from "next/link";

import { blackFridayOffer, christmasSeason } from "@/lib/promo";

/**
 * One-line Black Friday notice above the site header. Reads everything from
 * lib/promo.ts and renders nothing once the offer is switched off there.
 */
export function PromoStrip() {
  if (christmasSeason.enabled) {
    return (
      <aside
        aria-label="Christmas greeting"
        className="w-full border-b border-[#d9b062]/30 bg-[#0e3b2c] text-[#f6efd9]"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-sm sm:px-6 lg:px-8">
          <p>
            <span aria-hidden="true" className="mr-1.5 text-[#e2bd6e]">✦</span>
            <span className="font-heading font-bold uppercase tracking-wide text-[#e8c677]">
              {christmasSeason.greeting}
            </span>{" "}
            {christmasSeason.subGreeting}
            <span aria-hidden="true" className="ml-1.5 text-[#e2bd6e]">✦</span>
          </p>
          <Link
            href={blackFridayOffer.enabled ? blackFridayOffer.path : christmasSeason.path}
            className="font-semibold text-[#e8c677] underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c677]"
          >
            {blackFridayOffer.enabled
              ? `${blackFridayOffer.name}: ${blackFridayOffer.discountLabel} until ${blackFridayOffer.endsLabel}`
              : "See our roofing range"}
          </Link>
        </div>
      </aside>
    );
  }

  if (!blackFridayOffer.enabled) return null;

  return (
    <aside
      aria-label={`${blackFridayOffer.name} offer`}
      className="w-full bg-accent text-accent-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-sm sm:px-6 lg:px-8">
        <p>
          <span className="font-heading font-bold uppercase tracking-wide">
            {blackFridayOffer.name}: {blackFridayOffer.discountLabel}
          </span>{" "}
          {blackFridayOffer.startsLabel} to {blackFridayOffer.endsLabel}
        </p>
        <Link
          href={blackFridayOffer.path}
          className="font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-foreground"
        >
          See the offer
        </Link>
      </div>
    </aside>
  );
}
