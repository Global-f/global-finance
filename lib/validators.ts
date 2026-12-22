import { z } from "zod";

/** Catégories autorisées pour une demande (synchronisées avec le CHECK SQL). */
export const CATEGORIES = [
  "information",
  "accompagnement",
  "partenariat",
  "autre",
] as const;

export type Categorie = (typeof CATEGORIES)[number];

/** Statuts autorisés pour une demande. */
export const STATUTS = ["nouveau", "en_cours", "traite", "archive"] as const;

export type Statut = (typeof STATUTS)[number];

/** Schéma de validation d'une demande (formulaire public). */
export const demandeSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(80, "Le nom ne peut pas dépasser 80 caractères."),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Adresse e-mail invalide."),

  whatsapp: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9\s.\-]{8,20}$/,
      "Numéro WhatsApp invalide (8 à 20 chiffres, indicatif accepté)."
    ),

  pays: z
    .string()
    .trim()
    .min(2, "Le pays est requis.")
    .max(60, "Le pays ne peut pas dépasser 60 caractères."),

  ville: z
    .string()
    .trim()
    .min(2, "La ville est requise.")
    .max(60, "La ville ne peut pas dépasser 60 caractères."),

  categorie: z.enum(CATEGORIES, {
    errorMap: () => ({ message: "Veuillez choisir une catégorie." }),
  }),

  montant: z
    .string()
    .trim()
    .max(40, "Le montant ne peut pas dépasser 40 caractères.")
    .optional()
    .or(z.literal("")),

  description: z
    .string()
    .trim()
    .min(20, "Décrivez votre projet en au moins 20 caractères.")
    .max(2000, "La description ne peut pas dépasser 2000 caractères."),

  consentement: z
    .boolean()
    .refine((v) => v === true, {
      message: "Vous devez accepter la politique de confidentialité.",
    }),

  // Champ honeypot anti-bot. Doit rester vide.
  site_web: z.string().max(200).optional(),
});

export type DemandeInput = z.infer<typeof demandeSchema>;

/** Mise à jour d'un statut (admin). */
export const updateStatutSchema = z.object({
  id: z.string().uuid("Identifiant invalide."),
  statut: z.enum(STATUTS),
});

export type UpdateStatutInput = z.infer<typeof updateStatutSchema>;

/** Connexion admin. */
export const loginSchema = z.object({
  email: z.string().trim().email("Adresse e-mail invalide."),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères."),
});

export type LoginInput = z.infer<typeof loginSchema>;
