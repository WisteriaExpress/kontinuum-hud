"use client";

import { useEffect, useState } from "react";
import { clearBugReports, exportBugReports, getBugReports } from "@/lib/bugReports";

export function BugReportExport() {
  const [count, setCount] = useState(0);
  const refresh = () => setCount(getBugReports().length);
  useEffect(refresh, []);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <button onClick={() => { exportBugReports(); refresh(); }} className="rounded-xl border border-amber-200/30 bg-amber-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-amber-100 hover:bg-amber-100/20">Eksportuj zgłoszenia JSON</button>
      <button onClick={() => { clearBugReports(); refresh(); }} className="rounded-xl border border-rose-200/30 bg-rose-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-rose-100 hover:bg-rose-100/20">Wyczyść lokalne zgłoszenia</button>
      <div className="rounded-xl border border-cyan-200/20 bg-slate-900/60 px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-100/70">Zgłoszenia lokalne: {count}</div>
    </div>
  );
}
