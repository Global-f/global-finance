export default function Presentation() {
  const valeurs = ["Écoute", "Clarté", "Confidentialité", "Engagement"];

  return (
    <section id="presentation" className="border-y border-white/10 bg-nuit-900/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-or">Qui sommes-nous</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
            Une approche humaine de la finance
          </h2>

          <p className="mt-6 text-white/70">
            GLOBAL FINANCE est une structure d&apos;information et
            d&apos;accompagnement financier. Nous aidons nos clients à mieux
            comprendre les mécanismes financiers, à préparer leurs dossiers et
            à dialoguer sereinement avec leurs partenaires.
          </p>

          <p className="mt-4 text-white/70">
            Notre démarche repose sur trois piliers : la{" "}
            <strong className="text-or">pédagogie</strong>, la{" "}
            <strong className="text-or">rigueur</strong> et la{" "}
            <strong className="text-or">transparence</strong>.
          </p>

          <p className="mt-6 rounded-lg border border-or/30 bg-or/5 p-4 text-sm text-white/70">
            ✦ GLOBAL FINANCE — Informations claires et transparentes pour vous accompagner dans vos décisions financières, en Amérique et à l&apos;international.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {valeurs.map((valeur) => (
            <div key={valeur} className="rounded-2xl border border-white/10 bg-nuit-900 p-6">
              <div className="font-serif text-xl text-or">{valeur}</div>
              <div className="mt-2 text-sm text-white/60">
                Une valeur qui guide chacun de nos échanges.
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
