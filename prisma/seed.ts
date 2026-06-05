import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const productImages = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80"
];

async function main() {
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "ChangeMeNow123!", 12);

  await prisma.adminUser.upsert({
    where: { email: process.env.ADMIN_EMAIL || "admin@ashdistrict.com" },
    update: { passwordHash, active: true },
    create: {
      email: process.env.ADMIN_EMAIL || "admin@ashdistrict.com",
      name: "Ash District Admin",
      passwordHash
    }
  });

  const categories = await Promise.all(
    [
      ["Homme", "homme"],
      ["Femme", "femme"],
      ["Enfant", "enfant"],
      ["Accessoires", "accessoires"],
      ["Promotions", "promotions"]
    ].map(([name, slug]) =>
      prisma.category.upsert({
        where: { slug },
        update: {},
        create: { name, slug, description: `Selection ${name.toLowerCase()} Ash District.` }
      })
    )
  );

  const collections = await Promise.all(
    [
      ["Urban Essentials", "urban-essentials", productImages[0]],
      ["Weekend Chic", "weekend-chic", productImages[1]],
      ["Soft Tailoring", "soft-tailoring", productImages[2]]
    ].map(([name, slug, imageUrl]) =>
      prisma.collection.upsert({
        where: { slug },
        update: {},
        create: { name, slug, imageUrl, description: "Pieces faciles, coupe premium, details soignes." }
      })
    )
  );

  const products = [
    {
      name: "Veste Oversize Noir",
      slug: "veste-oversize-noir",
      price: 549,
      compareAtPrice: 699,
      category: categories[1],
      collection: collections[0],
      image: productImages[0],
      featured: true,
      isNew: true,
      bestSeller: true
    },
    {
      name: "Chemise Creme Premium",
      slug: "chemise-creme-premium",
      price: 329,
      compareAtPrice: null,
      category: categories[0],
      collection: collections[2],
      image: productImages[5],
      featured: true,
      isNew: false,
      bestSeller: true
    },
    {
      name: "Robe Midi Satin",
      slug: "robe-midi-satin",
      price: 459,
      compareAtPrice: null,
      category: categories[1],
      collection: collections[1],
      image: productImages[2],
      featured: true,
      isNew: true,
      bestSeller: false
    },
    {
      name: "Sac Minimal Beige",
      slug: "sac-minimal-beige",
      price: 289,
      compareAtPrice: 359,
      category: categories[3],
      collection: collections[1],
      image: productImages[4],
      featured: false,
      isNew: true,
      bestSeller: true
    }
  ];

  for (const item of products) {
    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        name: item.name,
        slug: item.slug,
        shortDescription: "Une piece tendance, confortable et facile a styliser.",
        longDescription:
          "Coupe moderne, finitions propres et matieres selectionnees pour un rendu premium au quotidien. Pense pour composer des looks urbains, chics et accessibles.",
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        categoryId: item.category.id,
        collectionId: item.collection.id,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Noir", "Creme", "Beige"],
        featured: item.featured,
        isNew: item.isNew,
        bestSeller: item.bestSeller,
        popularity: item.bestSeller ? 90 : 45,
        images: {
          create: [
            { url: item.image, alt: item.name, position: 0 },
            { url: productImages[(products.indexOf(item) + 1) % productImages.length], alt: `${item.name} detail`, position: 1 }
          ]
        },
        variants: {
          create: ["S", "M", "L"].flatMap((size) =>
            ["Noir", "Beige"].map((color) => ({
              size,
              color,
              sku: `${item.slug}-${size}-${color}`.toUpperCase().replaceAll(" ", "-"),
              stock: size === "L" ? 4 : 12
            }))
          )
        }
      }
    });
  }

  await prisma.storeSettings.upsert({
    where: { id: "default" },
    update: {
      storeName: "Ash District",
      contactEmail: "contact@ashdistrict.com",
      instagram: "https://instagram.com/ashdistrict",
      tiktok: "https://tiktok.com/@ashdistrict",
      facebook: "https://facebook.com/ashdistrict",
      heroTitle: "Ash District"
    },
    create: {
      id: "default",
      storeName: "Ash District",
      contactEmail: "contact@ashdistrict.com",
      whatsapp: "+212600000000",
      instagram: "https://instagram.com/ashdistrict",
      tiktok: "https://tiktok.com/@ashdistrict",
      facebook: "https://facebook.com/ashdistrict",
      currency: "MAD",
      shippingFee: 30,
      freeShippingFrom: 700,
      deliveredCities: ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fes"],
      onlinePaymentEnabled: false,
      heroTitle: "Ash District",
      heroSubtitle: "Le vestiaire urbain chic: pieces premium, prix accessibles, livraison rapide.",
      heroImageUrl: productImages[3]
    }
  });

  await Promise.all(
    [
      ["collections", "Collections a la une", "Des silhouettes pretes pour la ville.", 1],
      ["new", "Nouveautes", "Les dernieres pieces ajoutees.", 2],
      ["best", "Meilleures ventes", "Les favoris des clients.", 3]
    ].map(([key, title, subtitle, position]) =>
      prisma.homepageSection.upsert({
        where: { key: String(key) },
        update: {},
        create: { key: String(key), title: String(title), subtitle: String(subtitle), position: Number(position) }
      })
    )
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
