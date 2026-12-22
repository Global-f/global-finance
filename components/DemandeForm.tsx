"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { demandeSchema, type DemandeInput, CATEGORIES } from "@/lib/validators";

const CATEGORY_LABELS: Record<string, string> = {
  information: "Demande d'information",
  accompagnement: "Accompagnement de projet",
  partenariat: "Partenariat",
  autre: "Autre",
};

export default function DemandeForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DemandeInput>({
    resolver: zodResolver(demandeSchema),
    defaultValues: {
      nom: "",
      email: "",
      whatsapp: "",
      pays: "",
      ville: "",
      categorie: "information",
      montant: "",
      description: "",
      consentement: false,
      site_web: "",
    },
  });

  async function onSubmit(data: DemandeInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/demandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({ ok: false }));

      if (!res.ok || !json.ok) {
        setServerError(
          json.message ??
            "Une erreur est survenue lors de l'envoi. Merci de réessayer."
        );
        return;
      }

      setSent(true);
      reset();
    } catch {
      setServerError(
        "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
      );
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-or/40 bg-or/5 p-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-or text-nuit-950">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-6 font-serif text-2xl font-semibold">Demande envoyée</h2>
        <p className="mt-3 text-white/70">
          Merci. Votre demande a bien été enregistrée. Nous vous répondrons
          dans un délai de 24 à 48 heures ouvrées.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-8">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Honeypot anti-bot : champ invisible pour les humains */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="site_web">Site web</label>
        <input
          id="site_web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("site_web")}
        />
      </div>

      <div>
        <label htmlFor="nom" className="label-base">
          Nom complet <span className="text-or">*</span>
        </label>
        <input
          id="nom"
          type="text"
          placeholder="Ex. María González"
          className="input-base"
          autoComplete="name"
          {...register("nom")}
        />
        {errors.nom && <span className="error-text">{errors.nom.message}</span>}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="email" className="label-base">
            Adresse e-mail <span className="text-or">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            className="input-base"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email && <span className="error-text">{errors.email.message}</span>}
        </div>

        <div>
          <label htmlFor="whatsapp" className="label-base">
            Numéro WhatsApp <span className="text-or">*</span>
          </label>
          <input
            id="whatsapp"
            type="tel"
            placeholder="+1 555 000 0000"
            className="input-base"
            autoComplete="tel"
            {...register("whatsapp")}
          />
          {errors.whatsapp && <span className="error-text">{errors.whatsapp.message}</span>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="pays" className="label-base">
            Pays de résidence <span className="text-or">*</span>
          </label>
          <input
            id="pays"
            type="text"
            placeholder="Ex. États-Unis, Canada, Mexique"
            className="input-base"
            autoComplete="country-name"
            {...register("pays")}
          />
          {errors.pays && <span className="error-text">{errors.pays.message}</span>}
        </div>

        <div>
          <label htmlFor="ville" className="label-base">
            Ville <span className="text-or">*</span>
          </label>
          <input
            id="ville"
            type="text"
            placeholder="Ex. New York, Montréal, São Paulo"
            className="input-base"
            autoComplete="address-level2"
            {...register("ville")}
          />
          {errors.ville && <span className="error-text">{errors.ville.message}</span>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="categorie" className="label-base">
            Catégorie de demande <span className="text-or">*</span>
          </label>
          <select id="categorie" className="input-base" {...register("categorie")}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-nuit-900">
                {CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
          {errors.categorie && <span className="error-text">{errors.categorie.message}</span>}
        </div>

        <div>
          <label htmlFor="montant" className="label-base">
            Montant approximatif recherché
          </label>
          <input
            id="montant"
            type="text"
            placeholder="Ex. 5 000 USD (facultatif)"
            className="input-base"
            {...register("montant")}
          />
          {errors.montant && <span className="error-text">{errors.montant.message}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="label-base">
          Description du projet <span className="text-or">*</span>
        </label>
        <textarea
          id="description"
          rows={5}
          placeholder="Décrivez votre projet en quelques phrases (20 caractères minimum)."
          className="input-base resize-y"
          {...register("description")}
        />
        {errors.description && <span className="error-text">{errors.description.message}</span>}
      </div>

      <div className="rounded-lg border border-white/10 bg-nuit-900/40 p-4">
        <label className="flex items-start gap-3 text-sm text-white/80">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-white/30 bg-nuit-900 accent-or"
            {...register("consentement")}
          />
          <span>
            J&apos;accepte que mes informations soient utilisées pour traiter
            ma demande, conformément à la{" "}
            <Link href="/confidentialite" className="text-or underline hover:text-or-400">
              politique de confidentialité
            </Link>
            . <span className="text-or">*</span>
          </span>
        </label>
        {errors.consentement && (
          <span className="error-text">{errors.consentement.message}</span>
        )}
      </div>

      <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200/90">
        ⚠️ Ne communiquez jamais de mot de passe, de code bancaire, de numéro
        de carte ou de copie de pièce d&apos;identité via ce formulaire.
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/50 bg-red-500/15 p-4 text-sm text-red-200"
        >
          {serverError}
        </div>
      )}

      <div>
        <button type="submit" disabled={isSubmitting} className="btn-or w-full md:w-auto">
          {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
        </button>
      </div>
    </form>
  );
}
