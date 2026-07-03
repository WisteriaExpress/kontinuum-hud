# Kontinuum HUD App — Audyt assetów v0.4.1

## Status

**Wersja:** 0.4.1  
**Zakres:** import concept artów z paczki `Kontinuum_wszystkie_grafiki.zip`  
**Wynik:** zatwierdzone statycznie.

## Wykonane

1. Rozpakowano paczkę grafik.
2. Zaimportowano 59 plików graficznych do `public/concept-art/imported/`.
3. Wygenerowano nowe `data/gallery.json` na podstawie realnych assetów.
4. Dodano `components/GalleryFrame.tsx` z fallbackiem na placeholder przy błędzie ładowania.
5. Zaktualizowano `/gallery`, aby wyświetlało prawdziwe grafiki zamiast samych placeholderów.
6. Rozszerzono walidację projektu o kontrolę istnienia plików wskazanych w `gallery.json`.

## Kategorie

| Kategoria | Liczba |
|---|---:|
| concept | 18 |
| hud | 11 |
| depths | 10 |
| locations | 7 |
| city | 4 |
| symbols | 3 |
| arden | 3 |
| greenhouse | 2 |
| wisteria-express | 1 |

## Statusy kanonu

| Status | Liczba | Znaczenie |
|---|---:|---|
| candidate | 56 | kandydat wizualny do selekcji |
| inspiration | 3 | inspiracja niekanoniczna, wymaga ostrożności |

## Uwagi kanoniczne

Część plików źródłowych zawiera w nazwach słowa typu `magic`, `magiczny` albo `zaczarowana`. Zgodnie z kanonem Kontinuum nie są one traktowane jako magia, okultyzm ani ezoteryka. Zostały oznaczone jako `inspiration` i mają notatkę ostrzegawczą w `canonNote`.

## Walidacja

Uruchomiono:

```bash
node scripts/validate-project.mjs
```

Wynik:

```text
Kontinuum HUD validation: OK
Episodes: 12; Characters: 16; Canon: 9; Reports: 3; Search minimum: 99
```

## Klasyfikacja HUD

```text
RAPORT: IMPORT CONCEPT ARTÓW
STATUS: AKTYWNY
GRAFIKI: 59
GALERIA: REALNE ASSETY PODPIĘTE
RYZYKO KANONU: KONTROLOWANE
ZALECENIE: W V0.4.2 DODAĆ SELEKCJĘ KANONICZNYCH HERO ASSETÓW
```
