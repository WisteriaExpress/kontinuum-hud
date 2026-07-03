# Kontinuum HUD App — Audyt v0.3: Graf wizualny kanonu

## Status

**Wersja:** 0.3.0  
**Moduł:** `/graph`  
**Klasyfikacja HUD:** VISUAL CANON GRAPH  
**Wynik:** zatwierdzone statycznie.

## Zakres

Dodano wizualny graf kanonu jako rozwinięcie mapy powiązań v0.2.1.

Nowe pliki:

```text
app/graph/page.tsx
components/CanonGraphClient.tsx
lib/graph.ts
```

Zaktualizowane pliki:

```text
app/layout.tsx
app/page.tsx
package.json
README.md
CHANGELOG.md
scripts/validate-project.mjs
```

## Funkcje

1. Sieciowy widok SVG relacji.
2. Brak nowych zewnętrznych bibliotek.
3. Klikalne węzły.
4. Podświetlanie sąsiedztwa wybranego elementu.
5. Filtry typów: odcinki, postacie, kanon, raporty, galeria, lokacje.
6. Wyszukiwanie w grafie.
7. Lista najsilniej połączonych węzłów.
8. Link do źródłowej karty elementu.

## Audyt kanonu

| Kontrola | Status | Uwagi |
|---|---:|---|
| Ardeni pozostają techniczno-biologiczno-mineralni | OK | Graf tylko pokazuje relacje, nie zmienia treści |
| HUD nie jest wszechwiedzący | OK | Moduł opisany jako podgląd relacji, nie absolutna prawda |
| Brine nie mówi | OK | Brine występuje jako węzeł/świadek, bez narracji dialogowej |
| S2 pozostaje teaserem | OK | Graf obejmuje Głębiny jako hasło, nie pełny sezon |
| Percy pozostaje jamnikiem | OK | Dane bez zmian |
| Teksty grafik nie stają się kanonem | OK | Galeria nadal ma status candidate/placeholder |

## Audyt techniczny

| Kontrola | Status | Uwagi |
|---|---:|---|
| Route `/graph` | OK | dodany |
| Komponent klientowy | OK | `CanonGraphClient.tsx` |
| Logika grafu | OK | `lib/graph.ts` |
| Brak nowych zależności | OK | SVG + React |
| Walidacja projektu | OK | `validate-project.mjs` zaktualizowany |
| Nawigacja | OK | link `Graf` dodany |
| Strona startowa | OK | kafel v0.3 dodany |

## Ryzyka

| Ryzyko | Poziom | Zalecenie |
|---|---:|---|
| Graf może być gęsty przy dużej liczbie danych | średnie | w v0.3.1 dodać tryb „tylko sąsiedztwo” |
| Pozycjonowanie jest deterministyczne, nie dynamiczne | niskie | wystarczy dla v0.3 |
| Brak prawdziwego force-layout | niskie | celowo bez zależności |
| Długie etykiety mogą się nakładać | średnie | skracanie etykiet działa, później tooltipy |

## Klasyfikacja HUD

```text
RAPORT: GRAF WIZUALNY KANONU
STATUS: AKTYWNY
KLASYFIKACJA: SIEC RELACJI / PODGLĄD KANONU
RYZYKO KANONU: NISKIE
RYZYKO TECHNICZNE: ŚREDNIE, AKCEPTOWALNE
ZALECENIE: W V0.3.1 DODAĆ TRYB SĄSIEDZTWA I PARAMETRY URL
```
