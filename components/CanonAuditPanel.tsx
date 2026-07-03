import Link from "next/link";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import { getCanonAuditGroups, getCanonAuditSummary } from "@/lib/canonAuditDashboard";

function statusTone(status: string) {
  if (status === "pass") return "green" as const;
  if (status === "warning") return "amber" as const;
  return "rose" as const;
}

function statusLabel(status: string) {
  if (status === "pass") return "ZGODNE";
  if (status === "warning") return "UWAGA";
  return "BŁĄD";
}

export function CanonAuditPanel() {
  const groups = getCanonAuditGroups();
  const summary = getCanonAuditSummary();

  return (
    <div className="space-y-6">
      <HudPanel title="Panel audytu kanonu" subtitle="Automatyczna kontrola krytycznych zasad Kontinuum" status={`STATUS: ${summary.status}`}>
        <div className="grid gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">Kontrole</p>
            <p className="mt-2 text-3xl font-semibold text-cyan-50">{summary.total}</p>
          </div>
          <div className="rounded-xl border border-emerald-200/20 bg-emerald-950/20 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-100/60">Zgodne</p>
            <p className="mt-2 text-3xl font-semibold text-emerald-100">{summary.passed}</p>
          </div>
          <div className="rounded-xl border border-amber-200/20 bg-amber-950/20 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-100/60">Uwagi</p>
            <p className="mt-2 text-3xl font-semibold text-amber-100">{summary.warnings}</p>
          </div>
          <div className="rounded-xl border border-rose-200/20 bg-rose-950/20 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-rose-100/60">Błędy</p>
            <p className="mt-2 text-3xl font-semibold text-rose-100">{summary.failed}</p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-100/5 p-4 text-sm leading-7 text-amber-100/85">
          Audyt sprawdza zasady krytyczne: Ardeni nie są magiczni, HUD nie jest wszechwiedzący, Brine nie mówi, Percy pozostaje jamnikiem, a grafiki nie nadpisują kanonu.
        </div>
      </HudPanel>

      {groups.map((group) => (
        <HudPanel key={group.id} title={group.title} subtitle={group.subtitle} status={`${group.items.length} kontroli`}>
          <div className="grid gap-4 lg:grid-cols-2">
            {group.items.map((item) => (
              <article key={item.id} className="rounded-2xl border border-cyan-200/15 bg-slate-900/50 p-4">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-amber-100">{item.title}</h3>
                  <StatusPill tone={statusTone(item.status)}>{statusLabel(item.status)}</StatusPill>
                </div>
                <p className="leading-7 text-cyan-50/80">{item.summary}</p>
                {item.evidence.length ? (
                  <div className="mt-4 rounded-xl border border-cyan-200/15 bg-slate-950/60 p-3 font-mono text-xs uppercase tracking-widest text-cyan-100/65">
                    {item.evidence.map((line) => <p key={line}>{line}</p>)}
                  </div>
                ) : null}
                {item.links.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.links.map((link) => (
                      <Link key={link.href + link.label} href={link.href} className="rounded-full border border-amber-200/30 px-3 py-1 text-xs uppercase tracking-widest text-amber-100/80 hover:bg-amber-100/10">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </HudPanel>
      ))}
    </div>
  );
}
