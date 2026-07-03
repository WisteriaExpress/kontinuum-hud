# Changelog

## 1.0.0-rc.3

- Wykonano audyt treści pisanych pod kątem spójności, brakujących słów i zgodności z kanonem.
- Uzupełniono brakujące hasła kanonu i naprawiono martwe referencje między odcinkami, kanonem i galerią.
- Oczyszczono tytuły grafik z urwanych angielskich nazw oraz przypadkowego języka magicznego.
- Dodano raport HUD `report-content-audit-rc3`.
- Zaktualizowano savepoint do `RC3_CONTENT_AUDIT_CLEAN`.
- Dodano audyt `docs/audits/content-audit-v1.0.0-rc.3.md`.


## 1.0.0-rc.2

- Dodano moduł `/protocol` z aktywnym Protokołem współpracy Monika-HUD v1.0.
- Dodano `data/operational-protocol.json`.
- Dołączono PDF źródłowy do `docs/protocol/`.
- Dodano protokół do wyszukiwarki HUD i eksportu operatorskiego.
- Zaktualizowano savepoint do `RC2_PROTOCOL_ACTIVE`.


## v1.0.0-rc.1 — Release Candidate

- Dodano route `/release`.
- Dodano `data/release-checklist.json`.
- Dodano `components/ReleaseCandidatePanel.tsx`.
- Dodano ścieżkę prezentacji aplikacji.
- Dodano checklistę Go / No-Go.
- Dodano dokumenty release i checklistę pokazową.
- Zaktualizowano README do wersji RC.
- Zaktualizowano walidację projektu o moduł release.
- Ustawiono `package.json` na `1.0.0-rc.1`.

# v0.9.0 — Panel audytu kanonu

- Dodano route `/audit`.
- Dodano `components/CanonAuditPanel.tsx`.
- Dodano `lib/canonAuditDashboard.ts`.
- Dodano automatyczne grupy kontroli kanonu: struktura sezonów, światopogląd, postacie krytyczne, grafiki i ciągłość S1 → S2.
- Dodano linki z audytu do odcinków, postaci, kanonu, raportów i grafu.
- Rozszerzono walidację projektu o moduł audytu.
- Zaktualizowano wersję projektu do `0.9.0`.

# Changelog

## 0.8.0 — Eksport pakietu operatorskiego HUD

- Dodano route `/export`.
- Dodano `data/export-config.json`.
- Dodano `lib/operatorPackage.ts`.
- Dodano `components/OperatorPackageExport.tsx`.
- Dodano eksport jednego pakietu JSON: dane statyczne, notatki, zgłoszenia i manifest.
- Dodano eksport pakietu ZIP przez `jszip`.
- Dodano zależność `jszip`.
- Rozszerzono walidację projektu o moduł eksportu.
- Zaktualizowano README i nawigację.
- Dodano audyt `docs/audits/operator-package-export-v0.8.md`.

## 0.7.0 — Panel notatek operatora HUD

- Dodano route `/notes`.
- Dodano `data/notes-config.json`.
- Dodano `lib/operatorNotes.ts`.
- Dodano `components/OperatorNotesPanel.tsx`.
- Dodano `components/OperatorNotesManager.tsx`.
- Dodano lokalne notatki przy odcinkach, postaciach i hasłach kanonu.
- Dodano zapis notatek w `localStorage`.
- Dodano eksport notatek do `kontinuum-hud-operator-notes.json`.
- Dodano filtrowanie i wyszukiwanie notatek w module `/notes`.
- Rozszerzono walidację projektu o konfigurację notatek i wymagane komponenty.
- Dodano audyt `docs/audits/operator-notes-v0.7.md`.

## 0.6.1 — Tryb czytania odcinków

- Dodano `components/EpisodeReaderClient.tsx`.
- Dodano przełącznik `Tryb HUD` / `Tryb czytania`.
- Dodano spis sekcji w każdym odcinku.
- Dodano pasek postępu czytania.
- Ulepszono nawigację poprzedni / następny odcinek.
- Wyróżniono raporty HUD i cliffhangery.
- Dodano audyt `docs/audits/reading-mode-v0.6.1.md`.

## 0.6.0 — pełny import odcinków S1

- Uzupełniono pełne sekcje dla odcinków `s1e02`–`s1e12`.
- Wszystkie 12 odcinków Sezonu 1 mają status `available`.
- Każdy odcinek ma komplet sekcji: Kronika Lady HUDington, Scena główna, Raport HUD, Ślad tajemnicy, Echa codzienności, Thomas, Cristina, Komentarz HUD, Cliffhanger.
- Uzupełniono powiązania odcinków z postaciami, kanonem, lokacjami i galerią.
- Zaktualizowano walidator: sprawdza teraz pełne sekcje dla wszystkich 12 odcinków.
- Dodano audyt `docs/audits/full-episodes-v0.6.md`.


## v0.5.0 — Atlas lokacji Kontinuum

- Dodano route `/map`.
- Dodano `data/map-zones.json`.
- Dodano `lib/map.ts`.
- Dodano `components/MapAtlasClient.tsx`.
- Dodano statyczny atlas stref: Rdzeń miasta, Linia Wisterii, Systemy powierzchniowe, Pierścień astronomiczny, Próg Poziomu Dolnego, Brzeg portowy, Krawędź Głębin.
- Dodano połączenia między strefami i panel sąsiedztwa.
- Dodano strefy mapy do wyszukiwarki HUD.
- Dodano audyt `docs/audits/map-v0.5.md`.


## 0.4.2 — Hero assety

- Dodano `data/hero-assets.json`.
- Dodano `components/HeroAsset.tsx`.
- Wybrano 10 grafik głównych dla slotów: home, hud, archive, timeline, city, monika, arden, depths, brine, wisteria.
- Podpięto hero assety do ekranu startowego, archiwum, timeline, Głębin i galerii.
- Oznaczono wybrane grafiki w `gallery.json` przez `selectedHero` i `heroRoles`.
- Zaktualizowano walidację projektu o kontrolę hero assetów i istniejących plików.
- Dodano audyt `docs/audits/hero-assets-v0.4.2.md`.



## 0.5.1 — Trasy fabularne HUD

- Dodano route `/routes`.
- Dodano `data/story-routes.json`.
- Dodano `lib/storyRoutes.ts`.
- Dodano `components/StoryRoutesClient.tsx`.
- Dodano pięć tras fabularnych: Wisterii, Ardenów, Brine’a, Moniki oraz Mossby + Summer.
- Dodano kroki tras z notatkami HUD.
- Dodano linki z tras do odcinków, postaci, kanonu, lokacji i atlasu.
- Dodano trasy fabularne do wyszukiwarki HUD jako typ `story-route`.
- Rozszerzono walidację projektu o `story-routes.json`.
- Dodano audyt `docs/audits/story-routes-v0.5.1.md`.

## 0.4.3 — Grafiki postaci i lokacji

- Dodano `data/visual-links.json`.
- Dodano `components/VisualAsset.tsx`.
- Podpięto materiały wizualne do kart postaci.
- Dodano route `/locations`.
- Dodano route `/locations/[locationId]`.
- Rozszerzono `data/locations.json` do 13 lokacji.
- Dodano grafiki do kart lokacji.
- Dodano lokacje do wyszukiwarki HUD.
- Zaktualizowano globalną nawigację i ekran startowy.
- Rozszerzono walidację o `visual-links.json`.
- Dodano audyt `docs/audits/visual-links-v0.4.3.md`.


## 0.4.1 — Import concept artów

- Zaimportowano 59 grafik do `public/concept-art/imported/`.
- Wygenerowano nowe `data/gallery.json` na podstawie realnych assetów.
- Dodano `components/GalleryFrame.tsx` z fallbackiem do placeholdera.
- Zaktualizowano `/gallery`, aby pokazywało prawdziwe obrazy.
- Rozszerzono walidację o sprawdzanie istnienia plików graficznych wskazanych w `gallery.json`.
- Oznaczono grafiki z potencjalnie niekanonicznym językiem jako `inspiration`.
- Dodano audyt `docs/audits/assets-v0.4.1.md`.


## 0.4.0 — Timeline Sezonu 1

- Dodano route `/timeline`.
- Dodano `components/TimelineClient.tsx`.
- Dodano `lib/timeline.ts`.
- Dodano fazy osi sezonu: Nieciągłość, Warstwy poznania, Zejście, Oddech Brzegu.
- Dodano filtrowanie osi po fazie i wyszukiwanie po tropach.
- Dodano linki z timeline do odcinków i przejście z finału S1 do `/depths`.
- Zaktualizowano nawigację, ekran startowy, README i walidację.
- Dodano audyt `docs/audits/timeline-v0.4.md`.

## 0.3.1 — Tryb sąsiedztwa grafu

- Dodano parametry URL dla grafu: `node` i `mode`.
- Dodano tryb `neighborhood`, czyli wybrany węzeł + bezpośrednie relacje.
- Dodano tryb `all`, czyli pełną sieć.
- Dodano presety: Ardeni, Brine, Wisteria, Głębiny, Piżą.
- Dodano panel „Sąsiedztwo wybranego węzła”.
- Dodano link do sąsiedztwa wybranego elementu.
- Zabezpieczono `/graph` przez `Suspense` dla `useSearchParams`.
- Dodano audyt `docs/audits/graph-neighborhood-v0.3.1.md`.


## 0.3.0 — Graf wizualny kanonu

- Dodano route `/graph`.
- Dodano `components/CanonGraphClient.tsx`.
- Dodano `lib/graph.ts`.
- Dodano sieciowy widok SVG bez zewnętrznych bibliotek.
- Dodano filtrowanie po typach węzłów.
- Dodano wyszukiwanie w grafie.
- Dodano podświetlanie sąsiedztwa wybranego elementu.
- Dodano listę najsilniej połączonych węzłów.
- Zaktualizowano ekran startowy i globalną nawigację.
- Dodano audyt `docs/audits/graph-v0.3.md`.

## 0.2.1 — Mapa powiązań HUD

- Dodano route `/relations`.
- Dodano `components/RelationsClient.tsx`.
- Dodano `lib/relations.ts`.
- Dodano statystyki węzłów i połączeń.
- Dodano relacje między odcinkami, postaciami, kanonem, raportami, galerią i lokacjami.
- Zaktualizowano ekran startowy i globalną nawigację.
- Dodano audyt `docs/audits/relations-v0.2.1.md`.


## 0.2.0 — Wyszukiwarka HUD

- Dodano route `/search`.
- Dodano `components/SearchClient.tsx`.
- Dodano `lib/search.ts` z indeksem wyszukiwania.
- Dodano wyszukiwanie po odcinkach, postaciach, kanonie, galerii i raportach.
- Dodano filtry wyników oraz szybkie tropy.
- Zaktualizowano nawigację, ekran startowy, README i walidację.
- Dodano audyt `docs/audits/search-v0.2.md`.

## 0.1.1 — stabilizacja paczki

- Dodano `npm run validate` oraz `scripts/validate-project.mjs`.
- Dodano raport walidacji do `docs/audits/validate-project-latest.json`.
- Dodano `.eslintrc.json`, `.gitignore` i `.env.example`.
- Dodano runbook lokalny w `docs/runbooks/local-runbook.md`.
- Zaktualizowano wersję projektu do `0.1.1`.

## 0.1.0 — refactor Next.js

- Utworzono strukturę Next.js.
- Wydzielono komponenty, dane JSON i lib.
- Dodano Raport Nieciągłości HUD.


## 1.0.0-rc.4

### Added
- Dedykowane dokumenty modułów operacyjnych HUD w `docs/operational-modules/`.
- Lista 50 proponowanych ficzerów z oceną wdrożenia w `docs/product/feature-proposals-50.md`.
- Strukturalna lista ficzerów w `data/feature-proposals.json`.
- Indeks modułów operacyjnych w `data/operational-modules.json`.
- Audyt `docs/audits/operational-docs-and-features-v1.0.0-rc.4.md`.

### Changed
- Wersja projektu: `1.0.0-rc.4`.
- Savepoint: `RC4_OPERATIONAL_DOCS_AND_FEATURES`.
