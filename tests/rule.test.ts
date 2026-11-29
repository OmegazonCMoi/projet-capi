import { describe, it, expect } from "vitest";
import { evaluateVotes } from "../lib/rules";

describe("Moteur de règles", () => {
  it("test_CA_02_1_strict_unanimite", () => {
    const votes = ["5", "5", "5"];

    const result = () => evaluateVotes(votes, "strict", 1);

    expect(result()).toEqual({ status: "validated", value: "5" });
  });

  it("test_CA_02_2_strict_desaccord", () => {
    const votes = ["5", "5", "8"];

    const result = () => evaluateVotes(votes, "strict", 1);

    expect(result()).toEqual({ status: "revote", value: null });
  });

  it("test_CA_03_1_mediane_nombre_impair", () => {
    const votes = ["3", "5", "8"];

    const result = () => evaluateVotes(votes, "median", 2);

    expect(result()).toEqual({ status: "validated", value: "5" });
  });

  it("test_CA_03_2_mediane_nombre_pair", () => {
    const votes = ["3", "5", "8", "13"];

    const result = () => evaluateVotes(votes, "median", 2);

    expect(result()).toEqual({ status: "validated", value: "8" });
  });

  it("test_CA_04_1_unanimite_premier_tour", () => {
    const votes = ["5", "5", "5"];

    const result = () => evaluateVotes(votes, "median", 1);

    expect(result()).toEqual({ status: "validated", value: "5" });
  });

  it("test_CA_04_2_desaccord_premier_tour", () => {
    const votes = ["3", "5", "8"];

    const result = () => evaluateVotes(votes, "median", 1);

    expect(result()).toEqual({ status: "revote", value: null });
  });

  it("test_majority_absolue_validee", () => {
    const votes = ["5", "5", "8"];

    expect(evaluateVotes(votes, "majority", 2)).toEqual({
      status: "validated",
      value: "5",
    });
  });

  it("test_majority_absolue_revote", () => {
    const votes = ["5", "5", "8", "8"];

    expect(evaluateVotes(votes, "majority", 2)).toEqual({
      status: "revote",
      value: null,
    });
  });
});
