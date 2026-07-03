import Link from "next/link";
import canon from "@/data/canon.json";
import { HudPanel } from "@/components/HudPanel";
import { OperatorNotesPanel } from "@/components/OperatorNotesPanel";

export function generateStaticParams() {
  return canon.map((entry) => ({ canonId: entry.id }));
}

export default function CanonEntryPage({ params }: { params: { canonId: string } }) {
  const entry = canon.find((item) => item.id === params.canonId) || canon[0];
  return (
    <div className="space-y-6">
      <Link href="/canon" className="font-mono text-xs uppercase tracking-widest text-cyan-100/60 hover:text-amber-100">← Powrót do kanonu</Link>
      <HudPanel title={entry.title} subtitle={entry.summary} status={entry.category}>
        <p className="text-lg leading-8 text-cyan-50/85">{entry.description}</p>
      </HudPanel>
      <HudPanel title="Zasady">
        <div className="space-y-2">
          {entry.rules.map((rule) => <p key={rule} className="rounded-xl border border-amber-200/15 bg-amber-100/5 p-3 text-sm text-amber-100/80">{rule}</p>)}
        </div>
      </HudPanel>
      <OperatorNotesPanel entityType="canon" entityId={entry.id} entityTitle={entry.title} />
    </div>
  );
}
