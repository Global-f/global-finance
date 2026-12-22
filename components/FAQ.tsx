const faqs = [
  {
    q: "Que fait concrètement GLOBAL FINANCE ?",
    a: "Nous vulgarisons l'information financière et accompagnons la préparation de dossiers. Nous ne proposons aucun placement et ne garantissons aucun rendement.",
  },
  {
    q: "Mes données sont-elles protégées ?",
    a: "Oui. Seules les informations nécessaires au traitement de votre demande sont collectées, hébergées de manière sécurisée et conservées pour une durée limitée.",
  },
  {
    q: "Quels documents ne dois-je jamais transmettre ?",
    a: "Ne communiquez jamais de mot de passe, de code bancaire, de numéro de carte ou de copie de pièce d'identité via le formulaire public.",
  },
  {
    q: "Quel est le délai de réponse ?",
    a: "Nous répondons en moyenne sous 24 à 48 heures ouvrées.",
  },
  {
    q: "Puis-je vous joindre sur WhatsApp ?",
    a: "Oui, via le bouton flottant en bas à droite. Le message pré-rempli ne contient aucune donnée personnelle.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-y border-white/10 bg-nuit-900/40">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-or">FAQ</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-white/10 bg-nuit-900 p-5 open:border-or/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                <span>{item.q}</span>
                <span className="ml-4 text-or transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
