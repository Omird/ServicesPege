# ServicesPege — site web + espace administration

Application Next.js avec formulaire de demandes, API serveur, Prisma ORM et schéma PostgreSQL prévu pour Neon.

## Inclus
- Site public en français : courses/achats, ménage, zones desservies et contact WhatsApp.
- Formulaire de demande qui enregistre les demandes en base (une fois Neon configuré).
- Espace administrateur privé avec session HTTP-only signée, mot de passe haché et gestion du statut des demandes.
- Schéma Prisma : Admin, Client, ServiceRequest, Appointment et Service.
- Planning affichant les rendez-vous enregistrés.

## Prérequis
Node.js 20.9+ et un projet PostgreSQL (Neon recommandé).

## Installation locale
1. `npm install`
2. Copier `.env.example` vers `.env` et renseigner les variables privées Neon.
3. `npx prisma generate`
4. `npx prisma db push` (uniquement après vérification du schéma et de la base cible).
5. Définir `ADMIN_EMAIL` et `ADMIN_PASSWORD` (12 caractères minimum) puis `npm run admin:create`.
6. `npm run dev`

Le script `admin:create` peut être lancé avec `node scripts/create-admin.mjs` ; ajouter ce script au `package.json` si souhaité.

## Variables privées
- `DATABASE_URL`: URL pooled Neon.
- `DIRECT_URL`: URL directe Neon pour les opérations Prisma.
- `AUTH_SECRET`: secret aléatoire d'au moins 32 caractères.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`: utilisés pour créer/mettre à jour le premier compte admin.
- `NEXT_PUBLIC_SITE_URL`: URL publique après déploiement.

**Ne jamais committer `.env`, les mots de passe, les URL de connexion ou les secrets.** Configurer les variables dans le panneau du fournisseur d'hébergement.

## Déploiement Git
Créer un dépôt GitHub privé, pousser le projet, puis importer le dépôt dans un hébergeur compatible Next.js (par ex. Vercel). Ajouter les variables d'environnement côté hébergeur. Générer Prisma Client et appliquer le schéma à la base cible après vérification.

## À terminer avant ouverture au public
- Connecter Neon et vérifier le schéma avec l'utilisateur.
- Confirmer le schéma existant avant toute migration : ce projet fournit un schéma de départ et ne doit pas écraser une base déjà utilisée.
- Ajouter une limitation anti-spam/rate limit et éventuellement CAPTCHA au formulaire.
- Ajouter une interface complète de création/modification des rendez-vous et tarifs.
- Compléter les mentions légales et la politique RGPD avec les informations réelles de l'entreprise.
- Remplacer les placeholders de domaine, vérifier SEO, tests et sauvegardes.
- Vérifier les règles de conservation et accès aux données personnelles.

## Contact
WhatsApp : +590 690 19 67 80 (`https://wa.me/590690196780`).

Le formulaire enregistre les demandes dans PostgreSQL ; il ne débite aucun paiement. Les montants et frais doivent être convenus avec le client avant intervention.
