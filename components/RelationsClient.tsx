"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Network, Search } from "lucide-react";
import { getRelationGraph, getRelatedNodes, getRelationStats, type RelationKind, type RelationNode } from "@/lib/relations";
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

const kindOrder: Array<RelationKind | "all"> = ["all", "episode", "character", "canon", "report", "gallery", "location"];

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function nodeKey(node: RelationNode) {
  return `${node.kind}:${node.id}`;
}

export function RelationsClient() {
  const graph = useMemo(() => getRelationGraph(), []);
  const stats = useMemo(() => getRelationStats(), []);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<RelationKind | "all">("all");
  const [selectedKey, setSelectedKey] = useState(() => nodeKey(graph.nodes.find((node) => node.id === "ardeni") ?? graph.nodes[0]));

  const selected = graph.nodes.find((node) => nodeKey(node) === selectedKey) ?? graph.nodes[0];
  const related = selected ? getRelatedNodes(selected.kind, selected.id) : [];

  const filteredNodes = useMemo(() => {
    const q = normalize(query.trim());
    return graph.nodes
      .filter((node) => kind === "all" || node.kind === kind)
      .filter((node) => {
        if (!q) return true;
        return normalize([node.title, node.subtitle, node.summary, node.id, node.kind].join(" ")).includes(q);
      })
      .sort((a, b) => a.kind.localeCompare(b.kind, "pl") || a.title.localeCompare(b.title, "pl"));
  }, [graph.nodes, kind, query]);

  return (
    <div className="space-y-6">
      <HudPanel title="Mapa powiązań HUD" subtitle="Relacje między odcinkami, postaciami, kanonem, raportami, galerią i lokacjami" status="v0.2.1" icon={Network}>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Węzły</p>
            <p className="mt-2 text-3xl font-semibold text-amber-100">{stats.nodes}</p>
          </div>
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Połączenia</p>
            <p className="mt-2 text-3xl font-semibold text-amber-100">{stats.edges}</p>
          </div>
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4 md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Tryb</p>
            <p className="mt-2 leading-7 text-cyan-50/80">Kliknij węzeł po lewej, żeby zobaczyć jego bezpośrednie relacje. To pierwszy krok do grafu kanonu.</p>
          </div>
        </div>
      </HudPanel>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <HudPanel title="Węzły archiwum" subtitle="Wybierz element do zbadania" status={`${filteredNodes.length} wyników`} icon={Search}>
          <div className="mb-4 space-y-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Szukaj w mapie, np. Ardeni, Brine, Wisteria..."
              className="w-full rounded-2xl border border-cyan-200/20 bg-slate-900/80 px-4 py-3 text-cyan-50 outline-none placeholder:text-cyan-100/35 focus:border-amber-200/60"
            />
            <div className="flex flex-wrap gap-2">
              {kindOrder.map((item) => (
                <button
                  key={item}
                  onClick={() => setKind(item)}
                  className={kind === item
                    ? "rounded-full border border-amber-200/60 bg-amber-100/10 px-3 py-2 text-xs uppercase tracking-widest text-amber-100"
                    : "rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10"}
                >
                  {item === "all" ? "Wszystko" : kindLabels[item]}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[640px] space-y-2 overflow-auto pr-2">
            {filteredNodes.map((node) => {
              const active = selected && nodeKey(node) === nodeKey(selected);
              return (
                <button
                  key={nodeKey(node)}
                  onClick={() => setSelectedKey(nodeKey(node))}
                  className={active
                    ? "w-full rounded-xl border border-amber-200/50 bg-amber-100/10 p-3 text-left"
                    : "w-full rounded-xl border border-cyan-200/15 bg-slate-900/40 p-3 text-left hover:border-cyan-100/40 hover:bg-slate-900/70"}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="font-semibold text-amber-100">{node.title}</p>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-100/55">{kindLabels[node.kind]}</span>
                  </div>
                  <p className="line-clamp-2 text-sm text-cyan-50/65">{node.summary}</p>
                </button>
              );
            })}
          </div>
        </HudPanel>

        <div className="space-y-6">
          {selected ? (
            <HudPanel title={selected.title} subtitle={selected.subtitle} status={kindLabels[selected.kind]} icon={Network}>
              <p className="leading-7 text-cyan-50/85">{selected.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusPill tone="amber">ID: {selected.id}</StatusPill>
                <StatusPill>{related.length} relacji</StatusPill>
                <Link href={selected.href} className="rounded-full border border-cyan-200/30 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/80 hover:bg-cyan-100/10">Otwórz źródło →</Link>
              </div>
            </HudPanel>
          ) : null}

          <HudPanel title="Bezpośrednie relacje" subtitle="Połączenia wychodzące i przychodzące" status={`${related.length} relacji`}>
            {related.length ? (
              <div className="space-y-3">
                {related.map(({ edge, node, direction }) => (
                  <Link key={`${edge.id}-${direction}`} href={node.href} className="block rounded-2xl border border-cyan-200/15 bg-slate-900/50 p-4 transition hover:border-amber-200/40 hover:bg-slate-900/80">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-amber-100">{node.title}</p>
                      <div className="flex flex-wrap gap-2">
                        <StatusPill>{kindLabels[node.kind]}</StatusPill>
                        <StatusPill tone={direction === "outgoing" ? "cyan" : "amber"}>{direction === "outgoing" ? "wychodzące" : "przychodzące"}</StatusPill>
                      </div>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/55">{edge.label}</p>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-cyan-50/70">{node.summary}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="leading-7 text-cyan-50/75">HUD nie znalazł bezpośrednich połączeń dla tego węzła. To może oznaczać brak danych, nie brak znaczenia.</p>
            )}
          </HudPanel>
        </div>
      </div>
    </div>
  );
}
