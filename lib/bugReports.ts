import type { BugReport } from "./types";

export const BUG_REPORTS_KEY = "kontinuum-hud-bug-reports";

export function createBugReportId() {
  const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const random = Math.random().toString(36).slice(2, 8);
  return `bug-${stamp}-${random}`;
}

export function getBugReports(): BugReport[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(BUG_REPORTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as BugReport[];
  } catch {
    return [];
  }
}

export function saveBugReport(report: BugReport): void {
  if (typeof window === "undefined") return;
  const reports = getBugReports();
  reports.unshift(report);
  window.localStorage.setItem(BUG_REPORTS_KEY, JSON.stringify(reports, null, 2));
}

export function clearBugReports(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(BUG_REPORTS_KEY);
}

export function exportBugReports(): void {
  if (typeof window === "undefined") return;
  const reports = getBugReports();
  const blob = new Blob([JSON.stringify(reports, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kontinuum-hud-bug-reports.json";
  link.click();
  URL.revokeObjectURL(url);
}
