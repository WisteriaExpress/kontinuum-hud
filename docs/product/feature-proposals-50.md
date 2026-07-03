# Lista 50 proponowanych ficzerów — ocena wdrożenia

## Metoda oceny

Skala: wartość 1–5, wysiłek 1–5, ryzyko 1–5. Wynik = wartość × 2 − wysiłek − ryzyko. Rekomendacja uwzględnia też zgodność z protokołem Monika-HUD i ryzyko rozjazdu projektu.

| ID | Ficzer | Obszar | Wartość | Wysiłek | Ryzyko | Wynik | Warto wdrożyć? | Rekomendacja | Uzasadnienie |
|---|---|---|---:|---:|---:|---:|---|---|---|
| F-001 | Decision Log w aplikacji | operations | 5 | 2 | 1 | 7 | tak | wdrożyć | Domyka protokół i chroni decyzje kanoniczne. |
| F-002 | Savepoints jako osobny moduł | operations | 5 | 2 | 1 | 7 | tak | wdrożyć | Umożliwia kontrolę stanu przed dużymi zmianami. |
| F-003 | Parking pomysłów | operations | 5 | 2 | 1 | 7 | tak | wdrożyć | Chroni przed rozjazdem projektu bez utraty pomysłów. |
| F-004 | Backlog z priorytetami P0-P3 | operations | 5 | 3 | 1 | 6 | tak | wdrożyć | Porządkuje kolejne kroki i zmniejsza chaos. |
| F-005 | Devlog diegetyczny | operations | 4 | 2 | 1 | 5 | tak | wdrożyć | Lepszy niż sam changelog dla operatora. |
| F-006 | Panel trybów pracy HUD | operations | 4 | 2 | 1 | 5 | tak | wdrożyć | Przenosi protokół do realnego UI. |
| F-007 | Command Palette Ctrl+K | ux | 4 | 3 | 2 | 3 | raczej tak | wdrożyć później | Bardzo wygodne, ale po stabilizacji podstawowych modułów. |
| F-008 | STOP OPERACYJNY panel | audit | 5 | 3 | 1 | 6 | tak | wdrożyć | Unikalna funkcja zgodna z protokołem. |
| F-009 | Poziomy odpowiedzi L1-L5 | operations | 3 | 2 | 1 | 3 | raczej tak | wdrożyć później | Dobre jako część trybów, nie musi być osobno w MVP. |
| F-010 | Dashboard statusów projektów | ux | 5 | 3 | 1 | 6 | tak | wdrożyć | Potrzebny jako centrum dowodzenia. |
| F-011 | Widok aktywnego następnego kroku | operations | 5 | 1 | 1 | 8 | tak | wdrożyć | Najbardziej zgodne z „co dalej?” i komendą lenia. |
| F-012 | Powiązanie bugów z elementami kanonu | quality | 4 | 3 | 2 | 3 | tak | wdrożyć | Pozwala zgłaszać błędy bez utraty kontekstu. |
| F-013 | Lista zapisanych bugów w aplikacji | quality | 4 | 2 | 1 | 5 | tak | wdrożyć | Teraz jest eksport, ale przyda się widok lokalny. |
| F-014 | Import pakietu operatorskiego | export | 4 | 4 | 2 | 2 | raczej tak | wdrożyć później | Eksport już jest; import przyda się do migracji. |
| F-015 | Porównanie savepointów | operations | 3 | 4 | 2 | 0 | nie teraz | zaparkować | Dobre, ale niepilne przed v1.0. |
| F-016 | Eksport do Markdown | export | 4 | 2 | 1 | 5 | tak | wdrożyć | Bardzo przydatne do dokumentów i przekazania. |
| F-017 | Eksport do PDF | export | 3 | 4 | 2 | 0 | raczej tak | wdrożyć później | Przydatne, ale cięższe technicznie. |
| F-018 | Tryb prezentacji/demo | ux | 4 | 2 | 1 | 5 | tak | wdrożyć | Wzmacnia release panel i pokaz aplikacji. |
| F-019 | Onboarding pierwszego uruchomienia | ux | 4 | 3 | 1 | 4 | raczej tak | wdrożyć później | Pomaga nowym użytkownikom, ale Monika zna system. |
| F-020 | Skróty klawiaturowe | ux | 3 | 2 | 1 | 3 | raczej tak | wdrożyć później | Dobre po Command Palette. |
| F-021 | Pełnotekstowe wyszukiwanie z wagami | search | 4 | 3 | 2 | 3 | tak | wdrożyć | Obecna wyszukiwarka może zostać ulepszona rankingiem. |
| F-022 | Tagi globalne | data | 4 | 3 | 1 | 4 | tak | wdrożyć | Ułatwią powiązania między kanonem, odcinkami i grafikami. |
| F-023 | Walidacja linków do assetów w UI | quality | 4 | 2 | 1 | 5 | tak | wdrożyć | Utrzymuje galerię i visual links w porządku. |
| F-024 | Galeria z trybem kanon/inspiracja | visual | 4 | 2 | 1 | 5 | tak | wdrożyć | Ważne przy grafikach z niekanonicznymi nazwami. |
| F-025 | Widok porównania grafika kontra kanon | visual | 3 | 3 | 2 | 1 | nie teraz | zaparkować | Ciekawe, ale może być zbyt niszowe. |
| F-026 | Karty stworzeń głębinowych | lore | 4 | 3 | 1 | 4 | raczej tak | wdrożyć później | Przygotuje S2: Brine, Puszek, Okruszek. |
| F-027 | Bestiariusz / rejestr fauny | lore | 3 | 4 | 2 | 0 | nie teraz | zaparkować | Warto po rozwoju S2. |
| F-028 | Rejestr roślin i pamięci biologicznej | lore | 4 | 3 | 1 | 4 | raczej tak | wdrożyć później | Wzmacnia Mossby + Summer i Mentha memoriosa. |
| F-029 | Rejestr technologii Ardenów | canon | 5 | 3 | 1 | 6 | tak | wdrożyć | Chroni przed magią udającą technologię. |
| F-030 | Słownik terminów HUD | content | 4 | 2 | 1 | 5 | tak | wdrożyć | Przydatny dla użytkownika i eksportu. |
| F-031 | Tryb audytu odcinka | audit | 5 | 3 | 1 | 6 | tak | wdrożyć | Sprawdza sekcje, kanon i postacie w konkretnym odcinku. |
| F-032 | Tryb audytu grafiki | audit | 4 | 3 | 1 | 4 | tak | wdrożyć | Sprawdza, czy grafika nie przemyca sprzeczności. |
| F-033 | Tryb audytu nowego pomysłu | audit | 5 | 3 | 1 | 6 | tak | wdrożyć | Zgodny z kontrującą lojalnością. |
| F-034 | Generator savepointu z aktualnego stanu | operations | 4 | 3 | 2 | 3 | raczej tak | wdrożyć później | Przyda się, gdy dane będą edytowalne w UI. |
| F-035 | Lokalna edycja danych JSON | admin | 3 | 5 | 3 | -2 | nie teraz | zaparkować | Duże ryzyko błędów; najpierw odczyt i eksport. |
| F-036 | Panel admina treści | admin | 3 | 5 | 3 | -2 | nie teraz | zaparkować | Za duże przed stabilnym v1.0. |
| F-037 | Synchronizacja z GitHub Issues | integration | 3 | 4 | 2 | 0 | raczej tak | wdrożyć później | Dobre dla bugów po publicznym teście. |
| F-038 | Integracja z Supabase | integration | 3 | 5 | 3 | -2 | nie teraz | zaparkować | Przydatne, ale za wcześnie bez wymagań multi-user. |
| F-039 | Tryb offline/PWA | platform | 3 | 4 | 2 | 0 | raczej tak | wdrożyć później | Pasuje do archiwum, ale nie jest pilne. |
| F-040 | Motyw jasny/ciemny | ux | 2 | 3 | 1 | 0 | nie teraz | zaparkować | HUD jest ciemny z definicji; jasny tryb może psuć klimat. |
| F-041 | Regulacja rozmiaru tekstu | accessibility | 4 | 2 | 1 | 5 | tak | wdrożyć | Ważne dla czytania odcinków. |
| F-042 | Tryb wysokiego kontrastu | accessibility | 4 | 3 | 1 | 4 | raczej tak | wdrożyć później | Przydatne dostępnościowo. |
| F-043 | Focus trap w modalach | accessibility | 5 | 2 | 1 | 7 | tak | wdrożyć | Ważne technicznie i dostępnościowo. |
| F-044 | Alt text manager dla grafik | accessibility | 4 | 3 | 1 | 4 | tak | wdrożyć | Galeria wymaga opisów dostępności. |
| F-045 | Breadcrumbs w całej aplikacji | ux | 4 | 2 | 1 | 5 | tak | wdrożyć | Ułatwia nawigację po rosnącym systemie. |
| F-046 | Widok „ostatnio otwierane” | ux | 3 | 3 | 1 | 2 | raczej tak | wdrożyć później | Przyjemne, ale nie krytyczne. |
| F-047 | Ulubione/piny operatora | ux | 3 | 3 | 1 | 2 | raczej tak | wdrożyć później | Może pomóc przy pracy z kanonem. |
| F-048 | Historia wyszukiwania | search | 2 | 3 | 1 | 0 | nie teraz | zaparkować | Mała wartość na tym etapie. |
| F-049 | Eksport showcase HTML | export | 3 | 4 | 2 | 0 | nie teraz | zaparkować | Dobre do prezentacji, ale ZIP/aplikacja wystarcza. |
| F-050 | Mini tryb „PANIKA” w aplikacji | operations | 4 | 2 | 1 | 5 | raczej tak | wdrożyć później | Cenny dla operatora, ale lepiej po Dashboardzie. |

## Najlepsze ficzery do najbliższego wdrożenia

1. Decision Log w aplikacji.
2. Savepoints jako osobny moduł.
3. Parking pomysłów.
4. Backlog z priorytetami P0–P3.
5. Dashboard statusów projektów.
6. STOP OPERACYJNY panel.
7. Widok aktywnego następnego kroku.
8. Rejestr technologii Ardenów.
9. Tryb audytu odcinka.
10. Focus trap w modalach.

## Ficzery do zaparkowania

Ficzery ciężkie technicznie lub grożące rozrostem zakresu, takie jak pełny panel admina, lokalna edycja JSON, integracja z Supabase, eksport showcase HTML i zaawansowane porównywanie savepointów, powinny trafić do Parkingu. Są dobre, ale nie teraz.