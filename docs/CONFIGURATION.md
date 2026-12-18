# Configuration

## Prérequis
Un navigateur moderne. Python 3 est facultatif pour lancer un serveur local. Aucun service externe ni variable d'environnement n'est requis.

## Personnalisation
- Contenus et identité : `assets/js/site-data.js`.
- Design et responsive : `assets/css/styles.css`.
- Métadonnées SEO : balises du `<head>` dans `index.html`.

Les URL canonical et Open Graph sont relatives à la version locale ; les remplacer par l'URL publique réelle avant mise en production.

## Sécurité
Aucun secret, compte, endpoint privé ou donnée utilisateur n'est utilisé. Les polices Google Fonts sont chargées depuis un service tiers ; retirer l'import correspondant dans le CSS pour un fonctionnement entièrement local.
