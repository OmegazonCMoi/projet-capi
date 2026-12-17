# Rétrospective

## Partie A : rétrospective de sprint (séance 3, une demi-page)

### Faits

| US prévues            | US terminées                                       | Points prévus | Points réalisés (vélocité) |
| --------------------- | -------------------------------------------------- | ------------- | -------------------------- |
| US-01a, US-01b, US-05 | US-01a, US-01b, US-02, US-03, US-04, US-05, US-06a | 10            | 19                         |

### Start / Stop / Continue

Chacun écrit **seul 1 idée par colonne**, puis mise en commun.

| Start (commencer à faire) | Stop (arrêter de faire) | Continue (continuer à faire) |
| ------------------------- | ----------------------- | ---------------------------- |
| US-06b                    |                         |                              |

### Actions pour le sprint suivant (2 maximum)

| #   | Action concrète et vérifiable           | Comment saura-t-on qu'elle a été faite ? |
| --- | --------------------------------------- | ---------------------------------------- |
| 1   | Réaliser la US-06b (sauvegarde session) | Une fois commit sur GitHub               |
| 2   | Fix les issues ouvertes                 | Une fois l'issue fermée                  |

### CI avec son étape de documentation

[https://github.com/OmegazonCMoi/projet-capi/actions/runs/46457003881](https://github.com/OmegazonCMoi/projet-capi/actions/runs/46457003881)

## Partie B : rétrospective de fin de projet (séance 4, 3 questions)

### 1. Estimation et réalité (3 US)

| US     | Estimation (points) | Temps réel passé | Commentaire                                                               |
| ------ | ------------------- | ---------------- | ------------------------------------------------------------------------- |
| US-01a | 2                   | 30min            | Plus de temps car ajout de la bibliothèque de composants aux même moments |
| US-03  | 3                   | 20min            | Pas de grosse configuration à ajouter sur le moment.                      |
| US-06b | 5                   | 45min            | Sauvegarder la session a été correctement estimé et réalisé.              |

Conclusion sur l'estimation en difficulté (2 lignes) : Nous avons sous-estimé l'estimation de certaines US tout comme nous avons pu en surestimer d'autres.

### 2. Une pratique

Parmi la programmation par paires, les tests écrits avant le code, l'intégration continue et la revue croisée : **laquelle vous a été la plus utile, laquelle vous a le plus gênés ?** Pourquoi, avec un exemple précis de votre projet (3 lignes) :

Le plus utile a été la programmation par paires qui nous a permis de nous concentrer sur des éléments différents (un sur la structure globale et un sur le code) pour ensuite échanger et corriger s'il y avait des erreurs. En revanche, les tests écrits avant le code nous ont davantage mis en difficulté. Cette méthode nous a semblé moins naturelle, notamment en raison de notre manque d'habitude, et nous avons eu plus de mal à nous l'approprier.

### 3. L'IA

- Tâches où elle a fait gagner du temps, et tâches où elle en a fait perdre (d'après `AI_LOG.md`) : 
  - Gain de temps sur l'implémentation d'une interface moderne
  - Perte de temps sur la mise à jour de Next.js
- Nombre de propositions rejetées ou corrigées : 4
- Ce que nous ferions différemment :
  - Donner plus de contexte à l'IA avant de lui attribuer des missions
