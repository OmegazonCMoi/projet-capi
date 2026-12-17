# ADR-02 : « Décisions sur les règles de validation »

- **Date** : 17/12
- **Statut** : acceptée
- **Auteurs** : Fabian et Maély
- **Liens** :
  - US : US-02, US-03
  - CA : CA-02.3, CA-03.2, CA-03.3, CA-03.4, CA-03.5 ([R1](../../rendus/R1.md))
  - Table de décision : lignes 6 à 10 ([R2](../../rendus/R2.md))

## Contexte

Pour les règles de validation, le sujet ne précisait pas comment elles devaient être explicitement programmées. Par conséquent, nous avons dû prendre différents choix d'implémentation : 
   - Condition de validation par la médiane
- Gestion de la carte "?"
- Condition de validation par majorité absolue

## Options envisagées

1. **Médiane** : retenir la valeur inférieure pour éviter une surestimation, ou la valeur supérieure pour limiter le risque de sous-estimation.
2. **Carte "?"** : ignorer le vote pour faciliter la validation, ou relancer un tour pour permettre aux participants de discuter de leurs incertitudes.
3. **Majorité absolue** : retenir la valeur la plus votée pour accélérer la validation, ou exiger plus de la moitié des votes, au risque de multiplier les tours.

## Décision

Pour la médiane, nous avons choisr de retenir la valeur supérieure la plus proche de la médiane afin de conserver une estimation correspondant à une carte disponible. En règle stricte, la présence de la carte "?" sans unanimité entraîne un nouveau tour pour permettre la discussion. Enfin, pour la règle de majorité absolue, une estimation est validée lorsqu'elle obtient plus de la moitié des votes ; dans le cas contraire, un nouveau tour est lancé.

## Conséquences

- Positives :
  - Limite les risques de sous-estimation en règle médiane
  - Favorise les échanges entre les participants
  - Réduit le nombre de tours lorsqu'une majorité absolue est atteinte
- **Négatives** (ce que l'on accepte de perdre) :
  - Risque de surestimation avec l'arrondi supérieur pour la médiane
  - Augmentation du nombre de tours en cas de désaccord
  - Prise en compte limitée des votes minoritaires
- Ce qui nous ferait revenir sur cette décision :
  - Des surestimations trop fréquentes
  - Des sessions trop longues
