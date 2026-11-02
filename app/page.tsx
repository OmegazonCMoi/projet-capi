"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<string[]>([]);

  function addPlayer(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    setPlayers([...players, n]);
    setName("");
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
    </main>
  );
}
