import { describe, it, expect } from "vitest";
import { buildEstimatedBacklog } from "../lib/backlog";

describe("Export backlog estimé", () => {
  it("ajoute l'estimation validée à chaque fonctionnalité", () => {
    const backlog = {
      projet: "Demo",
      fonctionnalites: [
        { id: "F1", titre: "A" },
        { id: "F2", titre: "B" },
      ],
    };

    expect(
      buildEstimatedBacklog(backlog, { F1: "5", F2: "8" }, "median"),
    ).toEqual({
      projet: "Demo",
      regle: "median",
      fonctionnalites: [
        { id: "F1", titre: "A", estimation: "5" },
        { id: "F2", titre: "B", estimation: "8" },
      ],
    });
  });

  it("test_CA_06a_1_export_inclut_regle_et_estimations", () => {
    const backlog = {
      projet: "Bibliothèque en ligne",
      fonctionnalites: [
        { id: "F1", titre: "Rechercher un livre par titre" },
        { id: "F2", titre: "Emprunter un livre disponible" },
        { id: "F3", titre: "Recevoir un rappel avant la date de retour" },
      ],
    };

    const result = buildEstimatedBacklog(
      backlog,
      { F1: "3", F2: "5", F3: "8" },
      "majority",
    );

    expect(result.regle).toBe("majority");
    expect(result.fonctionnalites).toEqual([
      {
        id: "F1",
        titre: "Rechercher un livre par titre",
        estimation: "3",
      },
      {
        id: "F2",
        titre: "Emprunter un livre disponible",
        estimation: "5",
      },
      {
        id: "F3",
        titre: "Recevoir un rappel avant la date de retour",
        estimation: "8",
      },
    ]);
  });
});
