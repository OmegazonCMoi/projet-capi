"use client";

import { PlayerBadges } from "@/components/player-badges";
import { SetupPanel } from "@/components/setup-panel";
import { Button } from "@/components/ui/button";
import { RoundResults, VotingCards } from "@/components/vote-panel";
import { usePlanningPoker } from "@/lib/use-planning-poker";

export default function Home() {
  const game = usePlanningPoker();
  const { players, backlog, feature, round, turn } = game;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-8">
      {!game.ready ? (
        <SetupPanel
          players={players}
          onAddPlayer={game.addPlayer}
          onRemovePlayer={game.removePlayer}
          onBacklogFile={game.loadBacklog}
          onSessionFile={game.loadSession}
          error={game.error}
          rule={game.rule}
          onRuleChange={game.setRule}
        />
      ) : null}

      {game.ready && backlog && feature ? (
        <section className="space-y-8">
          <PlayerBadges players={players} turn={turn} />

          <div className="space-y-1">
            <p className="text-xs text-zinc-400">
              {backlog.projet} · {game.featureIndex + 1}/
              {backlog.fonctionnalites.length}
            </p>
            <p className="text-lg font-medium tracking-tight">
              {feature.id} — {feature.titre}
            </p>
          </div>

          {!round ? (
            <Button type="button" onClick={game.startVote}>
              Lancer le vote
            </Button>
          ) : null}

          {round && !round.revealed && turn !== null ? (
            <VotingCards player={players[turn]} onVote={game.vote} />
          ) : null}

          {round?.revealed ? (
            <RoundResults
              players={players}
              round={round}
              tour={game.tour}
              coffeeBreak={game.coffeeBreak}
              result={game.result}
              done={game.done}
              onSaveCoffeeBreak={game.saveCoffeeBreak}
              onNewTour={game.newTour}
              onNextFeature={game.nextFeature}
              onDownload={game.downloadEstimatedBacklog}
            />
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
