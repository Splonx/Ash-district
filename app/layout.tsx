import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getCategories, getStoreSettings } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Ash District - Vetements reutilises et pieces archive",
    template: "%s | Ash District"
  },
  description: "Boutique de vetements reutilises, pieces archive, denim seconde main et trouvailles upcyclees.",
  openGraph: {
    title: "Ash District",
    description: "Vetements reutilises, archives streetwear et pieces uniques remises en circulation.",
    siteName: "Ash District",
    type: "website"
  }
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [settings, categories] = await Promise.all([getStoreSettings(), getCategories()]);

  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        <Header settings={settings} categories={categories} />
        <main>{children}</main>
        <Footer settings={settings} categories={categories} />
      </body>
    </html>
  );
}
