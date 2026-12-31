import { canonicalCategorySlug, isCategorySlug } from "@/data/categories";
import { brandLabels } from "@/data/brand-names";
import { brandCategories, productOverrides } from "@/data/product-overrides";
import { inboxSiteKey, inboxUrl } from "./dashboard";
import type { Brand, Product } from "./types";

function catalogUrl(kind: "products" | "brands" = "products"): string {
  return inboxUrl().replace(/\/submissions\/?$/, `/catalog/${kind}`);
}

/**
 * Dashboard rows that are not product specifications: bookkeeping, plus "Applications",
 * which holds internal sales notes (product pages show the copy's own applications).
 */
const internalSpecs = new Set(["supply status", "source category", "applications"]);

/** The dashboard importer files anything it doesn't recognise under this category. */
const IMPORT_FALLBACK = "industrial-automation-and-motor-protection";

/**
 * Category slug for a dashboard row. Rows that fell back to the importer's default
 * still name their real category in the "Source category" spec, so that wins.
 */
function productCategory(row: Product, brand: string): string {
  const fixed = productOverrides[row.slug]?.category ?? brandCategories[brand];
  if (fixed) return fixed;
  const stored = canonicalCategorySlug(row.category || "");
  const source = row.specs?.["Source category"];
  if (stored !== IMPORT_FALLBACK || typeof source !== "string") return stored;
  const named = canonicalCategorySlug(source);
  return isCategorySlug(named) ? named : stored;
}

function publicSpecs(specs: unknown): Record<string, string> {
  if (!specs || typeof specs !== "object" || Array.isArray(specs)) return {};
  return Object.fromEntries(
    Object.entries(specs).filter(
      (entry): entry is [string, string] =>
        !internalSpecs.has(entry[0].trim().toLowerCase()) && typeof entry[1] === "string",
    ),
  );
}

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false;
  const row = value as Partial<Product>;
  return typeof row.slug === "string" && row.slug !== "" && typeof row.name === "string" && row.name !== "";
}

/** Published products created in the Laravel dashboard for this site. */
export async function fetchRemoteProducts(): Promise<Product[]> {
  const url = catalogUrl("products");
  const key = inboxSiteKey();

  try {
    const res = await fetch(url, {
      headers: { "X-Site-Key": key, Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { products?: unknown };
    if (!Array.isArray(body.products)) return [];
    return body.products.filter(isProduct).map((row) => {
      const override = productOverrides[row.slug];
      const brand = override?.brand ?? (row.brand || "");
      return {
        slug: row.slug,
        name: row.name,
        sku: row.sku || "",
        mpn: override?.mpn ?? (row.mpn || ""),
        brand,
        category: productCategory(row, brand),
        description: row.description || "",
        specs: publicSpecs(row.specs),
        images: Array.isArray(row.images) ? row.images.filter((src): src is string => typeof src === "string") : [],
        datasheets: Array.isArray(row.datasheets) ? row.datasheets : [],
      };
    });
  } catch {
    return [];
  }
}

function isBrand(value: unknown): value is Brand {
  if (!value || typeof value !== "object") return false;
  const row = value as Partial<Brand>;
  return typeof row.slug === "string" && row.slug !== "" && typeof row.name === "string" && row.name !== "";
}

/** Active brands managed in the Laravel dashboard for this site. */
export async function fetchRemoteBrands(): Promise<Brand[]> {
  const url = catalogUrl("brands");
  const key = inboxSiteKey();

  try {
    const res = await fetch(url, {
      headers: { "X-Site-Key": key, Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { brands?: unknown };
    if (!Array.isArray(body.brands)) return [];
    return body.brands.filter(isBrand).map((row) => ({
      slug: row.slug,
      name: brandLabels[row.slug] ?? row.name,
      logo: row.logo || undefined,
      description: row.description || undefined,
    }));
  } catch {
    return [];
  }
}
