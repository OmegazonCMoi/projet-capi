import type { Rule } from "./rules";

export type Fonctionnalite = { id: string; titre: string };

export type Backlog = {
  projet: string;
  fonctionnalites: Fonctionnalite[];
};

export type BacklogEstime = {
  projet: string;
  regle: Rule;
  fonctionnalites: (Fonctionnalite & { estimation: string })[];
};

export function buildEstimatedBacklog(
  backlog: Backlog,
  estimates: Record<string, string>,
  regle: Rule,
): BacklogEstime {
  return {
    projet: backlog.projet,
    regle,
    fonctionnalites: backlog.fonctionnalites.map((f) => ({
      ...f,
      estimation: estimates[f.id] ?? "",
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
