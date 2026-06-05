import { StaticPage } from "@/components/static-page";

export default function PrivacyPage() {
  return (
    <StaticPage label="Confidentialite" title="Politique de confidentialite">
      <p>Ash District collecte uniquement les informations necessaires au traitement de commande: nom, telephone, email optionnel, adresse et ville.</p>
      <p>Ces donnees servent a confirmer, preparer, expedier et suivre les commandes de pieces reutilisees. Elles ne sont pas revendues.</p>
    </StaticPage>
  );
}
