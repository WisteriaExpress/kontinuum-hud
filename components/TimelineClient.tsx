"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Activity, ArrowRight, Clock, Filter, Waves } from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import { HeroAsset } from "@/components/HeroAsset";
import { getTimelineEvents, getTimelineStats, timelinePhases, type TimelinePhaseId } from "@/lib/timeline";

const phaseTone: Record<TimelinePhaseId, "cyan" | "amber" | "green" | "rose"> = {
  opening: "cyan",
  investigation: "green",
  descent: "amber",
  answer: "rose",
};

export function TimelineClient() {
  const [phase, setPhase] = useState<TimelinePhaseId | "all">("all");
  const [query, setQuery] = useState("");
  const events = useMemo(() => getTimelineEvents(), []);
  const stats = useMemo(() => getTimelineStats(), []);
  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const phaseMatch = phase === "all" || event.phase === phase;
      const queryMatch = !q || [event.title, event.summary, event.mysteryTrace, event.knowledgeLayer].join(" ").toLowerCase().includes(q);
      return phaseMatch && queryMatch;
    });
  }, [events, phase, query]);

  return (
    <div className="space-y-6">
      <HudPanel title="Timeline Sezonu 1" subtitle="Oś 12 odcinków, warstwy poznania i przejście do Głębin" status="V0.4" icon={Clock}>
        <div className="mb-5">
          <HeroAsset slot="timeline" compact />
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Stat label="Odcinki" value={stats.events} />
          <Stat label="Fazy" value={stats.phases} />
          <Stat label="Warstwy" value={stats.layerRoots} />
          <Stat label="Pełne teksty" value={stats.fullEpisodes} />
        </div>
        <p className="mt-5 leading-7 text-cyan-50/80">
          Timeline pokazuje, jak incydent Wisterii przechodzi od braku danych do klasyfikacji <span className="text-amber-100">Oddech Brzegu</span>, a potem otwiera most do Sezonu 2: Głębiny.
        </p>
      </HudPanel>

      <HudPanel title="Filtry osi" subtitle="Zawęź sezon do fazy lub tropu" icon={Filter}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setPhase("all")} className={buttonClass(phase === "all")}>Całość</button>
            {timelinePhases.map((item) => (
              <button key={item.id} onClick={() => setPhase(item.id)} className={buttonClass(phase === item.id)}>{item.label}</button>
            ))}
          </div>
          <label className="min-w-0 flex-1 lg:max-w-md">
            <span className="sr-only">Szukaj w timeline</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Szukaj: Brine, Arden, Wisteria, rośliny..."
              className="w-full rounded-xl border border-cyan-200/20 bg-slate-900/70 px-4 py-3 text-sm text-cyan-50 outline-none placeholder:text-cyan-100/35 focus:border-amber-200/60"
            />
          </label>
        </div>
      </HudPanel>

      <div className="grid gap-4 lg:grid-cols-4">
        {timelinePhases.map((item) => (
          <HudPanel key={item.id} title={item.label} subtitle={item.range} status={item.id === phase ? "WYBRANE" : undefined}>
            <p className="text-sm leading-6 text-cyan-50/75">{item.summary}</p>
          </HudPanel>
        ))}
      </div>

      <div className="relative space-y-4">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-200/20 via-amber-200/35 to-cyan-200/20 md:block" />
        {filteredEvents.map((event) => {
          const phaseInfo = timelinePhases.find((item) => item.id === event.phase);
          return (
            <article key={event.id} className="relative rounded-2xl border border-cyan-200/20 bg-slate-950/70 p-5 shadow-lg shadow-cyan-950/10 md:ml-10">
              <div className="absolute -left-[3.25rem] top-6 hidden h-10 w-10 items-center justify-center rounded-full border border-amber-200/40 bg-slate-950 font-mono text-sm text-amber-100 md:flex">
                {event.number}
              </div>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-100/50">Odcinek {event.number} / {phaseInfo?.label}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-amber-100">{event.title}</h2>
                  <p className="mt-2 text-sm text-cyan-100/60">Warstwa poznania: {event.knowledgeLayer}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusPill tone={phaseTone[event.phase]}>{phaseInfo?.range}</StatusPill>
                  <StatusPill>{event.status}</StatusPill>
                </div>
              </div>
              <p className="mt-4 leading-7 text-cyan-50/80">{event.summary}</p>
              <div className="mt-4 rounded-xl border border-amber-200/15 bg-amber-100/5 p-4 text-sm leading-6 text-amber-100/85">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-100/50">Ślad tajemnicy</p>
                <p className="mt-2">{event.mysteryTrace}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Link href={event.route} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 px-4 py-2 font-mono text-xs uppercase tracking-widest text-cyan-100/75 hover:border-amber-200/40 hover:text-amber-100">
                  Otwórz odcinek <ArrowRight className="h-4 w-4" />
                </Link>
                {event.number === 12 ? (
                  <Link href="/depths" className="inline-flex items-center gap-2 rounded-xl border border-amber-200/30 bg-amber-100/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-amber-100 hover:bg-amber-100/20">
                    Przejście do Głębin <Waves className="h-4 w-4" />
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <HudPanel title="Most sezonowy" subtitle="S1 → S2" status="ODDECH BRZEGU" icon={Activity}>
        <p className="leading-7 text-cyan-50/80">
          Oś sezonu kończy się nie zamknięciem tajemnicy, ale zmianą skali. Sezon 1 udowadnia, że miasto pamięta. Sezon 2 zaczyna się tam, gdzie Brine płynie za odpowiedzią: w głębinach, które pamiętają dłużej.
        </p>
      </HudPanel>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-amber-100">{value}</p>
    </div>
  );
}

function buttonClass(active: boolean) {
  return [
    "rounded-full border px-3 py-2 text-xs uppercase tracking-widest transition",
    active ? "border-amber-200/60 bg-amber-100/10 text-amber-100" : "border-cyan-200/20 text-cyan-100/70 hover:bg-cyan-100/10",
  ].join(" ");
}
