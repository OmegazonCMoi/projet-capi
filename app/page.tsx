"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  buildEstimatedBacklog,
  parseBacklog,
  type Backlog,
} from "@/lib/backlog";
import { evaluateVotes, RULE_NAMES, type Rule } from "@/lib/rules";
import {
  buildSessionSnapshot,
  isAllCoffee,
  parseSessionSnapshot,
} from "@/lib/session";
import {
  CARTES,
  createRound,
  currentPlayer,
  selectCard,
  type Carte,
  type VoteRound,
} from "@/lib/vote";

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const BADGE_COLORS = [
  { bg: "#3b82f6", fg: "#93c5fd" },
  { bg: "#22c55e", fg: "#86efac" },
  { bg: "#f59e0b", fg: "#fcd34d" },
  { bg: "#ef4444", fg: "#fca5a5" },
  { bg: "#8b5cf6", fg: "#c4b5fd" },
  { bg: "#06b6d4", fg: "#67e8f9" },
  { bg: "#ec4899", fg: "#f9a8d4" },
  { bg: "#64748b", fg: "#e2e8f0" },
];

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i) * 17) % 997;
  return BADGE_COLORS[h % BADGE_COLORS.length];
}

function withAlpha(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function PlayingCard({
  value,
  onClick,
  size = "md",
}: {
  value: string;
  onClick?: () => void;
  size?: "sm" | "md";
}) {
  const box =
    size === "sm"
      ? "h-20 w-[3.4rem] text-[11px]"
      : "h-28 w-[4.6rem] text-xs sm:h-32 sm:w-[5.2rem] sm:text-sm";
  const center = size === "sm" ? "text-lg" : "text-2xl sm:text-3xl";
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `Carte ${value}` : undefined}
      className={`relative shrink-0 rounded-xl border border-zinc-300/80 bg-[#fffdf8] font-semibold text-zinc-900 shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.12)] ${box} ${onClick ? "transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)] active:translate-y-0" : ""}`}
    >
      <span className="absolute top-1.5 left-2 leading-none">{value}</span>
      <span
        className={`flex h-full items-center justify-center font-bold ${center}`}
      >
        {value}
      </span>
      <span className="absolute right-2 bottom-1.5 rotate-180 leading-none">
        {value}
      </span>
    </Tag>
  );
}

export default function Home() {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<string[]>([]);
  const [backlog, setBacklog] = useState<Backlog | null>(null);
  const [error, setError] = useState("");
  const [featureIndex, setFeatureIndex] = useState(0);
  const [round, setRound] = useState<VoteRound | null>(null);
  const [rule, setRule] = useState<Rule>("median");
  const [tour, setTour] = useState(1);
  const [estimates, setEstimates] = useState<Record<string, string>>({});

  const ready = players.length > 0 && backlog !== null;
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

  function addPlayer(e: React.FormEvent) {
    e.preventDefault();
    if (round) return;
    const n = name.trim();
    if (!n) return;
    setPlayers([...players, n]);
    setName("");
  }

  async function loadBacklog(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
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
    } catch (err) {
      setBacklog(null);
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger le backlog.",
      );
    }
  }

  async function loadSession(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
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
      setFeatureIndex(idx >= 0 ? idx : 0);
      setRound(null);
      setTour(1);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger la sauvegarde.",
      );
    }
  }

  function startVote() {
    setTour(1);
    setRound(createRound(players.length));
  }

  function newTour() {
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

  function nextFeature() {
    if (!backlog) return;
    const next = featureIndex + 1;
    setEstimates(withCurrentEstimate());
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
      `${backlog.projet.replace(/\s+/g, "-").toLowerCase()}-estime.json`,
      buildEstimatedBacklog(backlog, withCurrentEstimate(), rule),
    );
  }

  function saveCoffeeBreak() {
    if (!backlog || !feature) return;
    downloadJson(
      `${backlog.projet.replace(/\s+/g, "-").toLowerCase()}-session.json`,
      buildSessionSnapshot({
        joueurs: players,
        regle: rule,
        backlog,
        estimations: estimates,
        fonctionnaliteCouranteId: feature.id,
      }),
    );
    setPlayers([]);
    setBacklog(null);
    setRound(null);
    setEstimates({});
    setFeatureIndex(0);
    setTour(1);
    setError("");
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-8">
      {!ready ? (
        <>
          <h1 className="text-xl font-medium tracking-tight">Planning Poker</h1>

          <form onSubmit={addPlayer} className="flex max-w-md items-end gap-2">
            <div className="min-w-0 flex-1 [&_>div]:max-w-none">
              <Input
                label="Joueur"
                placeholder="Nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                border
                className="max-w-none"
              />
            </div>
            <Button type="submit" disabled={!name.trim()}>
              Ajouter
            </Button>
          </form>

          <ul className="max-w-md space-y-2 text-sm">
            {players.map((p, i) => (
              <li key={i} className="flex items-center justify-between gap-2">
                <span>{p}</span>
                <Button
                  type="button"
                  variant="ghost"
                  style="secondary"
                  size="sm"
                  onClick={() => setPlayers(players.filter((_, j) => j !== i))}
                >
                  Retirer
                </Button>
              </li>
            ))}
          </ul>

          <div className="max-w-md space-y-3">
            <label className="block text-xs font-medium text-zinc-400">
              Backlog JSON
              <input
                type="file"
                accept=".json,application/json"
                onChange={loadBacklog}
                className="mt-1.5 block w-full text-sm text-zinc-300 file:mr-3 file:rounded-2xl file:border-0 file:bg-zinc-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-900"
              />
            </label>
            <label className="block text-xs font-medium text-zinc-400">
              Reprendre une session
              <input
                type="file"
                accept=".json,application/json"
                onChange={loadSession}
                className="mt-1.5 block w-full text-sm text-zinc-300 file:mr-3 file:rounded-2xl file:border-0 file:bg-zinc-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-900"
              />
            </label>
            {error ? <p className="text-sm text-[#f87171]">{error}</p> : null}
          </div>

          <label className="block max-w-md text-xs font-medium text-zinc-400">
            Règle (à partir du 2e tour)
            <select
              value={rule}
              onChange={(e) => setRule(e.target.value as Rule)}
              className="mt-1.5 block w-full rounded-2xl bg-zinc-900 px-4 py-2 text-sm text-zinc-100"
            >
              {RULE_NAMES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : null}

      {ready && feature ? (
        <section className="space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {players.map((p, i) => {
              const c = colorFor(p);
              return (
                <span
                  key={`${p}-${i}`}
                  className={`rounded-full px-3 py-1 text-sm font-medium ${turn === i ? "font-semibold" : ""}`}
                  style={{ background: withAlpha(c.bg, 0.3), color: c.fg }}
                >
                  {p}
                </span>
              );
            })}
          </div>

          <div className="space-y-1">
            <p className="text-xs text-zinc-400">
              {backlog.projet} · {featureIndex + 1}/
              {backlog.fonctionnalites.length}
            </p>
            <p className="text-lg font-medium tracking-tight">
              {feature.id} — {feature.titre}
            </p>
          </div>

          {!round ? (
            <Button type="button" onClick={startVote}>
              Lancer le vote
            </Button>
          ) : null}

          {round && !round.revealed && turn !== null ? (
            <div className="space-y-4">
              <p className="text-sm text-zinc-500" aria-live="polite">
                À <span className="font-bold text-white">{players[turn]}</span> de voter
              </p>
              <div
                className="flex flex-wrap justify-center gap-3 sm:gap-4"
                role="group"
                aria-label={`Cartes pour ${players[turn]}`}
              >
                {CARTES.map((c) => (
                  <PlayingCard key={c} value={c} onClick={() => vote(c)} />
                ))}
              </div>
            </div>
          ) : null}

          {round?.revealed ? (
            <div className="space-y-5" aria-live="polite">
              <p className="text-sm font-medium">Résultats · tour {tour}</p>
              <ul className="flex flex-wrap justify-center gap-6">
                {players.map((p, i) => (
                  <li key={`${p}-${i}`} className="flex flex-col items-center gap-2">
                    <span className="font-bold text-white">
                      {p}
                    </span>
                    <PlayingCard value={round.votes[i] ?? "?"} size="sm" />
                  </li>
                ))}
              </ul>
              {coffeeBreak ? (
                <>
                  <p className="text-sm text-zinc-400">
                    Pause café : la session va être sauvegardée.
                  </p>
                  <Button type="button" onClick={saveCoffeeBreak}>
                    Sauvegarder et quitter
                  </Button>
                </>
              ) : result?.status === "revote" ? (
                <>
                  <p className="text-sm text-zinc-400">Pas de consensus.</p>
                  <Button type="button" onClick={newTour}>
                    Nouveau tour
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm">
                    Estimation validée :{" "}
                    <span className="font-bold text-white">{result?.value}</span>
                  </p>
                  {done ? (
                    <>
                      <p className="text-sm text-zinc-400">Backlog terminé.</p>
                      <Button type="button" onClick={downloadEstimatedBacklog}>
                        Télécharger le backlog JSON
                      </Button>
                    </>
                  ) : (
                    <Button type="button" onClick={nextFeature}>
                      Fonctionnalité suivante
                    </Button>
                  )}
                </>
              )}
            </div>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
