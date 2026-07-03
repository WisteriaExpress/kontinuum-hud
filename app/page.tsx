import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import hudConfig from "@/data/hud-config.json";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";
import { HeroAsset } from "@/components/HeroAsset";

const modules = [
    [
        "/start",
        "Start tutaj",
        "Krótka ścieżka wejścia dla nowej osoby: czym jest HUD, od czego zacząć i jak czytać Sezon 1.",
        "START",
    ],
    [
        "/roadmap",
        "Roadmapa v1.1",
        "Plan rozwoju po rc.5-clean: wykonane zadania, priorytety, rzeczy odłożone i zasady bezpiecznego rozwoju.",
        "v1.1",
    ],
    [
        "/protocol",
        "Protokół Monika-HUD",
        "Tryby pracy, komendy, savepointy, audyty i zasady prowadzenia projektu.",
        "RC.5",
    ],
    [
        "/release",
        "Release candidate",
        "Panel pokazowy: ścieżka prezentacji, Go/No-Go i znane ograniczenia.",
        "RC.5",
    ],
    [
        "/archive",
        "Archiwum: 7 minut Wisterii",
        "12 odcinków Sezonu 1 jako archiwum Oddechu Brzegu.",
        "S1",
    ],
    [
        "/timeline",
        "Timeline Sezonu 1",
        "Oś 12 odcinków z fazami, warstwami poznania i mostem do Głębin.",
        "S1",
    ],
    [
        "/characters",
        "Rejestr postaci",
        "Monika, HUD, Nervous, Mossby, Summer, Brine i inni.",
        "POSTACIE",
    ],
    [
        "/locations",
        "Rejestr lokacji",
        "Miasto, Wisteria, Poziom Dolny, obserwatoria, porty i Głębiny.",
        "LOKACJE",
    ],
    [
        "/map",
        "Atlas lokacji Kontinuum",
        "Statyczna mapa stref: miasto, Wisteria, Poziom Dolny, port i Głębiny.",
        "MAPA",
    ],
    [
        "/routes",
        "Trasy fabularne HUD",
        "Ścieżki Wisterii, Ardenów, Brine’a, Moniki oraz Mossby + Summer.",
        "TRASY",
    ],
    [
        "/notes",
        "Panel notatek operatora",
        "Lokalne notatki do odcinków, postaci i kanonu z eksportem JSON.",
        "NOTATKI",
    ],
    [
        "/export",
        "Eksport pakietu operatorskiego",
        "Jeden pakiet JSON: dane świata, notatki, zgłoszenia, raporty i manifest.",
        "EKSPORT",
    ],
    [
        "/audit",
        "Panel audytu kanonu",
        "Kontrola zasad krytycznych: Ardeni, HUD, Brine, Percy, grafiki i S2.",
        "AUDYT",
    ],
    [
        "/canon",
        "Warstwy kanonu",
        "Ardeni, Stary System, Wisteria, Piżą i Głębiny.",
        "KANON",
    ],
    [
        "/search",
        "Wyszukiwarka HUD",
        "Globalne wyszukiwanie po odcinkach, postaciach, kanonie, raportach i galerii.",
        "SZUKAJ",
    ],
    [
        "/relations",
        "Mapa powiązań HUD",
        "Relacje między odcinkami, postaciami, kanonem, raportami i galerią.",
        "RELACJE",
    ],
    [
        "/graph",
        "Graf wizualny kanonu",
        "Sieciowy widok relacji z podświetlaniem sąsiedztwa Ardenów, Brine’a i Wisterii.",
        "GRAF",
    ],
    [
        "/gallery",
        "Galeria obserwacyjna",
        "Concept arty, hero assety i kontrola kanoniczności grafik.",
        "GALERIA",
    ],
    [
        "/reports",
        "Raporty HUD",
        "Klasyfikacje, ostrzeżenia kanonu i statusy systemowe.",
        "RAPORTY",
    ],
    [
        "/depths",
        "Głębiny: nasłuch aktywny",
        "NASŁUCHUJĘ. ODPOWIEDZIANO.",
        "S2",
    ],
];

function moduleTone(status: string) {
    return status === "START" || status === "v1.1" || status === "S2"
        ? "amber"
        : "cyan";
}

export default function HomePage() {
    return (
        <div className="space-y-6">
            <HudPanel
                title="Miasto, które pamięta"
                subtitle={hudConfig.world.motto}
                status="v1.1-dev"
            >
                <div className="mb-6">
                    <HeroAsset slot="home" compact />
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    <div>
                        <p className="text-lg leading-8 text-cyan-50/85">
                            Kontinuum HUD App to diegetyczny interfejs miasta: archiwum
                            Sezonu 1, rejestr postaci, kanon, raporty, mapa, wyszukiwarka,
                            graf relacji i przejście ku Głębinom.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link
                                href="/start"
                                className="inline-flex items-center gap-2 rounded-xl border border-amber-200/50 bg-amber-100/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-amber-100 transition hover:bg-amber-100/20"
                            >
                                <Compass className="h-4 w-4" />
                                Nowy użytkownik? Zacznij tutaj
                                <ArrowRight className="h-4 w-4" />
                            </Link>

                            <Link
                                href="/archive"
                                className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/25 bg-cyan-100/5 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-100/80 transition hover:bg-cyan-100/10 hover:text-cyan-50"
                            >
                                Otwórz archiwum S1
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            {Object.entries(hudConfig.system).map(([key, value]) => (
                                <div
                                    key={key}
                                    className="rounded-xl border border-cyan-200/15 bg-slate-900/60 p-3 font-mono text-xs uppercase tracking-widest text-cyan-100/70"
                                >
                                    <span className="text-amber-100/70">{key}:</span> {value}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4 font-mono text-sm text-cyan-100/80">
                        {hudConfig.startupLogs.map((log) => (
                            <p key={log.id} className="mb-3 last:mb-0">
                                [{log.level.toUpperCase()}] {log.message}
                            </p>
                        ))}
                    </div>
                </div>
            </HudPanel>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {modules.map(([href, title, text, status]) => (
                    <Link
                        key={href}
                        href={href}
                        className="group rounded-2xl border border-cyan-200/20 bg-slate-950/60 p-5 text-left shadow-lg shadow-cyan-950/10 transition hover:border-amber-200/50 hover:bg-slate-900/80"
                    >
                        <div className="mb-4 flex items-center justify-end">
                            <StatusPill tone={moduleTone(status)}>{status}</StatusPill>
                        </div>

                        <h3 className="text-lg font-semibold text-amber-100">{title}</h3>

                        <p className="mt-2 text-sm leading-6 text-cyan-50/70">{text}</p>

                        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-100/60 group-hover:text-amber-100">
                            Otwórz moduł →
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}