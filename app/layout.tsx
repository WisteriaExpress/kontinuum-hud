import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import hudConfig from "@/data/hud-config.json";
import { BugReportProvider } from "@/components/BugReportProvider";

export const metadata: Metadata = {
    title: "Kontinuum HUD",
    description: "Diegetyczny HUD Kontinuum — archiwum Sezonu 1 i teaser Głębin.",
};

const nav = [
    ["/", "Status"],
    ["/start", "Start"],
    ["/roadmap", "Roadmap"],
    ["/archive", "Archiwum"],
    ["/timeline", "Timeline"],
    ["/characters", "Postacie"],
    ["/locations", "Lokacje"],
    ["/map", "Mapa"],
    ["/routes", "Trasy"],
    ["/notes", "Notatki"],
    ["/export", "Eksport"],
    ["/audit", "Audyt"],
    ["/protocol", "Protokół"],
    ["/release", "Release"],
    ["/canon", "Kanon"],
    ["/search", "Szukaj"],
    ["/relations", "Powiązania"],
    ["/graph", "Graf"],
    ["/gallery", "Galeria"],
    ["/reports", "Raporty"],
    ["/depths", "Głębiny"],
];

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="pl">
            <body className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(14,116,144,0.25),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.12),transparent_28%),linear-gradient(135deg,#020617,#08111f_45%,#031b26)] text-cyan-50">
                <header className="sticky top-0 z-30 border-b border-amber-200/20 bg-slate-950/90 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-4">
                        <Link href="/" className="shrink-0 text-left">
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-100/60 sm:text-xs">
                                HUD ONLINE · v1.1
                            </p>
                            <h1 className="mt-1 text-xl font-semibold tracking-wide text-amber-100 sm:text-2xl">
                                {hudConfig.appName}
                            </h1>
                        </Link>

                        <nav
                            aria-label="Główna nawigacja HUD"
                            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0 lg:pb-0"
                        >
                            {nav.map(([href, label]) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="whitespace-nowrap rounded-full border border-cyan-200/20 px-3 py-2 text-[10px] uppercase tracking-widest text-cyan-100/70 transition hover:bg-cyan-100/10 hover:text-cyan-50 sm:text-xs"
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>

                <footer className="border-t border-amber-200/20 bg-slate-950/80">
                    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 font-mono text-[10px] uppercase tracking-widest text-cyan-100/55 sm:text-xs md:flex-row md:items-center md:justify-between">
                        <span>SYSTEM: {hudConfig.system.status} / v1.1-dev-final</span>
                        <span>Raport Nieciągłości HUD aktywny</span>
                    </div>
                </footer>

                <BugReportProvider />
            </body>
        </html>
    );
}