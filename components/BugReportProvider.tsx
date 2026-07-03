"use client";

import { useState } from "react";
import { BugReportModal } from "./BugReportModal";

export function BugReportProvider() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed bottom-4 right-4 z-40 rounded-full border border-rose-200/30 bg-slate-950/90 px-4 py-3 font-mono text-xs uppercase tracking-widest text-rose-100 shadow-xl shadow-cyan-950 hover:bg-rose-100/10">
        Zgłoś nieciągłość
      </button>
      <BugReportModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
