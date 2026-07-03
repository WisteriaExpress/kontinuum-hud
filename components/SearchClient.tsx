"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { searchHud, type SearchKind } from "@/lib/search";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";

const filters: Array<{ id: SearchKind | "all"; label: string }> = [
  { id: "all", label: "Wszystko" },
  { id: "episode", label: "Odcinki" },
  { id: "character", label: "Postacie" },
  { id: "canon", label: "Kanon" },
  { id: "location", label: "Lokacje" },
  { id: "map-zone", label: "Mapa" },
  { id: "story-route", label: "Trasy" },
  { id: "gallery", label: "Galeria" },
  { id: "report", label: "Raporty" },
  { id: "protocol", label: "Protokół" },
];

const examples = ["Protokół", "komenda lenia", "Ardeni", "Brine", "Nervous Cedric", "Głębiny", "Piżą", "Oddech Brzegu", "Wisteria", "Monika", "Mossby Summer", "port", "Poziom Dolny"];

export function SearchClient() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<SearchKind | "all">("all");
  const results = useMemo(() => searchHud(query, kind), [query, kind]);

  return (
    <div className="space-y-6">
      <HudPanel title="Wyszukiwarka HUD" subtitle="Globalne wyszukiwanie po archiwum, postaciach, kanonie, lokacjach, mapie, trasach, galerii, raportach i protokole" status="v1.0.0-rc.2" icon={Search}>
        <div className="space-y-4">
          <label className="block space-y-2 text-sm text-cyan-100/80">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-100/60">Zapytanie</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="np. Ardeni, Brine, Oddech Brzegu, Piżą..."
              className="w-full rounded-2xl border border-cyan-200/20 bg-slate-900/80 px-4 py-4 text-cyan-50 outline-none placeholder:text-cyan-100/35 focus:border-amber-200/60"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setKind(filter.id)}
                className={kind === filter.id
                  ? "rounded-full border border-amber-200/60 bg-amber-100/10 px-3 py-2 text-xs uppercase tracking-widest text-amber-100"
                  : "rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10"}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-cyan-100/60">
            <span className="font-mono uppercase tracking-widest">Szybkie tropy:</span>
            {examples.map((example) => (
              <button key={example} onClick={() => setQuery(example)} className="text-amber-100/80 hover:text-amber-100">
                {example}
              </button>
            ))}
          </div>
        </div>
      </HudPanel>

      <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-cyan-100/60">
        <span>Wyniki: {results.length}</span>
        <span>Tryb: {kind}</span>
      </div>

      {results.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {results.map((result) => (
            <Link key={`${result.kind}-${result.id}`} href={result.href} className="group rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-5 transition hover:border-amber-200/50 hover:bg-slate-900/80">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-100/50">{result.kind}</p>
                  <h2 className="mt-1 text-xl font-semibold text-amber-100">{result.title}</h2>
                </div>
                <StatusPill tone={result.kind === "canon" ? "amber" : "cyan"}>{result.kind}</StatusPill>
              </div>
              <p className="text-sm text-cyan-100/65">{result.subtitle}</p>
              <p className="mt-3 line-clamp-3 leading-7 text-cyan-50/80">{result.body}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {result.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="rounded-full border border-cyan-200/15 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-100/55">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-100/60 group-hover:text-amber-100">Otwórz wynik →</p>
            </Link>
          ))}
        </div>
      ) : (
        <HudPanel title="Brak wyników" status="NIECIĄGŁOŚĆ WYSZUKIWANIA">
          <p className="leading-7 text-cyan-50/80">HUD nie znalazł zgodnych wpisów. Spróbuj krótszego hasła albo kategorii „Wszystko”.</p>
        </HudPanel>
      )}
    </div>
  );
}
