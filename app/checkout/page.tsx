import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { getStoreSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Checkout"
};

export default async function CheckoutPage() {
  const settings = await getStoreSettings();
  return <CheckoutForm settings={settings} />;
}
