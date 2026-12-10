"use client";

import { PlayingCard } from "@/components/playing-card";
import { Button } from "@/components/ui/button";
import type { Fonctionnalite } from "@/lib/backlog";
import type { Rule, RuleResult } from "@/lib/rules";
import { useFocusOnMount } from "@/lib/use-focus-on-mount";
import { CARTES, type Carte, type VoteRound } from "@/lib/vote";

/** Projet, progression, règle choisie et fonctionnalité en cours d'estimation. */
export function FeatureHeader({
  projet,
  index,
  total,
  rule,
  feature,
}: {
  projet: string;
  index: number;
  total: number;
  rule: Rule;
  feature: Fonctionnalite;
}) {
  const titleRef = useFocusOnMount<HTMLParagraphElement>();
  return (
    <div className="space-y-1">
      <p className="text-xs text-zinc-400">
        {projet} · {index + 1}/{total} · règle {rule}
      </p>
      <p
        ref={titleRef}
        tabIndex={-1}
        className="text-lg font-medium tracking-tight outline-none"
      >
        {feature.id} — {feature.titre}
      </p>
    </div>
  );
}

/**
 * Main de cartes du joueur dont c'est le tour.
 * À remonter à chaque joueur (`key`) : sinon le focus resterait sur la carte choisie par le joueur précédent.
 */
export function VotingCards({
  player,
  onVote,
}: {
  player: string;
  onVote: (carte: Carte) => void;
}) {
  const promptRef = useFocusOnMount<HTMLParagraphElement>();
  return (
    <div className="space-y-4">
      <p
        ref={promptRef}
        tabIndex={-1}
        className="text-sm text-zinc-500 outline-none"
        aria-live="polite"
      >
        À <span className="font-bold text-white">{player}</span> de voter
      </p>
      <div
        className="flex flex-wrap justify-center gap-3 sm:gap-4"
        role="group"
        aria-label={`Cartes pour ${player}`}
      >
        {CARTES.map((c) => (
          <PlayingCard key={c} value={c} onClick={() => onVote(c)} />
        ))}
      </div>
    </div>
  );
}

/** Votes révélés du tour et action suivante : pause café, nouveau tour ou estimation validée. */
export function RoundResults({
  players,
  round,
  tour,
  coffeeBreak,
  result,
  done,
  onSaveCoffeeBreak,
  onNewTour,
  onNextFeature,
  onDownload,
}: {
  players: string[];
  round: VoteRound;
  tour: number;
  coffeeBreak: boolean;
  result: RuleResult | null;
  done: boolean;
  onSaveCoffeeBreak: () => void;
  onNewTour: () => void;
  onNextFeature: () => void;
  onDownload: () => void;
}) {
  const titleRef = useFocusOnMount<HTMLParagraphElement>();
  return (
    <div className="space-y-5" aria-live="polite">
      <p ref={titleRef} tabIndex={-1} className="text-sm font-medium outline-none">
        Résultats · tour {tour}
      </p>
      <ul className="flex flex-wrap justify-center gap-6">
        {players.map((p, i) => (
          <li key={`${p}-${i}`} className="flex flex-col items-center gap-2">
            <span className="font-bold text-white">{p}</span>
            <PlayingCard value={round.votes[i] ?? "?"} size="sm" />
          </li>
        ))}
      </ul>
      {coffeeBreak ? (
        <>
          <p className="text-sm text-zinc-400">
            Pause café : la session va être sauvegardée.
          </p>
          <Button type="button" onClick={onSaveCoffeeBreak}>
            Sauvegarder et quitter
          </Button>
        </>
      ) : result?.status === "revote" ? (
        <>
          <p className="text-sm text-zinc-400">Pas de consensus.</p>
          <Button type="button" onClick={onNewTour}>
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
              <Button type="button" onClick={onDownload}>
                Télécharger le backlog JSON
              </Button>
            </>
          ) : (
            <Button type="button" onClick={onNextFeature}>
              Fonctionnalité suivante
            </Button>
          )}
        </>
      )}
    </div>
  );
}
