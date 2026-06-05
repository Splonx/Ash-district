import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const productImages = [
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1200&q=80"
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
      ["Archives", "archives"],
      ["Denim reutilise", "denim-reutilise"],
      ["Vestes recuperees", "vestes-recuperees"],
      ["Accessoires trouves", "accessoires-trouves"],
      ["Upcycle", "upcycle"]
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
      ["Found Objects", "found-objects", productImages[1]],
      ["Rebuilt Denim", "rebuilt-denim", productImages[2]],
      ["Night Market", "night-market", productImages[4]]
    ].map(([name, slug, imageUrl]) =>
      prisma.collection.upsert({
        where: { slug },
        update: {},
        create: { name, slug, imageUrl, description: "Pieces reutilisees, controlees et selectionnees pour leur caractere." }
      })
    )
  );

  const products = [
    {
      name: "Blouson Worker Repris",
      slug: "blouson-worker-repris",
      price: 549,
      compareAtPrice: 699,
      category: categories[2],
      collection: collections[0],
      image: productImages[4],
      featured: true,
      isNew: true,
      bestSeller: true
    },
    {
      name: "Chemise Popeline Archive",
      slug: "chemise-popeline-archive",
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
      name: "Jean Droit Delave 90s",
      slug: "jean-droit-delave-90s",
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
      name: "Sac Toile Recompose",
      slug: "sac-toile-recompose",
      price: 289,
      compareAtPrice: 359,
      category: categories[3],
      collection: collections[1],
      image: productImages[3],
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
        shortDescription: "Piece reutilisee, controlee et selectionnee pour son caractere.",
        longDescription:
          "Vetement de seconde main inspecte, nettoye et photographie avec transparence. Les marques du temps font partie de la piece: elles donnent de la texture, evitent le gaspillage et rendent chaque exemplaire moins interchangeable.",
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        categoryId: item.category.id,
        collectionId: item.collection.id,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Graphite", "Bleu delave", "Toile brute"],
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
            ["Graphite", "Bleu delave"].map((color) => ({
              size,
              color,
              sku: `${item.slug}-${size}-${color}`.toUpperCase().replaceAll(" ", "-"),
              stock: size === "L" ? 1 : 2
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
      heroTitle: "Ash District",
      heroSubtitle: "Pieces reutilisees, archives streetwear et trouvailles soigneusement inspectees. Chaque vetement a deja une histoire, maintenant il attend la votre.",
      heroImageUrl: productImages[0]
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
      heroSubtitle: "Pieces reutilisees, archives streetwear et trouvailles soigneusement inspectees. Chaque vetement a deja une histoire, maintenant il attend la votre.",
      heroImageUrl: productImages[0]
    }
  });

  await Promise.all(
    [
      ["collections", "Plans de selection", "Des lots curates comme des fragments de ville.", 1],
      ["new", "Pieces fraichement trouvees", "Nouveaux arrivages, quantites tres limitees.", 2],
      ["best", "Objets les plus convoites", "Les pieces qui partent vite.", 3]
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
