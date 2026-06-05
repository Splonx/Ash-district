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
  heroSubtitle: "Mode urbaine chic, pieces premium et prix accessibles pour s'habiller vite et bien.",
  heroImageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80"
};

export const sampleCategories: CategoryView[] = [
  { id: "cat-homme", name: "Homme", slug: "homme", active: true },
  { id: "cat-femme", name: "Femme", slug: "femme", active: true },
  { id: "cat-enfant", name: "Enfant", slug: "enfant", active: true },
  { id: "cat-accessoires", name: "Accessoires", slug: "accessoires", active: true },
  { id: "cat-promotions", name: "Promotions", slug: "promotions", active: true }
];

export const sampleCollections: CollectionView[] = [
  {
    id: "col-urban",
    name: "Urban Essentials",
    slug: "urban-essentials",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "col-weekend",
    name: "Weekend Chic",
    slug: "weekend-chic",
    imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "col-tailoring",
    name: "Soft Tailoring",
    slug: "soft-tailoring",
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80"
  }
];

const descriptions = {
  short: "Coupe moderne, matiere agreable et details soignes.",
  long: "Une piece facile a porter au quotidien, pensee pour composer un look urbain chic sans effort. Les finitions restent propres, les volumes sont actuels et la silhouette garde ce rendu premium attendu d'une boutique mode moderne."
};

export const sampleProducts: ProductCard[] = [
  {
    id: "prod-veste",
    name: "Veste Oversize Noir",
    slug: "veste-oversize-noir",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 549,
    compareAtPrice: 699,
    category: sampleCategories[1],
    collection: sampleCollections[0],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Noir", "Beige"],
    active: true,
    featured: true,
    isNew: true,
    bestSeller: true,
    popularity: 94,
    images: [
      { id: "img-1", url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80", alt: "Veste Oversize Noir", position: 0 },
      { id: "img-2", url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80", alt: "Veste portee", position: 1 }
    ],
    variants: [
      { id: "var-1", size: "S", color: "Noir", sku: "VESTE-S-NOIR", stock: 12 },
      { id: "var-2", size: "M", color: "Noir", sku: "VESTE-M-NOIR", stock: 8 },
      { id: "var-3", size: "L", color: "Beige", sku: "VESTE-L-BEIGE", stock: 4 }
    ]
  },
  {
    id: "prod-chemise",
    name: "Chemise Creme Premium",
    slug: "chemise-creme-premium",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 329,
    category: sampleCategories[0],
    collection: sampleCollections[2],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Creme", "Noir"],
    active: true,
    featured: true,
    isNew: false,
    bestSeller: true,
    popularity: 86,
    images: [{ id: "img-3", url: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80", alt: "Chemise Creme Premium", position: 0 }],
    variants: [{ id: "var-4", size: "M", color: "Creme", sku: "CHEMISE-M-CREME", stock: 10 }]
  },
  {
    id: "prod-robe",
    name: "Robe Midi Satin",
    slug: "robe-midi-satin",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 459,
    category: sampleCategories[1],
    collection: sampleCollections[1],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Noir", "Champagne"],
    active: true,
    featured: true,
    isNew: true,
    bestSeller: false,
    popularity: 73,
    images: [{ id: "img-4", url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80", alt: "Robe Midi Satin", position: 0 }],
    variants: [{ id: "var-5", size: "S", color: "Champagne", sku: "ROBE-S-CHAMPAGNE", stock: 7 }]
  },
  {
    id: "prod-sac",
    name: "Sac Minimal Beige",
    slug: "sac-minimal-beige",
    shortDescription: descriptions.short,
    longDescription: descriptions.long,
    price: 289,
    compareAtPrice: 359,
    category: sampleCategories[3],
    collection: sampleCollections[1],
    sizes: ["Unique"],
    colors: ["Beige", "Noir"],
    active: true,
    featured: false,
    isNew: true,
    bestSeller: true,
    popularity: 91,
    images: [{ id: "img-5", url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80", alt: "Sac Minimal Beige", position: 0 }],
    variants: [{ id: "var-6", size: "Unique", color: "Beige", sku: "SAC-UNIQUE-BEIGE", stock: 18 }]
  }
];
