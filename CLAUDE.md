# Site graphiquemotion.com — guide pour Claude

Site vitrine + boutique + admin de **Graphique & Motion** (studio digital, Dakar). Propriétaire : Mohamed Masseye DIOP.
Langue : **français** (textes du site au vouvoiement ; dans la conversation, Mohamed est tutoyé).

> Dépôt **public** : ne jamais y mettre de clés, mots de passe, identifiants de comptes marketing, stratégie ou données clients.
> La partie communication / réseaux sociaux est dans `C:\Users\mmdiop01\Documents\GM_Community\CLAUDE.md` (local, privé).

## Pile technique
- Vite + React 18 + TypeScript, Tailwind, shadcn/ui, framer-motion, react-router (SPA).
- Données : **Supabase** (tables `portfolio`, `products`, `product_variants`, `categories`, `orders`, `order_items`, `site_settings`, `marketing_posts`). Images : **Cloudinary**. E-mails : Brevo. Paiement : Wave (API côté serveur).
- Hébergement : **Cloudflare Pages** (projet « graphique-motion »). Fonctions serveur dans `functions/` (Pages Functions).
- Secrets : variables d'environnement Cloudflare ; noms attendus dans `.env.example` / `.dev.vars.example`. `.env` n'est pas suivi par git.

## Commandes
```powershell
npm run dev          # http://localhost:8080 (ou port 5174 via preview launch « gm »)
npm run build        # vite build + node scripts/prerender.mjs  (obligatoire : génère les pages SEO)
node scripts/test-middleware.mjs   # 42 contrôles du middleware 404 (à lancer après tout changement de functions/_middleware.ts)
node scripts/export-blog.mjs sortie.md   # exporte les articles du blog pour relecture
```
`tsc` signale des erreurs déjà présentes (AdminOrders.tsx, Contact.tsx `subject`) : elles ne bloquent pas le build.

## Déploiement
`git push origin main` → Cloudflare Pages construit et publie (≈ 1 à 3 min). Suivi : commits GitHub (pastille Cloudflare Pages) ou tableau de bord Cloudflare → Workers & Pages → graphique-motion → Deployments (bouton Rollback).
Après un push, vérifier la production (titres, statuts HTTP, `/sitemap.xml`), pas seulement le build local.

### Pièges déjà rencontrés (à ne pas refaire)
1. **Cache pollué** : pendant ~1 min après un déploiement, un fichier neuf peut être servi en HTML par erreur ; avec `Cache-Control: immutable` (`public/_headers`) le navigateur/Cloudflare le garde 1 an. Règles : ne **jamais** interroger l'URL d'un fichier neuf avant que le déploiement soit confirmé (surveiller plutôt le hash de `/assets/index-*.js`) ; si un fichier est pollué, le **renommer**. Le middleware renvoie maintenant une 404 `no-store` quand un fichier demandé répond en HTML.
2. **Anti-slash perdus** : dans les scripts shell/heredoc passés par l'outil, les `\` des expressions régulières disparaissent. Écrire les scripts dans un fichier (`.mjs`) avec l'outil d'écriture/édition, et relancer les tests.
3. **Git Bash** plante parfois (`add_item … failed`) : utiliser PowerShell pour `git`.
4. **Image de partage en ligne : `public/partage-graphique-motion.jpg`** (1200×630, sans prix ni chiffres). `og-image.png` / `og-image.html` sont l'ancienne version, plus utilisée. Fichiers locaux non commités à ne pas pousser sans demander : `og-image.*`, suppression de `public/favicon.png`.
   Toute nouvelle capture d'un site client : masquer téléphone et e-mail avant de l'ajouter.
5. Les captures de pages (aperçu) passent par `GM_Community/outils/cdpshot.mjs` (Edge headless), pas par un serveur de dev du navigateur intégré s'il est saturé.

## Architecture
```
src/
  App.tsx                 routes (publiques sous SiteLayout ; /boutique, /checkout, /paiement ; /admin/*)
  pages/                  Home, Services, ServiceDetail, Projects(+Detail), PricingPage, Blog, Contact, About, Founder,
                          Process, Concours, Reglement, Boutique, ProductDetail, Checkout, PaymentReturn, NotFound
  pages/admin/            Dashboard, AdminProducts/Orders/Portfolio/Settings/Security, Marketing* (planning, analyses)
  components/             Navbar (+ bandeau concours), Footer, Hero, Head (balises SEO côté client), concours/*, blog/ArticleBody
  data/content.ts         SITE, NAV_LINKS, SERVICES (textes + SEO des services), SEO par page
  data/tarifs.ts          tarifs 2027 affichés (SOURCE UNIQUE : accueil, /tarifs) ; tous en « à partir de »
  data/pricing.json       anciens tarifs (administration seulement)
  data/blog.ts            articles du blog (texte complet)
  data/concours.ts        dates, lots, étapes, FAQ du jeu concours  |  data/reglement.ts : règlement v3
  data/seoRoutes.ts       liste des pages publiques pour le SEO (prerender + sitemap)
  lib/img.ts              optimizeImage() : Cloudinary f_auto,q_auto,w_… (à utiliser pour toute image Cloudinary)
functions/
  _middleware.ts          404 réelles, redirection www→apex, métadonnées des fiches /portfolio/:slug, garde anti-HTML sur les fichiers
  sitemap.xml.ts          sitemap complet (pages + services + blog + portfolio + produits) ; api/sitemap.ts le réexporte
  api/*                   admin-login, upload, notify, wave-checkout, wave-status, payment/webhook, marketing-analytics
scripts/prerender.mjs     après build : écrit dist/<page>.html avec titre, description, canonical, og:*, <h1>, texte, liens
public/_headers           sécurité (CSP…) et cache ; public/robots.txt ; public/concours/*.jpg ; public/og-concours.png
```

### SEO — fonctionnement
- Le site est une SPA : sans prérendu, Google ne voit qu'une coquille vide. `prerender.mjs` génère un HTML par route de `seoRoutes.ts` (fichiers `page.html`, **pas** `page/index.html`, sinon Cloudflare redirige `/page` → `/page/`).
- Le texte, le titre, la description et les données structurées du HTML statique viennent **des pages React elles-mêmes** (`scripts/ssr-entry.tsx`, rendues côté Node sans Supabase). Rien à recopier : on modifie la page et son `<Head>`.
- **Ajouter une page publique** : la route dans `src/App.tsx` **et** `scripts/ssr-entry.tsx`, puis l'adresse dans `src/data/seoRoutes.ts` (sitemap et middleware suivent). Un service s'ajoute dans `SERVICES` (`content.ts`) + `servicesPlus.ts` + une image dans `ServiceDetail.tsx` ; un article dans `blog.ts`.
- Code exécuté pendant le rendu d'une page : pas de `window`/`document` hors `useEffect` sans garde, sinon le build échoue.
- `/portfolio` et `/portfolio/:slug` : liste et textes ajoutés par le middleware depuis Supabase ; fiches regroupées (`REGROUPES`) redirigées en 301.
- Titres : `titrePage()` ajoute « | Graphique & Motion » seulement si l'ensemble tient en 60 caractères.
- Routes dynamiques (`/portfolio/:slug`, `/boutique/:slug`) : métadonnées injectées par le middleware (Supabase) ; slug inconnu → vraie 404.
- Search Console : propriété « graphiquemotion.com ». Sitemap : `https://graphiquemotion.com/sitemap.xml`.

## Marque (résumé ; charte complète : `GM_Community/charte/Charte-Graphique-GraphiqueMotion-v3.pdf`)
- **Logo officiel** : fond blanc, turquoise `#06A0A2` + orange `#FF8500`. **Déclinaisons fond sombre** : blanc + orange (navbar), blanc + turquoise (pied de page) — fichiers `public/lovable-uploads/…-v2.png`. `public/logo.png` = logo officiel (données structurées Google).
- Couleurs UI : fond `#0A0A0F`, turquoise `#00B2AA`, orange `#F5821F`, bleu `#378ADD`, violet `#7F77DD`, texte gris `#A0A0A0`. Police **Montserrat** uniquement.
- Boutons turquoise : texte **sombre** `#0A0A0F` (le blanc ne passe pas le contraste). Textes secondaires : jamais plus pâles que `text-white/55`.
- Dégradé signature : `linear-gradient(90deg,#00B2AA,#378ADD)` sur un mot de chaque titre.

## Règles de contenu du site
- **Aucun chiffre, résultat, avis ou statistique inventé.** Les seuls montants/délais cités viennent de `data/pricing.json`.
- Ne pas citer un client sans accord ; pas de chiffres ni de résultats clients.
- Concours : participation **Instagram uniquement**, mention « ni sponsorisé, ni géré, ni associé à Meta », règlement v3 en ligne (à faire valider par un juriste).
- Après le 27/12/2026, le bandeau et l'encart concours disparaissent seuls (`isConcoursVisible`).

## Où est quoi (hors dépôt)
- Communication, vidéos, charte, campagne : `C:\Users\mmdiop01\Documents\GM_Community\` (voir son CLAUDE.md).
- Mémoire de Claude : `C:\Users\mmdiop01\.claude\projects\C--Users-mmdiop01-turquoise\memory\`.

## Style et mouvement du site (1er janvier 2027)

- **Sobre et léger** : titres d'environ 26 à 42 px (h2), texte 16 px (15 px sur téléphone), graisse 700 au plus. Peu de texte par bloc, pages courtes sur téléphone.
- **Tailles et mise en page** : `src/styles/gm.css`, `solutions.css`, `tarifs.css`. **Mouvement** : `src/styles/motion.css` et `src/lib/apparitions.ts` (titres mot par mot, cartes, images en biais), sur toutes les pages, toujours discret.
- **Accueil** : panneaux plein écran des réalisations à conserver (choix de Mohamed), pilotés par `src/lib/homeEngine.ts`. La scène « Motion design » est `SceneMotion.tsx`. `Film.tsx` fait défiler un site vers sa seconde page (`suite` dans `data/site.ts`).
- **Tarifs sur téléphone** : une ligne par offre, qui s'ouvre au toucher (`Pli`). Le détail d'un pack ne s'affiche qu'à la demande.
- Toujours respecter « mouvement réduit » et ne jamais laisser un texte masqué sans JavaScript.
