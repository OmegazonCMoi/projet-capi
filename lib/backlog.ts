import type { Rule } from "./rules";

export type Fonctionnalite = { id: string; titre: string };

export type Backlog = {
  projet: string;
  fonctionnalites: Fonctionnalite[];
};

/** Votes révélés d'un tour, dans l'ordre des joueurs. */
export type Tour = {
  tour: number;
  votes: { joueur: string; vote: string }[];
};

/** Tours joués, par id de fonctionnalité. */
export type Historique = Record<string, Tour[]>;

/** Ajoute à l'historique un tour révélé (votes dans l'ordre des joueurs), sans modifier l'original. */
export function addTour(
  historique: Historique,
  featureId: string,
  tour: number,
  joueurs: string[],
  votes: string[],
): Historique {
  const entry: Tour = {
    tour,
    votes: joueurs.map((joueur, i) => ({ joueur, vote: votes[i] })),
  };
  return {
    ...historique,
    [featureId]: [...(historique[featureId] ?? []), entry],
  };
}

export type BacklogEstime = {
  projet: string;
  regle: Rule;
  fonctionnalites: (Fonctionnalite & { estimation: string; tours: Tour[] })[];
};

export function buildEstimatedBacklog(
  backlog: Backlog,
  estimates: Record<string, string>,
  regle: Rule,
  historique: Historique = {},
): BacklogEstime {
  return {
    projet: backlog.projet,
    regle,
    fonctionnalites: backlog.fonctionnalites.map((f) => ({
      ...f,
      estimation: estimates[f.id] ?? "",
      tours: historique[f.id] ?? [],
    })),
  };
}

export function parseBacklog(raw: string): Backlog {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("JSON invalide : le fichier n'est pas un JSON correct.");
  }

  if (!data || typeof data !== "object") {
    throw new Error("Backlog vide : le fichier ne contient pas de backlog.");
  }

  const backlog = data as Backlog;
  if (!backlog.projet?.trim() || !backlog.fonctionnalites?.length) {
    throw new Error(
      "Backlog vide : il faut un projet et au moins une fonctionnalité.",
    );
  }

  return backlog;
}
