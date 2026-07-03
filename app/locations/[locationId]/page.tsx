import Link from "next/link";
import locations from "@/data/locations.json";
import { HudPanel } from "@/components/HudPanel";
import { VisualAsset } from "@/components/VisualAsset";
import { StatusPill } from "@/components/StatusPill";

export function generateStaticParams() {
  return locations.map((location) => ({ locationId: location.id }));
}

export default function LocationPage({ params }: { params: { locationId: string } }) {
  const location = locations.find((item) => item.id === params.locationId) || locations[0];

  return (
    <div className="space-y-6">
      <Link href="/locations" className="font-mono text-xs uppercase tracking-widest text-cyan-100/60 hover:text-amber-100">← Powrót do lokacji</Link>
      <HudPanel title={location.name} subtitle={location.summary} status={location.type}>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <VisualAsset entityType="location" entityId={location.id} label="LOKACJA" />
          <div>
            <p className="text-lg leading-8 text-cyan-50/85">{location.description}</p>
            <div className="mt-4 rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4 font-mono text-xs uppercase tracking-widest text-cyan-100/65">
              <p>ID: {location.id}</p>
              <p>TYP: {location.type}</p>
              <p>STATUS KANONU: {location.canonStatus}</p>
            </div>
          </div>
        </div>
      </HudPanel>
      <HudPanel title="Powiązania lokacji">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-100/55">Kanon</p>
            <div className="flex flex-wrap gap-2">
              {location.relatedCanon?.length ? location.relatedCanon.map((id) => <Link key={id} href={`/canon/${id}`}><StatusPill>{id}</StatusPill></Link>) : <span className="text-cyan-100/50">Brak przypisanych haseł.</span>}
            </div>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-100/55">Odcinki</p>
            <div className="flex flex-wrap gap-2">
              {location.relatedEpisodes?.length ? location.relatedEpisodes.map((id) => <Link key={id} href={`/archive/${id}`}><StatusPill>{id}</StatusPill></Link>) : <span className="text-cyan-100/50">Brak przypisanych odcinków.</span>}
            </div>
          </div>
        </div>
      </HudPanel>
    </div>
  );
}
