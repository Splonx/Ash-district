export type ProductCard = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  price: number;
  compareAtPrice?: number | null;
  category: { id: string; name: string; slug: string };
  collection?: { id: string; name: string; slug: string } | null;
  sizes: string[];
  colors: string[];
  active: boolean;
  featured: boolean;
  isNew: boolean;
  bestSeller: boolean;
  popularity: number;
  images: { id: string; url: string; alt: string; position: number }[];
  variants: { id: string; size: string; color: string; sku: string; stock: number }[];
  createdAt?: string;
};

export type CategoryView = { id: string; name: string; slug: string; description?: string | null; active?: boolean };
export type CollectionView = { id: string; name: string; slug: string; imageUrl?: string | null; description?: string | null };

export type StoreView = {
  storeName: string;
  logoUrl?: string | null;
  whatsapp?: string | null;
  contactEmail?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  facebook?: string | null;
  currency: string;
  shippingFee: number;
  freeShippingFrom?: number | null;
  deliveredCities: string[];
  onlinePaymentEnabled: boolean;
  promotionsEnabled: boolean;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl?: string | null;
};

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  variantId?: string;
  quantity: number;
};
