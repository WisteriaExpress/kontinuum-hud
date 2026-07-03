# Kontinuum HUD App — Audyt v0.4.3: grafiki postaci i lokacji

## Status

**Wersja:** 0.4.3  
**Zakres:** przypięcie materiałów wizualnych do kart postaci i lokacji  
**Wynik:** pozytywny

## Dodane elementy

| Element | Status |
|---|---:|
| `data/visual-links.json` | dodane |
| `components/VisualAsset.tsx` | dodane |
| route `/locations` | dodany |
| route `/locations/[locationId]` | dodany |
| grafiki na liście postaci | dodane |
| grafiki na kartach postaci | dodane |
| grafiki na liście lokacji | dodane |
| grafiki na kartach lokacji | dodane |
| wyszukiwanie po lokacjach | dodane |
| walidacja visual links | dodana |

## Liczby

| Typ | Liczba |
|---|---:|
| postacie z assetami | 16 |
| lokacje z assetami | 13 |
| wszystkie visual links | 29 |

## Audyt kanonu

1. Assety dla postaci i lokacji są **materiałem wizualnym**, nie pełnym automatycznym kanonem.
2. Teksty oraz detale na grafikach nadal nie stanowią kanonu.
3. Grafiki z nazwami sugerującymi magię pozostają oznaczone jako `inspiration` albo mają jawne notatki neutralizujące ten język.
4. Brine nie został uczłowieczony.
5. Percy pozostaje psem i jamnikiem.
6. Ardeni pozostają techniczno-biologiczno-mineralni, nie magiczni.
7. Monika nadal nie ma finalnego portretu — obecny asset to stanowisko operatorskie/pracownia.

## Najważniejsze decyzje

- Dla postaci bez finalnego portretu przypięto assety nastrojowe albo funkcjonalne.
- Dla lokacji rozszerzono `data/locations.json`, żeby moduł lokacji miał realną wartość nawigacyjną.
- Dodano osobny `visual-links.json`, zamiast wpisywać wybory grafik bezpośrednio w `characters.json` i `locations.json`. Dzięki temu kanon postaci pozostaje czysty, a warstwa wizualna może być zmieniana bez naruszania danych kanonu.

## Klasyfikacja HUD

```text
RAPORT: VISUAL LINKS V0.4.3
STATUS: AKTYWNE
POSTACIE: 16 / 16 Z ASSETAMI
LOKACJE: 13 / 13 Z ASSETAMI
RYZYKO KANONU: NISKIE
ZALECENIE: W V0.5 ROZWINĄĆ MAPĘ LOKACJI
```
