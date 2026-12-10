"use client";

import { PlayerBadges } from "@/components/player-badges";
import { SetupPanel } from "@/components/setup-panel";
import { Button } from "@/components/ui/button";
import {
  FeatureHeader,
  RoundResults,
  VotingCards,
} from "@/components/vote-panel";
import { usePlanningPoker } from "@/lib/use-planning-poker";

export default function Home() {
  const game = usePlanningPoker();
  const { players, backlog, feature, round, turn } = game;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-8">
      {!game.started ? (
        <SetupPanel
          players={players}
          onAddPlayer={game.addPlayer}
          onRemovePlayer={game.removePlayer}
          backlog={backlog}
          onBacklogFile={game.loadBacklog}
          onSessionFile={game.loadSession}
          error={game.error}
          rule={game.rule}
          onRuleChange={game.setRule}
          canStart={game.canStart}
          onStart={game.startGame}
        />
      ) : null}

      {game.started && backlog && feature ? (
        <section className="space-y-8">
          <PlayerBadges players={players} turn={turn} />

          <FeatureHeader
            projet={backlog.projet}
            index={game.featureIndex}
            total={backlog.fonctionnalites.length}
            rule={game.rule}
            feature={feature}
          />

          {!round ? (
            <Button type="button" onClick={game.startVote}>
              Lancer le vote
            </Button>
          ) : null}

          {round && !round.revealed && turn !== null ? (
            <VotingCards key={turn} player={players[turn]} onVote={game.vote} />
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
