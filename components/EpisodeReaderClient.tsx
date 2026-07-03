"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight, ListChecks, Monitor, ScrollText } from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { OperatorNotesPanel } from "@/components/OperatorNotesPanel";

const sectionLabels: Record<string, string> = {
    kronikaLadyHudington: "Kronika Lady HUDington",
    scenaGlowna: "Scena główna",
    raportHud: "Raport HUD",
    sladTajemnicy: "Ślad tajemnicy",
    echaCodziennosci: "Echa codzienności",
    thomasCnappic: "Thomas Cnappic",
    cristinaSzczytowna: "Cristina Szczytówna",
    komentarzHud: "Komentarz HUD",
    cliffhanger: "Cliffhanger / finał",
};

const sectionOrder = [
    "kronikaLadyHudington",
    "scenaGlowna",
    "raportHud",
    "sladTajemnicy",
    "echaCodziennosci",
    "thomasCnappic",
    "cristinaSzczytowna",
    "komentarzHud",
    "cliffhanger",
];

type Episode = {
    id: string;
    number: number;
    title: string;
    knowledgeLayer: string;
    summary: string;
    status: string;
    mysteryTrace: string;
    sections: Record<string, string>;
};

type Props = {
    episode: Episode;
    previousEpisode?: Pick<Episode, "id" | "number" | "title">;
    nextEpisode?: Pick<Episode, "id" | "number" | "title">;
};

function normalizeAnchor(key: string) {
    return `section-${key}`;
}

function isHudSection(key: string) {
    return key === "raportHud" || key === "komentarzHud";
}

function isCliffhangerSection(key: string) {
    return key === "cliffhanger";
}

export function EpisodeReaderClient({ episode, previousEpisode, nextEpisode }: Props) {
    const [mode, setMode] = useState<"hud" | "reading">("hud");
    const [progress, setProgress] = useState(0);

    const sections = useMemo(() => {
        const ordered = sectionOrder
            .filter((key) => episode.sections?.[key])
            .map((key) => [key, episode.sections[key]] as const);

        const extras = Object.entries(episode.sections ?? {}).filter(([key]) => !sectionOrder.includes(key));

        return [...ordered, ...extras];
    }, [episode.sections]);

    useEffect(() => {
        function updateProgress() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const nextProgress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

            setProgress(nextProgress);
        }

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);

        return () => {
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    const readingMode = mode === "reading";

    return (
        <div className={readingMode ? "mx-auto max-w-5xl space-y-6" : "space-y-6"}>
            <div className="sticky top-[89px] z-30 -mx-4 border-y border-cyan-200/15 bg-slate-950/85 px-4 py-3 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-100/65">
                        <Link
                            href="/archive"
                            className="rounded-full border border-cyan-200/20 px-3 py-2 hover:border-amber-200/50 hover:text-amber-100"
                        >
                            ← Archiwum
                        </Link>

                        <span>Odcinek {episode.number}</span>
                        <span className="hidden sm:inline">/</span>
                        <span className="text-amber-100/80">{episode.status}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={() => setMode("hud")}
                            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs uppercase tracking-widest transition ${mode === "hud"
                                    ? "border-amber-200/60 bg-amber-100/10 text-amber-100"
                                    : "border-cyan-200/20 text-cyan-100/70 hover:bg-cyan-100/10"
                                }`}
                        >
                            <Monitor className="h-4 w-4" /> Tryb HUD
                        </button>

                        <button
                            onClick={() => setMode("reading")}
                            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs uppercase tracking-widest transition ${mode === "reading"
                                    ? "border-amber-200/60 bg-amber-100/10 text-amber-100"
                                    : "border-cyan-200/20 text-cyan-100/70 hover:bg-cyan-100/10"
                                }`}
                        >
                            <BookOpen className="h-4 w-4" /> Tryb czytania: zapis segmentowy
                        </button>
                    </div>
                </div>

                <div className="mx-auto mt-3 h-1 max-w-7xl overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-amber-200/70 transition-all" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <HudPanel
                title={`Odcinek ${episode.number}: ${episode.title}`}
                subtitle={`Warstwa poznania: ${episode.knowledgeLayer}`}
                status={readingMode ? "ZAPIS SEGMENTOWY HUD" : "TRYB HUD"}
                icon={readingMode ? ScrollText : Monitor}
            >
                <p className={readingMode ? "text-xl leading-9 text-cyan-50/90" : "text-lg leading-8 text-cyan-50/85"}>
                    {episode.summary}
                </p>

                {readingMode ? (
                    <div className="mt-4 rounded-xl border border-cyan-200/20 bg-cyan-100/5 p-4 text-cyan-50/75">
                        <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/60">
                            Forma zapisu
                        </p>
                        <p className="mt-2 leading-7">
                            Ten widok pokazuje pełny dostępny zapis odcinka w strukturze HUD: kronikę, scenę główną,
                            raport, ślad tajemnicy, echa codzienności, komentarze i cliffhanger. To archiwum segmentowe,
                            nie proza książkowa.
                        </p>
                    </div>
                ) : null}

                <div className="mt-4 rounded-xl border border-amber-200/20 bg-amber-100/5 p-4 text-amber-100/85">
                    <p className="font-mono text-xs uppercase tracking-widest text-amber-100/60">Ślad tajemnicy</p>
                    <p className="mt-2 leading-7">{episode.mysteryTrace}</p>
                </div>
            </HudPanel>

            <div className={readingMode ? "grid gap-6 lg:grid-cols-[220px_1fr]" : "grid gap-6 xl:grid-cols-[280px_1fr]"}>
                <aside className="lg:sticky lg:top-[170px] lg:self-start">
                    <HudPanel
                        title="Spis sekcji"
                        subtitle={readingMode ? "Pełny zapis segmentowy odcinka" : "Nawigacja odcinka"}
                        status={`${sections.length}/9`}
                        icon={ListChecks}
                    >
                        <nav className="space-y-2">
                            {sections.map(([key]) => (
                                <a
                                    key={key}
                                    href={`#${normalizeAnchor(key)}`}
                                    className="block rounded-xl border border-cyan-200/15 bg-slate-900/45 px-3 py-2 text-sm text-cyan-100/75 transition hover:border-amber-200/45 hover:text-amber-100"
                                >
                                    {sectionLabels[key] || key}
                                </a>
                            ))}
                        </nav>
                    </HudPanel>
                </aside>

                <div className={readingMode ? "space-y-5 text-[1.06rem]" : "space-y-4"}>
                    {sections.map(([key, value]) => (
                        <section key={key} id={normalizeAnchor(key)} className="scroll-mt-44">
                            <HudPanel
                                title={sectionLabels[key] || key}
                                status={isHudSection(key) ? "HUD" : isCliffhangerSection(key) ? "FINAŁ" : undefined}
                                className={
                                    readingMode
                                        ? isHudSection(key)
                                            ? "bg-slate-950/85"
                                            : "bg-slate-950/55"
                                        : isCliffhangerSection(key)
                                            ? "border-amber-200/40"
                                            : ""
                                }
                            >
                                <p
                                    className={
                                        isHudSection(key)
                                            ? "font-mono text-sm uppercase leading-8 tracking-wider text-amber-100/90"
                                            : isCliffhangerSection(key)
                                                ? "text-lg font-medium leading-8 text-amber-100/90"
                                                : readingMode
                                                    ? "leading-9 text-cyan-50/90"
                                                    : "leading-8 text-cyan-50/85"
                                    }
                                >
                                    {String(value)}
                                </p>
                            </HudPanel>
                        </section>
                    ))}
                </div>
            </div>

            <OperatorNotesPanel
                entityType="episode"
                entityId={episode.id}
                entityTitle={`Odcinek ${episode.number}: ${episode.title}`}
            />

            <div className="grid gap-3 md:grid-cols-2">
                {previousEpisode ? (
                    <Link
                        href={`/archive/${previousEpisode.id}`}
                        className="rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-4 text-cyan-100/75 transition hover:border-amber-200/50 hover:text-amber-100"
                    >
                        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                            <ChevronLeft className="h-4 w-4" /> Poprzedni odcinek
                        </span>
                        <strong className="mt-2 block text-lg">
                            {previousEpisode.number}. {previousEpisode.title}
                        </strong>
                    </Link>
                ) : (
                    <div />
                )}

                {nextEpisode ? (
                    <Link
                        href={`/archive/${nextEpisode.id}`}
                        className="rounded-2xl border border-cyan-200/20 bg-slate-950/65 p-4 text-right text-cyan-100/75 transition hover:border-amber-200/50 hover:text-amber-100"
                    >
                        <span className="flex items-center justify-end gap-2 font-mono text-xs uppercase tracking-widest">
                            Następny odcinek <ChevronRight className="h-4 w-4" />
                        </span>
                        <strong className="mt-2 block text-lg">
                            {nextEpisode.number}. {nextEpisode.title}
                        </strong>
                    </Link>
                ) : (
                    <div />
                )}
            </div>
        </div>
    );
}