import type { OperatorNote } from "./types";

export const OPERATOR_NOTES_KEY = "kontinuum-hud-operator-notes";

export function createOperatorNoteId() {
  const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const random = Math.random().toString(36).slice(2, 8);
  return `note-${stamp}-${random}`;
}

export function getOperatorNotes(): OperatorNote[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(OPERATOR_NOTES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOperatorNote(note: OperatorNote): void {
  if (typeof window === "undefined") return;
  const notes = getOperatorNotes();
  notes.unshift(note);
  window.localStorage.setItem(OPERATOR_NOTES_KEY, JSON.stringify(notes, null, 2));
}

export function updateOperatorNote(noteId: string, patch: Partial<OperatorNote>): void {
  if (typeof window === "undefined") return;
  const notes = getOperatorNotes().map((note) =>
    note.id === noteId ? { ...note, ...patch, updatedAt: new Date().toISOString() } : note
  );
  window.localStorage.setItem(OPERATOR_NOTES_KEY, JSON.stringify(notes, null, 2));
}

export function deleteOperatorNote(noteId: string): void {
  if (typeof window === "undefined") return;
  const notes = getOperatorNotes().filter((note) => note.id !== noteId);
  window.localStorage.setItem(OPERATOR_NOTES_KEY, JSON.stringify(notes, null, 2));
}

export function clearOperatorNotes(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(OPERATOR_NOTES_KEY);
}

export function getNotesForEntity(entityType: string, entityId: string): OperatorNote[] {
  return getOperatorNotes().filter((note) => note.entityType === entityType && note.entityId === entityId);
}

export function exportOperatorNotes(): void {
  if (typeof window === "undefined") return;
  const notes = getOperatorNotes();
  const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kontinuum-hud-operator-notes.json";
  link.click();
  URL.revokeObjectURL(url);
}
