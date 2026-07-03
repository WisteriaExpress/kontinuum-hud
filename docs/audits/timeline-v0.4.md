# Audyt v0.4 — Timeline Sezonu 1

## Status

**Wersja:** 0.4.0  
**Moduł:** `/timeline`  
**Klasyfikacja HUD:** OŚ SEZONU / WARSTWY POZNANIA / MOST DO GŁĘBIN  
**Wynik:** zatwierdzone statycznie.

## Dodano

1. `lib/timeline.ts` — funkcje osi sezonu, fazy i statystyki.
2. `components/TimelineClient.tsx` — interaktywny widok osi.
3. `app/timeline/page.tsx` — route Next.js.
4. Nawigację globalną do Timeline.
5. Kafel Timeline na ekranie startowym.
6. Walidację plików timeline w `scripts/validate-project.mjs`.

## Fazy sezonu

| Faza | Odcinki | Funkcja |
|---|---:|---|
| Nieciągłość | 1–3 | brak danych, reakcja miasta, pierwsze echo |
| Warstwy poznania | 4–8 | dźwięk, biologia, brak, skala, astronomia |
| Zejście | 9–11 | wystawa, Poziom Dolny, Stary System |
| Oddech Brzegu | 12 | klasyfikacja finału i most do Głębin |

## Audyt kanonu

| Kontrola | Status |
|---|---:|
| S1 nadal ma 12 odcinków | OK |
| Oś kończy się Oddechem Brzegu | OK |
| Głębiny są teaserem, nie pełnym sezonem | OK |
| HUD nie staje się wszechwiedzący | OK |
| Ardeni nie są magiczni | OK |
| Brine pozostaje świadkiem przejścia, nie narratorem | OK |

## Ryzyka

| Ryzyko | Poziom | Reakcja |
|---|---:|---|
| Timeline stanie się zbyt tekstowy | niskie | w v0.4.1 można dodać compact mode |
| Brak prawdziwych grafik osłabi emocję osi | średnie | po v0.4 dobry moment na import concept artów |
| Pełne teksty odcinków nadal nie są kompletne | oczekiwane | v0.1–v0.4 to vertical slice |

## Klasyfikacja HUD

```text
RAPORT: TIMELINE S1
STATUS: AKTYWNY
KLASYFIKACJA: OŚ INCYDENTU / ODDECH BRZEGU
MOST DO S2: POTWIERDZONY
RYZYKO KANONU: NISKIE
```
