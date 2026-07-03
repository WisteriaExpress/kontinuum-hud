# Parking pomysłów — dokument modułu

## Status

**Moduł:** Parking  
**Priorytet:** wysoki  
**Rekomendowana trasa:** `/parking`  
**Rekomendowany plik danych:** `data/parking.json`  
**Cel:** przechowywać dobre pomysły, które nie powinny teraz rozwarstwiać projektu.

## Problem, który rozwiązuje

Projekt ma dużo potencjalnych kierunków: S2, grafiki, aplikacja, lore, moduły operatorskie, przyszłe funkcje. Parking pozwala powiedzieć: „to jest dobre, ale nie teraz” bez utraty pomysłu.

## Zasada

Pomysł zaparkowany nie jest stracony. Jest zabezpieczony przed chaosem.

## Kategorie parkingu

| Kategoria | Przykład |
|---|---|
| `lore` | nowy wątek poboczny S2 |
| `app` | funkcja spoza MVP |
| `visual` | styl graficzny do późniejszego testu |
| `mechanic` | element grywalny |
| `content` | dodatkowy tekst, dokument, dialog |
| `risky` | pomysł dobry, ale grożący rozjazdem kanonu |

## Minimalny model danych

```json
{
  "id": "P-001",
  "title": "Tryb eksploracji głębin w formie mini-gry",
  "category": "mechanic",
  "reasonForParking": "Zbyt duży zakres przed v1.0 i ryzyko rozmycia HUD jako archiwum.",
  "returnCondition": "Po stabilnym v1.0 i pełnym build teście.",
  "status": "parking",
  "risk": "scope creep",
  "related": ["glebiny", "brine", "map"]
}
```

## Widok w aplikacji

1. Lista zaparkowanych pomysłów.
2. Filtry: lore / app / visual / mechanic / risky.
3. Powód zaparkowania.
4. Warunek powrotu.
5. Przycisk „przenieś do backlogu”.
6. Przycisk „odrzuć”.

## MVP

1. `/parking`,
2. `data/parking.json`,
3. filtry i wyszukiwanie,
4. eksport do pakietu operatorskiego.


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
