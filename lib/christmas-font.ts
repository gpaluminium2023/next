import { Playfair_Display } from "next/font/google";

/** Display serif for the Christmas greeting only; loaded by the hero, not sitewide. */
export const christmasDisplay = Playfair_Display({
  variable: "--font-christmas",
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["italic", "normal"],
  display: "swap",
});
