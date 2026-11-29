export const gerardTiles = {
  slug: "gerard-stone-coated-tiles",
  priceNaira: 4400,
  thickness: "0.50 mm",
  storeProfiles: ["Bond", "Classic", "Milano", "Shingle"],
} as const;

export const formatNaira = (amount: number) => `₦${Math.round(amount).toLocaleString("en-NG")}`;
export const gerardTileTotal = (pieces: number) => formatNaira(gerardTiles.priceNaira * pieces);
export const gerardTilePrice = gerardTileTotal(1);
export const gerardTileOffer = `${gerardTiles.thickness} Gerard stone-coated roofing tiles cost ${gerardTilePrice} per piece.`;

export function currentGerardLabel(label: string) {
  const profile = gerardTiles.storeProfiles.find((name) =>
    [`${name} — Thick Quality`, `${name} — Light Quality`, `${name} Tiles`].includes(label),
  );
  return profile ? `${profile} — ${gerardTiles.thickness}` : label;
}
