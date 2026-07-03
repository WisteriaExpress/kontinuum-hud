# Savepoints — dokument modułu

## Status

**Moduł:** Savepoints  
**Priorytet:** bardzo wysoki  
**Rekomendowana trasa:** `/savepoints`  
**Rekomendowany plik danych:** `data/savepoints.json`  
**Cel:** zapisywać stan projektu przed większymi zmianami i umożliwiać powrót do poprzedniego porządku.

## Problem, który rozwiązuje

Kontinuum i aplikacja HUD rozwijają się szybko. Savepointy chronią projekt przed utratą stanu: wiadomo, co obowiązywało przed refaktorem, importem grafik, audytem treści albo zmianą kanonu.

## Kiedy tworzyć savepoint

1. Przed dużą zmianą aplikacji.
2. Przed przebudową kanonu.
3. Przed importem dużej paczki grafik.
4. Przed refaktorem struktury projektu.
5. Przed zmianą sezonu lub osi narracyjnej.
6. Przed usunięciem ważnego elementu.

## Minimalny model danych

```json
{
  "id": "SP-001",
  "date": "2026-05-31",
  "project": "Kontinuum HUD App",
  "name": "RC3_CONTENT_AUDIT_CLEAN",
  "state": "Treści po audycie są spójne, kanon oczyszczony, brakujące hasła uzupełnione.",
  "includedModules": ["archive", "canon", "gallery", "audit", "protocol"],
  "openThreads": ["lokalny build test", "moduły operacyjne HUD"],
  "risks": ["build wymaga potwierdzenia lokalnego po npm install"],
  "nextStep": "Utworzyć dokumenty operacyjne i backlog ficzerów."
}
```

## Widok w aplikacji

1. Oś savepointów.
2. Karta stanu projektu.
3. Lista otwartych wątków.
4. Lista ryzyk.
5. Powiązane wersje ZIP.
6. Eksport savepointów.

## MVP

1. `data/savepoints.json`,
2. `/savepoints`,
3. lista savepointów,
4. widok szczegółowy,
5. link do release / changelog.

## Pierwsze savepointy do wpisania

| ID | Nazwa | Znaczenie |
|---|---|---|
| SP-001 | S1_ARCHIVE_ACTIVE | aktywne archiwum Sezonu 1 |
| SP-002 | RC2_PROTOCOL_ACTIVE | protokół Monika-HUD włączony do aplikacji |
| SP-003 | RC3_CONTENT_AUDIT_CLEAN | treści po audycie kanonu i języka |
| SP-004 | RC4_OPERATIONAL_DOCS | dokumenty operacyjne dodane do paczki |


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
