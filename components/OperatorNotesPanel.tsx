"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { NotebookPen, Pin, Trash2 } from "lucide-react";
import notesConfig from "@/data/notes-config.json";
import type { OperatorNote } from "@/lib/types";
import {
    createOperatorNoteId,
    deleteOperatorNote,
    getNotesForEntity,
    saveOperatorNote,
    updateOperatorNote,
} from "@/lib/operatorNotes";
import { HudPanel } from "./HudPanel";

interface OperatorNotesPanelProps {
    entityType: OperatorNote["entityType"];
    entityId: string;
    entityTitle: string;
    compact?: boolean;
}

function splitTags(value: string) {
    return value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);
}

export function OperatorNotesPanel({
    entityType,
    entityId,
    entityTitle,
    compact = false,
}: OperatorNotesPanelProps) {
    const [notes, setNotes] = useState<OperatorNote[]>([]);
    const [category, setCategory] = useState<OperatorNote["category"]>("observation");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [tags, setTags] = useState("");
    const [savedMessage, setSavedMessage] = useState("");

    const titlePlaceholder = useMemo(() => {
        if (category === "piza") return "np. Coś tu piżą, ale jeszcze nie wiem co";
        if (category === "canon") return "np. Sprawdzić zgodność z Ardenami";
        if (category === "todo") return "np. Dodać powiązanie z Brine’em";
        if (category === "question") return "np. Czy ten trop wraca w S2?";
        return "np. Ważna obserwacja operatora";
    }, [category]);

    const refresh = useCallback(() => {
        setNotes(getNotesForEntity(entityType, entityId));
    }, [entityType, entityId]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const note: OperatorNote = {
            id: createOperatorNoteId(),
            createdAt: new Date().toISOString(),
            entityType,
            entityId,
            entityTitle,
            category,
            title,
            body,
            tags: splitTags(tags),
            pinned: false,
        };

        saveOperatorNote(note);
        setTitle("");
        setBody("");
        setTags("");
        setSavedMessage(notesConfig.successMessage);
        refresh();
    }

    function togglePinned(note: OperatorNote) {
        updateOperatorNote(note.id, { pinned: !note.pinned });
        refresh();
    }

    function remove(noteId: string) {
        deleteOperatorNote(noteId);
        refresh();
    }

    const sortedNotes = [...notes].sort(
        (a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt),
    );

    return (
        <HudPanel
            title="Notatki operatora HUD"
            subtitle={`Zakres: ${entityTitle}`}
            status={`${notes.length} lokalnie`}
            icon={NotebookPen}
            className={compact ? "bg-slate-950/55" : ""}
        >
            <p className="mb-4 text-sm leading-6 text-cyan-50/70">{notesConfig.intro}</p>

            {savedMessage ? (
                <div className="mb-4 rounded-xl border border-emerald-200/25 bg-emerald-950/25 p-3 font-mono text-xs uppercase tracking-widest text-emerald-100/85">
                    {savedMessage}
                </div>
            ) : null}

            <form onSubmit={submit} className="space-y-3">
                <div className="grid gap-3 md:grid-cols-[180px_1fr]">
                    <label className="space-y-2 text-sm text-cyan-100/80">
                        <span>Kategoria</span>
                        <select
                            value={category}
                            onChange={(event) => setCategory(event.target.value as OperatorNote["category"])}
                            className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60"
                        >
                            {notesConfig.categories.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="space-y-2 text-sm text-cyan-100/80">
                        <span>Tytuł</span>
                        <input
                            required
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder={titlePlaceholder}
                            className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60"
                        />
                    </label>
                </div>

                <label className="space-y-2 text-sm text-cyan-100/80">
                    <span>Treść notatki</span>
                    <textarea
                        required
                        minLength={3}
                        value={body}
                        onChange={(event) => setBody(event.target.value)}
                        className="min-h-24 w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60"
                        placeholder="Zapis operatora. Lokalny. Eksportowalny. Nie nadpisuje kanonu."
                    />
                </label>

                <label className="space-y-2 text-sm text-cyan-100/80">
                    <span>Tagi, po przecinku</span>
                    <input
                        value={tags}
                        onChange={(event) => setTags(event.target.value)}
                        placeholder="np. Ardeni, S2, sprawdzić"
                        className="w-full rounded-xl border border-cyan-200/20 bg-slate-900 p-3 text-cyan-50 outline-none focus:border-amber-200/60"
                    />
                </label>

                <button
                    type="submit"
                    className="rounded-xl border border-amber-200/40 bg-amber-100/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-amber-100 hover:bg-amber-100/20"
                >
                    Zapisz notatkę
                </button>
            </form>

            {sortedNotes.length ? (
                <div className="mt-5 space-y-3">
                    {sortedNotes.map((note) => (
                        <article key={note.id} className="rounded-2xl border border-cyan-200/15 bg-slate-900/55 p-4">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">
                                        {note.category} / {new Date(note.createdAt).toLocaleString("pl-PL")}
                                    </p>
                                    <h3 className="mt-1 text-lg font-semibold text-amber-100">{note.title}</h3>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => togglePinned(note)}
                                        className="rounded-full border border-cyan-200/20 p-2 text-cyan-100/70 hover:border-amber-200/50 hover:text-amber-100"
                                        aria-label="Przypnij notatkę"
                                    >
                                        <Pin className={`h-4 w-4 ${note.pinned ? "fill-amber-100 text-amber-100" : ""}`} />
                                    </button>

                                    <button
                                        onClick={() => remove(note.id)}
                                        className="rounded-full border border-rose-200/20 p-2 text-rose-100/70 hover:bg-rose-100/10"
                                        aria-label="Usuń notatkę"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <p className="mt-3 leading-7 text-cyan-50/80">{note.body}</p>

                            {note.tags.length ? (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {note.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border border-cyan-200/20 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/60"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            ) : null}
                        </article>
                    ))}
                </div>
            ) : (
                <div className="mt-5 rounded-xl border border-dashed border-cyan-200/20 bg-slate-900/35 p-4 font-mono text-xs uppercase tracking-widest text-cyan-100/55">
                    Brak notatek dla tego elementu. Pamięć operatora oczekuje na zapis.
                </div>
            )}
        </HudPanel>
    );
}