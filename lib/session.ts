import type { Backlog } from "./backlog";
import { RULE_NAMES, type Rule } from "./rules";

export type SessionSnapshot = {
  joueurs: string[];
  regle: Rule;
  backlog: Backlog;
  estimations: Record<string, string>;
  fonctionnaliteCouranteId: string;
};

export function isAllCoffee(votes: string[]): boolean {
  return votes.length > 0 && votes.every((v) => v === "☕");
}

export function buildSessionSnapshot(
  state: SessionSnapshot,
): SessionSnapshot {
  return {
    joueurs: [...state.joueurs],
    regle: state.regle,
    backlog: {
      projet: state.backlog.projet,
      fonctionnalites: state.backlog.fonctionnalites.map((f) => ({ ...f })),
    },
    estimations: { ...state.estimations },
    fonctionnaliteCouranteId: state.fonctionnaliteCouranteId,
  };
}

const isText = (v: unknown): v is string =>
  typeof v === "string" && v.trim() !== "";

export function parseSessionSnapshot(raw: string): SessionSnapshot {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("Sauvegarde invalide : JSON incorrect.");
  }

  if (!data || typeof data !== "object") {
    throw new Error("Sauvegarde invalide.");
  }

  const s = data as Partial<SessionSnapshot>;
  if (
    !Array.isArray(s.joueurs) ||
    s.joueurs.length === 0 ||
    typeof s.regle !== "string" ||
    !RULE_NAMES.includes(s.regle as Rule) ||
    !s.backlog ||
    typeof s.backlog !== "object" ||
    !isText(s.backlog.projet) ||
    !Array.isArray(s.backlog.fonctionnalites) ||
    s.backlog.fonctionnalites.length === 0 ||
    !s.backlog.fonctionnalites.every((f) => f && typeof f === "object") ||
    !s.estimations ||
    typeof s.estimations !== "object" ||
    Array.isArray(s.estimations) ||
    !isText(s.fonctionnaliteCouranteId)
  ) {
    throw new Error("Sauvegarde invalide : champs manquants.");
  }

  return buildSessionSnapshot({
    joueurs: s.joueurs.map(String),
    regle: s.regle as Rule,
    backlog: {
      projet: s.backlog.projet,
      fonctionnalites: s.backlog.fonctionnalites.map((f) => ({
        id: String(f.id),
        titre: String(f.titre),
      })),
    },
    estimations: { ...s.estimations },
    fonctionnaliteCouranteId: s.fonctionnaliteCouranteId,
  });
}
