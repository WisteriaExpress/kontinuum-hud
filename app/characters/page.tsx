import Link from "next/link";
import characters from "@/data/characters.json";
import { HudPanel } from "@/components/HudPanel";
import { VisualAsset } from "@/components/VisualAsset";

export default function CharactersPage() {
  return (
    <div className="space-y-6">
      <HudPanel title="Rejestr postaci i jednostek" subtitle="Karty kanoniczne dla vertical slice v0.1" status={`${characters.length} wpisów`}>
        <p className="leading-7 text-cyan-50/80">Postacie są rozdzielone funkcjonalnie: Nervous nie jest Cedricem, Mossby nie jest Nervousem, Percy jest jamnikiem, a Brine nie mówi.</p>
      </HudPanel>
      <div className="grid gap-4 lg:grid-cols-2">
        {characters.map((character) => (
          <Link key={character.id} href={`/characters/${character.id}`} className="block">
            <HudPanel title={character.name} subtitle={character.role} status={character.type}>
              <div className="grid gap-4 md:grid-cols-[0.6fr_1.4fr]">
                <VisualAsset entityType="character" entityId={character.id} label="PORTRET" compact />
                <div>
                  <p className="leading-7 text-cyan-50/80">{character.shortDescription}</p>
                  <div className="mt-3 rounded-xl border border-cyan-200/15 bg-slate-900/50 p-3 font-mono text-xs uppercase tracking-widest text-cyan-100/65">
                    <p>STATUS: {character.hudStatus.status}</p>
                    <p>UWAGA: {character.hudStatus.note}</p>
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
