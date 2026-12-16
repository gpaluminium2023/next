/** The four product groups from the owner's Christmas flyer. */
export const christmasCategories = [
  { title: "Aluminium roofing sheets", items: "Long span • Step tile • Metcopo", href: "/store?category=SHEETS" },
  { title: "Stone-coated Gerard roofing", items: "Shingle • Milano • Classic • Bond", href: "/products/stone-coated" },
  // The store has no rainwater category, so this one goes to a quote request.
  { title: "Rainwater systems", items: "Gutters • Downpipes • Connectors", href: "/contact" },
  { title: "Roofing accessories", items: "Nails • Screws • Sealants • Flashings", href: "/store?category=ACCESSORIES" },
] as const;
