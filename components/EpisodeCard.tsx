import Link from "next/link";
import { StatusPill } from "./StatusPill";

export function EpisodeCard({ episode }: { episode: any }) {
  return (
    <Link href={`/archive/${episode.id}`} className="block rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-5 transition hover:border-amber-200/50 hover:bg-slate-900/80">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-100/50">Odcinek {episode.number}</p>
          <h3 className="mt-1 text-xl font-semibold text-amber-100">{episode.title}</h3>
        </div>
        <StatusPill tone={episode.status === "available" ? "green" : "cyan"}>{episode.status}</StatusPill>
      </div>
      <p className="text-sm text-cyan-100/60">Warstwa: {episode.knowledgeLayer}</p>
      <p className="mt-3 leading-7 text-cyan-50/80">{episode.summary}</p>
      <p className="mt-4 rounded-xl border border-amber-200/15 bg-amber-100/5 p-3 text-sm text-amber-100/80">{episode.mysteryTrace}</p>
    </Link>
  );
}
