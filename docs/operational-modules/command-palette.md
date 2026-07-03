# Command Palette — dokument modułu

## Status

**Moduł:** Command Palette  
**Priorytet:** średni  
**Rekomendowana trasa:** globalny overlay `Ctrl+K` / `/commands`  
**Rekomendowany plik danych:** `data/commands.json`  
**Cel:** umożliwić szybkie wykonywanie komend HUD zgodnych z protokołem.

## Problem, który rozwiązuje

Aplikacja ma wiele modułów. Command Palette pozwoli szybko przejść do: audytu, eksportu, grafu Ardenów, zgłoszenia błędu, notatek albo release panelu.

## Przykładowe komendy

| Komenda | Akcja |
|---|---|
| `otwórz audyt` | przejście do `/audit` |
| `zgłoś nieciągłość` | otwarcie modala bug reportu |
| `graf ardenów` | `/graph?node=canon:ardeni&mode=neighborhood` |
| `eksport pakietu` | `/export` |
| `tryb głębin` | `/depths` |
| `pokaż protokół` | `/protocol` |

## Minimalny model danych

```json
{
  "id": "open-audit",
  "label": "Otwórz panel audytu",
  "keywords": ["audyt", "kontrola", "canon"],
  "actionType": "route",
  "target": "/audit",
  "mode": "AUDYT MODE"
}
```

## MVP

1. `/commands` albo overlay.
2. Wyszukiwanie po komendach.
3. Linki do tras.
4. Akcja otwierania bug reportu.
5. Presety grafu.

## Ryzyko

Nie robić z Command Palette symulacji rozmowy z HUD. To ma być szybki launcher, nie drugi chat.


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
