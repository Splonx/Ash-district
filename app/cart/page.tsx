import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { getStoreSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Panier"
};

export default async function CartPage() {
  const settings = await getStoreSettings();
  return <CartView currency={settings.currency} shippingFee={settings.shippingFee} freeShippingFrom={settings.freeShippingFrom} />;
}
