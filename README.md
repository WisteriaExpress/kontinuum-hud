# Kontinuum HUD App v1.1-dev-final

**Kontinuum HUD App** to interaktywna aplikacja webowa zbudowana jako panel wiedzy, archiwum narracyjne i prototyp diegetycznego interfejsu dla fikcyjnego świata Kontinuum.

Projekt został przygotowany jako działający showcase oraz materiał portfolio. Pokazuje pracę nad złożonym systemem informacji: odcinkami, postaciami, lokacjami, kanonem, raportami, mapą, grafem relacji, notatkami i eksportem danych.

---

## Status projektu

```text
PROJECT: Kontinuum HUD App
VERSION: v1.1-dev-final
BASELINE: v1.0.0-rc.5-clean-showcase-final
STATUS: portfolio-ready candidate
VALIDATE: passed
BUILD: passed
DEV SERVER: passed
```

Wersja `v1.1-dev-final` jest zamkniętym checkpointem portfolio.
Kolejne zmiany powinny być wykonywane wyłącznie w nowej kopii projektu.

---

## Cel projektu

Celem aplikacji było stworzenie działającego interfejsu do eksploracji rozbudowanego świata narracyjnego.

Projekt odpowiada na problem: jak uporządkować dużą ilość treści, zasad, postaci, miejsc i zależności w formie czytelnej aplikacji webowej.

Aplikacja łączy:

* archiwum odcinków,
* rejestr postaci,
* rejestr lokacji,
* panel kanonu,
* mapę i trasy,
* graf relacji,
* wyszukiwarkę,
* notatki operatora,
* eksport danych,
* onboarding dla nowej osoby,
* roadmapę rozwoju.

---

## Technologie

Projekt wykorzystuje:

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **JSON jako źródło danych**
* **Node.js / npm**
* **lokalne skrypty walidacyjne**
* **statyczne generowanie stron**
* **komponentową strukturę UI**

---

## Uruchomienie lokalne

Po rozpakowaniu projektu zainstaluj zależności:

```bash
npm install
```

Uruchom walidację:

```bash
npm run validate
```

Zbuduj projekt:

```bash
npm run build
```

Uruchom lokalny serwer developerski:

```bash
npm run dev
```

Domyślny adres:

```text
http://localhost:3000
```

---

## Najlepsza ścieżka prezentacji

Dla osoby, która pierwszy raz widzi projekt, najlepszy start to:

```text
/start
```

Następnie warto przejść przez:

```text
/
/roadmap
/archive
/characters
/locations
/map
/graph
/search
/export
/depths
```

---

## Najważniejsze moduły

| Route                             | Funkcja                                                         |
| --------------------------------- | --------------------------------------------------------------- |
| `/`                               | strona główna HUD z kafelkami modułów                           |
| `/start`                          | krótka ścieżka wejścia dla nowej osoby                          |
| `/roadmap`                        | plan rozwoju, wykonane zadania i zasady bezpieczeństwa projektu |
| `/archive`                        | archiwum Sezonu 1                                               |
| `/archive/s1e01`–`/archive/s1e12` | widok odcinków Sezonu 1                                         |
| `/timeline`                       | timeline Sezonu 1                                               |
| `/characters`                     | rejestr postaci                                                 |
| `/locations`                      | rejestr lokacji                                                 |
| `/map`                            | atlas lokacji Kontinuum                                         |
| `/routes`                         | trasy fabularne HUD                                             |
| `/notes`                          | lokalne notatki operatora                                       |
| `/export`                         | eksport pakietu operatorskiego                                  |
| `/audit`                          | panel audytu kanonu                                             |
| `/protocol`                       | protokół współpracy Monika-HUD                                  |
| `/release`                        | panel release candidate / ścieżka showcase                      |
| `/canon`                          | warstwy kanonu                                                  |
| `/search`                         | globalna wyszukiwarka HUD                                       |
| `/relations`                      | mapa powiązań danych                                            |
| `/graph`                          | graf wizualny kanonu                                            |
| `/gallery`                        | galeria concept artów                                           |
| `/reports`                        | raporty HUD                                                     |
| `/depths`                         | teaser Sezonu 2 — Głębiny                                       |

---

## Funkcje aplikacji

### 1. Archiwum Sezonu 1

Aplikacja zawiera 12 odcinków Sezonu 1.
Odcinki są prezentowane jako segmentowy zapis HUD, czyli uporządkowany zapis scen, raportów, obserwacji i fragmentów świata.

### 2. Rejestr postaci i lokacji

Projekt porządkuje informacje o bohaterach, miejscach i powiązaniach fabularnych.
Dzięki temu użytkownik może eksplorować świat bez konieczności znajomości całego kontekstu.

### 3. Panel kanonu

Aplikacja zawiera zasady świata, warstwy wiedzy i elementy kontrolujące spójność narracyjną.

### 4. Mapa, trasy i graf relacji

Projekt pokazuje nie tylko listę treści, ale także ich wzajemne powiązania.
Mapa i graf ułatwiają zrozumienie struktury świata.

### 5. Wyszukiwarka

Globalna wyszukiwarka pozwala szybko odnaleźć elementy świata w danych projektu.

### 6. Notatki operatora

Panel notatek pozwala tworzyć lokalne zapiski powiązane z projektem.
Notatki są pomocnicze i nie nadpisują kanonu.

### 7. Eksport danych

Aplikacja umożliwia eksport pakietu operatorskiego, co wspiera archiwizację i dalszą analizę danych.

### 8. Start i Roadmapa

Wersja v1.1 dodała onboarding dla nowej osoby oraz roadmapę, dzięki czemu projekt jest bardziej zrozumiały jako showcase i materiał portfolio.

---

## Co pokazuje ten projekt

Projekt pokazuje umiejętności w obszarach:

* organizacji informacji,
* projektowania struktury danych,
* pracy z aplikacją webową,
* komponentowego UI,
* UX writingu i onboardingu,
* pracy iteracyjnej,
* testowania zmian,
* dokumentowania procesu,
* porządkowania dużej ilości treści,
* doprowadzania projektu do zamkniętego, działającego rezultatu.

---

## Moja rola

W projekcie odpowiadałam za:

* koncepcję świata i kierunek projektu,
* strukturę informacji,
* decyzje produktowe,
* testowanie aplikacji,
* walidację kolejnych zmian,
* utrzymanie spójności treści,
* przygotowanie wersji showcase,
* przygotowanie projektu jako materiału portfolio.

Projekt był prowadzony z użyciem asysty AI jako narzędzia wspierającego generowanie kodu, audyt, redakcję i organizację pracy.
Moja rola polegała na kierowaniu projektem, podejmowaniu decyzji, testowaniu, zatwierdzaniu zmian i doprowadzeniu całości do działającej paczki.

---

## Proces pracy

Projekt był rozwijany iteracyjnie:

1. Zbudowanie podstawowej aplikacji.
2. Dodanie danych świata.
3. Dodanie archiwum Sezonu 1.
4. Dodanie postaci, lokacji, kanonu i raportów.
5. Dodanie mapy, grafu, wyszukiwarki, notatek i eksportu.
6. Poprawki techniczne.
7. Walidacja i build.
8. Zamknięcie wersji showcase.
9. Dodanie strony startowej i roadmapy.
10. Przygotowanie warstwy portfolio.

Po ważniejszych zmianach wykonywane były:

```bash
npm run validate
npm run build
```

---

## Zmiany w v1.1

Wersja `v1.1-dev-final` względem bazowego showcase dodała:

1. doprecyzowany tryb czytania jako zapis segmentowy HUD,
2. stronę `/start`,
3. link Start w menu,
4. wejście Start na stronie głównej,
5. stronę `/roadmap`,
6. link Roadmap w menu,
7. poprawione menu na mniejszych ekranach,
8. kafelek Roadmapa v1.1 na stronie głównej,
9. plik `PORTFOLIO.md`.

---

## Walidacja projektu

Walidacja:

```bash
npm run validate
```

Build produkcyjny:

```bash
npm run build
```

Start developerski:

```bash
npm run dev
```

---

## Ważne zasady kanonu

* Ardeni nie są magiczni ani okultystyczni.
* HUD nie jest wszechwiedzący.
* Brine nie mówi i nie tłumaczy fabuły.
* Percy pozostaje jamnikiem.
* Teksty widoczne na grafikach nie są automatycznie kanonem.
* Głębiny są geologiczne, biologiczne i techniczne, nie ezoteryczne.
* Sacred / dark sacred / choral ambient są traktowane jako estetyka, nie okultyzm.

---

## Dokumenty dodatkowe

Ważne pliki:

| Plik                                  | Opis                                       |
| ------------------------------------- | ------------------------------------------ |
| `PORTFOLIO.md`                        | opis projektu dla pracodawcy / portfolio   |
| `SHOWCASE.md`                         | krótka ścieżka prezentacji projektu        |
| `CHANGELOG.md`                        | historia zmian                             |
| `docs/`                               | dokumenty dodatkowe i materiały projektowe |
| `kontinuum-hud-showcase-screenshots/` | screenshoty do prezentacji                 |

---

## Screenshoty

Folder:

```text
kontinuum-hud-showcase-screenshots
```

zawiera materiały wizualne przydatne do portfolio, prezentacji lub opisu projektu.

---

## Czysta paczka portfolio

Do przekazania dalej najlepiej przygotować paczkę bez folderów generowanych lokalnie:

Nie dołączać:

```text
.next
node_modules
```

Te foldery można odtworzyć lokalnie przez:

```bash
npm install
npm run build
```

---

## Krótki opis do CV / portfolio

**Kontinuum HUD App** — interaktywna aplikacja webowa w Next.js i TypeScript, służąca jako panel wiedzy dla rozbudowanego świata narracyjnego. Projekt zawiera archiwum odcinków, rejestr postaci i lokacji, mapę, graf relacji, wyszukiwarkę, panel kanonu, notatki operatora, eksport danych, onboarding oraz roadmapę rozwoju. Projekt został doprowadzony do działającej, przetestowanej i spakowanej wersji portfolio.
