export type Rule = "strict" | "median";

export type RuleResult = {
  status: "validated" | "revote";
  value: string | null;
};

export function evaluateVotes(
  votes: string[],
  rule: Rule,
  round: number,
): RuleResult {
  throw new Error("Non implémenté");
}
