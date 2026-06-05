import { StaticPage } from "@/components/static-page";
import { getStoreSettings } from "@/lib/data";
import { money } from "@/lib/format";

export default async function ShippingReturnsPage() {
  const settings = await getStoreSettings();
  return (
    <StaticPage label="Livraison & retours" title="Livraison claire, retours simples">
      <p>Les frais de livraison sont configures a {money(settings.shippingFee, settings.currency)}. La livraison devient gratuite a partir de {settings.freeShippingFrom ? money(settings.freeShippingFrom, settings.currency) : "un montant configure en admin"}.</p>
      <p>Villes livrees: {settings.deliveredCities.join(", ") || "a definir depuis l'administration"}.</p>
      <p>Pour toute demande de retour, contactez-nous avec votre numero de commande dans les 7 jours suivant la reception. Les pieces doivent revenir dans leur etat de reception.</p>
    </StaticPage>
  );
}
