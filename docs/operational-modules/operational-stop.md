# STOP OPERACYJNY — dokument modułu

## Status

**Moduł:** STOP OPERACYJNY  
**Priorytet:** wysoki  
**Rekomendowana trasa:** `/stop` albo część `/audit`  
**Rekomendowany plik danych:** `data/operational-stop.json`  
**Cel:** wykrywać moment, w którym projekt zaczyna się rozwarstwiać, i proponować porządkowanie.

## Definicja

STOP OPERACYJNY to nie przerwanie pracy. To kontrolowane zatrzymanie ekspansji, gdy pojawia się za dużo wątków, funkcji albo zmian bez porządku.

## Sygnały uruchomienia

1. Za dużo nowych modułów naraz.
2. Brak jasnego następnego kroku.
3. Wątki lore mieszają się z aplikacją.
4. Pomysły kanoniczne mieszają się ze szkicami.
5. Backlog zaczyna przypominać chaos.
6. Pojawia się ryzyko okultyzmu / pseudonauki / magii udającej technologię.
7. Operator jest przeciążony.

## Procedura

```text
STOP OPERACYJNY:
Projekt zaczyna się rozwarstwiać.
Proponuję:
1. spisać aktywne wątki,
2. oddzielić kanon od szkicu,
3. wybrać jeden następny krok,
4. resztę przenieść do parkingu.
```

## Minimalny model danych

```json
{
  "id": "stop-001",
  "trigger": "too-many-active-threads",
  "severity": "medium",
  "message": "Projekt ma zbyt wiele równoległych kierunków.",
  "recommendedAction": ["spisz aktywne wątki", "wybierz jeden krok", "resztę przenieś do parkingu"],
  "relatedModules": ["backlog", "parking", "audit"]
}
```

## MVP

1. Panel w `/audit` albo osobna trasa `/stop`.
2. Lista sygnałów rozjazdu.
3. Przycisk „przenieś do parkingu” jako funkcja przyszła.
4. Raport STOP jako eksport do pakietu operatorskiego.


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
