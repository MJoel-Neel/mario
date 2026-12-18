# Guide d'utilisation

## Démarrer
Extrayez l'archive puis ouvrez `index.html`. Aucun `npm install` n'est requis. Pour lancer un serveur local : `python -m http.server 8000`, puis rendez-vous sur `http://localhost:8000`.

## Utiliser le laboratoire
Choisissez une notion dans la colonne de gauche. Ajustez durée, délai, nombre de répétitions, fonction de rythme, direction, fill-mode, amplitude et rotation. Utilisez Pause/Reprendre, Rejouer ou Réinitialiser. Le bloc « CSS généré » affiche la règle correspondante ; le bouton permet de la copier si le navigateur autorise l'accès au presse-papiers.

## Modifier les informations
Éditez `assets/js/site-data.js` pour changer le nom, le descriptif et les contenus des notions. Modifiez `assets/css/styles.css` pour les couleurs et la présentation.

## Dépannage
- Si les scripts ne se chargent pas, vérifiez que les dossiers `assets/js` et `assets/css` ont conservé leur emplacement.
- Si la copie ne fonctionne pas en ouverture locale, utilisez un navigateur et un contexte autorisant Clipboard API ou copiez le code manuellement.
- Si une animation semble figée, vérifiez qu'elle n'est pas en pause et relancez-la.
