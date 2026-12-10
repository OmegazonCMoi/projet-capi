import { describe, it, expect } from "vitest";
import {
  isAllCoffee,
  buildSessionSnapshot,
  parseSessionSnapshot,
} from "../lib/session";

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
      fonctionnaliteCouranteId: "F2",
    });

    const restored = parseSessionSnapshot(raw);

    expect(restored.joueurs).toEqual(["Alice", "Bob"]);
    expect(restored.regle).toBe("strict");
    expect(restored.estimations).toEqual({ F1: "3" });
    expect(restored.fonctionnaliteCouranteId).toBe("F2");
    expect(restored.backlog.projet).toBe("Demo");
    expect(restored.backlog.fonctionnalites).toHaveLength(2);
  });

  it("test_CA_06b_1_sauvegarde_invalide_refusee", () => {
    expect(() => parseSessionSnapshot("{")).toThrow();
    expect(() => parseSessionSnapshot("{}")).toThrow();
    expect(() => parseSessionSnapshot('"pas un objet"')).toThrow();
  });
});
