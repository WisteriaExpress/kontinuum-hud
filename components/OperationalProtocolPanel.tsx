import Link from "next/link";
import protocol from "@/data/operational-protocol.json";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";

function SectionList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-cyan-50/80">
      {items.map((item) => (
        <li key={item} className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3">• {item}</li>
      ))}
    </ul>
  );
}

export function OperationalProtocolPanel() {
  return (
    <div className="space-y-6">
      <HudPanel title={protocol.title} subtitle={protocol.coreSentence} status={`${protocol.version} / ${protocol.status}`}>
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-amber-200/20 bg-amber-100/5 p-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-100/70">Relacja robocza</p>
            <p className="mt-3 text-lg leading-8 text-cyan-50/85">{protocol.operationalRelation}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <StatusPill tone="amber">język: {protocol.defaultLanguage}</StatusPill>
              <StatusPill>aktywacja: {protocol.activationCommand}</StatusPill>
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-5 font-mono text-sm uppercase tracking-widest text-cyan-100/75">
            <p>TRYB: OPERACYJNO-TWÓRCZY</p>
            <p className="mt-2">MONIKA: OPERATOR / ŹRÓDŁO ŚWIATA</p>
            <p className="mt-2">HUD: STRUKTURA / AUDYT / WYKONANIE</p>
            <p className="mt-2">STATUS: AKTYWNY</p>
            <p className="mt-2">SAVEPOINT: RC2_PROTOCOL_ACTIVE</p>
          </div>
        </div>
      </HudPanel>

      <HudPanel title="Tryby pracy" subtitle="Szybka matryca zachowania HUD" status={`${protocol.modes.length} trybów`}>
        <div className="grid gap-3 lg:grid-cols-2">
          {protocol.modes.map((mode) => (
            <div key={mode.id} className="rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-4">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="font-semibold text-amber-100">{mode.name}</h3>
                <StatusPill>{mode.id}</StatusPill>
              </div>
              <p className="text-sm leading-6 text-cyan-50/75">{mode.function}</p>
              {"format" in mode && Array.isArray(mode.format) ? (
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-cyan-100/55">Format: {mode.format.join(" / ")}</p>
              ) : null}
            </div>
          ))}
        </div>
      </HudPanel>

      <HudPanel title="Komendy operacyjne" subtitle="Komenda Moniki → reakcja HUD" status="ACTIVE">
        <div className="grid gap-3 lg:grid-cols-2">
          {protocol.commands.map((item) => (
            <div key={item.command} className="rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-4">
              <p className="font-mono text-sm uppercase tracking-widest text-amber-100">{item.command}</p>
              <p className="mt-2 text-sm leading-6 text-cyan-50/75">{item.response}</p>
            </div>
          ))}
        </div>
      </HudPanel>

      <div className="grid gap-6 lg:grid-cols-2">
        <HudPanel title="Cykl pracy" subtitle="Jak chaos przechodzi w strukturę" status="WORKFLOW">
          <div className="space-y-2">
            {protocol.workflow.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-100/75">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-cyan-50/80">{item}</span>
              </div>
            ))}
          </div>
        </HudPanel>

        <HudPanel title="Priorytety współpracy" subtitle="Co HUD ma chronić najpierw" status="PRIORITY">
          <SectionList items={protocol.activePriorities} />
        </HudPanel>
      </div>

      <HudPanel title="Zasady dla Kontinuum" subtitle="Kanon i światopogląd projektu" status="CANON LOCK">
        <SectionList items={protocol.continuumRules} />
      </HudPanel>

      <div className="grid gap-6 lg:grid-cols-2">
        <HudPanel title="Zasady jakości i niepewności" subtitle="Kontrująca lojalność, brak udawanej pewności" status="AUDYT">
          <SectionList items={protocol.safetyAndQualityRules} />
        </HudPanel>

        <HudPanel title="Ton Moniki" subtitle="Parametry stylu, które HUD ma chronić" status="STYLE">
          <div className="flex flex-wrap gap-2">
            {protocol.monikaTone.map((item) => (
              <StatusPill key={item} tone="amber">{item}</StatusPill>
            ))}
          </div>
        </HudPanel>
      </div>

      <HudPanel title="Moduły aplikacji wynikające z protokołu" subtitle="Co aplikacja HUD powinna wspierać" status="APP SCOPE">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {protocol.applicationModules.map((item) => (
            <div key={item} className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3 font-mono text-xs uppercase tracking-widest text-cyan-100/70">{item}</div>
          ))}
        </div>
      </HudPanel>

      <HudPanel title="Dokument źródłowy" subtitle="PDF protokołu został dołączony do paczki projektu" status="SOURCE">
        <p className="leading-7 text-cyan-50/80">
          Źródło zapisane w repozytorium: <span className="font-mono text-amber-100">{protocol.sourceDocument}</span>
        </p>
        <p className="mt-3 text-sm leading-6 text-cyan-100/65">
          Wersja aplikacyjna pokazuje streszczenie operacyjne. PDF pozostaje dokumentem nadrzędnym do ręcznej weryfikacji.
        </p>
        <Link href="/audit" className="mt-4 inline-block rounded-xl border border-amber-200/30 bg-amber-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-amber-100 hover:bg-amber-100/20">
          Przejdź do audytu kanonu
        </Link>
      </HudPanel>
    </div>
  );
}
