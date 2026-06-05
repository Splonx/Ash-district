import { prisma } from "./prisma";
import { sampleCategories, sampleCollections, sampleProducts, sampleStore } from "./sample-data";
import type { ProductCard, StoreView } from "./types";

const productInclude = {
  category: true,
  collection: true,
  images: { orderBy: { position: "asc" as const } },
  variants: { orderBy: [{ size: "asc" as const }, { color: "asc" as const }] }
};

function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

function toNumber(value: unknown) {
  return Number(value ?? 0);
}

function serializeProduct(product: any): ProductCard {
  return {
    ...product,
    price: toNumber(product.price),
    compareAtPrice: product.compareAtPrice === null ? null : toNumber(product.compareAtPrice),
    createdAt: product.createdAt?.toISOString?.()
  };
}

export async function getStoreSettings(): Promise<StoreView> {
  if (!hasDatabase()) return sampleStore;
  try {
    const settings = await prisma.storeSettings.findFirst();
    if (!settings) return sampleStore;
    return {
      ...settings,
      shippingFee: toNumber(settings.shippingFee),
      freeShippingFrom: settings.freeShippingFrom === null ? null : toNumber(settings.freeShippingFrom)
    };
  } catch {
    return sampleStore;
  }
}

export async function getCategories() {
  if (!hasDatabase()) return sampleCategories;
  try {
    const categories = await prisma.category.findMany({ where: { active: true }, orderBy: { name: "asc" } });
    return categories.length ? categories : sampleCategories;
  } catch {
    return sampleCategories;
  }
}

export async function getAdminCategories() {
  if (!hasDatabase()) return sampleCategories;
  try {
    return await prisma.category.findMany({ orderBy: { name: "asc" } });
  } catch {
    return sampleCategories;
  }
}

export async function getCollections() {
  if (!hasDatabase()) return sampleCollections;
  try {
    const collections = await prisma.collection.findMany({ where: { active: true }, orderBy: { name: "asc" } });
    return collections.length ? collections : sampleCollections;
  } catch {
    return sampleCollections;
  }
}

export async function getProducts(params?: {
  q?: string;
  category?: string;
  size?: string;
  color?: string;
  min?: number;
  max?: number;
  sort?: string;
  featured?: boolean;
  isNew?: boolean;
  bestSeller?: boolean;
}) {
  if (!hasDatabase()) return filterSampleProducts(params);
  try {
    const where: any = { active: true };
    if (params?.q) where.name = { contains: params.q, mode: "insensitive" };
    if (params?.category) where.category = { slug: params.category };
    if (params?.size) where.sizes = { has: params.size };
    if (params?.color) where.colors = { has: params.color };
    if (params?.featured !== undefined) where.featured = params.featured;
    if (params?.isNew !== undefined) where.isNew = params.isNew;
    if (params?.bestSeller !== undefined) where.bestSeller = params.bestSeller;
    if (params?.min || params?.max) where.price = { gte: params.min, lte: params.max };

    const orderBy =
      params?.sort === "price-asc"
        ? { price: "asc" as const }
        : params?.sort === "price-desc"
          ? { price: "desc" as const }
          : params?.sort === "popular"
            ? { popularity: "desc" as const }
            : { createdAt: "desc" as const };

    const products = await prisma.product.findMany({ where, include: productInclude, orderBy });
    return products.length ? products.map(serializeProduct) : filterSampleProducts(params);
  } catch {
    return filterSampleProducts(params);
  }
}

export async function getAdminProducts() {
  if (!hasDatabase()) return sampleProducts;
  try {
    const products = await prisma.product.findMany({ include: productInclude, orderBy: { createdAt: "desc" } });
    return products.map(serializeProduct);
  } catch {
    return sampleProducts;
  }
}

export async function getProductBySlug(slug: string) {
  if (!hasDatabase()) return sampleProducts.find((item) => item.slug === slug) ?? null;
  try {
    const product = await prisma.product.findUnique({ where: { slug }, include: productInclude });
    return product ? serializeProduct(product) : sampleProducts.find((item) => item.slug === slug) ?? null;
  } catch {
    return sampleProducts.find((item) => item.slug === slug) ?? null;
  }
}

export async function getRelatedProducts(product: ProductCard) {
  const products = await getProducts({ category: product.category.slug });
  return products.filter((item) => item.id !== product.id).slice(0, 4);
}

export async function getDashboardStats() {
  if (!hasDatabase()) return { revenue: 0, orders: 0, todayOrders: 0, lowStock: 0, topProducts: [] };
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const [orders, today, products, topItems] = await Promise.all([
      prisma.order.findMany({ include: { items: true } }),
      prisma.order.count({ where: { createdAt: { gte: start } } }),
      prisma.product.findMany({ include: { variants: true } }),
      prisma.orderItem.groupBy({ by: ["productName"], _sum: { quantity: true }, orderBy: { _sum: { quantity: "desc" } }, take: 5 })
    ]);
    return {
      revenue: orders.reduce((sum, order) => sum + Number(order.total), 0),
      orders: orders.length,
      todayOrders: today,
      lowStock: products.filter((product) => product.variants.reduce((sum, variant) => sum + variant.stock, 0) <= 3).length,
      topProducts: topItems.map((item) => ({ name: item.productName, quantity: item._sum.quantity || 0 }))
    };
  } catch {
    return { revenue: 0, orders: 0, todayOrders: 0, lowStock: 0, topProducts: [] };
  }
}

export async function getOrders() {
  if (!hasDatabase()) return [];
  try {
    return await prisma.order.findMany({ include: { customer: true, items: true }, orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function findOrder(orderNumber: string, phone: string) {
  if (!hasDatabase()) return null;
  try {
    return await prisma.order.findFirst({
      where: { orderNumber, customer: { phone } },
      include: { customer: true, items: true }
    });
  } catch {
    return null;
  }
}

function filterSampleProducts(params?: Parameters<typeof getProducts>[0]) {
  let products = [...sampleProducts];
  if (params?.q) products = products.filter((item) => item.name.toLowerCase().includes(params.q!.toLowerCase()));
  if (params?.category) products = products.filter((item) => item.category.slug === params.category);
  if (params?.size) products = products.filter((item) => item.sizes.includes(params.size!));
  if (params?.color) products = products.filter((item) => item.colors.includes(params.color!));
  if (params?.featured !== undefined) products = products.filter((item) => item.featured === params.featured);
  if (params?.isNew !== undefined) products = products.filter((item) => item.isNew === params.isNew);
  if (params?.bestSeller !== undefined) products = products.filter((item) => item.bestSeller === params.bestSeller);
  if (params?.min) products = products.filter((item) => item.price >= params.min!);
  if (params?.max) products = products.filter((item) => item.price <= params.max!);
  if (params?.sort === "price-asc") products.sort((a, b) => a.price - b.price);
  if (params?.sort === "price-desc") products.sort((a, b) => b.price - a.price);
  if (params?.sort === "popular") products.sort((a, b) => b.popularity - a.popularity);
  return products;
}
