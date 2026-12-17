# ADR-01 : **Choix du langage et de l'organisation du code**

- **Date** : 17/12/2026
- **Statut** : Acceptée
- **Auteurs** : Fabian et Maély
- **Liens** : [Issue #8](https://github.com/OmegazonCMoi/projet-capi/issues/8)

## Contexte

Nous devions trouver des outils de développement adaptés au projet : au temps qu'on avait devant nous, à ce qu'on savait déjà faire en binôme et aux critères FURPS (fonctionnels et non fonctionnels).

Ce choix visait à construire une application web moderne avec un code propre, simple à garder à jour et prêt à grandir. On voulait aussi pouvoir avancer facilement à deux, sans perdre de temps dans la configuration de départ.

## Options envisagées

**Option 1 : Next.js (TypeScript / React)**

- **Avantages :** Avec ça, on fabrique des interfaces réactives et actuelles. TypeScript ajoute un typage statique qui fait ressortir les erreurs plus tôt, et le framework fournit déjà une bonne structure ainsi que plein d'outils de base.
- **Inconvénients :** Il faut prendre le temps de comprendre comment fonctionne Next.js, surtout son routage et la différence entre *Server Components* et *Client Components*.

**Option 2 : Symfony (PHP)**

- **Avantages :** C'est un framework solide et bien cadré, livré avec plein d'outils prêts pour le backend. Il aide à ranger le code proprement et profite d'un écosystème très fourni.
- **Inconvénients :** Il faut passer du temps sur la configuration et bien connaître ses dépendances. Et si on veut une interface très réactive, il faut souvent ajouter d'autres outils à côté.

## Décision

Nous sommes partis sur Next.js avec TypeScript, au-dessus de React, pour coder l'application. On a ainsi une base moderne, des composants bien séparés et une organisation qui colle vraiment à ce qu'on voulait faire.

## Conséquences

- Positives :
  - Une architecture structurée et modulaire.
  - Un typage statique limitant certaines erreurs.
  - Une bonne réutilisabilité des composants.
- **Négatives** (ce que l'on accepte de perdre) :
  - Une dépendance à l'écosystème JavaScript / TypeScript.
  - Certaines fonctionnalités backend nécessitent une configuration ou des outils complémentaires.
- Ce qui nous ferait revenir sur cette décision :
  - Pour l'instant, rien ne nous pousse à changer d'avis. Next.js fait le travail et reste la meilleure option pour notre projet, vu nos objectifs, ce qu'on sait faire et le temps qu'on a. On ne reviendrait sur ce choix que si un gros blocage technique imprévu tombait en cours de route.
