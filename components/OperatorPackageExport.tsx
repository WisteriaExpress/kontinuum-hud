"use client";

import { useMemo, useState } from "react";
import { Archive, Download, FileJson, PackageCheck, RefreshCw } from "lucide-react";
import exportConfig from "@/data/export-config.json";
import { buildOperatorPackage, downloadOperatorPackageJson, downloadOperatorPackageZip } from "@/lib/operatorPackage";
import { HudPanel } from "./HudPanel";
import { StatusPill } from "./StatusPill";

export function OperatorPackageExport() {
  const [snapshotKey, setSnapshotKey] = useState(0);
  const [status, setStatus] = useState("GOTOWY");
  const operatorPackage = useMemo(() => buildOperatorPackage(), []);

  async function exportZip() {
    setStatus("TWORZĘ ZIP");
    try {
      await downloadOperatorPackageZip();
      setStatus("ZIP WYEKSPORTOWANY");
    } catch (error) {
      console.error(error);
      setStatus("BŁĄD ZIP");
    }
  }

  function exportJson() {
    downloadOperatorPackageJson();
    setStatus("JSON WYEKSPORTOWANY");
  }

  return (
    <div className="space-y-6">
      <HudPanel title={exportConfig.moduleName} subtitle={exportConfig.intro} status={status} icon={PackageCheck}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="leading-7 text-cyan-50/80">
              Ten moduł tworzy lokalny pakiet operatorski: dane aplikacji, odcinki, kanon, lokacje, grafiki, raporty HUD, notatki operatora i raporty nieciągłości.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <button onClick={exportJson} className="flex items-center justify-center gap-2 rounded-xl border border-amber-200/30 bg-amber-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-amber-100 hover:bg-amber-100/20">
                <FileJson className="h-4 w-4" /> Eksport JSON
              </button>
              <button onClick={exportZip} className="flex items-center justify-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-100 hover:bg-cyan-100/20">
                <Archive className="h-4 w-4" /> Eksport ZIP
              </button>
              <button onClick={() => { setSnapshotKey((value) => value + 1); setStatus("ODŚWIEŻONY"); }} className="flex items-center justify-center gap-2 rounded-xl border border-cyan-200/20 bg-slate-900/60 px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-100/70 hover:bg-cyan-100/10">
                <RefreshCw className="h-4 w-4" /> Odśwież liczby
              </button>
            </div>
            <div className="rounded-2xl border border-amber-200/15 bg-amber-100/5 p-4 text-sm leading-7 text-amber-100/80">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-100/60">Zasada kanonu</p>
              <ul className="mt-2 space-y-1">
                {exportConfig.canonRules.map((rule) => <li key={rule}>• {rule}</li>)}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4 font-mono text-xs uppercase tracking-widest text-cyan-100/70">
            <p className="mb-3 text-amber-100">MANIFEST PAKIETU</p>
            <p>APP: {operatorPackage.manifest.appName}</p>
            <p>WERSJA: {operatorPackage.manifest.packageVersion}</p>
            <p>SAVEPOINT: {operatorPackage.manifest.savepoint}</p>
            <p>ODCINKI: {operatorPackage.manifest.dataCounts.episodes}</p>
            <p>POSTACIE: {operatorPackage.manifest.dataCounts.characters}</p>
            <p>KANON: {operatorPackage.manifest.dataCounts.canon}</p>
            <p>LOKACJE: {operatorPackage.manifest.dataCounts.locations}</p>
            <p>GALERIA: {operatorPackage.manifest.dataCounts.gallery}</p>
            <p>RAPORTY HUD: {operatorPackage.manifest.dataCounts.reports}</p>
            <p>NOTATKI LOKALNE: {operatorPackage.manifest.localCounts.operatorNotes}</p>
            <p>ZGŁOSZENIA LOKALNE: {operatorPackage.manifest.localCounts.bugReports}</p>
          </div>
        </div>
      </HudPanel>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {exportConfig.formats.map((format) => (
          <article key={format.id} className="rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <Download className="h-5 w-5 text-amber-100/80" />
              <StatusPill tone={format.id === "zip" ? "amber" : "cyan"}>{format.id}</StatusPill>
            </div>
            <h2 className="text-lg font-semibold text-amber-100">{format.label}</h2>
            <p className="mt-2 text-sm leading-6 text-cyan-50/75">{format.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
