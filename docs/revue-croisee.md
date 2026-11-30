# Revue croisée

> Dépôt relu : **B4-9** (binôme du dépôt relu). Auteurs de la revue : **Fabian** et **Maély**.

## Grille (5 points)

Pour chaque point : **OK / À améliorer / Problème**, avec **une référence précise** (fichier, ligne ou fonction).

| #   | Point                                                                                                                     | Verdict     | Référence et remarque    |
| --- | ------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------------------ |
| 1   | **Lancement** : le README suffit-il pour lancer l'application et les tests ?                                              | OK          | README.md                |
| 2   | **Séparation** : logique (règles, partie) séparée de l'interface, règles testables sans interface ?                       | OK          | src/core/rules           |
| 3   | **Règles** : premier tour à l'unanimité respecté ? (une ligne de leur table vérifiée à la main dans le code : laquelle ?) | À améliorer | src/core/rules.js:45     |
| 4   | **Tests** : correspondent-ils aux critères d'acceptation ? Un cas limite manque-t-il ?                                    | OK          | src/core/rules.test.js   |
| 5   | **Code superflu et CI** : code mort, dépendances ou abstractions sans usage ? CI sur push et PR ?                         | OK          | .github/workflows/ci.yml |

## Synthèse (2 phrases)

Avec la sélection de la règle médiane, dans le cas d'une partie avec deux joueurs, l'unanimité est forcément utilisée sans prendre en compte la valeur médiane. Le code reste cependant lisible, sans résidus et bien organisé. LGTM

## Issues ouvertes dans le dépôt relu

- Issue 1 (lien) : https://github.com/Cold-FR/projet-capi-b4-9/issues/10
- Issue 2 (lien) : https://github.com/Cold-FR/projet-capi-b4-9/issues/9