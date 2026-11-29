# QCM Permis — Vérifications & premiers secours

QCM d'entraînement aux questions de l'épreuve pratique du permis B : les **100 fiches** (vérifications intérieures/extérieures, sécurité routière, premiers secours).

- Séries de **20 questions** tirées au hasard dans une banque de 159 questions uniques
- 4 propositions par question, une seule bonne réponse
- Bouton **Valider** : bonne réponse en vert, mauvaises réponses en rouge
- Récapitulatif des erreurs en fin de série, meilleur score enregistré localement
- Raccourcis clavier : `1`–`4` (ou `A`–`D`) pour choisir, `Entrée` pour valider / continuer

## Stack

Vite · React 19 · TypeScript · Tailwind CSS v4

## Développement

```bash
npm install
npm run dev
```

## Déploiement Vercel

Importer le dépôt sur Vercel : le framework **Vite** est détecté automatiquement (build `npm run build`, dossier `dist`).

## Données

Toutes les questions sont dans [`src/data/bank.ts`](src/data/bank.ts) :
- `bank` : chaque question avec sa bonne réponse (`a`) et 3 propositions fausses (`d`)
- `fiches` : la correspondance numéro de fiche → questions (VI/VE, QSER, 1er S)

Source des fiches : code-verificationpermis.fr
