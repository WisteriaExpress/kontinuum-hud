import Link from "next/link";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import releaseChecklist from "@/data/release-checklist.json";

function toneForStatus(status: string) {
  if (status === "pass") return "green";
  if (status === "manual") return "amber";
  return "cyan";
}

export function ReleaseCandidatePanel() {
  return (
    <div className="space-y-6">
      <HudPanel title={releaseChecklist.title} subtitle={releaseChecklist.summary} status={releaseChecklist.version}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-amber-200/20 bg-amber-100/5 p-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-100/70">Klasyfikacja</p>
            <p className="mt-3 text-2xl font-semibold text-amber-100">{releaseChecklist.classification}</p>
            <p className="mt-4 leading-7 text-cyan-50/80">
              Ten ekran jest panelem pokazowym release candidate. Prowadzi przez najważniejsze moduły i pokazuje, czy aplikacja jest gotowa do prezentacji.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-5 font-mono text-sm uppercase tracking-widest text-cyan-100/75">
            <p>STATUS: {releaseChecklist.status}</p>
            <p className="mt-2">SEZON 1: PEŁNY IMPORT</p>
            <p className="mt-2">SEZON 2: TEASER GŁĘBIN</p>
            <p className="mt-2">AUDYT: AKTYWNY</p>
            <p className="mt-2">TRYB: POKAZOWY</p>
          </div>
        </div>
      </HudPanel>

      <HudPanel title="Go / No-Go" subtitle="Checklist release candidate" status="RC">
        <div className="grid gap-3 lg:grid-cols-2">
          {releaseChecklist.goNoGo.map((item) => (
            <div key={item.id} className="rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-4">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="font-semibold text-amber-100">{item.label}</h3>
                <StatusPill tone={toneForStatus(item.status)}>{item.status}</StatusPill>
              </div>
              <p className="text-sm leading-6 text-cyan-50/75">{item.note}</p>
            </div>
          ))}
        </div>
      </HudPanel>

      <HudPanel title="Ścieżka prezentacji" subtitle="Najkrótszy pokaz aplikacji dla nowej osoby" status="SHOWCASE">
        <div className="space-y-3">
          {releaseChecklist.showcaseFlow.map((step) => (
            <Link key={step.step} href={step.route} className="grid gap-3 rounded-2xl border border-cyan-200/20 bg-slate-900/60 p-4 transition hover:border-amber-200/50 hover:bg-slate-900 md:grid-cols-[90px_1fr_1.2fr]">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/55">Krok {step.step}</p>
              <div>
                <h3 className="font-semibold text-amber-100">{step.title}</h3>
                <p className="mt-1 font-mono text-xs text-cyan-100/45">{step.route}</p>
              </div>
              <p className="text-sm leading-6 text-cyan-50/75">{step.goal}</p>
            </Link>
          ))}
        </div>
      </HudPanel>

      <HudPanel title="Znane ograniczenia" subtitle="Uczciwy zakres RC1" status="MANUAL CHECK REQUIRED">
        <ul className="space-y-3 text-cyan-50/80">
          {releaseChecklist.knownLimitations.map((item) => (
            <li key={item} className="rounded-xl border border-amber-200/15 bg-amber-100/5 p-3">• {item}</li>
          ))}
        </ul>
      </HudPanel>
    </div>
  );
}
