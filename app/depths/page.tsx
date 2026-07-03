import season2Teaser from "@/data/season-2-teaser.json";
import { HudPanel } from "@/components/HudPanel";
import { HeroAsset } from "@/components/HeroAsset";

export default function DepthsPage() {
  return (
    <div className="space-y-6">
      <HudPanel title={`Sezon 2 — ${season2Teaser.title}`} subtitle={season2Teaser.tagline} status="NASŁUCH AKTYWNY">
        <div className="mb-6 grid gap-4 lg:grid-cols-2">
          <HeroAsset slot="depths" />
          <HeroAsset slot="brine" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-2xl font-semibold text-amber-100">{season2Teaser.coreSentence}</p>
            <p className="mt-4 leading-8 text-cyan-50/85">{season2Teaser.summary}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {season2Teaser.keyElements.map((item) => <p key={item} className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3 text-sm text-cyan-100/75">{item}</p>)}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-200/20 bg-slate-900/60 p-5 font-mono text-lg uppercase tracking-[0.25em] text-amber-100">
            {season2Teaser.openingSignal.map((line) => <p key={line} className="mb-4 last:mb-0">{line}</p>)}
            <div className="mt-6 border-t border-amber-200/20 pt-4 text-xs tracking-widest text-cyan-100/60">
              STATUS: {season2Teaser.hudReport.status}<br />PEWNOŚĆ: {season2Teaser.hudReport.certainty}<br />KLASYFIKACJA: {season2Teaser.hudReport.classification}
            </div>
          </div>
        </div>
      </HudPanel>
      <HudPanel title="Audyt S2" status="ZGODNE">
        <ul className="space-y-2 text-cyan-50/80">
          <li>• Głębiny są geologiczne i biologiczne, nie mistyczne.</li>
          <li>• Brine nie mówi i nie tłumaczy fabuły.</li>
          <li>• Ardeni pozostają techniczno-biologiczno-mineralni.</li>
          <li>• Puszek i Okruszek nie są pokazani za wcześnie wprost.</li>
        </ul>
      </HudPanel>
    </div>
  );
}
