"use client";

import { useMemo, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import type { CartLine, ProductCard } from "@/lib/types";

export function AddToCart({ product }: { product: ProductCard }) {
  const [size, setSize] = useState(product.sizes[0] || "");
  const [color, setColor] = useState(product.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = useMemo(
    () => product.variants.find((item) => item.size === size && item.color === color) || product.variants[0],
    [product.variants, size, color]
  );

  function add() {
    const line: CartLine = {
      productId: product.id,
      variantId: variant?.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url || "",
      price: product.price,
      size,
      color,
      quantity
    };
    const cart = JSON.parse(localStorage.getItem("ashdistrict_cart") || "[]") as CartLine[];
    const existing = cart.find((item) => item.productId === line.productId && item.size === line.size && item.color === line.color);
    const next = existing
      ? cart.map((item) => (item === existing ? { ...item, quantity: item.quantity + quantity } : item))
      : [...cart, line];
    localStorage.setItem("ashdistrict_cart", JSON.stringify(next));
    window.dispatchEvent(new Event("cart:update"));
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="plan-panel p-5">
      <div className="grid gap-4">
        <div>
          <div className="label mb-2">Taille mesuree</div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSize(item)}
                className={`h-10 min-w-10 border px-3 text-sm font-bold ${size === item ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="label mb-2">Couleur</div>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setColor(item)}
                className={`border px-4 py-2 text-sm font-bold ${color === item ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <label>
          <span className="label mb-2 block">Quantite</span>
          <input className="input max-w-28" type="number" min={1} max={variant?.stock || 99} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
        </label>
        <p className="text-sm text-taupe">Disponibilite atelier: {variant?.stock ?? product.variants.reduce((sum, item) => sum + item.stock, 0)}</p>
        <button className="btn-primary w-full" type="button" onClick={add} disabled={!variant || variant.stock <= 0}>
          {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          {added ? "Ajoute au panier" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
}
