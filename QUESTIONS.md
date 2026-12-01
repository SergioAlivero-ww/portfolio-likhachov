# QUESTIONS.md — pytania do content.md (v2-astro)

**Status: zamknięte 01.12.2026.** Odpowiedzi Serhiiego:
1–4 ok · 5 tak, obrazek OG zrobiony (public/og.png) · 6 Radar usunięty z rejestru, rejestr od 002 ·
7 zmienione na „my business partner” · 8 arkusze 01–05: strona główna, Radar, Journalist, Astra, Ritual ·
9 zostają oba · 10 ok · 11 dodana etykieta „EXPERIENCE” · 12 ok · 13 ok.
Decyzje 5, 6, 7, 8 i 11 są też wpisane do content.md.

Tam, gdzie content.md nie podawał gotowego tekstu, zrobiłem najprostsze rozwiązanie
z istniejących słów i zapisałem pytanie. Nic z tego nie zmienia liczb ani faktów.

## Tekst, którego nie było w content.md

1. **Podpisy rysunków (FIG.).** content.md podaje po angielsku tylko „What AI sees”. Reszta jest wzięta z nazw sekcji albo przetłumaczona:
   - strona główna, karta Radaru: `FIG. 1 — Weekly report` (z nagłówka karty „WEEKLY REPORT”),
   - case study: `FIG. 1 — Architecture`, `FIG. 3 — 05:00 → 08:00`,
   - Journalist: `FIG. 1 — How it works`, Astra: `FIG. 1 — stored → derived → rendered`, Ritual: `FIG. 1 — Reset logic` (z „logika resetu”).
   Zostawić czy podasz własne?
2. **Karta Radaru w case study nie ma numeru FIG.** Gdyby go miała, architektura nie byłaby FIG. 1, tak jak w content.md. Tak może zostać?
3. **Napisy w rysunkach**, ułożone ze słów z content.md:
   - FIG. 1: „new items only” (z „tylko dla nowych pozycji”), „79 nodes / 21 nodes / 4 nodes”, „Team”,
   - FIG. 3: „no click by 8:00 → goes out automatically, we get a notice” (słowa z D-03).
   Ok?
4. **Meta title i description podstron** (content.md podaje je tylko dla strony głównej): title to `{Projekt} — Serhii Likhachov`, description to lead (Radar) albo Summary (projekty JS). Ok?
5. **Obrazek Open Graph** (podgląd linku na LinkedIn itp.) nie jest określony, więc go nie ma. Zrobić?

## Decyzje, które warto potwierdzić

6. **Radar (001) w rejestrze „Earlier builds”.** Tak każe brief, ale intro sekcji mówi o „three apps … and a first product”. Jako opis wiersza wziąłem lead z case study, a jako stack linię z § 01. Zostawić Radara w rejestrze?
7. **§ 02, krok 02:** „reviewed by **my partner**”. CLAUDE.md każe pisać „my business partner”. Zostawiłem słowo w słowo, bo content.md ma pierwszeństwo. Zmienić?
8. **Tabliczka w stopce (SHEET):** content.md podaje tylko „01 / 02” dla strony głównej. Na wszystkich podstronach dałem „02 / 02”. Jak numerować podstrony projektów JS?
9. **Liczby w § 01:** „about an hour a day” (czyli ok. 5–7 h tygodniowo) i obok „saves 2–5 hours a week”. Uważny rekruter może to zestawić. Zostawić oba?
10. **Nawigacja na telefonie** pokazuje same numery 01–05 (pełne nazwy są dla czytników ekranu), bo 5 nazw nie mieści się na 375 px. Ok?
11. **§ 04 Background:** lewa kolumna ma etykietę „Build” (z content.md), prawa (oś czasu) nie ma etykiety, bo content.md jej nie podaje. Dodać?
12. **Oś czasu:** data stoi w osobnej kolumnie (mono), np. „Sep 2026 – now” | „Co-Founder & CTO · AmberLabs”. Słowa są te same, zmienił się tylko układ. Ok?
13. **Teksty niewidoczne dla oka** (tylko dla czytników ekranu): opisy rysunków (title/desc, ułożone z treści content.md) i słowo „Copyright” przy „© 2026” w tabliczce. Ok?

## Do wiadomości

- Link do LinkedIn zwraca automatycznym testom kod 999 (LinkedIn blokuje boty). Adres jest ten sam co w v1. Sprawdź go raz ręcznie.
- Niecommitowane zmiany z `main` (sekcja Radaru v1, CLAUDE.md, content.md) są zapisane w pierwszym commicie gałęzi v2-astro (`6e892fa`).
- Źródłowy PDF z 6 wersjami CV (`cv/CV Serhii Likhachov.pdf`) i oryginalne screenshoty Radaru (`_local/`) zostały na dysku i są w `.gitignore`.
