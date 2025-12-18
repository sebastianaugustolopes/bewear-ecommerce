import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { productVariantTable } from "@/src/db/schema";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") || "").trim();
  if (!q) return NextResponse.json({ results: [] });

  const lowered = q.toLowerCase();

  // Query variant with product and category to return variant slugs (product-variant page)
  const variants = await db.query.productVariantTable.findMany({
    with: { product: { with: { category: true } } },
    limit: 500,
  });

  const matchedVariants = variants
    .filter((v) =>
      [v.name, v.product?.name, v.product?.category?.name]
        .filter(Boolean)
        .some((s) => s!.toLowerCase().includes(lowered)),
    )
    .slice(0, 30)
    .map((v) => ({
      type: "product",
      id: v.id,
      name: v.name,
      slug: v.slug, // variant slug -> /product-variant/[slug]
      imageUrl: v.imageUrl,
      productName: v.product?.name || null,
      category: v.product?.category
        ? {
            id: v.product!.category!.id,
            name: v.product!.category!.name,
            slug: v.product!.category!.slug,
          }
        : null,
    }));

  // Since categories are already available via variants above, derive unique categories
  const categoryMap = new Map<
    string,
    { id: string; name: string; slug: string }
  >();
  for (const v of variants) {
    const c = v.product?.category;
    if (c && c.name.toLowerCase().includes(lowered)) {
      categoryMap.set(c.id, { id: c.id, name: c.name, slug: c.slug });
    }
  }

  const matchedCategories = Array.from(categoryMap.values())
    .slice(0, 10)
    .map((c) => ({ type: "category", ...c }));

  const results = [...matchedVariants, ...matchedCategories];
  return NextResponse.json({ results });
}
