# GLOBAL FINANCE — Site de démonstration

Site fictif d'information et d'accompagnement financier.
Technologies : Next.js 14, TypeScript, Tailwind CSS, Supabase, Resend.

> Projet de démonstration : aucune prestation réelle, aucun placement.
> Ne collectez jamais de mots de passe, codes bancaires, numéros de carte ou pièces d'identité.

---

## 1. Ouvrir le projet dans VS Code

1. Dézippe le dossier `global-finance` sur le Bureau.
2. Ouvre VS Code, puis menu **File → Open Folder...** et choisis le dossier `global-finance`.
3. Ouvre le terminal : menu **Terminal → New Terminal**.

## 2. Installer les dépendances

Dans le terminal :

```
npm install
```

Attends la fin (1 à 3 minutes). Un dossier `node_modules` apparaît.

## 3. Créer le projet Supabase (base de données)

1. Va sur https://supabase.com, crée un compte puis **New project** (nom : `global-finance-demo`, note le mot de passe de la base).
2. Attends environ 2 minutes.
3. Menu **SQL Editor → New query**. Ouvre le fichier `lib/schema.sql` dans VS Code, copie tout, colle dans Supabase, clique **Run**. Résultat attendu : `Success`.
4. Menu **Authentication → Users → Add user → Create new user** :
   - e-mail : `Pichinchab65@gmail.com`
   - mot de passe : un mot de passe fort (il servira à te connecter à `/admin/login`)
   - coche **Auto Confirm User**
5. **Important (sécurité)** : dans **Authentication → Sign In / Providers** (ou « Providers → Email »), **désactive** l'option qui autorise les nouvelles inscriptions (« Allow new users to sign up »). Ainsi personne d'autre ne peut créer un compte.
6. Menu **Project Settings → API** : copie les 3 valeurs
   - **Project URL**
   - **anon public** key
   - **service_role** key (secrète, ne la partage jamais)

## 4. Créer la clé Resend (e-mails)

1. Va sur https://resend.com, crée un compte gratuit.
2. **API Keys → Create API Key** → copie la clé (elle commence par `re_`).

Sans domaine vérifié, Resend envoie uniquement vers l'adresse e-mail de ton compte Resend.
Pour tester, mets cette même adresse dans `ADMIN_EMAIL`.

## 5. Configurer `.env.local`

Dans le terminal :

```
copy .env.example .env.local
```

Ouvre `.env.local` dans VS Code et remplace chaque valeur :

```
NEXT_PUBLIC_SUPABASE_URL=...        (Project URL)
NEXT_PUBLIC_SUPABASE_ANON_KEY=...   (anon public)
SUPABASE_SERVICE_ROLE_KEY=...       (service_role)
RESEND_API_KEY=re_...
ADMIN_EMAIL=Pichinchab65@gmail.com
NEXT_PUBLIC_WHATSAPP_NUMBER=+593993233609
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`ADMIN_EMAIL` doit être exactement l'e-mail de l'utilisateur créé à l'étape 3.4 : seul lui peut entrer dans l'espace admin.
Ne partage jamais `.env.local`.

## 6. Lancer le site

```
npm run dev
```

Ouvre http://localhost:3000 dans le navigateur. Pour arrêter : **Ctrl + C** dans le terminal.

## 7. Tests à faire

| # | Action | Résultat attendu |
|---|---|---|
| 1 | Ouvrir http://localhost:3000 | La page d'accueil s'affiche |
| 2 | Cliquer « Faire une demande » | Le formulaire s'affiche |
| 3 | Envoyer le formulaire vide | Messages d'erreur rouges |
| 4 | Remplir et envoyer | « Demande envoyée » |
| 5 | Supabase → Table Editor → demandes | La ligne apparaît, statut `nouveau` |
| 6 | Ouvrir http://localhost:3000/admin | Redirection vers `/admin/login` |
| 7 | Se connecter avec l'utilisateur admin | Le tableau de bord s'affiche |
| 8 | Cliquer « Voir » puis changer le statut | Le statut change aussi dans Supabase |
| 9 | Cliquer « Exporter CSV » | Un fichier CSV se télécharge |
| 10 | Cliquer « Se déconnecter » | Retour à `/admin/login` |

## 8. Vérifier la version de production

```
npm run build
```

Résultat attendu : `Compiled successfully`, puis la liste des pages.

## 9. Mettre en ligne (Vercel)

1. Crée un compte sur https://github.com et un dépôt vide, puis envoie le projet dessus (VS Code : onglet Source Control → Publish to GitHub).
2. Crée un compte sur https://vercel.com avec GitHub → **Add New → Project** → choisis le dépôt.
3. Dans **Environment Variables**, ajoute les 7 variables de `.env.local` (mêmes noms, mêmes valeurs). Pour `NEXT_PUBLIC_SITE_URL`, mets l'adresse Vercel du site.
4. Clique **Deploy**. Le site est en ligne après environ 2 minutes.

## 10. Erreurs fréquentes

| Message | Solution |
|---|---|
| `npm : Impossible de charger le fichier ... npm.ps1` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` puis réessaie |
| Le formulaire répond « service non configuré » | Vérifie les 3 variables Supabase dans `.env.local`, puis relance `npm run dev` |
| `relation "public.demandes" does not exist` | Le script `lib/schema.sql` n'a pas été exécuté (étape 3.3) |
| Connexion admin : « Accès refusé » | `ADMIN_EMAIL` ne correspond pas à l'e-mail de l'utilisateur admin |
| Connexion admin : « Identifiants invalides » | Mauvais mot de passe, ou utilisateur non confirmé (coche Auto Confirm) |
| E-mail de notification non reçu | Vérifie `RESEND_API_KEY` et que `ADMIN_EMAIL` est l'adresse de ton compte Resend |

Si un autre message apparaît, copie-le en entier avec le nom du fichier et envoie-le pour correction.

## Structure du projet

```
app/            pages et routes API (formulaire, admin, confidentialité)
components/     composants de la page (Hero, Services, FAQ, formulaire, tableau admin...)
lib/            connexion Supabase, validation des champs, schema.sql
```
ok
