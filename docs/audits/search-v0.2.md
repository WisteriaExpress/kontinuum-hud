# Kontinuum HUD App — Audyt wyszukiwarki v0.2

## Status

**Wersja:** 0.2.0  
**Moduł:** Wyszukiwarka HUD  
**Route:** `/search`  
**Wynik:** moduł dodany i statycznie zwalidowany.

## Zakres v0.2

Dodano globalne wyszukiwanie po:

1. odcinkach Sezonu 1,
2. postaciach,
3. hasłach kanonu,
4. galerii,
5. raportach HUD.

## Pliki dodane

```text
app/search/page.tsx
components/SearchClient.tsx
lib/search.ts
docs/audits/search-v0.2.md
```

## Pliki zmienione

```text
app/layout.tsx
app/page.tsx
package.json
README.md
CHANGELOG.md
scripts/validate-project.mjs
```

## Funkcje

- Wyszukiwanie działa po tytule, podtytule, treści i tagach.
- Wyniki mają typ: `episode`, `character`, `canon`, `gallery`, `report`.
- Dodano filtry typu wyników.
- Dodano szybkie tropy: Ardeni, Brine, Nervous Cedric, Głębiny, Piżą, Oddech Brzegu, Wisteria.
- Puste zapytanie pokazuje pierwsze wpisy indeksu jako startowy przegląd.
- Wyniki prowadzą do odpowiednich route’ów lub modułów.

## Audyt kanonu

| Kontrola | Status | Uwagi |
|---|---:|---|
| Ardeni pozostają techniczno-biologiczno-mineralni | OK | wyszukiwarka tylko indeksuje istniejący kanon |
| HUD nie staje się wszechwiedzący | OK | moduł jest narzędziem wyszukiwania, nie narratorem absolutnym |
| Brine nie mówi | OK | wyniki odsyłają do kart i kanonu, nie dodają nowej treści |
| Piżą pozostaje odmową dostępu | OK | szybki trop nie wyjaśnia nadmiernie fenomenu |
| Teksty z grafik nie stają się kanonem | OK | galeria nadal ma notatki kanoniczne |

## Ryzyka

| Ryzyko | Poziom | Reakcja |
|---|---:|---|
| Prosty scoring może nie zawsze idealnie sortować wyniki | niskie | wystarczy dla v0.2, poprawić w v0.3 |
| Brak podświetlania fragmentów | niskie | kandydat do v0.3 |
| Galeria kieruje do `/gallery`, nie do szczegółu grafiki | niskie | szczegóły grafik dodać później |
| Brak zapamiętywania zapytania w URL | niskie | kandydat do v0.3 |

## Klasyfikacja HUD

```text
RAPORT: WYSZUKIWARKA HUD
STATUS: DODANA
KLASYFIKACJA: V0.2 SEARCH LAYER
INDEKS: EPISODES / CHARACTERS / CANON / GALLERY / REPORTS
RYZYKO KANONU: NISKIE
ZALECENIE: PRZEJŚĆ DO TESTU LOKALNEGO PO NPM INSTALL
```
