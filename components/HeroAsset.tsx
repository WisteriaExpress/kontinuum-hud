import heroAssets from "@/data/hero-assets.json";
import { GalleryFrame } from "@/components/GalleryFrame";
import { StatusPill } from "@/components/StatusPill";

interface HeroAssetProps {
  slot: string;
  compact?: boolean;
}

export function HeroAsset({ slot, compact = false }: HeroAssetProps) {
  const asset = heroAssets.find((item) => item.slot === slot);

  if (!asset) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-200/20 bg-slate-950/60 p-3 shadow-lg shadow-cyan-950/20">
      <GalleryFrame src={asset.src} title={asset.label} />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusPill tone={asset.canonStatus === "inspiration" ? "rose" : "amber"}>{asset.label}</StatusPill>
        <StatusPill>{asset.category}</StatusPill>
      </div>
      {!compact ? (
        <>
          <h3 className="mt-3 text-lg font-semibold text-amber-100">{asset.title}</h3>
          <p className="mt-2 text-sm leading-6 text-cyan-50/75">{asset.description}</p>
          <p className="mt-3 text-xs leading-5 text-cyan-100/55">{asset.canonNote}</p>
        </>
      ) : null}
    </div>
  );
}
