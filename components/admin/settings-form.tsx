import { updateSettings } from "@/lib/actions";
import type { StoreView } from "@/lib/types";

export function SettingsForm({ settings, contentOnly = false }: { settings: StoreView; contentOnly?: boolean }) {
  return (
    <form action={updateSettings} className="grid gap-5 rounded-md bg-white p-5 shadow-soft">
      <div>
        <h2 className="font-display text-3xl font-semibold">{contentOnly ? "Contenu accueil" : "Parametres boutique"}</h2>
        <p className="mt-1 text-sm text-taupe">Les modifications sont appliquees au site apres validation.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {!contentOnly && (
          <>
            <label><span className="label mb-2 block">Nom boutique</span><input className="input" name="storeName" defaultValue={settings.storeName} /></label>
            <label><span className="label mb-2 block">Logo URL</span><input className="input" name="logoUrl" defaultValue={settings.logoUrl || ""} /></label>
            <label><span className="label mb-2 block">WhatsApp</span><input className="input" name="whatsapp" defaultValue={settings.whatsapp || ""} /></label>
            <label><span className="label mb-2 block">Email contact</span><input className="input" name="contactEmail" defaultValue={settings.contactEmail || ""} /></label>
            <label><span className="label mb-2 block">Instagram</span><input className="input" name="instagram" defaultValue={settings.instagram || ""} /></label>
            <label><span className="label mb-2 block">TikTok</span><input className="input" name="tiktok" defaultValue={settings.tiktok || ""} /></label>
            <label><span className="label mb-2 block">Facebook</span><input className="input" name="facebook" defaultValue={settings.facebook || ""} /></label>
            <label><span className="label mb-2 block">Devise</span><input className="input" name="currency" defaultValue={settings.currency} /></label>
            <label><span className="label mb-2 block">Frais livraison</span><input className="input" name="shippingFee" type="number" defaultValue={settings.shippingFee} /></label>
            <label><span className="label mb-2 block">Livraison gratuite a partir de</span><input className="input" name="freeShippingFrom" type="number" defaultValue={settings.freeShippingFrom || ""} /></label>
            <label className="md:col-span-2"><span className="label mb-2 block">Villes livrees</span><textarea className="input min-h-24" name="deliveredCities" defaultValue={settings.deliveredCities.join("\n")} /></label>
          </>
        )}
        <label><span className="label mb-2 block">Titre hero</span><input className="input" name="heroTitle" defaultValue={settings.heroTitle} /></label>
        <label><span className="label mb-2 block">Image hero</span><input className="input" name="heroImageUrl" defaultValue={settings.heroImageUrl || ""} /></label>
        <label className="md:col-span-2"><span className="label mb-2 block">Texte hero</span><textarea className="input min-h-24" name="heroSubtitle" defaultValue={settings.heroSubtitle} /></label>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2"><input type="checkbox" name="onlinePaymentEnabled" defaultChecked={settings.onlinePaymentEnabled} /> Paiement en ligne actif</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" name="promotionsEnabled" defaultChecked={settings.promotionsEnabled} /> Promotions actives</label>
      </div>
      {contentOnly && (
        <div className="hidden">
          <input name="storeName" defaultValue={settings.storeName} />
          <input name="logoUrl" defaultValue={settings.logoUrl || ""} />
          <input name="whatsapp" defaultValue={settings.whatsapp || ""} />
          <input name="contactEmail" defaultValue={settings.contactEmail || ""} />
          <input name="instagram" defaultValue={settings.instagram || ""} />
          <input name="tiktok" defaultValue={settings.tiktok || ""} />
          <input name="facebook" defaultValue={settings.facebook || ""} />
          <input name="currency" defaultValue={settings.currency} />
          <input name="shippingFee" defaultValue={settings.shippingFee} />
          <input name="freeShippingFrom" defaultValue={settings.freeShippingFrom || ""} />
          <textarea name="deliveredCities" defaultValue={settings.deliveredCities.join("\n")} />
        </div>
      )}
      <button className="btn-primary w-fit">Enregistrer</button>
    </form>
  );
}
