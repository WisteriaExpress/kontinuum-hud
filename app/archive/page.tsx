import season1 from "@/data/season-1.json";
import { HudPanel } from "@/components/HudPanel";
import { EpisodeCard } from "@/components/EpisodeCard";
import { HeroAsset } from "@/components/HeroAsset";

export default function ArchivePage() {
  return (
    <div className="space-y-6">
      <HudPanel title={season1.archiveTitle} subtitle={season1.summary} status={season1.finalClassification}>
        <div className="mb-5">
          <HeroAsset slot="archive" compact />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <Info label="Tajemnica" value={season1.mainMystery} />
          <Info label="Klasyfikacja" value={season1.finalClassification} amber />
          <Info label="Wniosek" value={season1.finalConclusion} />
        </div>
      </HudPanel>
      <div className="grid gap-4 lg:grid-cols-2">
        {season1.episodes.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}
      </div>
    </div>
  );
}

function Info({ label, value, amber = false }: { label: string; value: string; amber?: boolean }) {
  return <div className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4"><p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">{label}</p><p className={`mt-2 ${amber ? "text-amber-100" : "text-cyan-50/80"}`}>{value}</p></div>;
}
