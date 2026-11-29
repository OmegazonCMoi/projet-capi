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
      buildEstimatedBacklog(backlog, { F1: "5", F2: "8" }),
    ).toEqual({
      projet: "Demo",
      fonctionnalites: [
        { id: "F1", titre: "A", estimation: "5" },
        { id: "F2", titre: "B", estimation: "8" },
      ],
    });
  });
});
