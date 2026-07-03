# Poziomy odpowiedzi L1–L5 — dokument modułu

## Status

**Moduł:** Poziomy odpowiedzi  
**Priorytet:** średni  
**Rekomendowana trasa:** `/levels` albo część `/modes`  
**Rekomendowany plik danych:** `data/response-levels.json`  
**Cel:** ustawić głębokość i format odpowiedzi HUD zgodnie z protokołem.

## Poziomy

| Poziom | Znaczenie | Przykład użycia |
|---|---|---|
| L1 | krótka odpowiedź | „jestem zmęczona, krótko” |
| L2 | odpowiedź + tabela | szybkie porównanie opcji |
| L3 | analiza + decyzja | audyt, wybór kierunku |
| L4 | pełne opracowanie | rozwinięcie postaci, lore, planu |
| L5 | dokument / plik / wersja produkcyjna | specyfikacja, PDF, paczka aplikacji |

## Minimalny model danych

```json
{
  "id": "L3",
  "label": "Analiza + decyzja",
  "defaultFor": ["audyt", "co dalej", "wybór kierunku"],
  "format": ["STATUS", "USTALONE", "RYZYKA", "WYKONANIE", "AUDYT", "NASTĘPNY KROK"],
  "length": "średnia",
  "risk": "Nie rozbudowywać bez potrzeby do L5."
}
```

## Widok w aplikacji

1. Lista poziomów.
2. Przykłady komend.
3. Powiązanie z trybami pracy.
4. Status domyślny dla HUD MODE, DEV MODE itd.

## MVP

Najlepiej wdrożyć razem z `/modes`, jako sekcję „głębokość odpowiedzi”.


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
