"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { GitBranch, Network, Search } from "lucide-react";
import { getGraphKinds, getVisualGraph, graphPresets, isGraphNodeKey } from "@/lib/graph";
import type { RelationKind } from "@/lib/relations";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";

const kindLabels: Record<RelationKind, string> = {
  episode: "Odcinek",
  character: "Postać",
  canon: "Kanon",
  gallery: "Galeria",
  report: "Raport",
  location: "Lokacja",
};

const kindClasses: Record<RelationKind, string> = {
  episode: "fill-cyan-300/75 stroke-cyan-100/80",
  character: "fill-amber-200/75 stroke-amber-100/80",
  canon: "fill-emerald-300/75 stroke-emerald-100/80",
  report: "fill-rose-300/70 stroke-rose-100/80",
  gallery: "fill-violet-300/70 stroke-violet-100/80",
  location: "fill-sky-300/70 stroke-sky-100/80",
};

type GraphMode = "all" | "neighborhood";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function CanonGraphClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialNode = searchParams.get("node");
  const initialMode = searchParams.get("mode") === "all" ? "all" : "neighborhood";
  const [selectedKey, setSelectedKey] = useState(isGraphNodeKey(initialNode) ? initialNode! : "canon:ardeni");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<RelationKind | "all">("all");
  const [mode, setMode] = useState<GraphMode>(initialMode);
  const graph = useMemo(() => getVisualGraph(selectedKey), [selectedKey]);
  const q = normalize(query.trim());

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("node", selectedKey);
    params.set("mode", mode);
    router.replace(`/graph?${params.toString()}`, { scroll: false });
  }, [mode, router, selectedKey]);

  function selectNode(nodeKey: string, nextMode = mode) {
    setSelectedKey(nodeKey);
    setMode(nextMode);
  }

  const neighborhoodKeys = graph.relatedKeys;
  const visibleNodes = graph.nodes.filter((node) => {
    if (mode === "neighborhood" && !neighborhoodKeys.has(node.key)) return false;
    if (kind !== "all" && node.kind !== kind) return false;
    if (!q) return true;
    return normalize([node.title, node.subtitle, node.summary, node.id, node.kind].join(" ")).includes(q);
  });

  const visibleKeys = new Set(visibleNodes.map((node) => node.key));
  const visibleEdges = graph.edges.filter((edge) => visibleKeys.has(edge.sourceKey) && visibleKeys.has(edge.targetKey));
  const nodeByKey = new Map(graph.nodes.map((node) => [node.key, node]));
  const selected = graph.selected;

  const topNodes = [...graph.nodes]
    .sort((a, b) => b.degree - a.degree || a.title.localeCompare(b.title, "pl"))
    .slice(0, 8);

  const neighborhoodNodes = [...graph.nodes]
    .filter((node) => node.key !== selected?.key && neighborhoodKeys.has(node.key))
    .sort((a, b) => a.kind.localeCompare(b.kind) || a.title.localeCompare(b.title, "pl"));

  return (
    <div className="space-y-6">
      <HudPanel title="Graf wizualny kanonu" subtitle="Sieciowy podgląd relacji między sezonem, postaciami, kanonem, lokacjami, raportami i galerią" status="v0.3.1">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Węzły</p>
            <p className="mt-2 text-3xl font-semibold text-amber-100">{graph.nodes.length}</p>
          </div>
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Połączenia</p>
            <p className="mt-2 text-3xl font-semibold text-amber-100">{graph.edges.length}</p>
          </div>
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4 md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Tryb sąsiedztwa</p>
            <p className="mt-2 leading-7 text-cyan-50/80">Wybierz preset albo kliknij węzeł. HUD może pokazać całą sieć albo tylko wybrany element i jego bezpośrednie relacje.</p>
          </div>
        </div>
      </HudPanel>

      <HudPanel title="Presety kanonu" subtitle="Szybkie wejścia do najważniejszych sąsiedztw" status="URL READY">
        <div className="flex flex-wrap gap-2">
          {graphPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => selectNode(preset.key, "neighborhood")}
              className={selectedKey === preset.key
                ? "rounded-full border border-amber-200/60 bg-amber-100/10 px-4 py-2 text-xs uppercase tracking-widest text-amber-100"
                : "rounded-full border border-cyan-200/20 px-4 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10"}
            >
              {preset.label}
            </button>
          ))}
          <button onClick={() => setMode(mode === "neighborhood" ? "all" : "neighborhood")} className="rounded-full border border-emerald-200/30 px-4 py-2 text-xs uppercase tracking-widest text-emerald-100/80 hover:bg-emerald-100/10">
            Tryb: {mode === "neighborhood" ? "Sąsiedztwo" : "Cała sieć"}
          </button>
        </div>
      </HudPanel>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <HudPanel title="Sieć Kontinuum" subtitle={mode === "neighborhood" ? "Wybrany węzeł + bezpośrednie relacje" : "Pełna sieć relacji"} status={`${visibleNodes.length} widocznych`}>
          <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-cyan-100/35" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filtruj graf, np. Ardeni, Brine, Wisteria..."
                className="w-full rounded-2xl border border-cyan-200/20 bg-slate-900/80 py-3 pl-11 pr-4 text-cyan-50 outline-none placeholder:text-cyan-100/35 focus:border-amber-200/60"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {["all", ...getGraphKinds()].map((item) => (
                <button
                  key={item}
                  onClick={() => setKind(item as RelationKind | "all")}
                  className={kind === item
                    ? "rounded-full border border-amber-200/60 bg-amber-100/10 px-3 py-2 text-xs uppercase tracking-widest text-amber-100"
                    : "rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10"}
                >
                  {item === "all" ? "Wszystko" : kindLabels[item as RelationKind]}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-cyan-200/15 bg-slate-950/80">
            <svg viewBox="-380 -360 760 720" className="h-[620px] w-full">
              <defs>
                <radialGradient id="graphGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(250,204,21,0.16)" />
                  <stop offset="100%" stopColor="rgba(8,47,73,0)" />
                </radialGradient>
              </defs>
              <rect x="-380" y="-360" width="760" height="720" fill="url(#graphGlow)" />
              <circle cx="0" cy="0" r="95" className="fill-none stroke-emerald-200/10" />
              <circle cx="0" cy="0" r="180" className="fill-none stroke-cyan-200/10" />
              <circle cx="0" cy="0" r="270" className="fill-none stroke-amber-200/10" />

              {visibleEdges.map((edge) => {
                const source = nodeByKey.get(edge.sourceKey);
                const target = nodeByKey.get(edge.targetKey);
                if (!source || !target) return null;
                const highlighted = graph.relatedKeys.has(edge.sourceKey) && graph.relatedKeys.has(edge.targetKey);
                return (
                  <line
                    key={edge.id}
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    className={highlighted ? "stroke-amber-200/55" : "stroke-cyan-100/10"}
                    strokeWidth={highlighted ? 1.8 : 0.8}
                  />
                );
              })}

              {visibleNodes.map((node) => {
                const selectedNode = selected?.key === node.key;
                const related = graph.relatedKeys.has(node.key);
                const radius = Math.min(22, 8 + node.degree * 1.2);
                return (
                  <g key={node.key} role="button" tabIndex={0} onClick={() => selectNode(node.key)} onKeyDown={(event) => event.key === "Enter" && selectNode(node.key)} className="cursor-pointer outline-none">
                    {related ? <circle cx={node.x} cy={node.y} r={radius + 8} className="fill-amber-200/10 stroke-amber-200/20" /> : null}
                    <circle cx={node.x} cy={node.y} r={selectedNode ? radius + 4 : radius} className={`${kindClasses[node.kind]} transition`} strokeWidth={selectedNode ? 3 : 1.5} />
                    <text x={node.x} y={node.y + radius + 15} textAnchor="middle" className={selectedNode ? "fill-amber-100 text-[12px] font-semibold" : "fill-cyan-50/60 text-[10px]"}>
                      {node.title.length > 24 ? `${node.title.slice(0, 24)}…` : node.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </HudPanel>

        <div className="space-y-6">
          <HudPanel title={selected?.title ?? "Brak węzła"} subtitle={selected?.subtitle ?? ""} status={selected ? kindLabels[selected.kind] : "—"}>
            {selected ? (
              <>
                <p className="leading-7 text-cyan-50/85">{selected.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <StatusPill tone="amber">ID: {selected.id}</StatusPill>
                  <StatusPill>{selected.degree} relacji</StatusPill>
                  <Link href={selected.href} className="rounded-full border border-cyan-200/30 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/80 hover:bg-cyan-100/10">Otwórz źródło →</Link>
                  <Link href={`/graph?node=${encodeURIComponent(selected.key)}&mode=neighborhood`} className="rounded-full border border-emerald-200/30 px-3 py-1 text-xs uppercase tracking-widest text-emerald-100/80 hover:bg-emerald-100/10">Link do sąsiedztwa</Link>
                </div>
              </>
            ) : <p className="text-cyan-50/70">HUD nie wybrał węzła.</p>}
          </HudPanel>

          <HudPanel title="Sąsiedztwo wybranego węzła" subtitle="Bezpośrednie relacje przychodzące i wychodzące" status={`${neighborhoodNodes.length} relacji`}>
            <div className="space-y-2">
              {neighborhoodNodes.map((node) => (
                <button key={node.key} onClick={() => selectNode(node.key, "neighborhood")} className="w-full rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3 text-left transition hover:border-amber-200/40 hover:bg-slate-900/80">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="font-semibold text-amber-100">{node.title}</p>
                    <StatusPill>{kindLabels[node.kind]}</StatusPill>
                  </div>
                  <p className="line-clamp-2 text-sm text-cyan-50/70">{node.summary}</p>
                </button>
              ))}
              {!neighborhoodNodes.length ? <p className="text-cyan-50/60">Brak bezpośrednich relacji dla aktualnych filtrów.</p> : null}
            </div>
          </HudPanel>

          <HudPanel title="Najsilniejsze węzły" subtitle="Elementy z największą liczbą połączeń" status="TOP 8">
            <div className="space-y-2">
              {topNodes.map((node) => (
                <button key={node.key} onClick={() => selectNode(node.key, "neighborhood")} className="w-full rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3 text-left transition hover:border-amber-200/40 hover:bg-slate-900/80">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="font-semibold text-amber-100">{node.title}</p>
                    <StatusPill>{node.degree}</StatusPill>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-100/50">{kindLabels[node.kind]} / {node.id}</p>
                </button>
              ))}
            </div>
          </HudPanel>

          <HudPanel title="Legenda" subtitle="Typy węzłów w grafie">
            <div className="grid gap-2 sm:grid-cols-2">
              {getGraphKinds().map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3">
                  <span className={`h-4 w-4 rounded-full border ${kindClasses[item]}`} />
                  <span className="text-sm text-cyan-50/75">{kindLabels[item]}</span>
                </div>
              ))}
            </div>
          </HudPanel>
        </div>
      </div>
    </div>
  );
}
