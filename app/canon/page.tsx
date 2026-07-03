import Link from "next/link";
import canon from "@/data/canon.json";
import { HudPanel } from "@/components/HudPanel";

export default function CanonPage() {
  return (
    <div className="space-y-6">
      <HudPanel title="Warstwy kanonu" subtitle="Rejestr zasad, które chronią Kontinuum przed piżą totalnym" status={`${canon.length} haseł`}>
        <p className="leading-7 text-cyan-50/80">Ten moduł pilnuje, żeby tajemnica pozostała badaniem, Ardeni nie stali się magami, a HUD nie udawał wszechwiedzy.</p>
      </HudPanel>
      <div className="grid gap-4 lg:grid-cols-2">
        {canon.map((entry) => (
          <Link key={entry.id} href={`/canon/${entry.id}`} className="block">
            <HudPanel title={entry.title} subtitle={entry.summary} status={entry.category}>
              <p className="leading-7 text-cyan-50/80">{entry.description}</p>
            </HudPanel>
          </Link>
        ))}
      </div>
    </div>
  );
}
