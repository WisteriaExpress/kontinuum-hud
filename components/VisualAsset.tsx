import visualLinks from "@/data/visual-links.json";
import { GalleryFrame } from "@/components/GalleryFrame";
import { StatusPill } from "@/components/StatusPill";
import { EmptyAssetFrame } from "@/components/EmptyAssetFrame";

interface VisualAssetProps {
  entityType: "character" | "location" | "canon" | "episode";
  entityId: string;
  label?: string;
  compact?: boolean;
}

export function getVisualAsset(entityType: string, entityId: string) {
  return visualLinks.find((item) => item.entityType === entityType && item.entityId === entityId);
}

export function VisualAsset({ entityType, entityId, label = "MATERIAŁ WIZUALNY", compact = false }: VisualAssetProps) {
  const asset = getVisualAsset(entityType, entityId);

  if (!asset) {
    return <EmptyAssetFrame label={label} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-200/20 bg-slate-950/60 p-3 shadow-lg shadow-cyan-950/20">
      <GalleryFrame src={asset.src} title={asset.title} />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusPill tone={asset.canonStatus === "inspiration" ? "rose" : "amber"}>{asset.visualRole}</StatusPill>
        <StatusPill>{asset.category}</StatusPill>
      </div>
      {!compact ? (
        <>
          <h3 className="mt-3 text-lg font-semibold text-amber-100">{asset.title}</h3>
          <p className="mt-2 text-xs leading-5 text-cyan-100/55">{asset.canonNote}</p>
        </>
      ) : null}
    </div>
  );
}
