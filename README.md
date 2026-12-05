# dietetique-center

**Site vitrine de Valérie Pera, diététicienne nutritionniste à St Julien-en-Genevois et Annecy.**

[![Netlify Status](https://api.netlify.com/api/v1/badges/afa9b323-25e7-456c-a1e6-0e2067606792/deploy-status)](https://app.netlify.com/projects/dietetique-center/deploys)
[![Site](https://img.shields.io/badge/site-www.dietetiquecenter.fr-9A4A27)](https://www.dietetiquecenter.fr)
![HTML et CSS](https://img.shields.io/badge/stack-HTML%20%2B%20CSS-2B3A2E)
![Zéro JavaScript](https://img.shields.io/badge/JavaScript-aucun-7D8F72)
![Zéro cookie](https://img.shields.io/badge/cookies-aucun-7D8F72)
![CSP stricte](https://img.shields.io/badge/CSP-default--src%20'none'-2B3A2E)
![WCAG AA](https://img.shields.io/badge/contrastes-WCAG%20AA-9A4A27)

Une seule page, chaleureuse et lisible : son approche, son parcours, les consultations, les deux cabinets et un formulaire de contact. Pas de framework, pas de build, pas de traceur. Le site ne charge rien depuis un autre domaine que le sien.

## Ce qu'il y a en ligne

| Page | Rôle |
|---|---|
| [`/`](https://www.dietetiquecenter.fr) | la page d'accueil, avec ses ancres `#approche`, `#parcours`, `#consultations`, `#cabinets`, `#contact` |
| [`/mentions-legales.html`](https://www.dietetiquecenter.fr/mentions-legales.html) | mentions légales |
| [`/confidentialite.html`](https://www.dietetiquecenter.fr/confidentialite.html) | données du formulaire de contact |
| [`/app-confidentialite.html`](https://www.dietetiquecenter.fr/app-confidentialite.html) | confidentialité de l'application dietetic-center (écran de consentement Google) |
| [`/app-conditions.html`](https://www.dietetiquecenter.fr/app-conditions.html) | conditions d'utilisation de l'application |
| `/merci.html`, `/404.html` | après l'envoi du formulaire, page introuvable |

Les anciennes adresses (`/Qui-suis-je/`, `/Consultations/`, `/Contacts/`) redirigent en 301 vers la bonne ancre (`site/_redirects`).

## Structure

```text
site/                  publié tel quel par Netlify (publish = "site")
  index.html           la page d'accueil
  styles.css           toute la mise en forme, palette en variables CSS
  fonts/               Fraunces et Source Sans 3 en woff2, auto-hébergées
  img/                 portrait (provisoire) et texture minérale (SVG généré)
  _redirects           301 depuis les anciennes URL
netlify.toml           publication, en-têtes de sécurité et CSP
tests/check.mjs        contrôle statique du site
docs/superpowers/      direction artistique et plan d'implémentation
```

Le reste du dépôt (docs, tests) n'est pas mis en ligne.

## Travailler dessus

Il faut Node 18 ou plus, et aucune dépendance à installer.

```powershell
npm test
```

`npm test` vérifie l'absence de ressource tierce, le formulaire Netlify, la CSP, les redirections, les contrastes AA de la palette et l'accessibilité de base (langue, un seul `h1`, lien d'évitement, `alt`).

Pour voir le site en local, avec la même CSP qu'en production :

```powershell
node .claude/serve.mjs
```

Puis ouvrir http://localhost:4321.

À savoir :

- l'en-tête et le pied de page sont copiés dans chaque page : une modification se reporte dans les 7 fichiers HTML ;
- une nouvelle page doit être ajoutée à la liste `pages` de `tests/check.mjs`, sinon le test échoue ;
- ce qui manque encore est marqué `TODO` dans le code : `grep -rn TODO site/`.

## Déploiement

Netlify est relié à ce dépôt :

- un push sur `main` met le site en ligne ;
- une pull request a son propre aperçu en ligne, pour faire valider avant de fusionner.

## Domaine

`dietetiquecenter.fr` est chez Infomaniak, qui en gère aussi le DNS :

| Nom | Type | Valeur | Pour |
|---|---|---|---|
| `@` | A | `75.2.60.5` | site vitrine (Netlify) |
| `www` | CNAME | `dietetique-center.netlify.app` | site vitrine, domaine principal |
| `staging.app` | CNAME | `vp-dietetic-staging.web.app` | staging de l'application |
| `@` | TXT | `google-site-verification=…` | Search Console et Google Cloud |
| `@`, `_dmarc` | TXT | `v=spf1 -all`, `v=DMARC1; p=reject;` | le domaine n'envoie aucun e-mail |

Netlify fournit le certificat HTTPS (Let's Encrypt) et redirige `dietetiquecenter.fr` vers `www`.

## Formulaire et données

Les messages du formulaire sont stockés chez Netlify (onglet Forms) et envoyés par e-mail. Netlify ne les supprime pas tout seul : il faut les purger à la main (Forms → contact → supprimer les envois), au plus tard un an après, comme l'annonce `confidentialite.html`.

## Crédits

Polices [Fraunces](https://github.com/undercasetype/Fraunces) et [Source Sans 3](https://github.com/adobe-fonts/source-sans) sous licence SIL Open Font License (textes dans `site/fonts/`). Icônes [Lucide](https://lucide.dev) sous licence ISC.
