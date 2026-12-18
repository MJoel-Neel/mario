/* Toutes les informations éditoriales modifiables sont centralisées ici. */
window.SITE_DATA = {
  name: "Mario Motion Lab",
  tagline: "Laboratoire interactif d’animations CSS",
  author: "Projet pédagogique personnel",
  description: "Une bibliothèque interactive pour explorer les animations CSS.",
  concepts: [
    {id:"keyframes",title:"Keyframes",short:"Les étapes d’une animation",description:"Définissez les états de départ, d’arrivée et les étapes intermédiaires avec @keyframes.",detail:"Les keyframes décrivent les valeurs CSS à différents instants. Le navigateur interpole les valeurs entre les étapes.",icon:"✳",kind:"move"},
    {id:"direction",title:"Animation direction",short:"Le sens de lecture",description:"Inversez ou alternez le sens de lecture de l’animation.",detail:"animation-direction accepte normal, reverse, alternate et alternate-reverse.",icon:"↔",kind:"direction"},
    {id:"fill",title:"Animation fill-mode",short:"L’état avant et après",description:"Choisissez si les styles de l’animation s’appliquent avant son départ ou après sa fin.",detail:"none, forwards, backwards et both contrôlent les styles appliqués hors de la période active.",icon:"◷",kind:"fill"},
    {id:"timing",title:"Timing function",short:"Le rythme du mouvement",description:"Comparez les courbes linear, ease, ease-in, ease-out et les courbes personnalisées.",detail:"animation-timing-function définit la progression temporelle entre deux keyframes.",icon:"⌁",kind:"timing"},
    {id:"repeat",title:"Répétition",short:"Une ou plusieurs fois",description:"Définissez le nombre de cycles ou répétez indéfiniment.",detail:"animation-iteration-count accepte un nombre ou infinite. Les valeurs décimales permettent aussi des cycles partiels.",icon:"⟳",kind:"repeat"},
    {id:"shorthand",title:"Shorthand",short:"La syntaxe raccourcie",description:"Regroupez les propriétés principales dans la déclaration animation.",detail:"La propriété animation est un raccourci pratique pour le nom, la durée, la fonction de rythme, le délai, le nombre de cycles, la direction et le fill-mode.",icon:"⌘",kind:"shorthand"},
    {id:"chaining",title:"Animations combinées",short:"Plusieurs mouvements à la fois",description:"Combinez déplacement, rotation et rebond dans une même séquence.",detail:"Plusieurs animations peuvent être séparées par des virgules. Évitez de faire écrire des animations concurrentes sur la même propriété.",icon:"✣",kind:"chaining"}
  ]
};