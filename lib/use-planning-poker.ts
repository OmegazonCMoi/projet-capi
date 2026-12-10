import { useState } from "react";
import {
  addTour,
  buildEstimatedBacklog,
  parseBacklog,
  type Backlog,
  type Historique,
} from "@/lib/backlog";
import { downloadJson, slugify } from "@/lib/download";
import { evaluateVotes, type Rule } from "@/lib/rules";
import {
  buildSessionSnapshot,
  isAllCoffee,
  parseSessionSnapshot,
} from "@/lib/session";
import {
  createRound,
  currentPlayer,
  MIN_PLAYERS,
  selectCard,
  type Carte,
  type VoteRound,
} from "@/lib/vote";

function errorMessage(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}

/** État et actions d'une partie de Planning Poker : joueurs, backlog, tours de vote, sauvegarde. */
export function usePlanningPoker() {
  const [players, setPlayers] = useState<string[]>([]);
  const [backlog, setBacklog] = useState<Backlog | null>(null);
  const [error, setError] = useState("");
  const [featureIndex, setFeatureIndex] = useState(0);
  const [round, setRound] = useState<VoteRound | null>(null);
  const [rule, setRule] = useState<Rule>("median");
  const [tour, setTour] = useState(1);
  const [estimates, setEstimates] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Historique>({});
  const [started, setStarted] = useState(false);

  const canStart = players.length >= MIN_PLAYERS && backlog !== null;
  const feature = backlog?.fonctionnalites[featureIndex] ?? null;
  const turn = round ? currentPlayer(round) : null;
  const revealedVotes = round?.revealed
    ? round.votes.filter((v): v is Carte => v !== null)
    : null;
  const coffeeBreak = !!revealedVotes && isAllCoffee(revealedVotes);
  const result =
    revealedVotes && !coffeeBreak
      ? evaluateVotes(revealedVotes, rule, tour)
      : null;
  const done =
    !!backlog &&
    featureIndex === backlog.fonctionnalites.length - 1 &&
    result?.status === "validated";

  /** Ajoute un joueur ; renvoie `false` si le nom est vide ou si un vote est en cours. */
  function addPlayer(name: string) {
    const n = name.trim();
    if (round || !n) return false;
    setPlayers([...players, n]);
    return true;
  }

  function removePlayer(index: number) {
    setPlayers(players.filter((_, j) => j !== index));
  }

  async function loadBacklog(file: File | undefined) {
    if (!file) {
      setBacklog(null);
      setError("Fichier absent : choisissez un fichier JSON de backlog.");
      return;
    }
    try {
      setBacklog(parseBacklog(await file.text()));
      setError("");
      setFeatureIndex(0);
      setRound(null);
      setEstimates({});
      setHistory({});
    } catch (err) {
      setBacklog(null);
      setError(errorMessage(err, "Impossible de charger le backlog."));
    }
  }

  async function loadSession(file: File | undefined) {
    if (!file) {
      setError("Fichier absent : choisissez une sauvegarde de session.");
      return;
    }
    try {
      const snap = parseSessionSnapshot(await file.text());
      const idx = snap.backlog.fonctionnalites.findIndex(
        (f) => f.id === snap.fonctionnaliteCouranteId,
      );
      setPlayers(snap.joueurs);
      setRule(snap.regle);
      setBacklog(snap.backlog);
      setEstimates(snap.estimations);
      setHistory(snap.historique);
      setFeatureIndex(idx >= 0 ? idx : 0);
      setRound(null);
      setTour(1);
      setError("");
    } catch (err) {
      setError(errorMessage(err, "Impossible de charger la sauvegarde."));
    }
  }

  // Démarrage explicite : la configuration (dont la règle) reste visible tant qu'on n'a pas lancé.
  function startGame() {
    if (canStart) setStarted(true);
  }

  function startVote() {
    setTour(1);
    setRound(createRound(players.length));
  }

  function newTour() {
    setHistory(withCurrentTour());
    setTour(tour + 1);
    setRound(createRound(players.length));
  }

  function vote(carte: Carte) {
    setRound((r) => (r ? selectCard(r, carte) : r));
  }

  function withCurrentEstimate() {
    if (!feature || result?.status !== "validated" || !result.value) {
      return estimates;
    }
    return { ...estimates, [feature.id]: result.value };
  }

  /** Historique incluant le tour révélé en cours (pas encore enregistré). */
  function withCurrentTour() {
    if (!feature || !revealedVotes) return history;
    return addTour(history, feature.id, tour, players, revealedVotes);
  }

  function nextFeature() {
    if (!backlog) return;
    const next = featureIndex + 1;
    setEstimates(withCurrentEstimate());
    setHistory(withCurrentTour());
    if (next >= backlog.fonctionnalites.length) {
      setRound(null);
      return;
    }
    setFeatureIndex(next);
    setTour(1);
    setRound(createRound(players.length));
  }

  function downloadEstimatedBacklog() {
    if (!backlog) return;
    downloadJson(
      `${slugify(backlog.projet)}-estime.json`,
      buildEstimatedBacklog(
        backlog,
        withCurrentEstimate(),
        rule,
        withCurrentTour(),
      ),
    );
  }

  /** Pause café : télécharge la session en cours puis revient à l'écran de configuration. */
  function saveCoffeeBreak() {
    if (!backlog || !feature) return;
    downloadJson(
      `${slugify(backlog.projet)}-session.json`,
      buildSessionSnapshot({
        joueurs: players,
        regle: rule,
        backlog,
        estimations: estimates,
        historique: withCurrentTour(),
        fonctionnaliteCouranteId: feature.id,
      }),
    );
    setPlayers([]);
    setBacklog(null);
    setRound(null);
    setEstimates({});
    setHistory({});
    setFeatureIndex(0);
    setTour(1);
    setError("");
    setStarted(false);
  }

  return {
    players,
    backlog,
    error,
    featureIndex,
    feature,
    round,
    rule,
    setRule,
    tour,
    turn,
    coffeeBreak,
    result,
    canStart,
    started,
    done,
    startGame,
    addPlayer,
    removePlayer,
    loadBacklog,
    loadSession,
    startVote,
    newTour,
    vote,
    nextFeature,
    downloadEstimatedBacklog,
    saveCoffeeBreak,
  };
}
