# Dashboard projektów — dokument modułu

## Status

**Moduł:** Dashboard  
**Priorytet:** wysoki  
**Rekomendowana trasa:** `/dashboard` albo rozszerzenie `/`  
**Rekomendowany plik danych:** `data/dashboard-status.json`  
**Cel:** dać operatorowi szybki, prawdziwy status projektów, a nie tylko ekran startowy.

## Problem, który rozwiązuje

Ekran startowy pokazuje moduły. Dashboard powinien pokazywać stan: co jest gotowe, co jest ryzykiem, co czeka, co ma następny krok.

## Sekcje dashboardu

1. Status aplikacji.
2. Status Kontinuum / kanonu.
3. Status Sezonu 1.
4. Status Sezonu 2.
5. Status grafik.
6. Ostatnie bug reporty.
7. Ostatnie notatki operatora.
8. Najbliższy krok z backlogu.
9. Aktywne ryzyka.
10. Ostatni savepoint.

## Minimalny model danych

```json
{
  "id": "dashboard-main",
  "updatedAt": "2026-05-31",
  "projectStatus": "release-candidate",
  "activeSavepoint": "RC4_OPERATIONAL_DOCS",
  "nextStep": "Lokalny build test i rc.5 build fixes, jeśli będą potrzebne.",
  "risks": ["build wymaga potwierdzenia lokalnego"],
  "modules": [
    { "id": "archive", "status": "ready" },
    { "id": "audit", "status": "ready" },
    { "id": "decisions", "status": "planned" }
  ]
}
```

## MVP

1. Rozszerzyć `/` albo dodać `/dashboard`.
2. Pokazać status modułów.
3. Pokazać aktywny savepoint.
4. Pokazać najbliższy krok.
5. Pokazać ryzyka i braki.


## Audyt kanonu i protokołu

| Kontrola | Wynik | Uwaga |
|---|---:|---|
| Polski jako język domyślny | OK | Nazwy systemowe mogą mieć formę techniczną, ale opisy są po polsku. |
| Brak okultyzmu / ezoteryki | OK | Moduł jest operacyjny, nie lore-mistyczny. |
| HUD nie udaje wszechwiedzy | OK | Moduł przechowuje statusy, decyzje i niepewności. |
| Zgodność z protokołem Monika-HUD | OK | Moduł wzmacnia aktywne prowadzenie, audyt i porządkowanie. |
| Zgodność z aplikacją HUD | OK | Może być wdrożony jako osobna trasa, dane JSON i panel UI. |

## Decyzja HUD

Moduł jest sensowny, zgodny z protokołem i wart uwzględnienia w aplikacji. Priorytet wdrożenia zależy od wpływu na domknięcie v1.x.
