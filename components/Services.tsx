const services = [
  {
    title: "Information financière",
    desc: "Vulgarisation des concepts, des marchés et des produits financiers pour décideurs et particuliers.",
    icon: "M3 12h4l3-9 4 18 3-9h4",
  },
  {
    title: "Accompagnement de dossier",
    desc: "Préparation, structuration et relecture de vos dossiers avant présentation à un partenaire.",
    icon: "M8 3h8l4 4v14H4V7l4-4zM8 12h8M8 16h6",
  },
  {
    title: "Éducation budgétaire",
    desc: "Ateliers et supports pour mieux gérer son budget, épargner et planifier.",
    icon: "M12 2v20M17 7H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7",
  },
  {
    title: "Veille & documentation",
    desc: "Synthèses régulières sur l'actualité économique et les bonnes pratiques.",
    icon: "M4 4h16v16H4zM8 8h8M8 12h8M8 16h5",
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-or">Nos services</span>
        <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
          Ce que nous proposons
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="group rounded-2xl border border-white/10 bg-nuit-900 p-6 transition hover:border-or/50 hover:shadow-xl hover:shadow-or/10"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-or/10 text-or">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={service.icon} />
              </svg>
            </div>
            <h3 className="mt-5 font-serif text-xl">{service.title}</h3>
            <p className="mt-2 text-sm text-white/60">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
