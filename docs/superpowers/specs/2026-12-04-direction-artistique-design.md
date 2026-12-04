# Site vitrine dietetiquecenter.fr : direction artistique et design

## Intention

Refaire le site de Valérie Pera, diététicienne nutritionniste (St Julien-en-Genevois et Annecy), aujourd'hui sur LWS Builder. Le nouveau site doit être plus moderne, simple et chaleureux, et garder tout le contenu actuel.

Positionnement retenu (proposition, pas validé par elle) : **une professionnelle de santé qui écoute**. Son approche est « bio-psycho-nutritionnelle » : comportement alimentaire, TCA, hypnose, ACT, EFT. Le site doit rassurer quelqu'un qui hésite à consulter, souvent pour un sujet intime (poids, TCA), sans faire « régime » ni « spa ».

But d'une visite : comprendre son approche, voir le cabinet le plus proche, la contacter.

## Objectifs

- Reprendre tout le contenu des 4 pages actuelles : Accueil, Qui suis-je, Consultations, Contacts.
- Deux cabinets visibles, chacun avec son adresse et un lien d'itinéraire.
- Formulaire de contact qui marche (nom, email, téléphone, message), avec l'appel et le mail en un clic.
- Mentions légales et politique de confidentialité : absentes du site actuel, obligatoires.
- Garder les anciennes URL (redirections 301) pour ne pas perdre le référencement.
- Lisible et accessible : contraste WCAG AA, utilisable sur mobile d'abord.

## Non-objectifs

- Prise de rendez-vous en ligne (un simple lien sera ajouté si elle a Doctolib).
- Blog, recettes, newsletter, espace patient.
- CMS : elle ne modifie pas le site elle-même, le webmaster s'en charge.

## Anti-objectifs (échec même si « ça marche »)

- Clichés diététiques : bols de fruits, mètres ruban, balances, vert pomme, photos de banque d'images.
- Signes d'un site généré par une IA : dégradés violets, lueurs, emojis en guise d'icônes, labels en capitales espacées, animations qui pulsent, « ✨ ».
- Bandeau cookies : on ne pose aucun traceur, il n'y en a donc pas besoin.
- Ressources tierces qui exposent les visiteurs : Google Fonts par CDN, carte Google Maps intégrée, analytics.

## Contraintes

- Site statique sur Netlify, en HTML et CSS seulement, sans framework ni étape de build. JavaScript seulement si un besoin réel apparaît.
- Formulaire avec Netlify Forms (`data-netlify="true"` et champ honeypot) et notification par email. Pas de Netlify Functions.
- Données de santé : le formulaire affiche « Merci de ne pas indiquer d'informations médicales ici, nous en parlerons en consultation ». Les envois stockés chez Netlify sont purgés régulièrement (à noter dans le README).
- Le domaine et le DNS restent chez LWS. On ne change que les enregistrements A et CNAME, **pas les MX** (les emails du domaine).
- Polices auto-hébergées en woff2.

## Approches envisagées

1. **Une seule page avec ancres, plus des pages légales et une page « merci » (retenue).** Le contenu est court, la visite tient en un seul défilement, et il n'y a pas de header ou footer à dupliquer. Les anciennes URL redirigent vers les ancres.
2. Quatre pages HTML comme aujourd'hui : plus de duplication (header, footer), et rien de gagné pour le référencement avec si peu de texte.
3. Astro avec des composants : utile seulement si le site grossit (blog, plusieurs pages). Écarté, à réévaluer si un blog arrive.

## Direction artistique

### Ambiance

Calme, lumineuse et chaleureuse, comme un cabinet en bois clair avec une plante. Beaucoup d'espace, peu d'éléments, une typographie qui porte le caractère.

### Couleurs (à vérifier au contraste)

| Rôle | Couleur | Usage |
|---|---|---|
| Fond | crème `#FAF6F0` | fond principal |
| Fond alterné | sable `#F1E9DD` | sections alternées, cartes des cabinets |
| Texte | encre vert-brun `#2B3A2E` | texte, titres |
| Accent | terracotta `#9A4A27` | boutons (texte blanc), liens, focus |
| Secondaire | sauge `#7D8F72` | détails décoratifs uniquement, jamais pour du texte sur crème |

Un seul accent. Contrastes mesurés : `#9A4A27` fait 5,8:1 sur crème, 5,2:1 sur sable, 6,2:1 sous du texte blanc. (`#A8552F`, proposé au départ, tombait à 4,35:1 sur sable : échec AA pour les liens des cartes.) Le terracotta clair (`#C4704B`) est réservé aux formes décoratives, car il ne passe pas AA pour du texte.

### Typographie

- Titres : **Fraunces** (serif chaleureuse), graisse 500 à 600, taille généreuse (clamp de 2,25 à 3,5 rem pour le H1).
- Texte : **Source Sans 3**, 1,0625 à 1,125 rem, interligne 1,6, environ 65 caractères par ligne au maximum.
- Pas de capitales espacées, pas de texte en dégradé.

### Images

- Ses vraies photos : portrait de l'accueil et de « Qui suis-je », et des photos des cabinets si elle en a. À lui demander en haute définition.
- Si une photo manque : pas de photo de banque d'images. On garde une mise en page typographique avec, au plus, une forme organique simple en SVG (feuille ou galet) en terracotta clair ou en sauge.
- Icônes : un seul jeu en trait fin (Lucide ou équivalent, en SVG inline), uniquement là où elles aident : téléphone, mail, lieu.

### Détails

- Coins arrondis modérés (12 px sur les cartes, boutons en pilule).
- Pas d'ombres portées lourdes : au plus une ombre très douce sur les cartes.
- Animations : rien, ou un léger fondu à l'apparition, et rien du tout si `prefers-reduced-motion`.
- Navigation mobile : pas de menu burger ni de JS. Sous 48 rem, les liens du header passent à la ligne sous le nom, en une rangée qui défile horizontalement si besoin ; le bouton « Me contacter » reste visible.
- Ton des textes : vouvoiement, phrases courtes, chaleureux sans jargon. Ses textes actuels sont gardés, seules les fautes sont corrigées. Toute réécriture est à valider par elle.

## Structure de la page

```
[Header]  Valérie Pera · Diététicienne nutritionniste     Approche  Parcours  Consultations  Cabinets  [Me contacter]
[Hero]    H1 : nom + métier ; phrase sur l'approche globale ; portrait
          boutons : « Me contacter » (accent) · « Voir les cabinets » (secondaire)
[Approche]      approche bio-psycho-nutritionnelle en 3 points courts
[Parcours]      bio courte + liste des formations ; ADELI, AFDN, réseau ACCCES
[Consultations] publics (adultes, enfants, ados, seniors, grossesse/allaitement, sportifs) ;
                motifs (≈10) ; tarifs : « selon la demande, sur devis »
[Cabinets]      2 cartes côte à côte (empilées sur mobile) : ville, adresse, horaires si connus,
                lien « Itinéraire » vers OpenStreetMap ou Google Maps (lien, pas d'iframe)
[Contact]       tél + mail cliquables ; formulaire 4 champs + mention données de santé → /merci.html
[Footer]        nom, ADELI, AFDN · Mentions légales · Confidentialité · © année
```

Fichiers : `index.html`, `merci.html`, `mentions-legales.html`, `confidentialite.html`, `404.html`, `styles.css`, `fonts/`, `img/`, `netlify.toml` (en-têtes de sécurité, dont une CSP stricte), `_redirects` en 301. URL relevées sur le site actuel le 2026-12-04 : `/`, `/Qui-suis-je/`, `/Consultations/`, `/Contacts/`. Chaque ancienne page a une règle avec et sans `/` final, plus `/*` pour les sous-chemins : `/Qui-suis-je → /#parcours`, `/Consultations → /#consultations`, `/Contacts → /#contact`.

SEO local : `<title>` et meta description avec « diététicienne Annecy St Julien-en-Genevois », données structurées JSON-LD `Dietitian` avec les deux adresses, Open Graph.

## À fournir par Valérie (TODO dans le code, rien d'inventé)

- Adresses exactes des deux cabinets et horaires.
- Photos en haute définition.
- Compte Doctolib ou équivalent, s'il existe.
- Validation des textes et des informations des mentions légales (statut, SIRET éventuel).

## Laissé au builder

Espacements exacts, échelle typographique précise, forme décorative, microcopie des boutons, et ordre fin des sections si le contenu réel le justifie. Une seule règle : rester dans les anti-objectifs.
