# Devlog — dokument modułu

## Status

**Moduł:** Devlog  
**Priorytet:** średnio-wysoki  
**Rekomendowana trasa:** `/devlog`  
**Rekomendowany plik danych:** `data/devlog.json`  
**Cel:** pokazywać historię rozwoju aplikacji jako czytelny, diegetyczny dziennik zmian HUD.

## Różnica między Devlogiem a Changelogiem

| Element | Changelog | Devlog |
|---|---|---|
| Styl | techniczny | operacyjny / HUD |
| Odbiorca | deweloper | operator / użytkownik projektu |
| Zawartość | wersje i zmiany | zmiany, decyzje, powody, ryzyka |
| Ton | neutralny | diegetyczny, ale konkretny |

## Minimalny model danych

```json
{
  "id": "DL-001",
  "version": "v0.8.0",
  "date": "2026-05-31",
  "title": "Eksport pakietu operatorskiego",
  "summary": "Dodano moduł /export i eksport JSON/ZIP.",
  "why": "Operator potrzebuje przenosić stan projektu, błędy, notatki i dane.",
  "changed": ["/export", "operatorPackage.ts", "export-config.json"],
  "risk": "ZIP wymaga jszip po npm install.",
  "audit": "zgodne"
}
```

## Widok w aplikacji

1. Timeline wersji.
2. Karta zmiany.
3. Powód zmiany.
4. Ryzyka i audyt.
5. Linki do release, savepointów i decyzji.

## MVP

1. `/devlog`,
2. import z `CHANGELOG.md` albo osobny JSON,
3. filtry po wersji i typie zmiany.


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
