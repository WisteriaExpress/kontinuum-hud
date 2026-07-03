# Kontinuum HUD App — Portfolio Project

## 1. Opis projektu

**Kontinuum HUD App** to interaktywna aplikacja webowa zbudowana jako panel wiedzy, archiwum narracyjne i prototyp diegetycznego interfejsu dla fikcyjnego świata Kontinuum.

Projekt łączy elementy:

* aplikacji webowej,
* systemu dokumentacji świata,
* archiwum odcinków,
* mapy relacji,
* panelu kanonu,
* narzędzia operatorskiego,
* prototypu UX/UI dla złożonego uniwersum narracyjnego.

Celem aplikacji było uporządkowanie dużej ilości informacji: odcinków, postaci, lokacji, zasad kanonu, raportów, grafik, notatek i ścieżek rozwoju projektu — w formie działającego, klikalnego interfejsu.

---

## 2. Cel projektu

Projekt powstał po to, aby sprawdzić, czy z rozbudowanego świata narracyjnego można stworzyć użyteczną, przejrzystą i rozwijalną aplikację webową.

Najważniejsze cele:

1. Zbudowanie działającego prototypu aplikacji w Next.js.
2. Uporządkowanie treści świata w strukturze danych.
3. Stworzenie interfejsu do przeglądania odcinków, postaci, lokacji i kanonu.
4. Dodanie narzędzi pomocniczych: wyszukiwarki, grafu relacji, mapy, notatek i eksportu.
5. Przygotowanie wersji showcase, którą można pokazać osobie z zewnątrz.
6. Przeprowadzenie projektu iteracyjnie: od wersji roboczej do zamkniętej paczki.

---

## 3. Technologie

Projekt został wykonany jako aplikacja webowa oparta o:

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **JSON jako źródło danych**
* **Node.js / npm**
* **lokalne skrypty walidacyjne**
* **statyczne generowanie stron**
* **komponentową strukturę UI**

Projekt działa lokalnie po instalacji zależności i uruchomieniu serwera developerskiego.

Podstawowe komendy:

```bash
npm install
npm run validate
npm run build
npm run dev
```

---

## 4. Najważniejsze funkcje aplikacji

Aplikacja zawiera między innymi:

1. **Stronę główną**

   * kafelki prowadzące do głównych modułów,
   * skróty do archiwum, startu i roadmapy,
   * status systemu.

2. **Stronę Start**

   * onboarding dla nowej osoby,
   * krótkie wyjaśnienie, czym jest projekt,
   * rekomendowaną ścieżkę wejścia.

3. **Archiwum Sezonu 1**

   * odcinki zapisane w formie segmentowego archiwum HUD,
   * widok szczegółowy odcinków,
   * uporządkowana struktura narracyjna.

4. **Rejestr postaci**

   * lista postaci świata Kontinuum,
   * szczegółowe wpisy,
   * powiązania fabularne.

5. **Rejestr lokacji**

   * miejsca świata,
   * opisy funkcji i znaczenia,
   * powiązania z wydarzeniami.

6. **Mapa i trasy**

   * atlas lokacji,
   * ścieżki fabularne,
   * orientacja w strukturze świata.

7. **Graf relacji**

   * wizualizacja powiązań między elementami świata,
   * pomoc w eksploracji kanonu.

8. **Wyszukiwarka**

   * globalne przeszukiwanie danych projektu.

9. **Panel kanonu**

   * zasady świata,
   * warstwy wiedzy,
   * ochrona spójności narracyjnej.

10. **Panel notatek operatora**

    * lokalne notatki,
    * praca z kontekstem projektu.

11. **Eksport pakietu operatorskiego**

    * eksport danych do dalszej analizy lub archiwizacji.

12. **Roadmapa**

    * lista wykonanych zadań,
    * plan rozwoju,
    * zasady bezpieczeństwa projektu.

---

## 5. Proces pracy

Projekt był prowadzony iteracyjnie.

Kolejne etapy obejmowały:

1. Zbudowanie podstawowej aplikacji.
2. Dodawanie modułów świata: odcinki, postacie, lokacje, kanon.
3. Rozbudowę funkcji użytkowych: wyszukiwarka, mapa, graf, notatki, eksport.
4. Walidację projektu.
5. Poprawki błędów technicznych.
6. Zamknięcie stabilnej wersji showcase.
7. Dodanie warstwy onboardingowej dla nowej osoby.
8. Przygotowanie projektu jako materiału portfolio.

Praca była prowadzona w trybie małych, sprawdzalnych zmian. Po ważniejszych etapach wykonywane były testy:

```bash
npm run validate
npm run build
```

---

## 6. Co pokazuje ten projekt

Projekt pokazuje umiejętności w kilku obszarach.

### Organizacja informacji

Aplikacja porządkuje rozbudowany świat narracyjny w logiczne kategorie: odcinki, postacie, lokacje, kanon, raporty, grafy i ścieżki.

### Myślenie produktowe

Projekt ma nie tylko funkcje, ale także ścieżkę wejścia dla nowego użytkownika, roadmapę, status wersji i strukturę prezentacyjną.

### UX/UI

Interfejs został zaprojektowany tak, aby użytkownik mógł poruszać się po złożonej zawartości bez znajomości całego kontekstu świata.

### Praca iteracyjna

Projekt rozwijał się etapami, z zachowaniem savepointów, testów i paczek końcowych.

### Dokumentowanie projektu

Aplikacja posiada dokumentację, changelog, showcase, roadmapę oraz opis portfolio.

### Content design

Projekt łączy warstwę techniczną z narracyjną, zachowując spójny ton, strukturę i zasady świata.

### Samodzielne doprowadzenie projektu do końca

Najważniejszym rezultatem jest nie pojedyncza funkcja, ale cały proces: od pomysłu do działającej, spakowanej aplikacji.

---

## 7. Moja rola

W projekcie pełniłam rolę osoby odpowiedzialnej za:

* koncepcję świata i kierunek projektu,
* decyzje produktowe,
* strukturę informacji,
* testowanie działania aplikacji,
* prowadzenie kolejnych iteracji,
* kontrolę spójności treści,
* zatwierdzanie zmian,
* budowanie wersji końcowych,
* przygotowanie projektu do pokazania jako portfolio.

Projekt był prowadzony z użyciem asysty AI jako narzędzia wspierającego generowanie kodu, audyt, redakcję i organizację pracy. Moja rola polegała na kierowaniu projektem, podejmowaniu decyzji, testowaniu, walidowaniu efektów i utrzymywaniu spójności całości.

---

## 8. Status projektu

Aktualny status:

```text
Project: Kontinuum HUD App
Version: v1.1-dev-final
Baseline: v1.0.0-rc.5-clean-showcase-final
Status: packaged / portfolio-ready candidate
Validate: passed
Build: passed
Dev server: passed
```

Wersja v1.1 dodała:

1. doprecyzowany tryb czytania jako zapis segmentowy HUD,
2. stronę `/start`,
3. link Start w menu,
4. wejście Start na stronie głównej,
5. stronę `/roadmap`,
6. link Roadmap w menu,
7. poprawione menu na mniejszych ekranach,
8. kafelek Roadmapa v1.1 na stronie głównej.

---

## 9. Jak uruchomić projekt lokalnie

Po rozpakowaniu projektu należy zainstalować zależności:

```bash
npm install
```

Następnie można wykonać walidację:

```bash
npm run validate
```

Zbudować projekt:

```bash
npm run build
```

I uruchomić lokalnie:

```bash
npm run dev
```

Domyślny adres lokalny:

```text
http://localhost:3000
```

Najważniejsze ścieżki:

```text
/start
/roadmap
/archive
/characters
/locations
/map
/graph
/search
/export
```

---

## 10. Wartość portfolio

Ten projekt może być przedstawiony jako przykład:

* samodzielnego prowadzenia złożonego projektu,
* pracy z aplikacją webową,
* organizacji danych,
* projektowania struktury informacji,
* tworzenia interfejsu użytkownika,
* pracy iteracyjnej,
* dokumentowania procesu,
* doprowadzania projektu do stabilnej paczki końcowej.

Nie jest to wyłącznie projekt narracyjny. To prototyp systemu wiedzy i interaktywnej dokumentacji, który pokazuje sposób myślenia o produkcie, strukturze, użytkowniku i rozwoju projektu.

---

## 11. Krótki opis do CV lub portfolio

**Kontinuum HUD App** — interaktywna aplikacja webowa w Next.js i TypeScript, służąca jako panel wiedzy dla rozbudowanego świata narracyjnego. Projekt zawiera archiwum odcinków, rejestr postaci i lokacji, mapę, graf relacji, wyszukiwarkę, panel kanonu, notatki operatora, eksport danych, onboarding oraz roadmapę rozwoju. Projekt został doprowadzony do działającej, przetestowanej i spakowanej wersji portfolio.

---

## 12. Krótki opis rozmowny

To aplikacja, którą stworzyłam jako interaktywny panel wiedzy dla własnego świata narracyjnego. Zamiast trzymać informacje w luźnych notatkach, uporządkowałam je w działającym interfejsie webowym: z archiwum odcinków, postaciami, lokacjami, mapą, grafem relacji, wyszukiwarką i roadmapą. Projekt pokazuje moje podejście do organizacji informacji, myślenia produktowego, testowania zmian i doprowadzania złożonego pomysłu do działającej wersji.
