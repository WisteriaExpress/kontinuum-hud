import season1 from "@/data/season-1.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import gallery from "@/data/gallery.json";
import heroAssets from "@/data/hero-assets.json";
import visualLinks from "@/data/visual-links.json";
import reports from "@/data/reports.json";
import season2 from "@/data/season-2-teaser.json";

const requiredSections = [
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

function textIncludes(value: unknown, needle: string) {
  return JSON.stringify(value ?? {}).toLowerCase().includes(needle.toLowerCase());
}

function getCanon(id: string) {
  return (canon as any[]).find((entry) => entry.id === id);
}

function getCharacter(id: string) {
  return (characters as any[]).find((entry) => entry.id === id);
}

function ok(condition: boolean) {
  return condition ? "pass" : "fail";
}

export type CanonAuditStatus = "pass" | "warning" | "fail";

export interface CanonAuditItem {
  id: string;
  title: string;
  status: CanonAuditStatus;
  summary: string;
  evidence: string[];
  links: { label: string; href: string }[];
}

export interface CanonAuditGroup {
  id: string;
  title: string;
  subtitle: string;
  items: CanonAuditItem[];
}

export function getCanonAuditGroups(): CanonAuditGroup[] {
  const allEpisodesAvailable = (season1.episodes as any[]).length === 12 && (season1.episodes as any[]).every((episode) => episode.status === "available");
  const allSectionsComplete = (season1.episodes as any[]).every((episode) => requiredSections.every((section) => Boolean(episode.sections?.[section])));
  const hud = getCanon("hud");
  const ardeni = getCanon("ardeni");
  const glebiny = getCanon("glebiny");
  const brine = getCharacter("brine");
  const percy = getCharacter("percy");
  const nervous = getCharacter("nervous");
  const cedric = getCharacter("cedric-rowe");
  const mossby = getCharacter("mossby");
  const monika = getCharacter("monika");
  const galleryCanonNotes = (gallery as any[]).filter((item) => textIncludes(item.canonNote, "nie stanowią") || textIncludes(item.canonNote, "nie stanowi"));
  const riskyVisuals = [...(gallery as any[]), ...(heroAssets as any[]), ...(visualLinks as any[])].filter((item) => textIncludes(item, "magic") || textIncludes(item, "magicz") || textIncludes(item, "zaczar"));
  const neutralizedRiskyVisuals = riskyVisuals.filter((item) => item.canonStatus === "inspiration" || textIncludes(item.canonNote, "nie") || textIncludes(item.canonNote, "dekoracyjne"));
  const depthReport = (reports as any[]).find((report) => report.id === "report-depths-listening");
  const wisteriaReport = (reports as any[]).find((report) => report.id === "report-wisteria-final");

  return [
    {
      id: "season-structure",
      title: "Struktura sezonów",
      subtitle: "Czy Sezon 1 i teaser Sezonu 2 zachowują ustaloną oś.",
      items: [
        {
          id: "s1-episodes-complete",
          title: "Sezon 1 ma komplet 12 dostępnych odcinków",
          status: ok(allEpisodesAvailable),
          summary: allEpisodesAvailable ? "Wszystkie odcinki są dostępne w czytniku." : "Brakuje dostępnych odcinków albo status nie jest available.",
          evidence: [`Odcinki: ${(season1.episodes as any[]).length}/12`, `Status available: ${(season1.episodes as any[]).filter((episode) => episode.status === "available").length}/12`],
          links: [{ label: "Archiwum S1", href: "/archive" }, { label: "Timeline", href: "/timeline" }],
        },
        {
          id: "s1-sections-complete",
          title: "Każdy odcinek ma stałe sekcje HUD",
          status: ok(allSectionsComplete),
          summary: allSectionsComplete ? "Stała struktura odcinka jest zachowana." : "W którymś odcinku brakuje sekcji.",
          evidence: [`Wymagane sekcje: ${requiredSections.length}`, "Kronika, scena, raport, ślad, echa, Thomas, Cristina, komentarz, cliffhanger"],
          links: [{ label: "Czytnik odcinka 1", href: "/archive/s1e01" }],
        },
        {
          id: "s2-teaser-safe",
          title: "Sezon 2 pozostaje teaserem Głębin",
          status: ok((season2 as any).status === "teaser-active" && textIncludes(season2, "Głębiny pamiętają dłużej")),
          summary: "S2 jest obecny jako nasłuch i most, nie przejmuje jeszcze pełnego zakresu aplikacji.",
          evidence: [`Status S2: ${(season2 as any).status}`, `Hasło: ${(season2 as any).tagline}`],
          links: [{ label: "Głębiny", href: "/depths" }],
        },
      ],
    },
    {
      id: "worldview",
      title: "Światopogląd i technologia",
      subtitle: "Kontrola zakazu okultyzmu, ezoteryki i magicznej interpretacji Ardenów.",
      items: [
        {
          id: "ardeni-not-magic",
          title: "Ardeni nie są magiczni ani okultystyczni",
          status: ok(textIncludes(ardeni?.rules, "Nie są magiczni") && textIncludes(ardeni?.rules, "Nie są okultystyczni")),
          summary: "Ardeni pozostają kulturą techniczno-biologiczno-mineralną.",
          evidence: [ardeni?.summary ?? "Brak wpisu Ardenów", ...(ardeni?.rules ?? []).slice(0, 4)],
          links: [{ label: "Ardeni", href: "/canon/ardeni" }, { label: "Graf: Ardeni", href: "/graph?node=canon:ardeni&mode=neighborhood" }],
        },
        {
          id: "hud-not-omniscient",
          title: "HUD nie jest wszechwiedzący",
          status: ok(textIncludes(hud?.rules, "nie jest wszechwiedzący") && textIncludes(depthReport, "NIEWYSTARCZAJĄCA")),
          summary: "HUD raportuje niepewność i brak pełnej klasyfikacji.",
          evidence: [hud?.summary ?? "Brak wpisu HUD", "Raport Głębin: PEWNOŚĆ NIEWYSTARCZAJĄCA"],
          links: [{ label: "HUD", href: "/canon/hud" }, { label: "Raporty", href: "/reports" }],
        },
        {
          id: "depths-scientific",
          title: "Głębiny są geologiczne, biologiczne i techniczne",
          status: ok(textIncludes(glebiny?.rules, "geologiczne") && textIncludes(glebiny?.rules, "Nie są mistyczną")),
          summary: "Głębiny pozostają tajemnicą badaną przez obserwację, nie mistyką.",
          evidence: [glebiny?.summary ?? "Brak wpisu Głębin", ...(glebiny?.rules ?? [])],
          links: [{ label: "Głębiny", href: "/canon/glebiny" }, { label: "Teaser S2", href: "/depths" }],
        },
      ],
    },
    {
      id: "characters",
      title: "Postacie krytyczne",
      subtitle: "Kontrola postaci, które najłatwiej pomylić albo przerysować.",
      items: [
        {
          id: "brine-animal",
          title: "Brine nie mówi i nie tłumaczy fabuły",
          status: ok(textIncludes(brine?.canonRules, "Nie mówi") && textIncludes(brine?.canonRules, "Nie tłumaczy")),
          summary: "Brine pozostaje żywym świadkiem, nie maskotką-komentatorem.",
          evidence: brine?.canonRules ?? [],
          links: [{ label: "Brine", href: "/characters/brine" }, { label: "Graf: Brine", href: "/graph?node=character:brine&mode=neighborhood" }],
        },
        {
          id: "percy-dog",
          title: "Percy pozostaje jamnikiem",
          status: ok(textIncludes(percy, "jamnik") && textIncludes(percy, "pies") && textIncludes(percy, "Nie mówi")),
          summary: "Percy nie jest człowiekiem, biznesmenem ani mówiącą postacią.",
          evidence: percy?.canonRules ?? [],
          links: [{ label: "Percy", href: "/characters/percy" }],
        },
        {
          id: "nervous-cedric-mossby-separation",
          title: "Nervous, Cedric i Mossby są rozdzieleni funkcjonalnie",
          status: ok(textIncludes(nervous, "Nie jest Cedricem") && textIncludes(cedric, "Akustyka") && textIncludes(mossby, "Pamięć biologiczna")),
          summary: "Kamerdyner, akustyk i robot szklarniowo-archiwalny mają osobne role.",
          evidence: [nervous?.role, cedric?.role, mossby?.role].filter(Boolean),
          links: [{ label: "Nervous", href: "/characters/nervous" }, { label: "Cedric", href: "/characters/cedric-rowe" }, { label: "Mossby", href: "/characters/mossby" }],
        },
        {
          id: "monika-core",
          title: "Monika ma zachowane markery kanonu",
          status: ok(textIncludes(monika, "jazz") && textIncludes(monika, "150 BPM") && textIncludes(monika, "Piżą")),
          summary: "Monika zachowuje oś HUD, niechęć do jazzu, 150 BPM i piżą.",
          evidence: monika?.canonRules ?? [],
          links: [{ label: "Monika", href: "/characters/monika" }],
        },
      ],
    },
    {
      id: "visuals",
      title: "Grafiki i kanoniczność assetów",
      subtitle: "Kontrola, czy import grafik nie nadpisuje świata.",
      items: [
        {
          id: "gallery-notes",
          title: "Grafiki mają notatki o niekanoniczności tekstów",
          status: galleryCanonNotes.length >= Math.floor((gallery as any[]).length * 0.8) ? "pass" : "warning",
          summary: "Concept arty są materiałem wizualnym, nie automatycznym źródłem kanonu.",
          evidence: [`Grafiki z notatką kanoniczną: ${galleryCanonNotes.length}/${(gallery as any[]).length}`],
          links: [{ label: "Galeria", href: "/gallery" }],
        },
        {
          id: "risky-visuals-neutralized",
          title: "Ryzykowne nazwy grafik są neutralizowane",
          status: riskyVisuals.length === neutralizedRiskyVisuals.length ? "pass" : "warning",
          summary: "Słowa typu magic/magiczny w nazwach plików nie są przyjmowane jako magia świata.",
          evidence: [`Ryzykowne assety: ${riskyVisuals.length}`, `Zneutralizowane: ${neutralizedRiskyVisuals.length}`],
          links: [{ label: "Audyt galerii", href: "/gallery" }],
        },
      ],
    },
    {
      id: "continuity",
      title: "Ciągłość S1 → S2",
      subtitle: "Czy finał Sezonu 1 prowadzi naturalnie ku Głębinom.",
      items: [
        {
          id: "wisteria-final-classification",
          title: "Wisteria ma finałową klasyfikację Oddech Brzegu",
          status: ok(textIncludes(wisteriaReport, "ODDECH BRZEGU") && textIncludes(wisteriaReport, "nie zniknęła fizycznie")),
          summary: "Incydent nie jest katastrofą ani teleportacją, lecz przejściem przez pamięć ruchu.",
          evidence: [wisteriaReport?.content?.summary, wisteriaReport?.content?.classification].filter(Boolean),
          links: [{ label: "Raport Wisterii", href: "/reports" }, { label: "Odcinek 12", href: "/archive/s1e12" }],
        },
        {
          id: "depths-answer",
          title: "Głębiny odpowiadają, ale kontakt nie jest zakończony",
          status: ok(textIncludes(season2, "NASŁUCHUJĘ") && textIncludes(season2, "ODPOWIEDZIANO") && textIncludes(season2, "KONTAKT NIEZAKOŃCZONY")),
          summary: "Aplikacja utrzymuje otwarcie S2 bez przedwczesnego wyjaśnienia.",
          evidence: [(season2 as any).openingSignal?.join(" "), (season2 as any).hudReport?.status].filter(Boolean),
          links: [{ label: "Głębiny", href: "/depths" }, { label: "Trasa Brine’a", href: "/routes" }],
        },
      ],
    },
  ];
}

export function getCanonAuditSummary() {
  const groups = getCanonAuditGroups();
  const items = groups.flatMap((group) => group.items);
  const passed = items.filter((item) => item.status === "pass").length;
  const warnings = items.filter((item) => item.status === "warning").length;
  const failed = items.filter((item) => item.status === "fail").length;
  return {
    total: items.length,
    passed,
    warnings,
    failed,
    status: failed > 0 ? "FAIL" : warnings > 0 ? "WARNING" : "PASS",
  };
}
