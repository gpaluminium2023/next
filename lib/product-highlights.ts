import { gerardTileOffer } from "@/lib/gerard-tiles";
/**
 * Product details supplied by the owner (voice recording, transcribed) for the
 * Black Friday refresh. Shown on /products and /black-friday.
 *
 * Sheet units are supported by the owner’s November price cards and the
 * existing Gerard 0.50 mm article. Dated reference prices live in the guides.
 */
import { gerardNails, gerardNailsUrl } from "@/lib/nails-content";

export type ProductHighlight = {
  id: string;
  name: string;
  summary: string;
  quotePrompt: string;
  details: string[];
  link?: { href: string; label: string };
};

export const productHighlights: ProductHighlight[] = [
  {
    id: "gerard-roofing-sheets",
    name: "Gerard Roofing Sheets",
    summary: gerardTileOffer,
    link: { href: "/articles/quality-0-50-mm-gerard-roofing-sheets-available-in-lagos-nigeria", label: "Read about 0.50 mm Gerard roofing in Lagos" },
    quotePrompt: "My preferred profile and colour are __. I need __ for delivery to __.",
    details: ["Matching an existing roof? Send a photo with your measurements so we can check the profile and colour."],
  },
  {
    id: "transparent-fiberglass-sheets",
    name: "Transparent Fiberglass Sheets",
    link: { href: "/resources/transparent-fiberglass-sheet-quote", label: "See fiberglass thicknesses and request a quote" },
    summary:
      "Transparent sheets that help bring daylight into warehouses and other spaces.",
    quotePrompt: "The adjoining roof profile is __. I need __ panels in lengths of __, delivered to __.",
    details: ["For a warehouse extension, share the adjoining sheet profile and the lengths your installer needs."],
  },
  {
    id: "aluzinc-long-span",
    quotePrompt: "I need __ (formed sheets or coils) in __ thickness and colour. My quantity and delivery town are __.",
    name: "Aluzinc Long-Span Roofing",
    link: { href: "/resources/aluzinc-roofing-quote", label: "See Aluzinc gauges and request a quote" },
    summary:
      "Aluzinc long-span roofing, corrugated to resemble aluminium long-span roofing sheets.",
    details: [
      "Available in 0.24, 0.25, 0.28 and 0.30 mm",
      "Also available in coils",
      "Available in different colours",
    ],
  },
  {
    id: "gerard-roofing-nails",
    quotePrompt: "I need __ cartons delivered to __.",
    name: gerardNails.name,
    summary:
      "We supply Gerard roofing nails within Nigeria and also export them.",
    details: [
      `${gerardNails.packKg} kg per pack`,
      `${gerardNails.packsPerCarton} packs per carton`,
      `${gerardNails.cartonKg} kg per carton`,
    ],
    link: { href: gerardNailsUrl, label: "Order Gerard roofing nails" },
  },
];
