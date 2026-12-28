# Portfolio — Ilham Elharchaouy

Portfolio professionnel bilingue (**Français / Anglais**) avec mode **clair / sombre**, présentant le parcours, les compétences, les projets, les expériences, les formations, les certifications et les coordonnées d’Ilham Elharchaouy.

## Déploiement sur Vercel

Ce projet est prêt pour un déploiement statique immédiat sur Vercel (`vercel.json` inclus).

1. Poussez ce dépôt sur **GitHub**.
2. Connectez-vous sur [Vercel](https://vercel.com) et cliquez sur **Add New → Project**.
3. Importez le dépôt GitHub.
4. Vérifiez les réglages (détectés automatiquement via `vercel.json`) :
   - **Framework Preset** : `Vite`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
5. Aucune variable d’environnement n’est requise. Cliquez sur **Deploy**.

## Personnalisation rapide

- **Textes, langues, liens LinkedIn / GitHub et projets** : `src/data/portfolio.ts`
- **CV PDF téléchargeable** : remplacez le fichier dans `public/assets/aistudio/` et mettez à jour `cvUrl` dans `src/data/portfolio.ts` si son nom change.
- **Favicon** : `public/favicon.svg`

## Commandes locales

```bash
npm install
npm run dev      # Développement local
npm run lint     # Vérification TypeScript
npm run build    # Build de production dans dist/
```
