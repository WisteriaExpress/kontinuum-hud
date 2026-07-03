# Audyt — Eksport pakietu operatorskiego v0.8

## Status

```text
RAPORT: EKSPORT PAKIETU OPERATORSKIEGO V0.8
STATUS: AKTYWNY
KLASYFIKACJA: TRANSFER DANYCH / ARCHIWUM OPERATORA
RYZYKO KANONU: NISKIE
```

## Zakres

Wersja v0.8 dodaje route `/export` i moduł, który tworzy lokalny pakiet operatorski.

Pakiet zawiera:

1. manifest eksportu,
2. dane statyczne aplikacji,
3. pełny Sezon 1,
4. teaser Sezonu 2,
5. postacie,
6. kanon,
7. lokacje,
8. galerię,
9. hero assety,
10. visual links,
11. atlas mapy,
12. trasy fabularne,
13. raporty HUD,
14. konfigurację błędów,
15. konfigurację notatek,
16. lokalne raporty nieciągłości,
17. lokalne notatki operatora.

## Formy eksportu

| Format | Status | Uwagi |
|---|---:|---|
| JSON | OK | jeden plik `kontinuum-hud-operator-package-v0.8.0.json` |
| ZIP | OK | archiwum z manifestem i osobnymi JSON-ami, wymaga `jszip` po `npm install` |

## Audyt kanonu

| Kontrola | Status |
|---|---:|
| Eksport nie nadpisuje kanonu | OK |
| Notatki operatora pozostają robocze | OK |
| Zgłoszenia błędów pozostają materiałem audytowym | OK |
| Grafiki nie nadpisują opisów kanonicznych | OK |
| Ardeni nadal nie są magiczni | OK |
| Brine nadal nie mówi | OK |

## Uwagi techniczne

- Eksport działa po stronie klienta.
- Dane lokalne pochodzą z `localStorage`.
- ZIP generowany jest przez dynamiczny import `jszip`.
- Walidator sprawdza obecność modułu, konfiguracji eksportu i zależności `jszip`.

## Decyzja

Wersja v0.8 jest gotowa jako moduł zabezpieczający pracę operatora przed utratą lokalnych notatek i zgłoszeń.
