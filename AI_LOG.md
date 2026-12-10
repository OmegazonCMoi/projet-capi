# AI_LOG.md

Une entrée par tâche. Quatre points seulement — l'historique Git donne le reste.

| Outil | Modèle | Mode |
|---|---|---|
| Cursor | Composer 2.5 | agent |
| Claude Code | Opus 5.5 | agent |
| ChatGPT | GPT-6.2 | chat |

Instructions agent versionnées : `AGENTS.md`

## Entrées

### 2026-11-02 — Interface joueurs (style Uber) (US-01a)

- **Demande** : interface simple style Uber pour ajouter des joueurs et saisir leur nom.
- **Résultat** : modifié (UI reprise ensuite).
- **Vérifié** : lecture de la page / styles / R1 ; pas de test UI.
- **Changé / rejeté** : formulaire + liste en état local ; thème noir/vert. Pas de votes ni persistance.

### 2026-11-02 — Refonte UI puis Minimalist Components (US-01a)

- **Demande** : UI jugée horrible → refaire, puis s'aligner sur https://minimalist-components.vercel.app/
- **Résultat** : modifié (tailles ajustées après coup : trop gros → trop petit → `md`).
- **Vérifié** : docs CLI Minimalist ; build.
- **Changé / rejeté** : kit Button/Input ; style Uber custom abandonné ; centrage vertical gardé.

### 2026-11-02 — Chargement backlog JSON (US-01b)

- **Demande** : charger un backlog `{ projet, fonctionnalites: [{ id, titre }] }` avec erreurs claires (fichier absent, JSON invalide, backlog vide).
- **Résultat** : accepté.
- **Vérifié** : lecture de `parseBacklog` + branchement UI ; exemple `exemples/backlog-bibliotheque.json`.
- **Changé / rejeté** : `lib/backlog.ts` + input fichier sur la page ; messages d'erreur sans plantage. Pas de collage texte.

### 2026-11-05 — Votes (US-05)

- **Demande** : sélectionner une carte par joueur, révéler les résultats quand tout le monde a voté ; logique hors UI.
- **Résultat** : accepté.
- **Vérifié** : lecture UI et test en local ; pas de test.
- **Changé / rejeté** : `lib/vote.ts` + section vote dans `page.tsx`. Pas de règles de validation, export ni café.

### 2026-11-05 — UI session (badges + cartes) (US-05)

- **Demande** : cacher le setup une fois prêt ; badges pastel en ligne ; vraies cartes de jeu.
- **Résultat** : accepté.
- **Vérifié** : lecture UI ; pas de test visuel.
- **Changé / rejeté** : setup masqué si `ready` ; pastels stables par nom ; `PlayingCard` CSS. Pas de lib externe.

### 2026-11-19 — Moteur de règles + branchement (US-02, US-03, US-04)

- **Demande** : implémenter `evaluateVotes` avec `tests/rule.test.ts` comme spécification, puis le brancher après la révélation (validée ou nouveau tour, 1er tour à l'unanimité).
- **Résultat** : accepté.
- **Vérifié** : 6/6 tests verts sans modifier les tests ; `tsc` + `eslint` OK ; CI de la PR.
- **Changé / rejeté** : règles = table `RULES` (une fonction par règle) ; tri médiane selon l'ordre des cartes ; sélecteur de règle + compteur de tour dans `page.tsx`. Ajouter une règle = ajouter une entrée dans `RULES`, sans modifier `strict` ni `median`.

### 2026-11-29 — Export backlog JSON (US-06a)

- **Demande** : télécharger le backlog estimé en JSON en fin de partie.
- **Résultat** : accepté.
- **Vérifié** : `tests/backlog.test.ts` ; `tsc --noEmit`.
- **Changé / rejeté** : `buildEstimatedBacklog` + bouton fin de partie. Pas de sauvegarde café / reprise.

### 2026-11-29 — Règle majorité absolue (US-03)

- **Demande** : ajouter une 3e règle « majorité absolue ».
- **Résultat** : accepté.
- **Vérifié** : `npm test -- tests/rule.test.ts`.
- **Changé / rejeté** : entrée `majority` dans `RULES` (> 50 %). `strict` / `median` inchangés ; sélecteur via `RULE_NAMES`.

### 2026-11-30 — Export avec règle + session café (US-06a, US-06b)

- **Demande** : export JSON final avec estimations et règle choisie ; pause café (sauvegarde) et reprise depuis le menu.
- **Résultat** : accepté.
- **Vérifié** : lecture du flux UI (export, café, reprise) ; `tsc --noEmit`.
- **Changé / rejeté** : `buildEstimatedBacklog` inclut `regle` ; `lib/session.ts` (détection café, snapshot, parse) branché dans `page.tsx`. Pas d’autre persistance serveur.

### 2026-12-10 — Mise à jour Next.js 16.5.1 (issue #8)

- **Demande** : mettre Next.js à jour vers la dernière version pour corriger les vulnérabilités.
- **Résultat** : accepté (PR #10).
- **Vérifié** : `npm audit` avant/après (7 failles `next` ≤ 16.4.4 corrigées) ; build, tests, lint ; CI.
- **Changé / rejeté** : `next` + `eslint-config-next` en 16.5.1 ; React inchangé, pas de codemod (version mineure). Alertes restantes sur des dépendances de dev hors périmètre.

### 2026-12-10 — Refactor de `page.tsx` (issue #7)

- **Demande** : rendre `app/page.tsx` plus lisible sans changer le comportement ni l'apparence.
- **Résultat** : modifié (test d'intégration de la page proposé puis rejeté).
- **Vérifié** : tests existants, `tsc --noEmit`, `eslint`, build ; CI de la PR #11.
- **Changé / rejeté** : `page.tsx` 430 → 70 lignes ; état et actions dans le hook `lib/use-planning-poker.ts` ; composants `SetupPanel`, `PlayerBadges`, `VotingCards` / `RoundResults`, `PlayingCard` ; `downloadJson` + `slugify` dans `lib/download.ts`. Markup et classes inchangés.

### 2026-12-10 — Minimum 2 joueurs (US-01a)

- **Demande** : empêcher de lancer une partie avec un seul joueur.
- **Résultat** : accepté.
- **Vérifié** : `tsc --noEmit`, `eslint`, tests existants.
- **Changé / rejeté** : constante `MIN_PLAYERS = 2` dans `lib/vote.ts` ; la partie ne démarre (`ready`) qu'à partir de 2 joueurs ; message « Au moins 2 joueurs pour lancer la partie. » dans l'écran de configuration.

### 2026-12-10 — Audit interface et éthique (votes cachés, choix orientés, clavier) (US-01a, US-03, US-05)

- **Demande** : vérifier que les votes sont cachés avant révélation, qu'aucun choix n'est orienté et que le jeu est utilisable au clavier ; corriger les points 1, 2 et 3 de l'audit.
- **Résultat** : modifié (audit complet proposé, seuls 3 correctifs retenus ; « Valider mon vote » et « Revoter » en pause café écartés).
- **Vérifié** : lecture du code ; `tsc --noEmit`, `eslint`, tests existants, build. Pas de test navigateur.
- **Changé / rejeté** :
  1. Fuite du vote par le focus : la main est remontée à chaque joueur (`key={turn}`), le focus va sur « À X de voter ».
  2. Règle imposée par défaut : la partie ne démarre plus automatiquement, bouton « Commencer la partie » ; backlog chargé affiché ; règle affichée pendant la partie.
  3. Clavier : focus placé sur le titre de la fonctionnalité, les cartes ou les résultats à chaque étape (`lib/use-focus-on-mount.ts`) ; focus rendu au champ après « Ajouter » ; label « Joueur » relié au champ.

### 2026-12-10 — Historique des tours

- **Demande** : conserver et exporter les votes de chaque tour.
- **Résultat** : accepté.
- **Vérifié** : tests `addTour`, export avec `tours`, sauvegarde/reprise avec historique, ancienne sauvegarde sans historique, historique invalide refusé ; `tsc --noEmit`, `eslint`, build.
- **Changé / rejeté** : `addTour` + types `Tour` / `Historique` dans `lib/backlog.ts` ; chaque fonctionnalité exportée a un champ `tours` (`[{ tour, votes: [{ joueur, vote }] }]`). Historique aussi sauvegardé à la pause café et restauré à la reprise (absent = vide, pour les anciennes sauvegardes). Pas d'affichage de l'historique dans l'interface.


### 2026-12-10 — `docs(R0)` : clarification des cas d'utilisation

- **Demande** : corriger les cas d'utilisation, leurs étapes et les références aux user stories.
- **Résultat** : documentation corrigée.
- **Vérifié** : comparaison du diff Git ; pas de test applicatif (documentation uniquement).
- **Changé / rejeté** : vote déplacé dans CU-02 ; reprise de session ajoutée au scénario ; extensions renumérotées ; références des US et règles de validation réalignées.

### 2026-12-10 — `docs(R1)` et `docs(R2)` : corrections des livrables

- **Demande** : corriger les références, les données de retour réflexif et les justifications des décisions.
- **Résultat** : documents mis à jour.
- **Vérifié** : comparaison des diffs Git ; pas de test applicatif (documentation uniquement).
- **Changé / rejeté** : R1 précise US-02 comme référence à 2 points et fixe la moyenne à 1,33 tour ; R2 passe à la séance 2, présente 10 cas et justifie les décisions ajoutées.

### 2026-12-10 — `chore(exemples)` / `docs(readme)` : exemples JSON

- **Demande** : fournir des exemples représentatifs et corriger leur présentation dans le README.
- **Résultat** : exemples et documentation ajoutés ou corrigés.
- **Vérifié** : inspection des fichiers JSON et des diffs README ; pas de test applicatif dédié.
- **Changé / rejeté** : ajout d'un backlog estimé et d'une session sauvegardée ; liens vers les trois exemples dans le README ; structure et valeurs des exemples JSON de sauvegarde et de session remises en cohérence.

### 2026-12-10 — `ci` : sécurisation du workflow GitHub Pages

- **Demande** : réduire les permissions du workflow et figer les dépendances d'actions.
- **Résultat** : workflow mis à jour.
- **Vérifié** : inspection du diff Git ; aucune exécution CI attribuée à cette modification dans le journal.
- **Changé / rejeté** : suppression de la permission `actions: write` ; actions `upload-pages-artifact` et `deploy-pages` référencées par SHA plutôt que par tag.


## Bilan (séance 4)

- Nombre d'entrées / rejetées ou corrigées :
- Temps gagné grâce à l'IA :
- Temps perdu à cause de l'IA :
