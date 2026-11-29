import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { gerardTiles, gerardTileOffer } from "../lib/gerard-tiles";

// Reprice only Gerard tiles. Retain variant IDs for order history and keep
// old cart labels resolvable. Run from the repository root with tsx.
async function main() {
  const dbUrl = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
  if (!dbUrl) throw new Error("Database connection is missing");
  const sql = neon(dbUrl);
  const [product] = await sql`SELECT id FROM "Product" WHERE slug = ${gerardTiles.slug}`;
  if (!product) throw new Error("Gerard tile product is missing");
  const variants = await sql`SELECT id, label, "priceKobo", "inStock" FROM "ProductVariant" WHERE "productId" = ${product.id}`;
  const kobo = gerardTiles.priceNaira * 100;
  const updates = [sql`UPDATE "Product" SET unit = 'piece', description = ${gerardTileOffer}, "updatedAt" = now() WHERE id = ${product.id}`];
  const accounted = new Set<string>();
  for (const profile of gerardTiles.storeProfiles) {
    const label = `${profile} — ${gerardTiles.thickness}`;
    const related = variants.filter(v => [label, `${profile} — Thick Quality`, `${profile} — Light Quality`, `${profile} Tiles`].includes(v.label));
    const keeper = related.find(v => v.label === label) ?? related.find(v => v.priceKobo > 0 && v.inStock) ?? related.find(v => v.priceKobo > 0);
    if (!keeper) throw new Error(`No existing catalogue option for ${profile}`);
    updates.push(sql`UPDATE "ProductVariant" SET label = ${label}, "priceKobo" = ${kobo}, "inStock" = ${related.some(v => v.priceKobo > 0 && v.inStock)} WHERE id = ${keeper.id}`);
    for (const variant of related) {
      accounted.add(variant.id);
      if (variant.id !== keeper.id && variant.priceKobo > 0) {
        updates.push(sql`UPDATE "ProductVariant" SET "priceKobo" = 0, "inStock" = false WHERE id = ${variant.id}`);
      }
    }
  }
  if (variants.some(v => v.priceKobo > 0 && !accounted.has(v.id))) throw new Error("Unmapped Gerard tile option");
  const overrides = await sql`SELECT id FROM "BranchVariantPrice" WHERE "productId" = ${product.id} UNION ALL SELECT id FROM "BranchProductPrice" WHERE "productId" = ${product.id}`;
  if (overrides.length) throw new Error("Review branch-specific stock before consolidating Gerard variants");
  if (process.argv.includes("--apply")) await sql.transaction(updates);
  console.log(`${process.argv.includes("--apply") ? "Updated" : "Preview"}: ${gerardTileOffer} ${gerardTiles.storeProfiles.join(", ")}.`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
