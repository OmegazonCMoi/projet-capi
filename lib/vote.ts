export const CARTES = [
  "0",
  "1/2",
  "1",
  "2",
  "3",
  "5",
  "8",
  "13",
  "20",
  "40",
  "100",
  "?",
  "☕",
] as const;

export type Carte = (typeof CARTES)[number];

/** Nombre minimum de joueurs pour lancer une partie. */
export const MIN_PLAYERS = 2;

export type VoteRound = {
  votes: (Carte | null)[];
  revealed: boolean;
};

export function createRound(playerCount: number): VoteRound {
  return {
    votes: Array.from({ length: playerCount }, () => null),
    revealed: false,
  };
}

/** Index du prochain joueur à voter, ou null si le tour est terminé. */
export function currentPlayer(round: VoteRound): number | null {
  if (round.revealed) return null;
  const i = round.votes.findIndex((v) => v === null);
  return i === -1 ? null : i;
}

export function selectCard(round: VoteRound, carte: Carte): VoteRound {
  const i = currentPlayer(round);
  if (i === null) return round;
  const votes = round.votes.map((v, j) => (j === i ? carte : v));
  return { votes, revealed: votes.every((v) => v !== null) };
}
