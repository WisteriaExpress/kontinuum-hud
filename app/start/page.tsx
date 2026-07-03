import Link from "next/link";
import { Compass, BookOpen, Map, Network, Search, Waves } from "lucide-react";
import { HudPanel } from "@/components/HudPanel";
import { StatusPill } from "@/components/StatusPill";

const firstSteps = [
  {
    href: "/archive",
    title: "1. Zacznij od Archiwum",
    text: "Sezon 1 — 7 minut Wisterii — jest główną osią fabularną aplikacji.",
    icon: BookOpen,
  },
  {
    href: "/archive/s1e01",
    title: "2. Otwórz pierwszy odcinek",
    text: "Czytnik pokazuje zapis segmentowy HUD: kronikę, scenę, raport, ślady i cliffhanger.",
    icon: BookOpen,
  },
  {
    href: "/map",
    title: "3. Sprawdź mapę",
    text: "Atlas pokazuje Kontinuum jako miasto na wypiętrzeniu wulkaniczno-geotermalnym otoczonym głębinami.",
    icon: Map,
  },
  {
    href: "/graph",
    title: "4. Zobacz graf kanonu",
    text: "Graf pokazuje powiązania między odcinkami, postaciami, Ardenami, Wisterią i Głębinami.",
    icon: Network,
  },
  {
    href: "/search",
    title: "5. Użyj wyszukiwarki",
    text: "Szukaj po odcinkach, postaciach, kanonie, lokacjach, raportach i galerii.",
    icon: Search,
  },
  {
    href: "/depths",
    title: "6. Zakończ Głębinami",
    text: "Sezon 2 zaczyna się od hasła: NASŁUCHUJĘ. ODPOWIEDZIANO.",
    icon: Waves,
  },
];

export default function StartPage() {
  return (
    <div className="space-y-6">
      <HudPanel
        title="Start tutaj"
        subtitle="Krótka ścieżka wejścia do Kontinuum HUD dla nowej osoby."
        status="v1.1"
        icon={Compass}
      >
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-cyan-50/85">
            <p className="text-lg leading-8">
              <strong className="text-amber-100">Kontinuum HUD</strong> to diegetyczny interfejs miasta:
              archiwum Sezonu 1, narzędzie kontroli kanonu, mapa, graf relacji, rejestr postaci,
              raporty i teaser Sezonu 2.
            </p>

            <p className="leading-7">
              Aplikacja nie jest zwykłą stroną informacyjną. Ma wyglądać jak system operacyjny świata:
              HUD, który porządkuje pamięć miasta, odcinki, ślady tajemnicy i zasady kanonu.
            </p>

            <div className="rounded-xl border border-amber-200/20 bg-amber-100/5 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-100/70">
                Najważniejsza zasada
              </p>
              <p className="mt-2 leading-7">
                Kontinuum nie używa okultyzmu, ezoteryki ani pseudonauki. Ardeni są kulturą
                inżynieryjno-biologiczno-mineralną, a tajemnica świata wynika z pamięci, materii,
                ruchu, roślin, minerałów, geotermii, akustyki i głębin.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/50 p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/60">
              Szybki status
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill>HUD ONLINE</StatusPill>
              <StatusPill>RC5 BASELINE</StatusPill>
              <StatusPill tone="amber">v1.1 DEV</StatusPill>
            </div>

            <ul className="mt-5 space-y-3 text-sm leading-6 text-cyan-50/75">
              <li>• Sezon 1: 12 odcinków.</li>
              <li>• Finał: Oddech Brzegu.</li>
              <li>• Konkluzja: Kontinuum jest tylko brzegiem.</li>
              <li>• Sezon 2: Głębiny.</li>
              <li>• Hasło przejścia: NASŁUCHUJĘ. ODPOWIEDZIANO.</li>
            </ul>
          </div>
        </div>
      </HudPanel>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {firstSteps.map((step) => {
          const Icon = step.icon;

          return (
            <Link
              key={step.href}
              href={step.href}
              className="group rounded-2xl border border-cyan-200/20 bg-slate-950/60 p-5 transition hover:border-amber-200/50 hover:bg-slate-900/80"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl border border-cyan-200/20 bg-cyan-100/5 p-3 text-cyan-100 group-hover:border-amber-200/40 group-hover:text-amber-100">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="font-mono text-xs uppercase tracking-widest text-cyan-100/50">
                  Start path
                </p>
              </div>

              <h2 className="text-lg font-semibold text-amber-100">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-cyan-50/70">{step.text}</p>

              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-100/60 group-hover:text-amber-100">
                Otwórz →
              </p>
            </Link>
          );
        })}
      </div>

      <HudPanel
        title="Jak czytać aplikację"
        subtitle="Najkrótsza instrukcja interpretacji modułów."
        status="START GUIDE"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4">
            <h3 className="font-semibold text-amber-100">Archiwum</h3>
            <p className="mt-2 text-sm leading-6 text-cyan-50/70">
              Odcinki są zapisane segmentowo: kronika, scena, raport, ślad tajemnicy,
              echa codzienności, komentarze i cliffhanger.
            </p>
          </div>

          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4">
            <h3 className="font-semibold text-amber-100">Kanon</h3>
            <p className="mt-2 text-sm leading-6 text-cyan-50/70">
              Kanon pilnuje spójności świata: Ardenów, Starego Systemu, Wisterii,
              HUD-a, Głębin i zasad antyokultystycznych.
            </p>
          </div>

          <div className="rounded-xl border border-cyan-200/15 bg-slate-900/50 p-4">
            <h3 className="font-semibold text-amber-100">Głębiny</h3>
            <p className="mt-2 text-sm leading-6 text-cyan-50/70">
              Głębiny są kierunkiem Sezonu 2. Nie wyjaśniają jeszcze wszystkiego —
              odpowiadają, ale nie oddają całej prawdy.
            </p>
          </div>
        </div>
      </HudPanel>
    </div>
  );
}