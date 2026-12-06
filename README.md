This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Administration des publications

L'administrateur utilise le bouton « Se connecter » du site, comme les membres. Le formulaire reconnaît son compte et l'envoie au tableau de bord `/admin`; aucun écran de connexion admin séparé n'est utilisé. Un seul compte administrateur peut créer, modifier, publier et supprimer des contenus pour les rubriques Bureau, Projets phares, Goodies et Réalisations. Chaque fiche reçoit une date exacte (jour, mois, année); les brouillons ne sont jamais visibles publiquement.

Les contenus sont stockés dans PostgreSQL. La table et les migrations de date sont appliquées automatiquement au premier appel à l'API. Les pages publiques recherchent les nouveautés toutes les cinq secondes. En production, utilise une base PostgreSQL persistante (par exemple Neon ou Supabase) et configure les variables d'environnement dans les secrets de l'hébergeur.

Pour initialiser le développement local sur PostgreSQL à `localhost:5432`, lance `npm run admin:setup`. Le script demande l'adresse admin, le mot de passe PostgreSQL et un mot de passe admin distinct; les mots de passe sont saisis masqués. Il crée la base `eporikk` si nécessaire et écrit les secrets dans `.env.local` sans les afficher. Redémarre ensuite le serveur Next.js.

Pour l'hébergement, définir `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` et `ADMIN_SESSION_SECRET` dans la configuration sécurisée de la plateforme. Le tableau de bord est accessible sur `/admin` après connexion via « Se connecter ».

La clé de session doit rester secrète et comporter au moins 32 caractères. Les mots de passe ne sont pas conservés en clair; les sessions utilisent un cookie HTTP-only valable huit heures.

Les réalisations historiques fournies avec le site ne contiennent que l'année. Leurs dates exactes ne doivent être ajoutées qu'après vérification; les nouvelles réalisations gérées par l'admin s'affichent avec leur date complète.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
