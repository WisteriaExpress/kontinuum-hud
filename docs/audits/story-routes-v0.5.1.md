# Audyt v0.5.1 — Trasy fabularne HUD

## Status

**Wersja:** 0.5.1  
**Moduł:** `/routes`  
**Klasyfikacja HUD:** STORY ROUTES / ŚCIEŻKI FABULARNE  
**Wynik:** zatwierdzone statycznie.

---

## Zakres dodany w v0.5.1

1. `data/story-routes.json`
2. `lib/storyRoutes.ts`
3. `components/StoryRoutesClient.tsx`
4. route `/routes`
5. link w globalnej nawigacji
6. kafel na ekranie startowym
7. typ `story-route` w wyszukiwarce HUD
8. rozszerzenie walidacji projektu

---

## Trasy

| Trasa | Funkcja | Status kanonu |
|---|---|---|
| Trasa Wisterii | od nieciągłości mapy do Oddechu Brzegu | zgodna |
| Trasa Ardenów | od starego znaku do infrastruktury powrotu | chroniona kanonicznie |
| Trasa Brine’a | od finału S1 do Głębin | teaser S2 |
| Trasa Moniki | decyzje operatora HUD i odpowiedzialność | zgodna |
| Trasa Mossby + Summer | pamięć biologiczna i ciepły wątek | miękki kanon |

---

## Audyt kanonu

| Kontrola | Wynik | Uwagi |
|---|---:|---|
| Wisteria nie znika fizycznie | OK | trasa podkreśla zniknięcie z HUD |
| Ardeni nie są magiczni | OK | trasa Ardenów ma status `canon-guarded` |
| Brine nie mówi | OK | trasa opisuje zachowanie, nie dialog |
| Monika pozostaje odpowiedzialnym operatorem | OK | trasa wzmacnia decyzje i procedury |
| Mossby + Summer bez karykatury | OK | relacja pozostaje delikatna i botaniczna |
| Głębiny nie są mistyczne | OK | kierunek S2 jest biologiczno-geologiczny |

---

## Audyt techniczny

| Kontrola | Wynik |
|---|---:|
| `story-routes.json` parsuje się poprawnie | OK |
| wszystkie `episodeIds` istnieją | OK |
| wszystkie `characterIds` istnieją | OK |
| wszystkie `canonIds` istnieją | OK |
| wszystkie `locationIds` istnieją | OK |
| wszystkie `mapZoneIds` istnieją | OK |
| `/routes` ma komponent klienta | OK |
| wyszukiwarka obejmuje trasy | OK |

---

## Klasyfikacja HUD

```text
RAPORT: TRASY FABULARNE V0.5.1
STATUS: AKTYWNE
KLASYFIKACJA: ŚCIEŻKI INTERPRETACJI / KANON KONTROLOWANY
RYZYKO KANONU: NISKIE
ZALECENIE: W V0.6 DODAĆ PEŁNY IMPORT ODCINKÓW S1
```
