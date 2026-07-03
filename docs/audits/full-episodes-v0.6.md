# Kontinuum HUD App — Audyt pełnego importu odcinków S1 v0.6

## Status

**Wersja:** 0.6.0  
**Zakres:** pełny import tekstów odcinków Sezonu 1 do `data/season-1.json`  
**Wynik:** zatwierdzone statycznie.

---

## Co wykonano

1. Uzupełniono pełne sekcje dla odcinków `s1e02`–`s1e12`.
2. Wszystkie 12 odcinków mają teraz status `available`.
3. Każdy odcinek ma komplet stałych sekcji:
   - `kronikaLadyHudington`,
   - `scenaGlowna`,
   - `raportHud`,
   - `sladTajemnicy`,
   - `echaCodziennosci`,
   - `thomasCnappic`,
   - `cristinaSzczytowna`,
   - `komentarzHud`,
   - `cliffhanger`.
4. Uzupełniono powiązania odcinków z postaciami, kanonem, lokacjami i wybranymi grafikami.
5. Zaktualizowano walidator, żeby wymagał pełnych sekcji dla wszystkich 12 odcinków, nie tylko `s1e01`.
6. Zaktualizowano wersję projektu do `0.6.0`.

---

## Audyt kanonu

| Kontrola | Wynik | Uwagi |
|---|---:|---|
| Wisteria nie znika fizycznie | OK | zapisane w odcinkach 1 i 12 |
| Klasyfikacja finałowa: Oddech Brzegu | OK | utrzymana w finale |
| HUD nie jest wszechwiedzący | OK | podkreśla „nie wiem jeszcze” i nasłuch |
| Ardeni nie są magiczni | OK | odcinki podkreślają techniczno-biologiczno-mineralny charakter |
| Brine nie mówi | OK | pozostaje świadkiem przez zachowanie, nie dialog |
| Percy pozostaje jamnikiem | OK | bez naruszeń |
| Nervous nie jest Cedricem | OK | funkcje rozdzielone |
| Mossby nie jest Nervousem | OK | szklarnia, archiwum, pamięć biologiczna |
| Thomas i Cristina | OK | zachowany układ: patos kontra riposta |
| S2 nie przejmuje zakresu S1 | OK | finał tylko otwiera Głębiny |

---

## Walidacja

Uruchomiono:

```bash
node scripts/validate-project.mjs
```

Wynik:

```text
Kontinuum HUD validation: OK
Episodes: 12; Characters: 16; Canon: 9; Locations: 13; Map zones: 7; Story routes: 5; Reports: 3; Hero assets: 10; Visual links: 29; Search minimum: 124; Full S1 sections: 12
```

---

## Klasyfikacja HUD

```text
RAPORT: PEŁNY IMPORT S1 V0.6
STATUS: ZAKOŃCZONY
ODCINKI: 12/12 DOSTĘPNE
SEKCJE: KOMPLETNE
RYZYKO KANONU: NISKIE
ZALECENIE: PRZEJŚĆ DO V0.6.1 — TRYB CZYTANIA ODCINKÓW
```
