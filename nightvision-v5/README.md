# Night Vision V5

Vite + Tailwind. Modifs demandées :
- Logo plus grand (toute la hauteur du héros).
- Fiche contact : Nom Prénom (même champ), Fonction occupé, Capacité (numérique), Téléphone obligatoire, Email.
- Envoi de la fiche vers 3 adresses e-mail via **Resend** (`/api/contact`).
- Suppression du texte “IMMERSION LIVE NIGHT VISION • LUMIÈRE ROUGE • EXPÉRIENCE PREMIUM”.
- Vignette “Immersion Live” agrandie de **25%**.

## Démarrage
```bash
npm i
npm run dev
```

## Déploiement Vercel (recommandé pour l'API)
Configurez les variables d’environnement :
- `RESEND_API_KEY`
- `MAIL_FROM` (ex: `no-reply@votre-domaine.com`)
- `MAIL_TO_1`, `MAIL_TO_2`, `MAIL_TO_3`

L’endpoint serverless sera disponible à `/api/contact`.

> En développement local (vite), l’appel à `/api/contact` renverra une alerte informative si l’API n’est pas disponible.

## Structure
```
nightvision-v5/
├─ api/
│  └─ contact.js          # Fonction serverless Vercel (Resend)
├─ src/
│  ├─ assets/
│  │  ├─ logo.svg
│  │  └─ immersion-live.jpg
│  ├─ main.css            # Tailwind
│  └─ main.js             # Form logic
├─ index.html             # Logo/hero + contenu
├─ package.json
├─ tailwind.config.cjs
├─ postcss.config.js
└─ vite.config.js
```
