# Backlog — dokument modułu

## Status

**Moduł:** Backlog  
**Priorytet:** bardzo wysoki  
**Rekomendowana trasa:** `/backlog`  
**Rekomendowany plik danych:** `data/backlog.json`  
**Cel:** zamienić „co dalej?” w kontrolowaną kolejkę zadań.

## Problem, który rozwiązuje

Aplikacja ma już wiele modułów. Bez backlogu kolejne pomysły będą mieszane z decyzjami, parkingiem, bugami i devlogiem. Backlog oddziela „do zrobienia” od „postanowione”, „zaparkowane” i „naprawione”.

## Statusy zadań

| Status | Znaczenie |
|---|---|
| `todo` | do zrobienia |
| `next` | najbliższy logiczny krok |
| `in-progress` | w trakcie |
| `blocked` | zablokowane |
| `done` | wykonane |
| `parked` | przeniesione do parkingu |
| `rejected` | odrzucone |

## Priorytety

| Priorytet | Znaczenie |
|---|---|
| P0 | krytyczne dla działania |
| P1 | ważne dla v1.x |
| P2 | dobre, ale niepilne |
| P3 | eksperyment / później |

## Minimalny model danych

```json
{
  "id": "B-001",
  "title": "Dodać Decision Log jako moduł aplikacji",
  "status": "next",
  "priority": "P1",
  "area": "operations",
  "value": 5,
  "effort": 2,
  "risk": 1,
  "recommendation": "wdrożyć",
  "reason": "Domyka protokół Monika-HUD i pomaga chronić decyzje kanoniczne.",
  "dependsOn": [],
  "related": ["protocol", "audit", "export"]
}
```

## Widok w aplikacji

1. Lista zadań.
2. Filtr po statusie, priorytecie, obszarze.
3. Widok „najbliższy krok”.
4. Widok „blokery”.
5. Ocena wartość / wysiłek / ryzyko.
6. Eksport backlogu.

## MVP

1. `/backlog`,
2. `data/backlog.json`,
3. import listy 50 ficzerów jako propozycji,
4. możliwość oznaczania ręcznie po stronie danych.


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
