"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { parseBacklog, type Backlog } from "@/lib/backlog";

export default function Home() {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<string[]>([]);
  const [backlog, setBacklog] = useState<Backlog | null>(null);
  const [error, setError] = useState("");

  function addPlayer(e: React.FormEvent) {
    e.preventDefault();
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
    } catch (err) {
      setBacklog(null);
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger le backlog.",
      );
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-6 py-8">
      <h1 className="text-xl font-medium tracking-tight">Planning Poker</h1>

      <form onSubmit={addPlayer} className="flex items-end gap-2">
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

      <ul className="space-y-2 text-sm">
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

      <div className="space-y-3">
        <label className="block text-xs font-medium text-zinc-400">
          Backlog JSON
          <input
            type="file"
            accept=".json,application/json"
            onChange={loadBacklog}
            className="mt-1.5 block w-full text-sm text-zinc-300 file:mr-3 file:rounded-2xl file:border-0 file:bg-zinc-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-900"
          />
        </label>
        {error ? <p className="text-sm text-[#f87171]">{error}</p> : null}
        {backlog ? (
          <div className="space-y-2 text-sm">
            <p className="font-medium">{backlog.projet}</p>
            <ul className="space-y-1 text-zinc-300">
              {backlog.fonctionnalites.map((f) => (
                <li key={f.id}>
                  {f.id} — {f.titre}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </main>
  );
}
