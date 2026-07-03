export function EmptyAssetFrame({ label = "MATERIAŁ WIZUALNY" }: { label?: string }) {
  return (
    <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-200/30 bg-slate-900/60 p-6 text-center">
      <div className="font-mono text-sm uppercase tracking-widest text-cyan-100/60">
        <p>{label}: OCZEKUJE NA IMPORT</p>
        <p className="mt-2 text-xs text-amber-100/50">STATUS: ŚCIEŻKA ZAREJESTROWANA</p>
      </div>
    </div>
  );
}
