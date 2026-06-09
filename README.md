# Safar Collection — Site vitrine (Next.js)

Site vitrine premium pour **Safar Collection**, conciergerie haut de gamme à Mohammedia.
One-page ciblé propriétaires, App Router + TypeScript, fidèle à l'identité de marque
(bleu océan, or, crème, typographie Didot).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de production :

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.tsx     → fonts (next/font), metadata, <html>
  globals.css    → design system complet (couleurs, typographie, sections)
  page.tsx       → assemble les sections
components/
  Header, Hero, Stats, Intro, Piliers, Services,
  Simulateur (client), Tarifs, About, Contact, Footer,
  WhatsAppFloat, ScrollEffects (client)
lib/
  site.ts        → coordonnées + endpoint du formulaire (point de config unique)
public/
  logo.svg
```

## À configurer

- **Formulaire de contact** : `lib/site.ts` → `formEndpoint` pointe vers FormSubmit.
  Au premier envoi, FormSubmit envoie un email de confirmation à
  `safarcollection.ma@gmail.com` qu'il faut valider une fois pour activer la réception.
- **Coordonnées** (WhatsApp, email, Instagram) : centralisées dans `lib/site.ts`.

## Déploiement

Compatible Vercel (recommandé) : importez le dossier, aucune variable d'environnement requise.
