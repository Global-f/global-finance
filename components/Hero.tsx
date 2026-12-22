import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-or/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-or/30 bg-or/5 px-4 py-1.5 text-xs uppercase tracking-widest text-or">
            <span className="h-1.5 w-1.5 rounded-full bg-or" aria-hidden="true" />
            Site de démonstration
          </span>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            Construire aujourd&apos;hui les{" "}
            <span className="gradient-gold">opportunités financières</span>{" "}
            de demain
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-white/70">
            GLOBAL FINANCE accompagne particuliers et entrepreneurs dans la
            compréhension et la structuration de leurs projets financiers, avec
            rigueur, pédagogie et transparence.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/demande" className="btn-or">
              Déposer une demande
            </Link>
            <a href="#services" className="btn-ghost">
              Découvrir nos services
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { k: "12+", v: "Années d'expertise cumulée" },
              { k: "40", v: "Pays représentés" },
              { k: "24h", v: "Délai de réponse moyen" },
              { k: "100%", v: "Confidentialité des échanges" },
            ].map((stat) => (
              <div key={stat.k} className="border-l border-or/40 pl-4">
                <div className="font-serif text-3xl text-or">{stat.k}</div>
                <div className="mt-1 text-sm text-white/60">{stat.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
