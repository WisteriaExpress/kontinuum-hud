# Kontinuum HUD App — Audyt hero assetów v0.4.2

## Status

**Wersja:** 0.4.2  
**Zakres:** wybór grafik głównych dla najważniejszych modułów aplikacji  
**Wynik:** zatwierdzone do użycia wizualnego w prototypie.

## Wybrane sloty

| Slot | Funkcja |
|---|---|
| `home` | ekran startowy HUD |
| `hud` | panele systemowe i raporty |
| `archive` | archiwum Sezonu 1 / Wisteria |
| `timeline` | oś Sezonu 1 |
| `city` | miasto Kontinuum / przyszła mapa |
| `monika` | stanowisko operatorskie / oś Moniki, nie finalny portret |
| `arden` | Poziom Dolny / Ardeni |
| `depths` | Sezon 2 — Głębiny |
| `brine` | inspiracja morska dla Brine’a |
| `wisteria` | Wisteria Express |

## Decyzje kanoniczne

1. Hero assety są zatwierdzone do **użycia wizualnego**, ale teksty i detale na grafikach nadal nie stają się automatycznie kanonem.
2. Asset `brine` korzysta z grafiki, której nazwa źródłowa zawierała język magiczny. Pozostaje oznaczony jako `inspiration` i nie wprowadza magii do świata.
3. Asset `arden` należy interpretować przez geologię, minerały, technikę i pamięć materiału — nie przez okultyzm.
4. Asset `monika` nie jest finalnym portretem Moniki. To wizualna reprezentacja stanowiska operatorskiego / pracowni.
5. Głębiny pozostają geologiczne, biologiczne i techniczne.

## Integracja

Dodano:

```text
data/hero-assets.json
components/HeroAsset.tsx
```

Zaktualizowano:

```text
app/page.tsx
app/archive/page.tsx
app/depths/page.tsx
app/gallery/page.tsx
components/TimelineClient.tsx
scripts/validate-project.mjs
```

## Klasyfikacja HUD

```text
RAPORT: HERO ASSETY V0.4.2
STATUS: WYBRANE I PODPIĘTE
KANON: ZABEZPIECZONY
RYZYKO OKULTYZMU: NISKIE, KONTROLOWANE PRZEZ STATUS INSPIRATION
ZALECENIE: KOLEJNY KROK — HERO ASSETY DLA KART POSTACI I LOKACJI
```
