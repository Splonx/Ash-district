import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Ruler } from "lucide-react";
import { AddToCart } from "@/components/add-to-cart";
import { ProductGrid } from "@/components/product-grid";
import { money } from "@/lib/format";
import { getProductBySlug, getRelatedProducts, getStoreSettings } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };
  const image = product.images[0]?.url;
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: image ? [image] : undefined
    }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [settings, product] = await Promise.all([getStoreSettings(), getProductBySlug(slug)]);
  if (!product) notFound();
  const related = await getRelatedProducts(product);
  const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => image.url),
    description: product.shortDescription,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: settings.currency,
      availability: stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };

  return (
    <div className="container py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {product.images.map((image) => (
            <div key={image.id} className="plan-panel relative aspect-[4/5] overflow-hidden bg-mist">
              <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="label">{product.category.name}</p>
          <h1 className="mt-2 font-display text-5xl font-semibold">{product.name}</h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-2xl font-semibold">{money(product.price, settings.currency)}</span>
            {product.compareAtPrice && <span className="text-lg text-taupe line-through">{money(product.compareAtPrice, settings.currency)}</span>}
          </div>
          <p className="mt-5 leading-7 text-taupe">{product.longDescription}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="plan-panel p-3 text-sm"><strong className="block">Etat</strong><span className="text-taupe">Controle atelier</span></div>
            <div className="plan-panel p-3 text-sm"><strong className="block">Stock</strong><span className="text-taupe">{stock > 0 ? `${stock} piece${stock > 1 ? "s" : ""}` : "Rupture"}</span></div>
            <div className="plan-panel p-3 text-sm"><strong className="block">Cycle</strong><span className="text-taupe">Seconde main</span></div>
          </div>
          <div className="mt-6">
            <AddToCart product={product} />
          </div>
          <details className="plan-panel mt-5 p-4">
            <summary className="flex cursor-pointer items-center gap-2 font-semibold">
              <Ruler size={18} /> Mesures & tailles
            </summary>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center text-sm">
              {["XS", "S", "M", "L"].map((size, index) => (
                <div key={size} className="bg-mist p-3">
                  <strong>{size}</strong>
                  <div className="mt-1 text-taupe">{84 + index * 6}-{90 + index * 6} cm</div>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
      <section className="mt-20">
        <div className="mb-8">
          <p className="label">Meme rayon</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Pieces proches</h2>
        </div>
        <ProductGrid products={related} currency={settings.currency} />
      </section>
    </div>
  );
}
