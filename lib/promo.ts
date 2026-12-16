import type { ThemeName } from "@/lib/theme-config";

/**
 * The one switch for the sitewide seasonal look. "christmas" turns on the
 * Christmas hero, greeting strip, footer band, evergreen site theme and share
 * image together; "default" takes them all off. The Black Friday offer below
 * is separate: it can run alongside either.
 */
export const siteSeason: Extract<ThemeName, "christmas" | "default"> = "christmas";

/**
 * Black Friday offer: the one place its public facts live.
 *
 * The sitewide strip, the /pricing callout and the /black-friday landing page
 * all read from here, so the offer can't be stated two different ways.
 *
 * Confirmed by the owner: 2% off, starting 1 December and ending 1 January.
 * The sender explicitly corrected earlier wording — it is 2%, not 10% or 20%.
 *
 * NOT confirmed, so deliberately absent: the year, eligibility rules and
 * exclusions. Don't add any of them until the owner
 * confirms. Set `enabled` to false to take the offer off every page at once
 * (the /black-friday page then tells visitors the offer has ended).
 */
export const blackFridayOffer = {
  enabled: true,
  name: "Black Friday",
  discountPercent: 2,
  discountLabel: "2% off",
  /** Start day only — the year was not confirmed. */
  startsLabel: "1 December",
  /** Owner-confirmed end day (no year given). Remove the offer after this. */
  endsLabel: "1 January",
  /** The owner's own worked example. */
  example: {
    purchaseDisplay: "₦1,000,000",
    discountDisplay: "₦20,000",
  },
  path: "/black-friday",
} as const;

/**
 * Christmas greeting: wording taken from the owner's Christmas flyer.
 *
 * Takes precedence over the Black Friday strip and homepage hero while
 * `enabled` is true. It carries no discount and no dates, so nothing here
 * needs owner confirmation beyond the flyer text. Set `siteSeason` to
 * "default" after the season and the Black Friday / factory hero logic resumes.
 */
export const christmasSeason = {
  enabled: siteSeason === "christmas",
  greeting: "Merry Christmas",
  subGreeting: "and a prosperous New Year",
  blessing: "May your home be filled with peace, love and joy.",
  thanks: "Thank you for trusting us throughout 2026.",
  motto: "In God we trust",
  path: "/products",
} as const;

/** True while any seasonal campaign owns the homepage hero. */
export const seasonalHeroActive = christmasSeason.enabled || blackFridayOffer.enabled;
