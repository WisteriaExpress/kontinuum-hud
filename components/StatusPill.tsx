import type { ReactNode } from "react";

export function StatusPill({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "amber" | "rose" | "green" }) {
  const styles = {
    cyan: "border-cyan-200/30 text-cyan-100/80",
    amber: "border-amber-200/40 text-amber-100/90",
    rose: "border-rose-200/30 text-rose-100/80",
    green: "border-emerald-200/30 text-emerald-100/80",
  };
  return <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-widest ${styles[tone]}`}>{children}</span>;
}
