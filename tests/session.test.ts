import { describe, it, expect } from "vitest";
import {
  isAllCoffee,
  buildSessionSnapshot,
  parseSessionSnapshot,
} from "../lib/session";

const HISTORIQUE = {
  F1: [
    { tour: 1, votes: [{ joueur: "Alice", vote: "3" }, { joueur: "Bob", vote: "8" }] },
    { tour: 2, votes: [{ joueur: "Alice", vote: "5" }, { joueur: "Bob", vote: "5" }] },
  ],
};

const valide = {
  joueurs: ["Alice", "Bob"],
  regle: "strict",
  backlog: { projet: "Demo", fonctionnalites: [{ id: "F1", titre: "A" }] },
  estimations: {},
  historique: {},
  fonctionnaliteCouranteId: "F1",
};

describe("Carte café et sauvegarde de session", () => {
  it("test_CA_06b_1_tous_cafe_detecte", () => {
    expect(isAllCoffee(["☕", "☕", "☕"])).toBe(true);
  });

  it("test_CA_06b_1_cafe_partiel_refuse", () => {
    expect(isAllCoffee(["☕", "☕", "5"])).toBe(false);
    expect(isAllCoffee(["5", "8", "13"])).toBe(false);
    expect(isAllCoffee([])).toBe(false);
  });

  it("test_CA_06b_1_sauvegarde_etat_complet", () => {
    const snapshot = buildSessionSnapshot({
      joueurs: ["Alice", "Bob", "Chloé"],
      regle: "median",
      backlog: {
        projet: "Bibliothèque en ligne",
        fonctionnalites: [
          { id: "F1", titre: "Rechercher un livre par titre" },
          { id: "F2", titre: "Emprunter un livre disponible" },
          { id: "F3", titre: "Recevoir un rappel avant la date de retour" },
        ],
      },
      estimations: { F1: "5" },
      historique: HISTORIQUE,
      fonctionnaliteCouranteId: "F2",
    });

    expect(snapshot).toEqual({
      joueurs: ["Alice", "Bob", "Chloé"],
      regle: "median",
      backlog: {
        projet: "Bibliothèque en ligne",
        fonctionnalites: [
          { id: "F1", titre: "Rechercher un livre par titre" },
          { id: "F2", titre: "Emprunter un livre disponible" },
          { id: "F3", titre: "Recevoir un rappel avant la date de retour" },
        ],
      },
      estimations: { F1: "5" },
      historique: HISTORIQUE,
      fonctionnaliteCouranteId: "F2",
    });
  });

  it("test_CA_06b_1_reprise_depuis_sauvegarde", () => {
    const raw = JSON.stringify({
      joueurs: ["Alice", "Bob"],
      regle: "strict",
      backlog: {
        projet: "Demo",
        fonctionnalites: [
          { id: "F1", titre: "A" },
          { id: "F2", titre: "B" },
        ],
      },
      estimations: { F1: "3" },
      historique: HISTORIQUE,
      fonctionnaliteCouranteId: "F2",
    });

    const restored = parseSessionSnapshot(raw);

    expect(restored.joueurs).toEqual(["Alice", "Bob"]);
    expect(restored.regle).toBe("strict");
    expect(restored.estimations).toEqual({ F1: "3" });
    expect(restored.fonctionnaliteCouranteId).toBe("F2");
    expect(restored.backlog.projet).toBe("Demo");
    expect(restored.backlog.fonctionnalites).toHaveLength(2);
    expect(restored.historique).toEqual(HISTORIQUE);
  });

  it("test_CA_06b_1_ancienne_sauvegarde_sans_historique", () => {
    const ancienne: Partial<typeof valide> = { ...valide };
    delete ancienne.historique;
    expect(parseSessionSnapshot(JSON.stringify(ancienne)).historique).toEqual({});
  });

  // Refus "propre" = message d'erreur lisible, jamais un TypeError interne.
  it.each([
    ["JSON incorrect", "{"],
    ["null", "null"],
    ["chaîne", '"pas un objet"'],
    ["objet vide", "{}"],
    ["aucun joueur", { ...valide, joueurs: [] }],
    ["règle inconnue", { ...valide, regle: "moyenne" }],
    ["backlog sans fonctionnalité", { ...valide, backlog: { projet: "Demo", fonctionnalites: [] } }],
    ["projet non textuel", { ...valide, backlog: { ...valide.backlog, projet: 42 } }],
    ["fonctionnalité nulle", { ...valide, backlog: { projet: "Demo", fonctionnalites: [null] } }],
    ["estimations en tableau", { ...valide, estimations: ["5"] }],
    ["fonctionnalité courante non textuelle", { ...valide, fonctionnaliteCouranteId: 1 }],
    ["historique en tableau", { ...valide, historique: [] }],
    ["tour sans votes", { ...valide, historique: { F1: [{ tour: 1 }] } }],
    ["vote non textuel", { ...valide, historique: { F1: [{ tour: 1, votes: [{ joueur: "Alice", vote: 5 }] }] } }],
  ])("test_CA_06b_1_sauvegarde_invalide_refusee (%s)", (_, data) => {
    const raw = typeof data === "string" ? data : JSON.stringify(data);
    expect(() => parseSessionSnapshot(raw)).toThrow(/^Sauvegarde invalide/);
  });
});
