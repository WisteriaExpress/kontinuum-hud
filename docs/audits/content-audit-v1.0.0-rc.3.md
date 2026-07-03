# Audyt treści pisanych — v1.0.0-rc.3

## STATUS

Audyt wykonany po aktualizacji protokołu Monika-HUD. Zakres: odcinki, kanon, raporty, galeria, hero assety, visual links, release checklist i referencje między danymi.

## WYKONANIE

1. Sprawdzono kompletność 12 odcinków Sezonu 1 i stałych sekcji.
2. Uzupełniono brakujące hasła kanonu: Poziom Dolny, Gablota, Vandross, Wrota, Mentha memoriosa, pamięć biologiczna, pamięć Głębi, Wystawa, Ekipa zejścia, Radio Kontinuum i Akustyka Kontinuum.
3. Naprawiono martwe referencje galerii w `season-1.json`.
4. Oczyszczono tytuły grafik z urwanych angielskich nazw i przypadkowego języka magicznego.
5. Zachowano zasadę: teksty i detale grafik nie nadpisują kanonu.
6. Dodano raporty HUD: rozdzielenie funkcji Nervous / Cedric / Mossby, Piżą oraz audyt treści rc.3.
7. Wzmocniono reguły: Ardeni nie są magiczni ani okultystyczni, Głębiny są geologiczno-biologiczno-techniczne, HUD nie jest wszechwiedzący, Brine nie mówi.

## POPRAWKI KANONU

- `poziom-dolny` jest teraz osobnym hasłem kanonu.
- `gablota` jest teraz osobnym hasłem kanonu.
- `vandross` i `wrota` rozdzielają astronomiczny pomiar od ezoteryki.
- `pamiec-biologiczna` i `mentha-memoriosa` zabezpieczają odcinek 5 przed antropomorfizacją roślin.
- `pamiec-glebi` porządkuje przejście do S2 bez mistycyzmu.

## RYZYKA PO AUDYCIE

| Ryzyko | Status | Reakcja |
|---|---:|---|
| Grafiki źródłowe z magicznym językiem | kontrolowane | opisane jako inspiracja, nie kanon |
| Rozrost kanonu przez dodatkowe hasła | akceptowalny | hasła są porządkujące, nie rozszerzają fabuły agresywnie |
| HUD jako wszechwiedzący narrator | niskie | dodano reguły niepewności |
| Ardeni jako magia | niskie | wielokrotnie zabezpieczone w kanonie i raportach |

## DECYZJA

Treści pisane po poprawkach są spójniejsze, bez martwych referencji i zgodne z kanonem Kontinuum.

```text
RAPORT: AUDYT TREŚCI RC.3
STATUS: ZAKOŃCZONY
KLASYFIKACJA: SPÓJNOŚĆ POTWIERDZONA
RYZYKO KANONU: NISKIE
ZALECENIE: PRZEJŚĆ DO LOKALNEGO BUILD TESTU
```
