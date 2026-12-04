# Site vitrine dietetiquecenter.fr : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Une page unique (ancres) + pages légales, merci et 404, en HTML/CSS statique, servie par Netlify.

**Architecture:** Fichiers à la racine du repo, publiés tels quels (pas de build). Header et footer copiés à la main dans chaque page. Un script Node sans dépendance (`tests/check.mjs`) vérifie les règles qu'on ne veut pas casser : aucune ressource tierce, formulaire Netlify complet, redirections, contraste, accessibilité de base.

**Tech Stack:** HTML5, CSS (custom properties, `clamp`, flex/grid), polices woff2 variables auto-hébergées (Fraunces, Source Sans 3, sous-ensemble latin, licence OFL, récupérées depuis les paquets npm Fontsource), icônes Lucide (ISC) en SVG inline, Netlify Forms, Node ≥ 18 pour le script de contrôle seulement.

**Spec:** `docs/superpowers/specs/2026-12-04-direction-artistique-design.md`

## Global Constraints

- Couleurs : crème `#FAF6F0`, sable `#F1E9DD`, encre `#2B3A2E`, accent `#9A4A27` (texte blanc sur bouton), sauge `#7D8F72` et terracotta clair `#C4704B` en décor seulement.
- Titres Fraunces 500–600, H1 `clamp(2.25rem, …, 3.5rem)` ; texte Source Sans 3, 1.0625–1.125rem, interligne 1.6, ~65ch.
- Pas de capitales espacées, dégradés, lueurs, emojis, animations qui pulsent, ombres lourdes. Cartes 12px, boutons pilule.
- Aucune requête vers un autre domaine. Aucun JS exécutable. Pas d'attribut `style=` (bloqué par la CSP).
- Textes : ceux du site actuel, fautes corrigées seulement. Tout texte nouveau porte un commentaire `<!-- TODO valider : … -->`.
- Info manquante (adresses, horaires, photos HD, SIRET, durée de conservation, Doctolib) : commentaire `TODO` + `<mark class="todo">` visible dans la page. Rien d'inventé.
- Domaine canonique : `https://www.dietetiquecenter.fr` (celui du site actuel).

## Review Focus

- Formulaire envoyé sans JS par un robot qui remplit tout → le champ `bot-field` le fait rejeter par Netlify.
- Visiteur au clavier → lien d'évitement, focus visible en accent sur tous les éléments interactifs, ordre logique.
- Écran de 320px → le header passe à la ligne, aucun défilement horizontal de la page.
- Ancien lien `/Contacts` sans slash final ou `/Contacts/` → 301 vers `/#contact`.
- Visiteur qui écrit des données médicales → la mention est lue par le lecteur d'écran avec le champ message (`aria-describedby`).

Chacun est pinné par une assertion de `tests/check.mjs` (tâche 1) ou par la vérification navigateur (tâche 4).

---

### Task 1 : Script de contrôle

**Files:** Create `tests/check.mjs`, `package.json` (`"type": "module"`, script `"test": "node tests/check.mjs"`, aucune dépendance).

**Interfaces:**
- Produces : `npm test` sort en code 1 avec la liste des échecs, 0 sinon. Lit tous les `*.html` de la racine, `styles.css`, `netlify.toml`, `_redirects`.

- [ ] **Step 1 : écrire les assertions** (chacune pousse un message dans `errors`) :
  - chaque page : `<html lang="fr">`, un seul `<h1`, `<title>`, `meta name="viewport"`, chaque `<img` a un `alt=`, aucun ` style="`, aucun `<script` sauf `type="application/ld+json"`, un lien `href="#contenu"` (évitement) ;
  - aucun `src=`, `<link … href=` ni `url(` qui commence par `http`, `//` ;
  - `index.html` : formulaire avec `data-netlify="true"`, `netlify-honeypot="bot-field"`, `action="/merci.html"`, champs `name="nom"`, `email`, `telephone`, `message`, `bot-field` ; le textarea a `aria-describedby` vers un élément qui contient « informations médicales » ;
  - `netlify.toml` contient `default-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'` ;
  - `_redirects` contient, avec `301`, une règle `/Qui-suis-je` → `/#parcours`, `/Consultations` → `/#consultations`, `/Contacts` → `/#contact`, et les variantes `/*` ;
  - contraste WCAG ≥ 4.5 entre les variables CSS `--ink`/`--accent` et `--bg`/`--sand`, et `#fff` sur `--accent`.
- [ ] **Step 2 :** `npm test` → échoue (fichiers absents).
- [ ] **Step 3 :** commit `test: script de contrôle du site`.

### Task 2 : Styles, polices et page d'accueil

**Files:** Create `styles.css`, `fonts/fraunces.woff2`, `fonts/source-sans-3.woff2`, `index.html`, `favicon.svg`.

- [ ] **Step 1 : polices.** `npm pack @fontsource-variable/fraunces @fontsource-variable/source-sans-3` dans un dossier vide du scratchpad, extraire, copier seulement `files/*-latin-wght-normal.woff2`. `@font-face` avec `font-display: swap`, `font-weight: 100 900`. Préchargement du woff2 Fraunces.
- [ ] **Step 2 : `styles.css`.** Variables `--bg --sand --ink --accent --sage --clay`. Header non collant ; sous 48rem, nav en `flex-wrap` puis `overflow-x: auto`. Sections alternées crème/sable. Cartes cabinets sur crème quand la section est sable. `:focus-visible` en contour accent 3px. `prefers-reduced-motion` coupe les transitions. Classe `.todo` (fond jaune pâle, texte encre) pour les manques. `.visually-hidden` pour le honeypot.
- [ ] **Step 3 : `index.html`.** Sections et ordre de la spec (`#approche`, `#parcours`, `#consultations`, `#cabinets`, `#contact`), textes de `Contenu source` ci-dessous. Hero sans photo : forme galet SVG `#C4704B`/sauge + commentaire TODO portrait HD. Téléphone `tel:+33644041553`, mail `mailto:peravalerie@gmail.com`. Cartes cabinets : ville + `<mark class="todo">` adresse/horaires, lien Itinéraire en commentaire TODO. Formulaire 4 champs requis + `autocomplete`, mention santé. JSON-LD `MedicalBusiness` (nom, téléphone, email, `areaServed` les deux villes), adresses en TODO. Meta description, Open Graph (sans `og:image` → TODO), `link rel="canonical"`.
- [ ] **Step 4 :** `npm test` → échecs restants seulement sur les pages et fichiers des tâches 3.
- [ ] **Step 5 :** commit.

### Task 3 : Pages secondaires et config Netlify

**Files:** Create `merci.html` (`noindex`, message + lien retour), `404.html`, `mentions-legales.html`, `confidentialite.html`, `netlify.toml`, `_redirects`. Modify `README.md` (purge manuelle des envois Netlify, lancer `npm test`).

- [ ] **Step 1 :** pages, avec header/footer copiés depuis `index.html` (liens en `/#ancre`). Mentions : éditrice, ADELI, contact, hébergeur Netlify ; statut et SIRET en TODO. Confidentialité : données du formulaire, finalité, Netlify sous-traitant (États-Unis), aucun cookie ni traceur, droits et CNIL ; durée de conservation en TODO. Textes nouveaux marqués `TODO valider`.
- [ ] **Step 2 :** `netlify.toml` : `publish = "site"` (le site vit dans `site/` pour ne pas publier docs et tests), en-têtes sur `/*` : CSP `default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` vide pour caméra/micro/géoloc, `Strict-Transport-Security: max-age=31536000`. Cache long sur `/fonts/*`.
- [ ] **Step 3 :** `_redirects` (anciennes URL relevées : `/Qui-suis-je/`, `/Consultations/`, `/Contacts/`) et `https://dietetiquecenter.fr/* → https://www.dietetiquecenter.fr/:splat 301!`.
- [ ] **Step 4 :** `npm test` → `OK`. Commit.

### Task 4 : Vérification navigateur

- [ ] Serveur statique local (`npx serve` ou `python -m http.server` absents → `node` + petit serveur via `.claude/launch.json`). Mobile 375px et desktop : pas de débordement, nav lisible. Tab depuis le haut : évitement, nav, boutons, champs, focus visible. Réseau : toutes les requêtes en `localhost`.

## Contenu source (relevé sur www.dietetiquecenter.fr le 2026-12-04, fautes corrigées)

Fautes corrigées : « atteintsde » → « atteints de », « dislipidémies » → « dyslipidémies », « ecrivez moi » → « écrivez-moi », « Contactez moi! » → « Contactez-moi ! », « Haute Savoie » → « Haute-Savoie », « …. » → « … », capitales de « POUR QUI ? », « Le Métier De Diététicien » mises en casse normale (anti-objectif de la spec). Le texte lui-même est dans `index.html`.
