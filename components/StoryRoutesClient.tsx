"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GitBranch, MapPinned, Route, Search } from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import {
  getStoryRouteById,
  getStoryRouteCanon,
  getStoryRouteCharacters,
  getStoryRouteEpisodes,
  getStoryRouteLocations,
  getStoryRouteMapZones,
  getStoryRoutes,
  searchStoryRoutes,
  type StoryRoute
} from "@/lib/storyRoutes";

const toneClass: Record<string, string> = {
  wisteria: "border-fuchsia-200/40 bg-fuchsia-100/10 text-fuchsia-100",
  arden: "border-lime-200/40 bg-lime-100/10 text-lime-100",
  depths: "border-cyan-200/50 bg-cyan-100/10 text-cyan-100",
  warm: "border-amber-200/50 bg-amber-100/10 text-amber-100",
  green: "border-emerald-200/40 bg-emerald-100/10 text-emerald-100",
};

const presetIds = ["route-wisteria", "route-ardeni", "route-brine", "route-monika", "route-mossby-summer"];

function RouteCard({ route, active, onSelect }: { route: StoryRoute; active: boolean; onSelect: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(route.id)}
      className={`rounded-2xl border p-4 text-left transition hover:scale-[1.01] ${toneClass[route.tone]} ${active ? "ring-2 ring-amber-200/70" : ""}`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] opacity-70">{route.tone}</p>
          <h3 className="mt-1 text-lg font-semibold">{route.title}</h3>
        </div>
        <span className="rounded-full border border-current/30 px-2 py-1 text-[10px] uppercase tracking-widest opacity-80">{route.status}</span>
      </div>
      <p className="text-sm leading-6 opacity-85">{route.subtitle}</p>
      <p className="mt-3 text-xs leading-5 opacity-75">{route.summary}</p>
    </button>
  );
}

function LinkedPills({ title, items, hrefFor }: { title: string; items: Array<{ id: string; title?: string; name?: string }>; hrefFor: (id: string) => string }) {
  return (
    <div className="space-y-2">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Link key={item.id} href={hrefFor(item.id)} className="rounded-full border border-cyan-200/20 bg-slate-900/60 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/75 hover:bg-cyan-100/10">
            {item.title ?? item.name ?? item.id}
          </Link>
        ))}
        {!items.length ? <span className="text-sm text-cyan-100/40">Brak powiązań w tej kategorii.</span> : null}
      </div>
    </div>
  );
}

export function StoryRoutesClient() {
  const routes = getStoryRoutes();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(routes[0]?.id ?? "route-wisteria");

  const filteredRoutes = useMemo(() => searchStoryRoutes(query), [query]);
  const selected = getStoryRouteById(selectedId) ?? filteredRoutes[0] ?? routes[0];
  const selectedEpisodes = getStoryRouteEpisodes(selected);
  const selectedCharacters = getStoryRouteCharacters(selected);
  const selectedCanon = getStoryRouteCanon(selected);
  const selectedLocations = getStoryRouteLocations(selected);
  const selectedZones = getStoryRouteMapZones(selected);

  return (
    <div className="space-y-6">
      <HudPanel title="Trasy fabularne HUD" subtitle="Ścieżki interpretacyjne przez odcinki, postacie, lokacje i kanon" status="V0.5.1" icon={Route}>
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="leading-7 text-cyan-50/80">
              Ten moduł porządkuje Sezon 1 i przejście do Głębin w trasy: Wisterii, Ardenów, Brine’a, Moniki oraz Mossby + Summer. To nie są alternatywne kanony, tylko ścieżki czytania i testowania aplikacji.
            </p>
            <label className="flex items-center gap-3 rounded-2xl border border-cyan-200/20 bg-slate-900/60 px-4 py-3">
              <Search className="h-5 w-5 text-cyan-100/50" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-cyan-50 outline-none placeholder:text-cyan-100/35" placeholder="Szukaj trasy, np. Wisteria, Ardeni, Brine, Monika, rośliny" />
            </label>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4 font-mono text-sm uppercase tracking-widest text-cyan-100/65">
            <p>TRASY: {routes.length}</p>
            <p>WYBRANA: {selected.title}</p>
            <p>KROKI: {selected.steps.length}</p>
            <p className="mt-3 text-amber-100/80">ZASADA: TRASA NIE NADPISUJE KANONU</p>
          </div>
        </div>
      </HudPanel>

      <div className="flex flex-wrap gap-2">
        {presetIds.map((id) => {
          const preset = getStoryRouteById(id);
          if (!preset) return null;
          return <button key={id} onClick={() => setSelectedId(id)} className="rounded-full border border-amber-200/30 bg-amber-100/5 px-3 py-2 text-xs uppercase tracking-widest text-amber-100/80 hover:bg-amber-100/10">{preset.title}</button>;
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          {(filteredRoutes.length ? filteredRoutes : routes).map((route) => <RouteCard key={route.id} route={route} active={selected.id === route.id} onSelect={setSelectedId} />)}
        </div>
        <div className="space-y-4 lg:col-span-3">
          <HudPanel title={selected.title} subtitle={selected.summary} status={selected.status} icon={GitBranch}>
            <div className="mb-5 flex flex-wrap gap-2">
              <StatusPill tone="amber">{selected.tone}</StatusPill>
              <StatusPill>{selected.steps.length} kroków</StatusPill>
              <StatusPill>{selectedEpisodes.length} odcinków</StatusPill>
            </div>
            <div className="space-y-4">
              {selected.steps.map((step, index) => (
                <article key={step.id} className="rounded-2xl border border-cyan-200/15 bg-slate-900/55 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-100/45">Krok {index + 1}</p>
                      <h3 className="mt-1 text-lg font-semibold text-amber-100">{step.label}</h3>
                    </div>
                    {step.episodeId ? <Link href={`/archive/${step.episodeId}`} className="rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10">{step.episodeId}</Link> : <span className="rounded-full border border-amber-200/20 px-3 py-2 text-xs uppercase tracking-widest text-amber-100/60">S2 / pomost</span>}
                  </div>
                  <p className="mt-3 leading-7 text-cyan-50/80">{step.summary}</p>
                  <p className="mt-3 rounded-xl border border-amber-200/15 bg-amber-100/5 p-3 font-mono text-xs uppercase tracking-widest text-amber-100/80">{step.hudNote}</p>
                </article>
              ))}
            </div>
          </HudPanel>

          <HudPanel title="Powiązania trasy" subtitle="Szybkie przejścia do archiwum, postaci, kanonu, lokacji i atlasu" status="LINKED" icon={MapPinned}>
            <div className="space-y-5">
              <LinkedPills title="Odcinki" items={selectedEpisodes.map((episode) => ({ id: episode.id, title: `Odc. ${episode.number}: ${episode.title}` }))} hrefFor={(id) => `/archive/${id}`} />
              <LinkedPills title="Postacie" items={selectedCharacters} hrefFor={(id) => `/characters/${id}`} />
              <LinkedPills title="Kanon" items={selectedCanon} hrefFor={(id) => `/canon/${id}`} />
              <LinkedPills title="Lokacje" items={selectedLocations} hrefFor={(id) => `/locations/${id}`} />
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Strefy atlasu</p>
                <div className="flex flex-wrap gap-2">
                  {selectedZones.map((zone) => <Link key={zone.id} href="/map" className="rounded-full border border-amber-200/25 bg-amber-100/5 px-3 py-2 text-xs uppercase tracking-widest text-amber-100/80 hover:bg-amber-100/10">{zone.name}</Link>)}
                </div>
              </div>
            </div>
          </HudPanel>
        </div>
      </div>
    </div>
  );
}
