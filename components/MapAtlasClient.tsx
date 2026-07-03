"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Compass, Map as MapIcon, Waves } from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import { VisualAsset } from "@/components/VisualAsset";
import { getMapConnections, getMapZones, getZoneCanon, getZoneLocations, searchMapZones, type MapZone } from "@/lib/map";

const zonePositions: Record<string, { x: number; y: number }> = {
  "city-core": { x: 50, y: 16 },
  "wisteria-line": { x: 22, y: 34 },
  "surface-systems": { x: 72, y: 34 },
  "astronomical-ring": { x: 18, y: 62 },
  "lower-threshold": { x: 50, y: 56 },
  "harbor-culture": { x: 78, y: 62 },
  "depths-rim": { x: 50, y: 86 },
};

const toneClass: Record<string, string> = {
  warm: "border-amber-200/50 bg-amber-100/10 text-amber-100",
  wisteria: "border-fuchsia-200/40 bg-fuchsia-100/10 text-fuchsia-100",
  green: "border-emerald-200/40 bg-emerald-100/10 text-emerald-100",
  violet: "border-violet-200/40 bg-violet-100/10 text-violet-100",
  arden: "border-lime-200/40 bg-lime-100/10 text-lime-100",
  amber: "border-orange-200/40 bg-orange-100/10 text-orange-100",
  depths: "border-cyan-200/50 bg-cyan-100/10 text-cyan-100",
};

function ZoneNode({ zone, active, onSelect }: { zone: MapZone; active: boolean; onSelect: (zone: MapZone) => void }) {
  const position = zonePositions[zone.id] ?? { x: 50, y: 50 };

  return (
    <button
      type="button"
      onClick={() => onSelect(zone)}
      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-3 py-2 text-center text-[10px] uppercase tracking-widest shadow-lg transition hover:scale-105 ${toneClass[zone.tone]} ${active ? "ring-2 ring-amber-200/70" : ""}`}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
    >
      <span className="block max-w-32 font-semibold">{zone.name}</span>
    </button>
  );
}

function AtlasDiagram({ zones, selected, onSelect }: { zones: MapZone[]; selected: MapZone; onSelect: (zone: MapZone) => void }) {
  const zoneIds = new Set(zones.map((zone) => zone.id));
  const connections = getMapConnections().filter((connection) => zoneIds.has(connection.from) && zoneIds.has(connection.to));

  return (
    <div className="relative min-h-[500px] overflow-hidden rounded-3xl border border-cyan-200/20 bg-slate-950/70 p-4 shadow-2xl shadow-cyan-950/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,116,144,0.22),transparent_45%)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {connections.map((connection) => {
          const from = zonePositions[connection.from];
          const to = zonePositions[connection.to];
          if (!from || !to) return null;
          const active = selected.id === connection.from || selected.id === connection.to;
          return (
            <line
              key={`${connection.from}-${connection.to}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={active ? "rgba(253,230,138,0.8)" : "rgba(125,211,252,0.25)"}
              strokeWidth={active ? 0.7 : 0.35}
              strokeDasharray={active ? "" : "2 2"}
            />
          );
        })}
      </svg>
      <div className="absolute left-5 top-5 rounded-2xl border border-cyan-200/20 bg-slate-950/75 p-3 font-mono text-xs uppercase tracking-widest text-cyan-100/60">
        ATLAS: STATYCZNY<br />TRYB: LOKACJE / STREFY<br />KANON: KONTROLOWANY
      </div>
      {zones.map((zone) => (
        <ZoneNode key={zone.id} zone={zone} active={zone.id === selected.id} onSelect={onSelect} />
      ))}
      <div className="absolute bottom-5 right-5 max-w-xs rounded-2xl border border-amber-200/20 bg-slate-950/75 p-4">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Wybrana strefa</p>
        <h3 className="mt-2 text-lg font-semibold text-amber-100">{selected.name}</h3>
        <p className="mt-2 text-sm leading-6 text-cyan-50/75">{selected.subtitle}</p>
      </div>
    </div>
  );
}

export function MapAtlasClient() {
  const zones = getMapZones();
  const [query, setQuery] = useState("");
  const [tone, setTone] = useState("all");
  const [selectedId, setSelectedId] = useState(zones[0]?.id ?? "city-core");

  const filteredZones = useMemo(() => {
    return searchMapZones(query).filter((zone) => tone === "all" || zone.tone === tone);
  }, [query, tone]);

  const selected = getMapZones().find((zone) => zone.id === selectedId) ?? zones[0];
  const selectedLocations = getZoneLocations(selected);
  const selectedCanon = getZoneCanon(selected);
  const selectedConnections = selected.connections.map((id) => getMapZones().find((zone) => zone.id === id)).filter(Boolean) as MapZone[];
  const tones = ["all", ...Array.from(new Set(zones.map((zone) => zone.tone)))];

  return (
    <div className="space-y-6">
      <HudPanel title="Atlas lokacji Kontinuum" subtitle="Statyczna mapa warstw: miasto, Wisteria, Poziom Dolny, port i Głębiny" status="V0.5" icon={MapIcon}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="leading-7 text-cyan-50/80">
              To nie jest jeszcze pełna mapa geograficzna. To atlas operacyjny HUD: pokazuje strefy, ich funkcję w fabule, połączenia i kontrolę kanonu. Głębia zaczyna się tuż za brzegiem, ale miasto pozostaje stabilnym lądem na wypiętrzeniu.
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <label className="space-y-2 text-sm text-cyan-100/80">
                <span>Szukaj strefy, lokacji lub hasła</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60" placeholder="np. Ardeni, Brine, Wisteria, port" />
              </label>
              <label className="space-y-2 text-sm text-cyan-100/80">
                <span>Filtr tonu / warstwy</span>
                <select value={tone} onChange={(event) => setTone(event.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60">
                  {tones.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4 font-mono text-sm uppercase tracking-widest text-cyan-100/65">
            <p>STREFY: {zones.length}</p>
            <p>LOKACJE: {zones.reduce((sum, zone) => sum + zone.locationIds.length, 0)}</p>
            <p>POŁĄCZENIA: {getMapConnections().length}</p>
            <p className="mt-3 text-amber-100/80">ZASADA: MAPA NIE NADPISUJE KANONU</p>
          </div>
        </div>
      </HudPanel>

      <AtlasDiagram zones={filteredZones.length ? filteredZones : zones} selected={selected} onSelect={(zone) => setSelectedId(zone.id)} />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <HudPanel title={selected.name} subtitle={selected.description} status={selected.tone} icon={Compass}>
          <div className="flex flex-wrap gap-2">
            {selectedConnections.map((zone) => (
              <button key={zone.id} onClick={() => setSelectedId(zone.id)} className="rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10">
                → {zone.name}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Hasła kanonu</p>
            <div className="flex flex-wrap gap-2">
              {selectedCanon.map((entry) => (
                <Link key={entry.id} href={`/canon/${entry.id}`} className="rounded-full border border-amber-200/25 bg-amber-100/5 px-3 py-2 text-xs uppercase tracking-widest text-amber-100/80 hover:bg-amber-100/10">
                  {entry.title}
                </Link>
              ))}
            </div>
          </div>
        </HudPanel>

        <HudPanel title="Lokacje w strefie" subtitle="Kliknij lokację, żeby przejść do jej karty" status={`${selectedLocations.length} wpisów`} icon={Waves}>
          <div className="grid gap-4 md:grid-cols-2">
            {selectedLocations.map((location) => (
              <Link key={location.id} href={`/locations/${location.id}`} className="rounded-2xl border border-cyan-200/20 bg-slate-950/60 p-4 transition hover:border-amber-200/40 hover:bg-slate-900/80">
                <VisualAsset entityType="location" entityId={location.id} compact label="LOKACJA" />
                <h3 className="mt-3 text-lg font-semibold text-amber-100">{location.name}</h3>
                <p className="mt-2 text-sm leading-6 text-cyan-50/70">{location.summary}</p>
                <div className="mt-3 flex gap-2">
                  <StatusPill>{location.type}</StatusPill>
                  <StatusPill tone={location.canonStatus === "canon" ? "green" : "cyan"}>{location.canonStatus}</StatusPill>
                </div>
              </Link>
            ))}
          </div>
        </HudPanel>
      </div>
    </div>
  );
}
