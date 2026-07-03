# Kontinuum HUD App — local runbook v0.1.1

## 1. Start lokalny

```bash
npm install
npm run dev
```

Otwórz:

```text
http://localhost:3000
```

## 2. Walidacja bez builda

```bash
npm run validate
```

Ten test nie wymaga Next.js builda. Sprawdza strukturę projektu, JSON-y, route’y, dane kanonu, konfigurację zgłoszeń błędów i podstawowe tokeny w plikach.

## 3. Pełna kontrola lokalna

```bash
npm run validate
npm run lint
npm run build
```

## 4. Test klikany

1. `/` — sprawdź status HUD i kafle modułów.
2. `/archive` — sprawdź 12 odcinków.
3. `/archive/s1e01` — sprawdź pełne sekcje odcinka.
4. `/archive/s1e02` — sprawdź fallback „oczekuje na import”.
5. `/characters` — sprawdź rejestr postaci.
6. `/canon` — sprawdź Ardenów, HUD, Głębiny i Piżą.
7. `/gallery` — sprawdź placeholdery assetów.
8. `/reports` — sprawdź raporty i eksport błędów.
9. `/depths` — sprawdź teaser S2.
10. Kliknij „Zgłoś nieciągłość” i zapisz testowy raport.

## 5. Zgłoszenia błędów

W v0.1.1 zgłoszenia są lokalne i zapisują się w `localStorage` pod kluczem:

```text
kontinuum-hud-bug-reports
```

Eksport JSON jest dostępny w module `/reports`.
