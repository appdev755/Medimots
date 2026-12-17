# MEDIMOTS
*Une image, un mot, un savoir pour la vie.*

Jeu éducatif médical bilingue (FR/EN) — React + Vite. Sons et musique générés dans le navigateur (aucun fichier audio).

## Lancer
`npm install && npm run dev`  |  Production : `npm run build`

## GitHub Pages
Poussez sur `main`, puis Settings → Pages → Source : **GitHub Actions**. Le workflow `.github/workflows/deploy.yml` construit et déploie.

## Ajouter des niveaux
Éditez `src/data.js` : `Q([réponses acceptées], indice FR, indice EN, explication FR, explication EN)`.
