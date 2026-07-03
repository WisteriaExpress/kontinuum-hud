# Kontinuum HUD App — Audyt v0.6.1

## Zakres

Wersja v0.6.1 dodaje tryb czytania odcinków po pełnym imporcie Sezonu 1.

## Dodane elementy

| Element | Status |
|---|---:|
| `components/EpisodeReaderClient.tsx` | dodany |
| spis sekcji w odcinku | dodany |
| przełącznik `Tryb HUD` / `Tryb czytania` | dodany |
| pasek postępu czytania | dodany |
| lepsze karty poprzedni / następny | dodane |
| wyróżnienie sekcji HUD | dodane |
| wyróżnienie cliffhangera | dodane |
| walidacja czytnika | dodana |

## Audyt kanonu

| Kontrola | Status | Uwagi |
|---|---:|---|
| Stała struktura odcinka zachowana | OK | 9 sekcji w każdym odcinku |
| Nazwa `Echa codzienności` zachowana | OK | brak powrotu do starej nazwy |
| HUD nie staje się wszechwiedzący | OK | tryb czytania nie zmienia treści |
| Ardeni nie są magiczni | OK | brak zmian kanonu |
| Brine nie mówi | OK | brak zmian postaci |
| Percy pozostaje jamnikiem | OK | brak zmian postaci |

## Klasyfikacja HUD

```text
RAPORT: TRYB CZYTANIA V0.6.1
STATUS: AKTYWNY
KLASYFIKACJA: KOMFORT LEKTURY / STRUKTURA ODCINKA
RYZYKO KANONU: NISKIE
ZALECENIE: W V0.7 DODAĆ PANEL NOTATEK OPERATORA
```
