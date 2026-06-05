import { Mail, MessageCircle } from "lucide-react";
import { StaticPage } from "@/components/static-page";
import { getStoreSettings } from "@/lib/data";

export default async function ContactPage() {
  const settings = await getStoreSettings();
  return (
    <StaticPage label="Contact" title="Parlons de votre commande">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-md bg-white p-5 shadow-soft">
          <Mail className="text-sand" />
          <h2 className="mt-4 font-semibold text-ink">Email</h2>
          <p>{settings.contactEmail || "contact@ashdistrict.com"}</p>
        </div>
        <div className="rounded-md bg-white p-5 shadow-soft">
          <MessageCircle className="text-sand" />
          <h2 className="mt-4 font-semibold text-ink">WhatsApp</h2>
          <p>{settings.whatsapp || "+212600000000"}</p>
        </div>
      </div>
    </StaticPage>
  );
}
