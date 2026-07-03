import gallery from "@/data/gallery.json";
import { HudPanel } from "@/components/HudPanel";
import { GalleryFrame } from "@/components/GalleryFrame";
import { StatusPill } from "@/components/StatusPill";
import { HeroAsset } from "@/components/HeroAsset";
import heroAssets from "@/data/hero-assets.json";

const categories = Array.from(new Set(gallery.map((item) => item.category))).sort();

export default function GalleryPage() {
  return (
    <div className="space-y-6">
      <HudPanel title="Galeria obserwacyjna" subtitle="Concept arty zaimportowane z paczki Kontinuum" status={`${gallery.length} grafik`}>
        <p className="leading-7 text-cyan-50/80">
          Teksty widoczne na grafikach są dekoracyjne i nie stanowią automatycznie kanonu. Grafiki oznaczone jako inspiracyjne mogą mieć niekanoniczne nazwy lub detale — kanon nadal wynika z rejestru i audytów.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <StatusPill key={category}>{category}</StatusPill>
          ))}
          <StatusPill tone="amber">hero: {heroAssets.length}</StatusPill>
        </div>
      </HudPanel>
      <HudPanel title="Hero assety v0.4.2" subtitle="Wybrane grafiki główne dla najważniejszych modułów" status={`${heroAssets.length} wyborów`}>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {heroAssets.map((asset) => (
            <HeroAsset key={asset.id} slot={asset.slot} />
          ))}
        </div>
      </HudPanel>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => (
          <HudPanel key={item.id} title={item.title} subtitle={item.description} status={item.canonStatus}>
            <GalleryFrame src={item.src} title={item.title} />
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill>{item.category}</StatusPill>
              {(item as { selectedHero?: boolean }).selectedHero ? <StatusPill tone="green">hero</StatusPill> : null}
              <StatusPill tone={item.canonStatus === "inspiration" ? "rose" : "amber"}>
                {item.canonStatus === "inspiration" ? "inspiracja ≠ kanon" : "tekst grafiki ≠ kanon"}
              </StatusPill>
            </div>
            <p className="mt-3 text-sm text-cyan-100/65">{item.canonNote}</p>
          </HudPanel>
        ))}
      </div>
    </div>
  );
}
