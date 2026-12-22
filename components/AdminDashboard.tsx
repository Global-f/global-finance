"use client";

import { useMemo, useState } from "react";
import { STATUTS, type Statut } from "@/lib/validators";

export interface Demande {
  id: string;
  created_at: string;
  nom: string;
  email: string;
  whatsapp: string;
  pays: string;
  ville: string;
  categorie: string;
  montant: string | null;
  description: string;
  statut: Statut;
}

const STATUT_LABELS: Record<Statut, string> = {
  nouveau: "Nouveau",
  en_cours: "En cours",
  traite: "Traité",
  archive: "Archivé",
};

const STATUT_COLORS: Record<Statut, string> = {
  nouveau: "bg-blue-500/20 text-blue-200 border-blue-500/40",
  en_cours: "bg-yellow-500/20 text-yellow-200 border-yellow-500/40",
  traite: "bg-green-500/20 text-green-200 border-green-500/40",
  archive: "bg-gray-500/20 text-gray-300 border-gray-500/40",
};

interface Props {
  initialDemandes: Demande[];
}

export default function AdminDashboard({ initialDemandes }: Props) {
  const [demandes, setDemandes] = useState<Demande[]>(initialDemandes);
  const [filterStatut, setFilterStatut] = useState<Statut | "">("");
  const [filterCategorie, setFilterCategorie] = useState("");
  const [filterPays, setFilterPays] = useState("");
  const [selected, setSelected] = useState<Demande | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(demandes.map((d) => d.categorie))).sort(),
    [demandes]
  );

  const pays = useMemo(
    () => Array.from(new Set(demandes.map((d) => d.pays))).sort(),
    [demandes]
  );

  const filtered = useMemo(() => {
    return demandes.filter((d) => {
      if (filterStatut && d.statut !== filterStatut) return false;
      if (filterCategorie && d.categorie !== filterCategorie) return false;
      if (filterPays && d.pays !== filterPays) return false;
      return true;
    });
  }, [demandes, filterStatut, filterCategorie, filterPays]);

  async function updateStatut(id: string, newStatut: Statut) {
    setUpdating(id);
    try {
      const res = await fetch("/api/admin/statut", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, statut: newStatut }),
      });
      if (!res.ok) {
        alert("Erreur lors de la mise à jour du statut.");
        return;
      }
      setDemandes((prev) =>
        prev.map((d) => (d.id === id ? { ...d, statut: newStatut } : d))
      );
      if (selected?.id === id) {
        setSelected({ ...selected, statut: newStatut });
      }
    } catch {
      alert("Impossible de joindre le serveur.");
    } finally {
      setUpdating(null);
    }
  }

  function exportCSV() {
    const headers = [
      "Date", "Nom", "Email", "WhatsApp", "Pays", "Ville",
      "Catégorie", "Montant", "Statut", "Description",
    ];
    const rows = filtered.map((d) => [
      new Date(d.created_at).toLocaleString("fr-FR"),
      d.nom,
      d.email,
      d.whatsapp,
      d.pays,
      d.ville,
      d.categorie,
      d.montant ?? "",
      STATUT_LABELS[d.statut],
      d.description.replace(/\n/g, " "),
    ]);

    const escape = (v: string) => `"${String(v).replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escape).join(";"),
      ...rows.map((r) => r.map(escape).join(";")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `global-finance-demandes-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-or">Statut</label>
          <select
            value={filterStatut}
            onChange={(e) => setFilterStatut(e.target.value as Statut | "")}
            className="input-base text-sm"
          >
            <option value="">Tous</option>
            {STATUTS.map((s) => (
              <option key={s} value={s} className="bg-nuit-900">{STATUT_LABELS[s]}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-or">Catégorie</label>
          <select
            value={filterCategorie}
            onChange={(e) => setFilterCategorie(e.target.value)}
            className="input-base text-sm"
          >
            <option value="">Toutes</option>
            {categories.map((c) => (
              <option key={c} value={c} className="bg-nuit-900">{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-or">Pays</label>
          <select
            value={filterPays}
            onChange={(e) => setFilterPays(e.target.value)}
            className="input-base text-sm"
          >
            <option value="">Tous</option>
            {pays.map((p) => (
              <option key={p} value={p} className="bg-nuit-900">{p}</option>
            ))}
          </select>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-white/60">
            {filtered.length} demande{filtered.length > 1 ? "s" : ""}
          </span>
          <button
            type="button"
            onClick={exportCSV}
            disabled={filtered.length === 0}
            className="btn-ghost text-sm disabled:opacity-40"
          >
            Exporter CSV
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-nuit-900/40 p-12 text-center text-white/60">
          Aucune demande ne correspond aux filtres.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-nuit-900 text-left text-xs uppercase tracking-widest text-or">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Nom</th>
                <th className="px-4 py-3">E-mail</th>
                <th className="px-4 py-3">Localisation</th>
                <th className="px-4 py-3">Catégorie</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-t border-white/10 transition hover:bg-nuit-900/60">
                  <td className="whitespace-nowrap px-4 py-3 text-white/70">
                    {new Date(d.created_at).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-4 py-3 font-medium">{d.nom}</td>
                  <td className="px-4 py-3 text-white/70">{d.email}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-white/70">
                    {d.ville}, {d.pays}
                  </td>
                  <td className="px-4 py-3 text-white/70">{d.categorie}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-xs ${STATUT_COLORS[d.statut]}`}>
                      {STATUT_LABELS[d.statut]}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(d)}
                      className="text-or underline hover:text-or-400"
                    >
                      Voir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-nuit-950 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold">{selected.nom}</h2>
                <p className="text-sm text-white/60">
                  {new Date(selected.created_at).toLocaleString("fr-FR")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-white/60 hover:text-white"
                aria-label="Fermer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-widest text-or">E-mail</dt>
                <dd className="mt-1 break-all">{selected.email}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-or">WhatsApp</dt>
                <dd className="mt-1">{selected.whatsapp}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-or">Localisation</dt>
                <dd className="mt-1">{selected.ville}, {selected.pays}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-or">Catégorie</dt>
                <dd className="mt-1">{selected.categorie}</dd>
              </div>
              {selected.montant && (
                <div>
                  <dt className="text-xs uppercase tracking-widest text-or">Montant</dt>
                  <dd className="mt-1">{selected.montant}</dd>
                </div>
              )}
            </dl>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-or">Description</div>
              <p className="mt-2 whitespace-pre-wrap text-white/80">{selected.description}</p>
            </div>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-or">Modifier le statut</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {STATUTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={updating === selected.id || s === selected.statut}
                    onClick={() => updateStatut(selected.id, s)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition disabled:opacity-40 ${
                      s === selected.statut
                        ? STATUT_COLORS[s]
                        : "border-white/15 text-white/70 hover:border-or/40 hover:text-or"
                    }`}
                  >
                    {STATUT_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
