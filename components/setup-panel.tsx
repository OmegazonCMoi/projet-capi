"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Backlog } from "@/lib/backlog";
import { RULE_NAMES, type Rule } from "@/lib/rules";
import { MIN_PLAYERS } from "@/lib/vote";

function JsonFileInput({
  label,
  onFile,
}: {
  label: string;
  onFile: (file: File | undefined) => void;
}) {
  return (
    <label className="block text-xs font-medium text-zinc-400">
      {label}
      <input
        type="file"
        accept=".json,application/json"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = ""; // permet de recharger le même fichier
          onFile(file);
        }}
        className="mt-1.5 block w-full text-sm text-zinc-300 file:mr-3 file:rounded-2xl file:border-0 file:bg-zinc-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-900"
      />
    </label>
  );
}

/** Écran de configuration : joueurs, backlog ou session à reprendre, règle de vote. */
export function SetupPanel({
  players,
  onAddPlayer,
  onRemovePlayer,
  backlog,
  onBacklogFile,
  onSessionFile,
  error,
  rule,
  onRuleChange,
  canStart,
  onStart,
}: {
  players: string[];
  onAddPlayer: (name: string) => boolean;
  onRemovePlayer: (index: number) => void;
  backlog: Backlog | null;
  onBacklogFile: (file: File | undefined) => void;
  onSessionFile: (file: File | undefined) => void;
  error: string;
  rule: Rule;
  onRuleChange: (rule: Rule) => void;
  canStart: boolean;
  onStart: () => void;
}) {
  const [name, setName] = useState("");

  return (
    <>
      <h1 className="text-xl font-medium tracking-tight">Planning Poker</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!onAddPlayer(name)) return;
          setName("");
          // « Ajouter » se désactive une fois le champ vidé : on rend le focus au champ.
          e.currentTarget.querySelector("input")?.focus();
        }}
        className="flex max-w-md items-end gap-2"
      >
        <div className="min-w-0 flex-1 [&_>div]:max-w-none">
          <Input
            id="player-name"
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
              onClick={() => onRemovePlayer(i)}
            >
              Retirer
            </Button>
          </li>
        ))}
      </ul>
      {players.length < MIN_PLAYERS ? (
        <p className="max-w-md text-xs text-zinc-500">
          Au moins {MIN_PLAYERS} joueurs pour lancer la partie.
        </p>
      ) : null}

      <div className="max-w-md space-y-3">
        <JsonFileInput label="Backlog JSON" onFile={onBacklogFile} />
        <JsonFileInput label="Reprendre une session" onFile={onSessionFile} />
        {backlog ? (
          <p className="text-sm text-zinc-300">
            Backlog chargé : {backlog.projet} ·{" "}
            {backlog.fonctionnalites.length} fonctionnalité(s)
          </p>
        ) : null}
        {error ? <p className="text-sm text-[#f87171]">{error}</p> : null}
      </div>

      <label className="block max-w-md text-xs font-medium text-zinc-400">
        Règle (à partir du 2e tour)
        <select
          value={rule}
          onChange={(e) => onRuleChange(e.target.value as Rule)}
          className="mt-1.5 block w-full rounded-2xl bg-zinc-900 px-4 py-2 text-sm text-zinc-100"
        >
          {RULE_NAMES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>

      <div>
        <Button type="button" onClick={onStart} disabled={!canStart}>
          Commencer la partie
        </Button>
      </div>
    </>
  );
}
