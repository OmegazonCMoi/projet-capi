import { CARTES } from "./vote";

export type RuleResult = {
  status: "validated" | "revote";
  value: string | null;
};

const REVOTE: RuleResult = { status: "revote", value: null };

// Trie selon l'ordre du jeu de cartes, pour gérer "1/2", "?" et "☕".
const rank = (v: string) => (CARTES as readonly string[]).indexOf(v);

// Ajouter une règle = ajouter une entrée ici, sans toucher aux autres.
const RULES = {
  strict: (votes: string[]): RuleResult =>
    votes.every((v) => v === votes[0])
      ? { status: "validated", value: votes[0] }
      : REVOTE,
  median: (votes: string[]): RuleResult => {
    const sorted = [...votes].sort((a, b) => rank(a) - rank(b));
    return { status: "validated", value: sorted[Math.floor(sorted.length / 2)] };
  },
  // > 50 % des votes sur la même valeur.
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
