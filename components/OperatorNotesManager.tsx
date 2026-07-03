"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, NotebookTabs, Search, Trash2 } from "lucide-react";
import notesConfig from "@/data/notes-config.json";
import type { OperatorNote } from "@/lib/types";
import { clearOperatorNotes, deleteOperatorNote, exportOperatorNotes, getOperatorNotes, updateOperatorNote } from "@/lib/operatorNotes";
import { HudPanel } from "./HudPanel";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function hrefFor(note: OperatorNote) {
  if (note.entityType === "episode") return `/archive/${note.entityId}`;
  if (note.entityType === "character") return `/characters/${note.entityId}`;
  if (note.entityType === "canon") return `/canon/${note.entityId}`;
  return "/notes";
}

export function OperatorNotesManager() {
  const [notes, setNotes] = useState<OperatorNote[]>([]);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("all");
  const [category, setCategory] = useState("all");

  function refresh() {
    setNotes(getOperatorNotes());
  }

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return notes
      .filter((note) => scope === "all" || note.entityType === scope)
      .filter((note) => category === "all" || note.category === category)
      .filter((note) => {
        if (!q) return true;
        const haystack = normalize([note.title, note.body, note.entityTitle, note.entityId, note.tags.join(" ")].join(" "));
        return haystack.includes(q);
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt));
  }, [notes, query, scope, category]);

  function remove(noteId: string) {
    deleteOperatorNote(noteId);
    refresh();
  }

  function togglePinned(note: OperatorNote) {
    updateOperatorNote(note.id, { pinned: !note.pinned });
    refresh();
  }

  function clearAll() {
    clearOperatorNotes();
    refresh();
  }

  return (
    <div className="space-y-6">
      <HudPanel title="Notatki operatora HUD" subtitle={notesConfig.intro} status={`${notes.length} lokalnie`} icon={NotebookTabs}>
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px]">
          <label className="space-y-2 text-sm text-cyan-100/80">
            <span className="flex items-center gap-2"><Search className="h-4 w-4" /> Szukaj w notatkach</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ardeni, Brine, Monika, piżą..." className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60" />
          </label>
          <label className="space-y-2 text-sm text-cyan-100/80">
            <span>Zakres</span>
            <select value={scope} onChange={(event) => setScope(event.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60">
              <option value="all">Wszystkie</option>
              {notesConfig.scopes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="space-y-2 text-sm text-cyan-100/80">
            <span>Kategoria</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60">
              <option value="all">Wszystkie</option>
              {notesConfig.categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <button onClick={exportOperatorNotes} className="flex items-center justify-center gap-2 rounded-xl border border-amber-200/30 bg-amber-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-amber-100 hover:bg-amber-100/20"><Download className="h-4 w-4" /> Eksportuj JSON</button>
          <button onClick={clearAll} className="flex items-center justify-center gap-2 rounded-xl border border-rose-200/30 bg-rose-100/10 px-4 py-3 font-mono text-xs uppercase tracking-widest text-rose-100 hover:bg-rose-100/20"><Trash2 className="h-4 w-4" /> Wyczyść notatki</button>
          <div className="rounded-xl border border-cyan-200/20 bg-slate-900/60 px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-100/70">Widoczne: {filtered.length}</div>
        </div>
      </HudPanel>

      {filtered.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((note) => (
            <article key={note.id} className="rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">{note.entityType} / {note.category}</p>
                  <h2 className="mt-1 text-xl font-semibold text-amber-100">{note.title}</h2>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => togglePinned(note)} className="rounded-full border border-cyan-200/20 px-3 py-2 text-xs uppercase tracking-widest text-cyan-100/70 hover:text-amber-100">{note.pinned ? "Odepnij" : "Przypnij"}</button>
                  <button onClick={() => remove(note.id)} className="rounded-full border border-rose-200/20 px-3 py-2 text-xs uppercase tracking-widest text-rose-100/70 hover:bg-rose-100/10">Usuń</button>
                </div>
              </div>
              <p className="mt-2 text-sm text-cyan-100/60">Dotyczy: <Link href={hrefFor(note)} className="text-amber-100 hover:underline">{note.entityTitle}</Link></p>
              <p className="mt-4 leading-7 text-cyan-50/80">{note.body}</p>
              {note.tags.length ? <div className="mt-4 flex flex-wrap gap-2">{note.tags.map((tag) => <span key={tag} className="rounded-full border border-cyan-200/20 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/60">{tag}</span>)}</div> : null}
            </article>
          ))}
        </div>
      ) : (
        <HudPanel title="Brak notatek" status="PUSTO">
          <p className="leading-7 text-cyan-50/75">Notatki pojawią się tutaj po zapisaniu ich przy odcinku, postaci albo haśle kanonu.</p>
        </HudPanel>
      )}
    </div>
  );
}
