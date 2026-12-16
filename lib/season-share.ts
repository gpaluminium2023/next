import { christmasSeason } from "@/lib/promo";
import { siteIdentity } from "@/lib/site-identity";

/**
 * Link-preview image for pages that don't set their own. Seasonal while the
 * Christmas look is on, otherwise the logo. Christmas art is 1200x630 and kept
 * small (WhatsApp drops previews above a few hundred KB); see public/og.
 */
export const shareImage = christmasSeason.enabled
  ? {
      url: "/og/christmas.jpg",
      width: 1200,
      height: 630,
      alt: `Merry Christmas from ${siteIdentity.brandName}`,
    }
  : {
      url: siteIdentity.logoPath,
      width: 1200,
      height: 630,
      alt: `${siteIdentity.brandName} logo`,
    };
