import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de GLOBAL FINANCE — traitement des données personnelles.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <span className="text-xs uppercase tracking-[0.3em] text-or">Légal</span>
        <h1 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
          Politique de confidentialité
        </h1>
        <p className="mt-3 text-sm text-white/50">
          Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
        </p>

        <div className="mt-10 space-y-8 text-white/80">
          <section>
            <h2 className="font-serif text-2xl text-or">1. Nature du site</h2>
                    <p className="mt-3">
          GLOBAL FINANCE est une structure d&apos;information et d&apos;accompagnement
          financier à vocation internationale. Nous accompagnons nos clients dans
          la compréhension des mécanismes financiers et la préparation de leurs
          dossiers, dans le strict respect de la confidentialité et de la
          protection de leurs données personnelles.
        </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">2. Données collectées via le formulaire</h2>
            <p className="mt-3">
              Lorsque vous soumettez une demande via notre formulaire, les
              informations suivantes sont collectées :
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-white/70">
              <li>Nom complet</li>
              <li>Adresse e-mail</li>
              <li>Numéro WhatsApp</li>
              <li>Pays de résidence</li>
              <li>Ville</li>
              <li>Catégorie de demande</li>
              <li>Montant approximatif recherché (facultatif)</li>
              <li>Description du projet</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">3. Finalité du traitement</h2>
            <p className="mt-3">
              Ces données sont utilisées uniquement pour répondre à votre
              demande d&apos;information ou d&apos;accompagnement. Elles ne
              sont ni revendues, ni transmises à des tiers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">4. Durée de conservation</h2>
            <p className="mt-3">
              Les demandes sont conservées pendant une durée maximale de 12
              mois à compter de leur réception, sauf demande d&apos;effacement
              de votre part.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">5. Vos droits</h2>
            <p className="mt-3">
              Vous disposez d&apos;un droit d&apos;accès, de rectification et
              d&apos;effacement de vos données. Pour exercer ces droits,
              contactez-nous par e-mail à l&apos;adresse indiquée en pied de
              page.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">6. Ce que vous ne devez JAMAIS transmettre</h2>
            <div className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm">
              <p className="font-semibold text-red-300">
                Ne communiquez jamais via le formulaire public :
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-red-200/90">
                <li>Mot de passe</li>
                <li>Code bancaire ou code PIN</li>
                <li>Numéro de carte bancaire</li>
                <li>Copie de pièce d&apos;identité</li>
                <li>Relevé bancaire complet</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-or">7. Contact</h2>
            <p className="mt-3">
              Pour toute question relative à vos données personnelles, écrivez
              à l&apos;adresse indiquée dans le pied de page.
            </p>
          </section>
        </div>

        <div className="mt-12">
          <Link href="/" className="btn-ghost">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
