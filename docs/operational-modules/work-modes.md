# Tryby pracy HUD — dokument modułu

## Status

**Moduł:** Tryby pracy  
**Priorytet:** wysoki  
**Rekomendowana trasa:** `/modes`  
**Rekomendowany plik danych:** `data/work-modes.json`  
**Cel:** pokazać i uruchamiać kontekstowo tryby pracy opisane w Protokole Monika-HUD.

## Tryby

| Tryb | Funkcja |
|---|---|
| HUD MODE | planowanie, porządkowanie, decyzje, kolejne kroki |
| CANON MODE | pilnowanie lore, zasad świata, sezonów i postaci |
| DEV MODE | aplikacja, UI, bug reporty, architektura, testy |
| LORE MODE | sceny, odcinki, dialogi, miejsca, emocje |
| AUDYT MODE | kontrola jakości, spójności i ryzyk |
| PANIKA MODE | minimalne kroki, stabilizacja, brak chaosu |
| KUCHNIA MODE | przepisy, airfryer, jedzenie z polskich sklepów |

## Minimalny model danych

```json
{
  "id": "dev-mode",
  "label": "DEV MODE",
  "purpose": "Tryb aplikacyjno-techniczny.",
  "useFor": ["aplikacja HUD", "interfejs", "bug reporty", "testy", "wersje"],
  "preferredFormat": ["CEL", "FUNKCJA", "WYMAGANIA", "RYZYKA", "IMPLEMENTACJA", "TEST"],
  "defaultLevel": "L3",
  "risk": "Nie zamieniać odpowiedzi technicznej w nadmiar opcji."
}
```

## Widok w aplikacji

1. Lista trybów.
2. Aktywny tryb.
3. Format preferowany.
4. Przykładowe komendy.
5. Link do protokołu.

## MVP

1. `/modes`,
2. `data/work-modes.json`,
3. karty trybów,
4. możliwość filtrowania po zastosowaniu.

## Uwagi kanoniczne

Tryby nie są magią ani personami świata. Są operacyjną warstwą współpracy Monika-HUD.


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
