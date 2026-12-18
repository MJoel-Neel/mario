# Architecture

Projet statique sans backend ni base de données.

- `index.html` : structure sémantique et points d'ancrage de l'interface.
- `assets/css/styles.css` : design responsive, scènes et keyframes.
- `assets/js/site-data.js` : source centrale des textes et métadonnées des notions.
- `assets/js/app.js` : navigation, état des contrôles, application des paramètres et génération du CSS.
- `assets/img/` : aperçu social.
- `examples/` : exercices sources d'origine conservés.

Le navigateur charge les deux scripts dans l'ordre : les données sont initialisées avant le code applicatif. Les interactions modifient les styles de l'élément de démonstration ; aucun échange réseau applicatif n'existe.
