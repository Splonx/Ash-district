# Ash District

Plateforme e-commerce Next.js 15 pour une boutique de vetements moderne: storefront, panier, checkout, suivi commande, back office admin, Prisma/PostgreSQL, seed data et SEO.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL via Supabase, Neon ou autre hebergeur compatible
- Auth admin par cookie signe
- Deploiement Vercel compatible

## Installation

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Ouvrir `http://localhost:3000`.

## Variables d'environnement

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/ashdistrict?schema=public"
SESSION_SECRET="long-secret-random"
ADMIN_EMAIL="admin@ashdistrict.com"
ADMIN_PASSWORD="ChangeMeNow123!"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Le seed cree un admin avec `ADMIN_EMAIL` et `ADMIN_PASSWORD`. Changez ces valeurs avant production.

## Scripts

- `npm run dev` lance le serveur local.
- `npm run build` genere Prisma Client puis build Next.js.
- `npm run start` lance la version build.
- `npm run prisma:migrate` cree/applique une migration.
- `npm run prisma:studio` ouvre Prisma Studio.
- `npm run seed` cree les categories, collections, settings, admin et produits exemples.

## Fonctionnel

- Accueil editorial avec hero seconde main, collections curatées, nouveautes, meilleures ventes et avantages.
- Catalogue avec recherche, filtres categorie/taille/couleur/prix et tri.
- Page produit avec galerie, stock, tailles, couleurs, guide des tailles, ajout panier et produits similaires.
- Panier local responsive avec quantites, suppression, frais livraison et total.
- Checkout avec paiement a la livraison et paiement en ligne prepare/desactivable.
- Suivi commande par numero et telephone.
- Admin `/admin` protege: dashboard, produits, categories, commandes, clients, contenu et parametres.
- CSV commandes et upload local d'images produits via API admin.
- Metadata, Open Graph, sitemap, robots.txt et donnees structurees Product.

## Notes production

- Utilisez Supabase Storage, Vercel Blob ou un CDN pour les images produit en production. L'endpoint `/api/upload` stocke localement dans `public/uploads`, pratique en developpement mais non persistant sur Vercel.
- Configurez `SESSION_SECRET`, `ADMIN_EMAIL` et `ADMIN_PASSWORD` avant de lancer le seed.
- Le storefront affiche des donnees exemples si la base est vide ou indisponible, afin d'eviter les crashs pendant l'installation.
