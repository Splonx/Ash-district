import { Mail, MessageCircle } from "lucide-react";
import { StaticPage } from "@/components/static-page";
import { getStoreSettings } from "@/lib/data";

export default async function ContactPage() {
  const settings = await getStoreSettings();
  return (
    <StaticPage label="Atelier" title="Une question sur une piece ?">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="plan-panel p-5">
          <Mail className="text-oxide" />
          <h2 className="mt-4 font-semibold text-ink">Email</h2>
          <p>{settings.contactEmail || "contact@ashdistrict.com"}</p>
        </div>
        <div className="plan-panel p-5">
          <MessageCircle className="text-oxide" />
          <h2 className="mt-4 font-semibold text-ink">WhatsApp</h2>
          <p>{settings.whatsapp || "+212600000000"}</p>
        </div>
      </div>
    </StaticPage>
  );
}
