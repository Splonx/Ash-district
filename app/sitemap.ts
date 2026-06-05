import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const products = await getProducts();
  const staticRoutes = ["", "/products", "/cart", "/checkout", "/track", "/about", "/contact", "/shipping-returns", "/terms", "/privacy"];

  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date() })),
    ...products.map((product) => ({
      url: `${siteUrl}/products/${product.slug}`,
      lastModified: product.createdAt ? new Date(product.createdAt) : new Date()
    }))
  ];
}
