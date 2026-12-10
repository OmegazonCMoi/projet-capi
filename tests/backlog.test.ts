import { describe, it, expect } from "vitest";
import { addTour, buildEstimatedBacklog } from "../lib/backlog";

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
        { id: "F1", titre: "A", estimation: "5", tours: [] },
        { id: "F2", titre: "B", estimation: "8", tours: [] },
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
        tours: [],
      },
      {
        id: "F2",
        titre: "Emprunter un livre disponible",
        estimation: "5",
        tours: [],
      },
      {
        id: "F3",
        titre: "Recevoir un rappel avant la date de retour",
        estimation: "8",
        tours: [],
      },
    ]);
  });
});

describe("Historique des tours", () => {
  it("conserve chaque tour révélé, dans l'ordre, avec le vote de chaque joueur", () => {
    let h = addTour({}, "F1", 1, ["Alice", "Bob"], ["3", "8"]);
    h = addTour(h, "F1", 2, ["Alice", "Bob"], ["5", "8"]);
    h = addTour(h, "F2", 1, ["Alice", "Bob"], ["2", "2"]);

    expect(h).toEqual({
      F1: [
        { tour: 1, votes: [{ joueur: "Alice", vote: "3" }, { joueur: "Bob", vote: "8" }] },
        { tour: 2, votes: [{ joueur: "Alice", vote: "5" }, { joueur: "Bob", vote: "8" }] },
      ],
      F2: [{ tour: 1, votes: [{ joueur: "Alice", vote: "2" }, { joueur: "Bob", vote: "2" }] }],
    });
  });

  it("ne modifie pas l'historique d'origine", () => {
    const h = addTour({}, "F1", 1, ["Alice"], ["3"]);
    addTour(h, "F1", 2, ["Alice"], ["5"]);
    expect(h.F1).toHaveLength(1);
  });

  it("exporte les tours de chaque fonctionnalité dans le backlog estimé", () => {
    const backlog = {
      projet: "Demo",
      fonctionnalites: [
        { id: "F1", titre: "A" },
        { id: "F2", titre: "B" },
      ],
    };
    const h = addTour({}, "F1", 1, ["Alice", "Bob"], ["5", "5"]);

    const result = buildEstimatedBacklog(backlog, { F1: "5" }, "strict", h);

    expect(result.fonctionnalites[0].tours).toEqual(h.F1);
    expect(result.fonctionnalites[1].tours).toEqual([]);
  });
});
