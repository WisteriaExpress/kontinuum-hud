import Link from "next/link";
import {
    CheckCircle2,
    ClipboardList,
    Flag,
    GitBranch,
    Hammer,
    Lock,
    Map,
    PackageCheck,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";

const completedTasks = [
    {
        id: "task-001",
        title: "Czytnik odcinków: zapis segmentowy",
        text: "Tryb czytania został doprecyzowany jako zapis segmentowy HUD, bez sugerowania pełnej prozy książkowej.",
    },
    {
        id: "task-002",
        title: "Strona /start",
        text: "Dodano ścieżkę wejścia dla nowej osoby: czym jest HUD, od czego zacząć i jak czytać Sezon 1.",
    },
    {
        id: "task-003",
        title: "Wejście Start na stronie głównej",
        text: "Strona główna prowadzi użytkownika do /start oraz do Archiwum Sezonu 1.",
    },
];

const nextTasks = [
    {
        id: "task-004",
        title: "Roadmapa v1.1",
        priority: "wysoki",
        text: "Utrwalić plan rozwoju, wykonane zadania, priorytety i rzeczy odłożone.",
    },
    {
        id: "task-005",
        title: "Mobile polish",
        priority: "wysoki",
        text: "Sprawdzić i poprawić widoki na małych ekranach: menu, karty, czytnik, graf, mapa i eksport.",
    },
    {
        id: "task-006",
        title: "Pełniejszy onboarding",
        priority: "średni",
        text: "Dodać krótkie ścieżki: dla czytelnika, dla osoby technicznej i dla osoby oglądającej showcase.",
    },
    {
        id: "task-007",
        title: "Deployment readiness",
        priority: "wysoki",
        text: "Przygotować checklistę pod Vercel lub inny hosting: env, build, test, publiczne ograniczenia i opis.",
    },
    {
        id: "task-008",
        title: "Opis zewnętrzny projektu",
        priority: "średni",
        text: "Przygotować krótką kartę projektu do pokazania komuś spoza rozmowy.",
    },
];

const laterTasks = [
    "Import i eksport notatek operatora jako plik.",
    "Tryb prezentacji / showcase walk-through.",
    "Lepsze oznaczenie kanoniczności grafik.",
    "Pełniejszy opis Głębin jako kierunku Sezonu 2.",
    "Panel changelogu widoczny w aplikacji.",
    "Lekka optymalizacja menu i nagłówka pod bardzo małe ekrany.",
];

const principles = [
    "Nie ruszać finalnego ZIP-a rc.5-clean-showcase-final.",
    "Każda większa zmiana dostaje savepoint.",
    "Najpierw validate/build, potem dopiero pakowanie.",
    "Kanon chroniony: brak okultyzmu, ezoteryki i pseudonauki.",
    "Ardeni pozostają kulturą inżynieryjno-biologiczno-mineralną.",
    "HUD nie jest wszechwiedzący.",
    "Grafiki są materiałem wizualnym, nie automatycznym źródłem kanonu.",
];

function priorityTone(priority: string) {
    return priority === "wysoki" ? "amber" : "cyan";
}

export default function RoadmapPage() {
    return (
        <div className="space-y-6">
            <HudPanel
                title="Roadmapa Kontinuum HUD"
                subtitle="Plan rozwoju po zamknięciu v1.0.0-rc.5-clean-showcase."
                status="v1.1-dev"
                icon={Map}
            >
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="space-y-4 text-cyan-50/85">
                        <p className="text-lg leading-8">
                            Roadmapa porządkuje rozwój aplikacji po stabilnym pakiecie showcase.
                            Baza projektu to <strong className="text-amber-100">v1.0.0-rc.5-clean-showcase-final</strong>,
                            a obecna gałąź robocza to <strong className="text-amber-100">v1.1-dev</strong>.
                        </p>

                        <p className="leading-7">
                            Celem v1.1 nie jest przebudowa świata od zera, tylko poprawa wejścia dla nowej osoby,
                            czytelności, prezentacji, mobile layoutów i gotowości do późniejszego wdrożenia.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4">
                        <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/60">
                            Status gałęzi
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            <StatusPill>RC5 BASELINE</StatusPill>
                            <StatusPill tone="amber">v1.1 DEV</StatusPill>
                            <StatusPill>CLEAN BUILD</StatusPill>
                        </div>

                        <div className="mt-5 space-y-3 text-sm leading-6 text-cyan-50/75">
                            <p>• Pakiet rc.5 został zamknięty i nie powinien być modyfikowany.</p>
                            <p>• Prace rozwojowe odbywają się wyłącznie na kopii v1.1-dev.</p>
                            <p>• Każdy etap kończy się testem validate/build.</p>
                        </div>
                    </div>
                </div>
            </HudPanel>

            <div className="grid gap-4 lg:grid-cols-3">
                <HudPanel
                    title="Baza stabilna"
                    subtitle="Punkt startowy dalszego rozwoju."
                    status="LOCKED"
                    icon={Lock}
                >
                    <div className="space-y-3 text-sm leading-6 text-cyan-50/75">
                        <p>
                            <strong className="text-amber-100">v1.0.0-rc.5-clean-showcase-final</strong> jest zamrożonym pakietem:
                            build przeszedł, walidacja przeszła, screenshoty są gotowe, README i SHOWCASE.md są przygotowane.
                        </p>
                        <p>
                            Ta wersja służy jako punkt odniesienia i nie powinna być nadpisywana przez eksperymenty.
                        </p>
                    </div>
                </HudPanel>

                <HudPanel
                    title="Gałąź robocza"
                    subtitle="Miejsce na rozwój v1.1."
                    status="ACTIVE"
                    icon={GitBranch}
                >
                    <div className="space-y-3 text-sm leading-6 text-cyan-50/75">
                        <p>
                            <strong className="text-amber-100">v1.1-dev</strong> przyjmuje małe, sprawdzalne poprawki:
                            onboarding, UX, mobile polish, deployment readiness i dokumentację.
                        </p>
                        <p>
                            Po każdej zmianie obowiązuje minimum: <code className="text-amber-100">npm run validate</code> oraz{" "}
                            <code className="text-amber-100">npm run build</code>.
                        </p>
                    </div>
                </HudPanel>

                <HudPanel
                    title="Tryb pracy"
                    subtitle="Zasady operacyjne."
                    status="FULL FILE PATCH"
                    icon={Hammer}
                >
                    <div className="space-y-3 text-sm leading-6 text-cyan-50/75">
                        <p>
                            Domyślnie pracujemy pełnymi plikami: użytkownik wkleja lub przesyła plik, a HUD zwraca gotową całość
                            do podmiany.
                        </p>
                        <p>
                            Priorytetem jest czas, stabilność i unikanie dłubania linijka po linijce.
                        </p>
                    </div>
                </HudPanel>
            </div>

            <HudPanel
                title="Zadania wykonane w v1.1"
                subtitle="Pierwsze poprawki po rc.5-clean."
                status={`${completedTasks.length} DONE`}
                icon={CheckCircle2}
            >
                <div className="grid gap-4 md:grid-cols-3">
                    {completedTasks.map((task) => (
                        <article key={task.id} className="rounded-2xl border border-emerald-200/20 bg-emerald-950/15 p-4">
                            <p className="font-mono text-xs uppercase tracking-widest text-emerald-100/60">{task.id}</p>
                            <h2 className="mt-2 text-lg font-semibold text-amber-100">{task.title}</h2>
                            <p className="mt-2 text-sm leading-6 text-cyan-50/75">{task.text}</p>
                        </article>
                    ))}
                </div>
            </HudPanel>

            <HudPanel
                title="Najbliższe zadania"
                subtitle="Kolejka po stronie /roadmap."
                status="NEXT"
                icon={ClipboardList}
            >
                <div className="space-y-3">
                    {nextTasks.map((task) => (
                        <article
                            key={task.id}
                            className="rounded-2xl border border-cyan-200/15 bg-slate-900/55 p-4"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">{task.id}</p>
                                    <h2 className="mt-1 text-lg font-semibold text-amber-100">{task.title}</h2>
                                </div>

                                <StatusPill tone={priorityTone(task.priority)}>{task.priority}</StatusPill>
                            </div>

                            <p className="mt-3 leading-7 text-cyan-50/75">{task.text}</p>
                        </article>
                    ))}
                </div>
            </HudPanel>

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <HudPanel
                    title="Odłożone na później"
                    subtitle="Pomysły bez natychmiastowego wdrożenia."
                    status={`${laterTasks.length} ITEMS`}
                    icon={Flag}
                >
                    <ul className="space-y-3 text-sm leading-6 text-cyan-50/75">
                        {laterTasks.map((item) => (
                            <li key={item} className="rounded-xl border border-cyan-200/15 bg-slate-900/45 p-3">
                                {item}
                            </li>
                        ))}
                    </ul>
                </HudPanel>

                <HudPanel
                    title="Zasady bezpieczeństwa rozwoju"
                    subtitle="Co chroni projekt przed chaosem."
                    status="GUARDRAILS"
                    icon={ShieldCheck}
                >
                    <div className="grid gap-3 md:grid-cols-2">
                        {principles.map((principle) => (
                            <div
                                key={principle}
                                className="rounded-xl border border-amber-200/15 bg-amber-100/5 p-3 text-sm leading-6 text-cyan-50/75"
                            >
                                {principle}
                            </div>
                        ))}
                    </div>
                </HudPanel>
            </div>

            <HudPanel
                title="Następny zalecany krok"
                subtitle="Po dodaniu roadmapy."
                status="TASK 005"
                icon={Sparkles}
            >
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <div className="space-y-3 text-cyan-50/80">
                        <p className="text-lg leading-8">
                            Po zamknięciu strony roadmapy najlepszym następnym ruchem jest{" "}
                            <strong className="text-amber-100">Mobile polish</strong>: sprawdzenie menu, kart,
                            czytnika, mapy i grafu na mniejszych ekranach.
                        </p>
                        <p className="leading-7">
                            To zwiększy użyteczność aplikacji bez naruszania kanonu i bez ryzykownej przebudowy danych.
                        </p>
                    </div>

                    <Link
                        href="/start"
                        className="inline-flex items-center justify-center rounded-xl border border-amber-200/50 bg-amber-100/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-amber-100 transition hover:bg-amber-100/20"
                    >
                        Wróć do startu →
                    </Link>
                </div>
            </HudPanel>

            <HudPanel
                title="Savepoint roadmapy"
                subtitle="Stan po dodaniu /roadmap."
                status="SAVEPOINT"
                icon={PackageCheck}
            >
                <pre className="overflow-x-auto rounded-xl border border-cyan-200/15 bg-slate-950/70 p-4 text-xs leading-6 text-cyan-100/75">
                    {`SAVEPOINT: v1.1_TASK_004_ROADMAP_PAGE
BASELINE: v1.0.0-rc.5-clean-showcase-final
BRANCH: v1.1-dev
STATUS: ROADMAP ACTIVE
NEXT: mobile polish / deployment readiness / external project card`}
                </pre>
            </HudPanel>
        </div>
    );
}