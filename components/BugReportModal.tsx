"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";
import { createBugReportId, saveBugReport } from "@/lib/bugReports";
import bugConfig from "@/data/bug-reporting.json";
import hudConfig from "@/data/hud-config.json";

export function BugReportModal({ open, onClose, onSaved }: { open: boolean; onClose: () => void; onSaved?: () => void }) {
  const pathname = usePathname();
  const [category, setCategory] = useState("technical");
  const [priority, setPriority] = useState("medium");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [canonRisk, setCanonRisk] = useState(false);
  const [success, setSuccess] = useState("");

  if (!open) return null;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const message = category === "piza" ? bugConfig.successMessages.piza : bugConfig.successMessages.default;
    saveBugReport({
      id: createBugReportId(),
      createdAt: new Date().toISOString(),
      status: "new",
      priority: priority as any,
      category,
      title,
      description,
      location: { route: pathname, module: pathname.split("/")[1] || "home" },
      reporter: {},
      context: {
        appVersion: hudConfig.appVersion,
        browser: "browser",
        screenSize: typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : "unknown",
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
      },
      canonRisk,
      attachments: [],
      hudResponse: { received: true, message },
    });
    setSuccess(message);
    setTitle("");
    setDescription("");
    setCanonRisk(false);
    onSaved?.();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-auto rounded-3xl border border-amber-200/30 bg-slate-950 p-6 shadow-2xl shadow-cyan-950">
        <div className="mb-5 flex items-start justify-between border-b border-amber-200/20 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-100/60">STATUS: NOWE ZGŁOSZENIE</p>
            <h2 className="mt-2 text-2xl font-semibold text-amber-100">Raport Nieciągłości HUD</h2>
          </div>
          <button onClick={onClose} className="rounded-full border border-cyan-200/30 p-2 text-cyan-100/70 hover:bg-cyan-100/10" aria-label="Zamknij">
            <X className="h-5 w-5" />
          </button>
        </div>
        {success ? <div className="mb-5 rounded-2xl border border-emerald-200/30 bg-emerald-950/30 p-4 font-mono text-sm text-emerald-100">{success}</div> : null}
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-cyan-100/80">
              <span>Kategoria</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60">
                {bugConfig.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-sm text-cyan-100/80">
              <span>Priorytet</span>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60">
                {bugConfig.priorities.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </label>
          </div>
          <label className="space-y-2 text-sm text-cyan-100/80">
            <span>Tytuł zgłoszenia</span>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60" />
          </label>
          <label className="space-y-2 text-sm text-cyan-100/80">
            <span>Opis</span>
            <textarea required minLength={10} value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-28 w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60" />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-200/20 bg-slate-900/60 p-3 text-sm text-cyan-100/70">
            <label className="flex items-center gap-2"><input type="checkbox" checked={canonRisk} onChange={(e) => setCanonRisk(e.target.checked)} /> Dotyczy kanonu</label>
            <span className="font-mono text-xs uppercase tracking-widest">MODUŁ: {pathname}</span>
          </div>
          <button type="submit" className="w-full rounded-xl border border-amber-200/40 bg-amber-100/10 px-5 py-3 font-mono text-sm uppercase tracking-[0.22em] text-amber-100 hover:bg-amber-100/20">Wyślij raport do HUD</button>
        </form>
      </div>
    </div>
  );
}
