# Mario Motion Lab

Bibliothèque pédagogique interactive consacrée aux animations CSS. Le projet reprend les sept exercices HTML fournis (keyframes, direction, fill-mode, timing-function, répétition, shorthand et animations combinées) dans une interface unique et personnalisable.

## Fonctionnalités
- 7 démonstrations sélectionnables.
- Contrôles de durée, délai, répétition, vitesse, direction, fill-mode, amplitude et rotation.
- Lecture, pause, reprise, relance et remise à zéro.
- Aperçu du CSS généré et copie dans le presse-papiers.
- Thème clair/sombre et adaptation mobile.
- Réduction des animations selon la préférence système.

## Technologies
HTML5, CSS3 et JavaScript natifs. Aucun gestionnaire de paquets ni dépendance à installer.

## Installation et lancement
1. Extraire l’archive.
2. Ouvrir `index.html` dans un navigateur moderne.

Pour un serveur local : `python -m http.server 8000`, puis ouvrir `http://localhost:8000`.

## Configuration
Les textes, le nom du site et les descriptions des notions sont centralisés dans `assets/js/site-data.js`. Les styles sont dans `assets/css/styles.css`.

## Tests
Aucun framework de test n'est nécessaire. Vérifier les sept onglets, les contrôles, la pause/reprise, la copie CSS, le thème et le rendu mobile.

## Déploiement
Le site est statique : publier le contenu du dossier sur tout hébergement statique (GitHub Pages, Netlify, Vercel ou serveur web). Adapter la canonical URL et `og:url` à l'URL définitive avant publication.


## Profils et ressources graphiques

La section Contact présente les profils GitHub et LinkedIn. Les illustrations fournies (Mario, Luigi et nuage) sont conservées dans `assets/img/characters/` pour personnalisation et intégration dans les scènes du projet.
