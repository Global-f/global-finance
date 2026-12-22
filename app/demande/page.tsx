import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import DemandeForm from "@/components/DemandeForm";

export const metadata: Metadata = {
  title: "Faire une demande",
  description:
    "Soumettez une demande d'information ou d'accompagnement à GLOBAL FINANCE.",
};

export default function DemandePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <span className="text-xs uppercase tracking-[0.3em] text-or">Formulaire</span>
        <h1 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
          Faire une demande
        </h1>
        <p className="mt-4 text-white/70">
          Remplissez le formulaire ci-dessous. Tous les champs marqués d&apos;un
          astérisque (<span className="text-or">*</span>) sont obligatoires.
          Nous vous répondrons dans un délai de 24 à 48 heures ouvrées.
        </p>

        <div className="mt-10">
          <DemandeForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
