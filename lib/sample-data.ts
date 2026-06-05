import type { CategoryView, CollectionView, ProductCard, StoreView } from "./types";

export const sampleStore: StoreView = {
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
  promotionsEnabled: true,
  heroTitle: "Ash District",
  heroSubtitle: "Pieces reutilisees, archives streetwear et trouvailles soigneusement inspectees. Chaque vetement a deja une histoire, maintenant il attend la votre.",
  heroImageUrl: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1600&q=80"
};

export const sampleCategories: CategoryView[] = [
  { id: "cat-archives", name: "Archives", slug: "archives", active: true },
  { id: "cat-denim", name: "Denim reutilise", slug: "denim-reutilise", active: true },
  { id: "cat-outerwear", name: "Vestes recuperees", slug: "vestes-recuperees", active: true },
  { id: "cat-accessoires", name: "Accessoires trouves", slug: "accessoires-trouves", active: true },
  { id: "cat-upcycle", name: "Upcycle", slug: "upcycle", active: true }
];

export const sampleCollections: CollectionView[] = [
  {
    id: "col-found",
    name: "Found Objects",
    slug: "found-objects",
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "col-rebuilt",
    name: "Rebuilt Denim",
    slug: "rebuilt-denim",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "col-night",
    name: "Night Market",
    slug: "night-market",
    imageUrl: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80"
  }
];

const descriptions = {
  short: "Piece reutilisee, controlee et selectionnee pour son caractere.",
  long: "Vetement de seconde main inspecte, nettoye et photographie avec transparence. Les marques du temps font partie de la piece: elles donnent de la texture, evitent le gaspillage et rendent chaque exemplaire moins interchangeable."
};

export const sampleProducts: ProductCard[] = [
  {
    id: "prod-veste",
    name: "Blouson Worker Repris",
    slug: "blouson-worker-repris",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 549,
    compareAtPrice: 699,
    category: sampleCategories[2],
    collection: sampleCollections[0],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Graphite", "Vert use"],
    active: true,
    featured: true,
    isNew: true,
    bestSeller: true,
    popularity: 94,
    images: [
      { id: "img-1", url: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80", alt: "Blouson worker repris", position: 0 },
      { id: "img-2", url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80", alt: "Details blouson reutilise", position: 1 }
    ],
    variants: [
      { id: "var-1", size: "S", color: "Graphite", sku: "WORKER-S-GRAPHITE", stock: 1 },
      { id: "var-2", size: "M", color: "Graphite", sku: "WORKER-M-GRAPHITE", stock: 1 },
      { id: "var-3", size: "L", color: "Vert use", sku: "WORKER-L-VERT", stock: 1 }
    ]
  },
  {
    id: "prod-chemise",
    name: "Chemise Popeline Archive",
    slug: "chemise-popeline-archive",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 329,
    category: sampleCategories[0],
    collection: sampleCollections[2],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanc lave", "Bleu atelier"],
    active: true,
    featured: true,
    isNew: false,
    bestSeller: true,
    popularity: 86,
    images: [{ id: "img-3", url: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80", alt: "Chemise popeline archive", position: 0 }],
    variants: [{ id: "var-4", size: "M", color: "Blanc lave", sku: "CHEMISE-M-BLANC-LAVE", stock: 1 }]
  },
  {
    id: "prod-robe",
    name: "Jean Droit Delave 90s",
    slug: "jean-droit-delave-90s",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 459,
    category: sampleCategories[1],
    collection: sampleCollections[1],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Bleu delave", "Indigo fatigue"],
    active: true,
    featured: true,
    isNew: true,
    bestSeller: false,
    popularity: 73,
    images: [{ id: "img-4", url: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80", alt: "Jean droit delave 90s", position: 0 }],
    variants: [{ id: "var-5", size: "M", color: "Bleu delave", sku: "JEAN-M-BLEU-DELAVE", stock: 1 }]
  },
  {
    id: "prod-sac",
    name: "Sac Toile Recompose",
    slug: "sac-toile-recompose",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 289,
    compareAtPrice: 359,
    category: sampleCategories[3],
    collection: sampleCollections[1],
    sizes: ["Unique"],
    colors: ["Toile brute", "Cuivre"],
    active: true,
    featured: false,
    isNew: true,
    bestSeller: true,
    popularity: 91,
    images: [{ id: "img-5", url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80", alt: "Sac toile recompose", position: 0 }],
    variants: [{ id: "var-6", size: "Unique", color: "Toile brute", sku: "SAC-UNIQUE-TOILE", stock: 2 }]
  }
];
