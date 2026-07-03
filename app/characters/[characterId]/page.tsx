import Link from "next/link";
import characters from "@/data/characters.json";
import { HudPanel } from "@/components/HudPanel";
import { VisualAsset } from "@/components/VisualAsset";
import { OperatorNotesPanel } from "@/components/OperatorNotesPanel";

export function generateStaticParams() {
  return characters.map((character) => ({ characterId: character.id }));
}

export default function CharacterPage({ params }: { params: { characterId: string } }) {
  const character = characters.find((item) => item.id === params.characterId) || characters[0];
  return (
    <div className="space-y-6">
      <Link href="/characters" className="font-mono text-xs uppercase tracking-widest text-cyan-100/60 hover:text-amber-100">← Powrót do rejestru</Link>
      <HudPanel title={character.name} subtitle={character.role} status={character.type}>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <VisualAsset entityType="character" entityId={character.id} label="PORTRET" />
          <div>
            <p className="text-lg leading-8 text-cyan-50/85">{character.shortDescription}</p>
            <div className="mt-4 rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4 font-mono text-xs uppercase tracking-widest text-cyan-100/65">
              <p>JEDNOSTKA: {character.hudStatus.unit}</p>
              <p>STATUS: {character.hudStatus.status}</p>
              <p>UWAGA: {character.hudStatus.note}</p>
            </div>
          </div>
        </div>
      </HudPanel>
      <HudPanel title="Zasady kanonu">
        <div className="space-y-2">
          {character.canonRules.map((rule) => <p key={rule} className="rounded-xl border border-amber-200/15 bg-amber-100/5 p-3 text-sm text-amber-100/80">{rule}</p>)}
        </div>
      </HudPanel>
      {character.quotes.length ? <HudPanel title="Cytaty"><div className="space-y-2">{character.quotes.map((q) => <p key={q} className="text-lg italic text-cyan-50/85">„{q}”</p>)}</div></HudPanel> : null}
      <OperatorNotesPanel entityType="character" entityId={character.id} entityTitle={character.name} />
    </div>
  );
}
