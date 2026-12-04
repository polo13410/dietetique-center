# dietetique-center

Site vitrine de Valérie Pera, diététicienne nutritionniste (St Julien-en-Genevois, Annecy).
Statique, hébergé sur Netlify, formulaire via Netlify Forms.


## Développement

Aucun build : le dossier `site/` est publié tel quel (`publish = "site"` dans `netlify.toml`). Le reste du repo (docs, tests) n'est pas en ligne.

- Contrôle avant de pousser : `npm test` (Node 18+, aucune dépendance). Vérifie l'absence de ressource tierce, le formulaire Netlify, la CSP, les redirections, les contrastes et l'accessibilité de base.
- Header et footer sont copiés dans chaque page : une modification se reporte dans les 5 fichiers HTML.
- Les informations manquantes sont marquées `TODO` (commentaires et repères jaunes `.todo` dans la page) : `grep -rn TODO site/`.

## Formulaire et données

Les messages du formulaire sont stockés chez Netlify (onglet Forms) et envoyés par e-mail. Netlify ne les supprime pas tout seul : il faut les purger à la main (Forms → contact → supprimer les envois) selon la durée fixée dans `confidentialite.html`.
