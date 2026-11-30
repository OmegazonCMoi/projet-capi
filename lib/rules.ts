import { CARTES } from "./vote";

export type RuleResult = {
  status: "validated" | "revote";
  value: string | null;
};

const REVOTE: RuleResult = { status: "revote", value: null };

// Trie selon l'ordre du jeu de cartes, pour gérer "1/2", "?" et "☕".
const rank = (v: string) => (CARTES as readonly string[]).indexOf(v);

// Ajouter une règle = ajouter une entrée ici, sans toucher aux autres.
export const RULES = {
  /**
   * Applique la règle stricte : tous les joueurs doivent voter
   * pour la même valeur pour valider l'estimation.
   *
   * @param votes - Liste des votes des joueurs.
   * @returns Un résultat validé avec la valeur commune si tous les votes
   * sont identiques, sinon un revote.
   *
   * Décision : R2, ligne 1 (5, 5, 5 → validé).
   * Décision : R2, ligne 2 (5, 5, 8 → revote).
   * Décision : R2, ligne 8 (3, 3, ? → revote).
   */
  strict: (votes: string[]): RuleResult =>
    votes.every((v) => v === votes[0])
      ? { status: "validated", value: votes[0] }
      : REVOTE,

  /**
   * Applique la règle médiane : trie les votes selon leur classement
   * et retient la valeur située à l'indice médian supérieur.
   *
   * @param votes - Liste des votes des joueurs.
   * @returns Un résultat validé contenant la valeur médiane retenue.
   *
   * Décision : R2, ligne 3 (3, 5, 8 → revote au premier tour).
   * Décision : R2, ligne 4 (3, 5, 8 → validé avec 5).
   * Décision : R2, ligne 5 (5, 5, 5 → validé au premier tour).
   * Décision : R2, ligne 6 (3, 5, 8, 13 → validé avec 8).
   * Décision : R2, ligne 7 (3, 3, 5, 5 → validé avec 5).
   */
  median: (votes: string[]): RuleResult => {
    const sorted = [...votes].sort((a, b) => rank(a) - rank(b));
    return { status: "validated", value: sorted[Math.floor(sorted.length / 2)] };
  },

  /**
   * Applique la règle de majorité absolue : une valeur est retenue
   * uniquement si elle représente strictement plus de 50 % des votes.
   *
   * @param votes - Liste des votes des joueurs.
   * @returns Un résultat validé avec la valeur majoritaire si elle dépasse
   * 50 % des votes, sinon un revote.
   *
   * Décision : R2, ligne 9 (3, 5, 5, 5 → validé avec 5).
   * Décision : R2, ligne 10 (3, 8, 13, 40 → revote).
   */
  majority: (votes: string[]): RuleResult => {
    const counts = new Map<string, number>();
    for (const v of votes) counts.set(v, (counts.get(v) ?? 0) + 1);
    const need = votes.length / 2;
    for (const [v, n] of counts) {
      if (n > need) return { status: "validated", value: v };
    }
    return REVOTE;
  },
};

export type Rule = keyof typeof RULES;

export const RULE_NAMES = Object.keys(RULES) as Rule[];

/** Le premier tour se joue toujours à l'unanimité, quelle que soit la règle. */
export function evaluateVotes(
  votes: string[],
  rule: Rule,
  round: number,
): RuleResult {
  if (votes.length === 0) return REVOTE;
  return RULES[round === 1 ? "strict" : rule](votes);
}
