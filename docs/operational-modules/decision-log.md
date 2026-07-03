# Decision Log — dokument modułu

## Status

**Moduł:** Decision Log  
**Priorytet:** bardzo wysoki  
**Rekomendowana trasa:** `/decisions`  
**Rekomendowany plik danych:** `data/decision-log.json`  
**Cel:** utrwalać decyzje, które mają wpływ na kanon, aplikację, sezon, styl albo architekturę projektu.

## Problem, który rozwiązuje

W projekcie Kontinuum i aplikacji HUD pojawia się dużo decyzji. Część z nich jest robocza, część kanoniczna, część techniczna, a część powinna zostać odrzucona lub zaparkowana. Bez Decision Log decyzje zaczynają żyć w rozmowie, ale nie w produkcie.

## Funkcja

Decision Log ma być rejestrem decyzji z jasnym statusem, kontekstem, konsekwencjami i powiązaniami.

## Statusy decyzji

| Status | Znaczenie |
|---|---|
| `canon` | obowiązuje jako prawda świata |
| `active` | obowiązuje roboczo w projekcie |
| `test` | sprawdzane, jeszcze nieostateczne |
| `parking` | dobre, ale nie teraz |
| `rejected` | nie używać |
| `archive` | historyczne, nieaktywne |

## Minimalny model danych

```json
{
  "id": "D-001",
  "date": "2026-05-31",
  "project": "Kontinuum HUD App",
  "title": "Aplikacja działa jako diegetyczny HUD, nie zwykła wiki",
  "decision": "Interfejs i nazwy modułów mają udawać system miasta.",
  "status": "canon",
  "reason": "To wzmacnia podstawowy klimat Kontinuum: miasto, które pamięta.",
  "impact": ["ui", "content", "canon"],
  "related": ["hud", "kontinuum", "protocol"],
  "risk": "Zbyt techniczny interfejs może zgubić klimat świata.",
  "nextStep": "Utrzymywać nazewnictwo typu Raport, Audyt, Savepoint, Rejestr."
}
```

## Widok w aplikacji

1. Lista decyzji.
2. Filtrowanie po statusie.
3. Filtrowanie po projekcie.
4. Szybki widok decyzji kanonicznych.
5. Linki do odcinków, kanonu, mapy, grafu i raportów.
6. Eksport decyzji do pakietu operatorskiego.

## MVP

W v1.x wystarczy:

1. `data/decision-log.json`,
2. `/decisions`,
3. lista i filtry,
4. widok szczegółów,
5. eksport.

## Przykłady pierwszych decyzji do wpisania

| ID | Decyzja | Status |
|---|---|---|
| D-001 | Kontinuum HUD App jest diegetycznym HUD-em miasta | canon |
| D-002 | Sezon 1 jest archiwum incydentu Wisterii | canon |
| D-003 | Sezon 2 działa w aplikacji jako teaser Głębin | active |
| D-004 | Teksty na grafikach nie są kanonem | canon |
| D-005 | Raport Nieciągłości HUD jest oficjalnym systemem bug reportów | active |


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
