interface Programme {
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
}

const programmes: Programme[] = [
  {
    name: "Découverte",
    price: "Gratuit",
    features: [
      "Entretien d'écoute de 30 min",
      "Orientation documentaire",
      "Réponse sous 48 h",
    ],
  },
  {
    name: "Accompagnement",
    price: "Sur devis",
    features: [
      "Analyse du projet",
      "Préparation du dossier",
      "Suivi mensuel",
      "Support dédié",
    ],
    featured: true,
  },
  {
    name: "Partenariat",
    price: "Sur mesure",
    features: [
      "Coordination avec partenaires",
      "Reporting régulier",
      "Accès aux ressources premium",
    ],
  },
];

export default function Programmes() {
  return (
    <section id="programmes" className="border-y border-white/10 bg-nuit-900/40">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-or">Programmes</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
            Des parcours adaptés à chaque étape
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {programmes.map((programme) => (
            <div
              key={programme.name}
              className={`rounded-2xl border p-8 ${
                programme.featured ? "border-or bg-or/5" : "border-white/10 bg-nuit-900"
              }`}
            >
              {programme.featured && (
                <div className="mb-4 inline-block rounded-full bg-or px-3 py-1 text-xs font-semibold text-nuit-950">
                  Le plus choisi
                </div>
              )}

              <h3 className="font-serif text-2xl">{programme.name}</h3>
              <div className="mt-2 text-or">{programme.price}</div>

              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {programme.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A227"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
