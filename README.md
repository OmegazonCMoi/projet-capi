![CI](https://github.com/OmegazonCMoi/projet-capi/actions/workflows/ci.yml/badge.svg)

# Planning Poker

Application web pour estimer un backlog en équipe, au Planning Poker.
On charge un backlog JSON, chaque joueur vote avec une carte, et l'app valide l'estimation selon la règle choisie.
À la fin, on exporte le backlog estimé ; une pause café sauvegarde la partie pour la reprendre plus tard.

## Prérequis

- Node.js 26

## Installation, lancement et tests

```bash
npm run setup          # configurer
npm run dev            # lancer sur http://localhost:3000 (fait auto par npm run setup)
npm test               # tests (Vitest)
npm run test:coverage  # tests + couverture
```

## Format du backlog

```json
{
  "projet": "Mon projet",
  "fonctionnalites": [
    { "id": "F1", "titre": "Ajouter un animal" },
    { "id": "F2", "titre": "Consulter la liste des animaux" }
  ]
}
```

## Formats de l'export final et de la sauvegarde café

L'export final reprend le backlog avec l'estimation et les tours de chaque fonctionnalité.  
La sauvegarde café est téléchargée quand tous les joueurs votent ☕ ; on la recharge avec « Reprendre une session ».

```jsonc
{
  "projet": "Mon projet",
  "regle": "median",
  "fonctionnalites": [
    {
      "id": "F1",
      "titre": "Ajouter un animal",
      "estimation": "5",
      "tours": [
        {
          "tour": 1,
          "votes": [
            { "joueur": "Alice", "vote": "5" },
            { "joueur": "Bob", "vote": "5" }
          ]
        }
      ]
    }
  ]
}
```

```jsonc
{
  "joueurs": ["Alice", "Bob"],
  "regle": "median",
  "backlog": {
    "projet": "Mon projet",
    "fonctionnalites": [
      {
        "id": "F1",
        "titre": "Ajouter un animal"
      }
    ]
  },
  "estimations": {},
  "historique": {
    "F1": [
      {
        "tour": 1,
        "votes": [
          { "joueur": "Alice", "vote": "☕" },
          { "joueur": "Bob", "vote": "☕" }
        ]
      }
    ]
  },
  "fonctionnaliteCouranteId": "F1"
}
```

## Fichiers d'exemple

- [exemples/association-animaliere.json](exemples/association-animaliere.json) : un backlog à charger
- [exemples/association-animaliere-session.json](exemples/association-animaliere-session.json) : un backlog mis en pause
- [exemples/association-animaliere-estime.json](exemples/association-animaliere-estime.json) : un backlog estimé

## Règles et sélection

Cartes : 0, 1/2, 1, 2, 3, 5, 8, 13, 20, 40, 100, ? et ☕.

- **premier tour** : toujours à l'unanimité, quelle que soit la règle.
- **strict** : tout le monde vote la même valeur, sinon on revote.
- **median** : on retient la valeur du milieu.
- **majority** : une valeur votée par plus de 50 % des joueurs, sinon on revote.

La règle se choisit dans la liste « Règle (à partir du 2e tour) » de l'écran de configuration. Le code est dans [lib/rules.ts](lib/rules.ts).

## Documentation

Générée par TypeDoc depuis `lib/` et publiée par la CI : [omegazoncmoi.github.io/projet-capi](https://omegazoncmoi.github.io/projet-capi/).

## Choix et limites

**Choix :**

- **Next.js** → Choisi pour bénéficier d’un framework structuré, adapté au développement d’une application web moderne et évolutive et simple à prendre en main pour des personnes ayant des bases en JavaScript.
- **Médiane** → Choisi pour obtenir une estimation collective équilibrée, moins sensible aux votes extrêmes.
- **Mode sombre** → Choisi pour offrir un meilleur confort visuel et une interface agréable lors des sessions d’estimation.

**Limites :**

- **Multijoueur** → L’absence de synchronisation en temps réel limite l’utilisation à un seul appareil.
- **Stockage JSON** → Choisi pour sa simplicité, mais ne permet pas une gestion centralisée et persistante des données.
- **Authentification** → Non implémentée afin de conserver une application simple, sans gestion de comptes ni de permissions.
