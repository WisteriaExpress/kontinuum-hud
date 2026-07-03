import Link from "next/link";
import locations from "@/data/locations.json";
import { HudPanel } from "@/components/HudPanel";
import { VisualAsset } from "@/components/VisualAsset";
import { StatusPill } from "@/components/StatusPill";

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <HudPanel title="Rejestr lokacji" subtitle="Miejsca miasta, Poziomu Dolnego i pierwszych Głębin" status={`${locations.length} lokacji`}>
        <p className="leading-7 text-cyan-50/80">
          Lokacje dostały przypisane materiały wizualne. Assety są pomocą nastrojową i nawigacyjną, ale teksty oraz detale widoczne na obrazach nie stają się automatycznie kanonem.
        </p>
      </HudPanel>
      <div className="grid gap-4 lg:grid-cols-2">
        {locations.map((location) => (
          <Link key={location.id} href={`/locations/${location.id}`} className="block">
            <HudPanel title={location.name} subtitle={location.summary} status={location.type}>
              <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
                <VisualAsset entityType="location" entityId={location.id} label="LOKACJA" compact />
                <div>
                  <p className="leading-7 text-cyan-50/80">{location.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <StatusPill tone={location.canonStatus === "canon" ? "green" : "cyan"}>{location.canonStatus}</StatusPill>
                    {location.relatedEpisodes?.length ? <StatusPill>{location.relatedEpisodes.length} odc.</StatusPill> : null}
                    {location.relatedCanon?.length ? <StatusPill>{location.relatedCanon.length} kanon</StatusPill> : null}
                  </div>
                </div>
              </div>
            </HudPanel>
          </Link>
        ))}
      </div>
    </div>
  );
}
