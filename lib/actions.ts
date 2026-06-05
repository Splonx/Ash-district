"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { clearAdminSession, requireAdmin, setAdminSession, validateAdminCredentials } from "./auth";
import { prisma } from "./prisma";
import { slugify } from "./format";

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().optional(),
  shortDescription: z.string().min(5),
  longDescription: z.string().min(5),
  price: z.coerce.number().positive(),
  compareAtPrice: z.coerce.number().optional().nullable(),
  categoryId: z.string().min(1),
  collectionId: z.string().optional(),
  sizes: z.string().min(1),
  colors: z.string().min(1),
  stock: z.coerce.number().int().min(0),
  images: z.string().min(1),
  active: z.coerce.boolean().optional(),
  featured: z.coerce.boolean().optional(),
  isNew: z.coerce.boolean().optional(),
  bestSeller: z.coerce.boolean().optional()
});

export async function loginAdmin(_prev: unknown, formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!(await validateAdminCredentials(email, password))) {
    return { error: "Identifiants invalides." };
  }
  await setAdminSession(email);
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function createProduct(_prev: unknown, formData: FormData) {
  await requireAdmin();
  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Verifiez les champs du produit." };
  const data = parsed.data;
  const sizes = splitList(data.sizes);
  const colors = splitList(data.colors);
  const slug = data.slug?.trim() || slugify(data.name);
  const imageUrls = splitList(data.images);

  try {
    await prisma.product.create({
      data: {
        name: data.name,
        slug,
        shortDescription: data.shortDescription,
        longDescription: data.longDescription,
        price: data.price,
        compareAtPrice: data.compareAtPrice || null,
        categoryId: data.categoryId,
        collectionId: data.collectionId || null,
        sizes,
        colors,
        active: data.active ?? false,
        featured: data.featured ?? false,
        isNew: data.isNew ?? false,
        bestSeller: data.bestSeller ?? false,
        images: { create: imageUrls.map((url, position) => ({ url, alt: data.name, position })) },
        variants: {
          create: sizes.flatMap((size) =>
            colors.map((color) => ({
              size,
              color,
              sku: `${slug}-${size}-${color}`.toUpperCase().replace(/[^A-Z0-9]+/g, "-"),
              stock: data.stock
            }))
          )
        }
      }
    });
  } catch {
    return { error: "Impossible de creer le produit. Verifiez la base de donnees et le slug." };
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  return { success: "Produit ajoute avec succes." };
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "PENDING") as any;
  const internalNote = String(formData.get("internalNote") || "");
  await prisma.order.update({ where: { id }, data: { status, internalNote } });
  revalidatePath("/admin/orders");
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  if (!name) return;
  await prisma.category.create({ data: { name, slug: slugify(name), description: String(formData.get("description") || "") } });
  revalidatePath("/admin/categories");
  revalidatePath("/products");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  await prisma.category.delete({ where: { id: String(formData.get("id") || "") } });
  revalidatePath("/admin/categories");
}

export async function updateSettings(formData: FormData) {
  await requireAdmin();
  await prisma.storeSettings.upsert({
    where: { id: "default" },
    update: settingsData(formData),
    create: { id: "default", ...settingsData(formData) }
  });
  revalidatePath("/");
  revalidatePath("/admin/settings");
  revalidatePath("/admin/content");
}

export async function createOrder(_prev: unknown, formData: FormData) {
  const lineSchema = z.array(
    z.object({
      productId: z.string(),
      variantId: z.string().optional(),
      slug: z.string(),
      name: z.string(),
      price: z.number(),
      size: z.string(),
      color: z.string(),
      quantity: z.number().int().positive()
    })
  );
  const lines = lineSchema.safeParse(JSON.parse(String(formData.get("lines") || "[]")));
  const customer = z
    .object({
      fullName: z.string().min(3),
      phone: z.string().min(6),
      email: z.string().email().optional().or(z.literal("")),
      address: z.string().min(5),
      city: z.string().min(2),
      notes: z.string().optional(),
      paymentMethod: z.enum(["CASH_ON_DELIVERY", "ONLINE"])
    })
    .safeParse(Object.fromEntries(formData));

  if (!lines.success || !customer.success || lines.data.length === 0) {
    return { error: "Commande incomplete. Verifiez vos informations et votre panier." };
  }

  try {
    const settings = await prisma.storeSettings.findFirst();
    const subtotal = lines.data.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const freeFrom = Number(settings?.freeShippingFrom || 0);
    const shippingFee = freeFrom && subtotal >= freeFrom ? 0 : Number(settings?.shippingFee || 30);
    const total = subtotal + shippingFee;
    const orderNumber = `ASH-${Date.now().toString().slice(-8)}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customer: {
          connectOrCreate: {
            where: { phone: customer.data.phone },
            create: {
              fullName: customer.data.fullName,
              phone: customer.data.phone,
              email: customer.data.email || null,
              address: customer.data.address,
              city: customer.data.city
            }
          }
        },
        city: customer.data.city,
        address: customer.data.address,
        notes: customer.data.notes,
        paymentMethod: customer.data.paymentMethod,
        paymentStatus: customer.data.paymentMethod === "ONLINE" ? "PENDING" : "DISABLED",
        subtotal,
        shippingFee,
        total,
        items: {
          create: lines.data.map((line) => ({
            productId: line.productId,
            variantId: line.variantId || null,
            productName: line.name,
            size: line.size,
            color: line.color,
            quantity: line.quantity,
            unitPrice: line.price,
            lineTotal: line.price * line.quantity
          }))
        }
      }
    });
    revalidatePath("/admin/orders");
    return { success: order.orderNumber };
  } catch {
    return { error: "La commande n'a pas pu etre enregistree. Configurez DATABASE_URL puis relancez la migration." };
  }
}

function splitList(value: string) {
  return value
    .split(/,|\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function settingsData(formData: FormData) {
  return {
    storeName: String(formData.get("storeName") || "Ash District"),
    logoUrl: String(formData.get("logoUrl") || "") || null,
    whatsapp: String(formData.get("whatsapp") || "") || null,
    contactEmail: String(formData.get("contactEmail") || "") || null,
    instagram: String(formData.get("instagram") || "") || null,
    tiktok: String(formData.get("tiktok") || "") || null,
    facebook: String(formData.get("facebook") || "") || null,
    currency: String(formData.get("currency") || "MAD"),
    shippingFee: Number(formData.get("shippingFee") || 30),
    freeShippingFrom: Number(formData.get("freeShippingFrom") || 0) || null,
    deliveredCities: splitList(String(formData.get("deliveredCities") || "")),
    onlinePaymentEnabled: formData.get("onlinePaymentEnabled") === "on",
    promotionsEnabled: formData.get("promotionsEnabled") === "on",
    heroTitle: String(formData.get("heroTitle") || "Ash District"),
    heroSubtitle: String(formData.get("heroSubtitle") || ""),
    heroImageUrl: String(formData.get("heroImageUrl") || "") || null
  };
}
