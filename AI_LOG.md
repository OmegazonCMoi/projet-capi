# AI_LOG.md

Une entrée par tâche. Quatre points seulement — l'historique Git donne le reste.

| Outil | Modèle | Mode |
|---|---|---|
| Cursor | Composer | agent |

Instructions agent versionnées : `AGENTS.md`

## Entrées

### 2026-11-02 — Interface joueurs (style Uber)

- **Demande** : interface simple style Uber pour ajouter des joueurs et saisir leur nom.
- **Résultat** : modifié (UI reprise ensuite).
- **Vérifié** : lecture de la page / styles / R1 ; pas de test UI.
- **Changé / rejeté** : formulaire + liste en état local ; thème noir/vert. Pas de votes ni persistance.

### 2026-11-02 — Refonte UI puis Minimalist Components

- **Demande** : UI jugée horrible → refaire, puis s'aligner sur https://minimalist-components.vercel.app/
- **Résultat** : modifié (tailles ajustées après coup : trop gros → trop petit → `md`).
- **Vérifié** : docs CLI Minimalist ; build.
- **Changé / rejeté** : kit Button/Input ; style Uber custom abandonné ; centrage vertical gardé.

### 2026-11-02 — Chargement backlog JSON

- **Demande** : charger un backlog `{ projet, fonctionnalites: [{ id, titre }] }` avec erreurs claires (fichier absent, JSON invalide, backlog vide).
- **Résultat** : accepté.
- **Vérifié** : lecture de `parseBacklog` + branchement UI ; exemple `exemples/backlog-bibliotheque.json`.
- **Changé / rejeté** : `lib/backlog.ts` + input fichier sur la page ; messages d'erreur sans plantage. Pas de collage texte.

## Bilan (séance 4)

- Nombre d'entrées / rejetées ou corrigées :
- Temps gagné grâce à l'IA :
- Temps perdu à cause de l'IA :
