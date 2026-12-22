const temoignages = [
  {
    name: "María G..",
    role: "Entrepreneure — Mexique",
    text: "Un accompagnement clair et sans jargon. J'ai enfin compris comment structurer mon dossier.",
  },
  {
    name: "Marc D.",
    role: "Consultant — Canada",
    text: "L'équipe prend le temps d'expliquer. Rien n'est promis en l'air, tout est documenté.",
  },
  {
    name: "Sophie L.",
    role: " Commerçante — Colombie",
    text: "Un vrai gain de temps pour préparer mes échanges avec ma banque.",
  },
];

export default function Temoignages() {
  return (
    <section id="temoignages" className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-or">Témoignages</span>
        <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
          Ils nous ont fait confiance
        </h2>
        <p className="mt-3 text-sm text-white/50">
✦ Retours d&apos;expérience à titre indicatif.        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {temoignages.map((item) => (
          <figure key={item.name} className="rounded-2xl border border-white/10 bg-nuit-900 p-6">
            <div className="text-4xl leading-none text-or" aria-hidden="true">“</div>
            <blockquote className="mt-2 text-white/80">{item.text}</blockquote>
            <figcaption className="mt-6 border-t border-white/10 pt-4">
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-white/50">{item.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
