# content.md — treść portfolio (zatwierdzona 01.12.2026)

To jest JEDYNE źródło treści strony. Teksty po angielsku wstawiaj słowo w słowo.
Nie dopisuj, nie skracaj i nie „ulepszaj” tekstów bez zgody Serhiiego.
Opisy grafik i uwagi (po polsku) są instrukcją dla budowy, nie treścią strony.

---

# STRONA GŁÓWNA

## <head>
- Title: `Serhii Likhachov — AI & Automation · n8n · API integrations`
- Description: `I build AI automations and API integrations that run in production. Case study: KSeF Cost Radar, an n8n system live with a client.`
- Obrazek OG (public/og.png, 1200×630, w stylu strony): imię, nagłówek „I build automations that run in production.”, mała etykieta `Case study: KSeF Cost Radar`.

## Nawigacja
Logo/nazwa (lewy górny róg, zwykły font, pogrubione): `Serhii Likhachov`
Linki: `01 Work` · `02 Method` · `03 Projects` · `04 Background` · `05 Contact`

---

## § 00 — HERO

Etykieta (mono): `§ 00 — SERHII LIKHACHOV · GDAŃSK, PL`

Nagłówek:
**I build automations that run in production.**
(bursztynowy zakreślacz na „in production”)

Zdanie pod nagłówkiem:
AI automations and API integrations that real people use every week. I start with the people, not the code. Years in sales and at a hotel front desk taught me how.

Linia roli (mono):
`AI & AUTOMATION · N8N · API INTEGRATIONS · CO-FOUNDER & CTO @ AMBERLABS · GDAŃSK`

Przyciski (2 główne):
- `See my work ↓` (przewija do § 01)
- `Download CV ↓` (CV AI & Automation EN)

Małe linki pod przyciskami: `LinkedIn` · `GitHub` · `Email`

Hero nie ma paska liczb (liczby są w § 01).

---

## § 01 — SELECTED WORK: KSeF Cost Radar

Etykieta: `§ 01 — SELECTED WORK` · po prawej: `AMBERLABS · 2026 · LIVE`

Tytuł: **KSeF Cost Radar**

Podtytuł (większy niż zwykły tekst):
A tool that turns a company's purchase invoices into one clear cost report every Monday.

Tekst:
I ran the customer interview, designed the system and built it end to end.

The owner of a small hospitality business tracked costs by hand in a notebook, about an hour a day. Overspending showed up only after the month had ended.

Now one report arrives every Monday at 8:00: what was spent, how it compares with a typical week, and what stands out and why. It's built automatically from KSeF, Poland's e-invoicing system.

The notebook is gone. The owner saves 2–5 hours a week.

Pasek liczb (3), pod tekstem:
| Liczba | Podpis |
|---|---|
| 79 | automation steps (n8n nodes) |
| 2–5 h | saved for the owner every week |
| < 3 months | from first interview to live |

Stack (mała linia, mono, ciemnoszary): `n8n · KSeF API v2 · OpenAI · Google Sheets · Gmail · Telegram`

Przyciski (jak w hero):
- `Read the case study →` (główny, do podstrony Radaru)
- `Repository ↗` (drugi, https://github.com/SergioAlivero-ww/ksef-cost-radar)

### GRAFIKA: karta raportu jako rysunek techniczny produktu
Karta zbudowana w kodzie (komponent), NIE screenshot. Styl portfolio: ostre rogi, grafit, bursztyn na ostatnim słupku i na kółkach z numerami. Na karcie 3 małe bursztynowe kółka z numerami 1, 2, 3, bezpośrednio na elementach karty (linia typowego tygodnia, alert, nagłówek). POD kartą legenda z tymi samymi numerami. Bez dymka po najechaniu (opis dla czytników ekranu w aria-label).

Zawartość karty:
```
KSEF COST RADAR · WEEKLY REPORT
Week 12–18 Oct

This week      Typical week     Difference
20 558 zł      15 697 zł        +31%

Last 7 weeks (k zł)                    - - - typical 15.7
31.08: 20.7 · 07.09: 15.0 · 14.09: 16.2 · 21.09: 15.2 · 28.09: 20.6 · 05.10: 15.1 · 12.10: 20.6 (bursztyn)

▌Food: 13 137 zł, 23% more than usual
  Butter extra 82%      +743 zł  (new item)
  Tiger prawns          +714 zł  (new item)

TEST DATA · TRANSLATED FROM POLISH · SIMPLIFIED
```
Legenda pod kartą (numer = kółko na karcie):
1. kółko na przerywanej linii: `typical week = median of the last 4 weeks`
2. kółko przy alercie: `alerts explain why: item, supplier, amount`
3. kółko przy nagłówku: `arrives Monday 08:00 · email + Telegram`

Animacja: słupki rosną raz, gdy sekcja wjedzie na ekran. Przy `prefers-reduced-motion` od razu pełna wysokość.

---

## § 02 — HOW I WORK

Etykieta: `§ 02 — HOW I WORK`

Tytuł: **Technology is the last step, not the first.**

| Nr | Krok | Opis | Dowód (mono, szary) |
|---|---|---|---|
| 01 | Listen | I start with how the business works today and where it loses time. | → Radar: a customer interview (The Mom Test) before any code. |
| 02 | Write it down | Every decision goes into a written spec before I build. | → Radar: five versions of the technical report, reviewed by my business partner. |
| 03 | Build | Plain code for anything that counts money. AI only where it helps. | → Radar: AI only picks categories for new items. It never sees amounts. |
| 04 | Test the ugly cases | Edge cases first, not the happy path. | → Radar: corrections, EUR invoices, empty weeks, outages, double runs. |
| 05 | Launch and stay | Results go where the client already is, checked by a human first. | → Radar: approval at 5:00, report at 8:00, fixes from client feedback. |

Wygląd: desktop 5 kolumn połączonych cienką linią procesu z numerowanymi punktami; mobile pionowo.

---

## § 03 — PROJECTS

Etykieta: `§ 03 — PROJECTS`

Tytuł: **All projects**

Intro:
Radar is my first live product. Before it, I learned to build with three apps in plain JavaScript and a first product with my business partner. No frameworks, so I had to understand state, rendering and data myself.

Rejestr (tabela; numery i stack w mono, „Hard part” szary; bez kart i obrazków):

**001 · KSeF Cost Radar** · `n8n · KSeF API · OpenAI · 2026`
Featured above.
Links: `↑ See above` (do § 01)

**002 · Journalist** · `JS · Firebase · 2025–26`
Journaling app with Google login, Firestore, search and public share links. The first app I built that I use every day.
Hard part: Google login behaving differently on mobile and desktop.
Links: `Live ↗` (https://journalist-e3348.web.app) · `Code ↗` (https://github.com/SergioAlivero-ww/Journalist-app) · `Case study →`

**003 · Astra** · `JS · localStorage · 2026`
Focus timer with daily goals and live progress.
Hard part: timers based on Date.now() instead of counting seconds, so pause, resume and two views always show the same time.
Links: `Live ↗` (https://astra-focus-tracker.netlify.app/) · `Code ↗` (https://github.com/SergioAlivero-ww/astra-focus-tracker) · `Case study →`

**004 · Ritual** · `JS · localStorage · 2026`
Habit tracker that resets itself every day.
Hard part: a daily reset that never loses your habits.
Links: `Live ↗` (https://ritual-by-likhachov.netlify.app) · `Code ↗` (https://github.com/SergioAlivero-ww/ritual-habit-tracker) · `Case study →`

**005 · Lingua** · `Lovable · Supabase · 2024`
Language-learning app, built with my business partner. Archived.
(brak linków)

Numeracja jest ciągła: rejestr zaczyna się od 001 (Radar). Radar jest opisany w § 01, więc w rejestrze ma tylko krótki wiersz z odnośnikiem w górę. Każdy nowy projekt dostaje kolejny numer i dodaje się automatycznie z plików MDX.

---

## § 04 — BACKGROUND

Etykieta: `§ 04 — BACKGROUND`

Tytuł: **Self-taught. Customer-tested.**

Tekst:
I didn't start with a computer science degree. I started in bakeries, on building sites, in door-to-door sales and at a hotel front desk, and taught myself to code after work. So I build for the people who use the tool, not for other engineers.

Kolejność bloków od góry: EXPERIENCE → SKILLS → LANGUAGES.

### EXPERIENCE: jedna oś czasu na całą szerokość
Każdy wpis w tej samej siatce: data (mono, stała szerokość) | rola + firma (pogrubione) | opis. Równe odstępy, cienka linia między wpisami. Na telefonie jedno pod drugim. Na desktopie kolumna z rolą i firmą jest na tyle szeroka, że każda rola mieści się w jednej linii.

**Sep 2026 – now · Co-Founder & CTO · AmberLabs**
Modern tech & AI for SMEs. Architecture, tool choice and build. Client discovery, cold calls to business owners, data privacy rules.

**2025 – now · Receptionist · Hotel Dom Zdrojowy, Gdańsk**
Move 10–15 bookings a month from Booking.com to direct. Payments, invoices and end-of-day close in HART PMS and Profitroom.

**2025 · 4 mo · Sales Representative · 4eco, Gdańsk**
PV systems and heat pumps (PLN 35–70k) door to door. Co-closed 2 deals. Subsidy paperwork, deals tracked in a CRM.

**2023 – 24 · E-commerce · own stores**
3 online stores for the US market: Chinese suppliers, ads.

**2020 – 24 · Earlier**
Head baker (Kajzer), construction and renovation (DEL), bartender (Pijalnia Wódki i Piwa).

### SKILLS: 5 równych kolumn (na telefonie 2)
Etykieta u góry, pod nią pozycje jako lista, jedna pod drugą.

| AUTOMATION | AI | CODE | DATA | SYSTEMS |
|---|---|---|---|---|
| n8n (Code nodes, error workflows) | OpenAI API | JavaScript (ES6+, async/await) | Google Sheets | KSeF |
| webhooks | Claude | HTML | Firebase | HART PMS |
| REST APIs | Claude Code | CSS | Supabase | Profitroom |
| KSeF API v2 | Cursor | Tailwind | JSON | Booking.com |
| | Lovable | Git | XML | |

### LANGUAGES: 4 równe kafelki
Język dużym tekstem, poziom pod spodem małą etykietą (mono).

| Język | Poziom |
|---|---|
| Polish | Fluent |
| Russian | Native |
| English | B2 |
| Ukrainian | Understanding |

---

## § 05 — CONTACT

Etykieta: `§ 05 — CONTACT`

Tytuł: **Let's talk.**

Tekst:
About a role, a project, or a process that eats your team's time.
Gdańsk, Poland · remote or hybrid in Tricity

Email (duży): `serhii.likhachov.dev@gmail.com` + przycisk `Copy` (po kliknięciu krótko „Copied”)

Linki: `LinkedIn ↗` (https://www.linkedin.com/in/serhiilikhachov/) · `GitHub ↗` (https://github.com/SergioAlivero-ww)

`DOWNLOAD CV`
- `AI & Automation · EN ↓`
- `Customer Success · EN ↓`
- mały tekst: `Polish versions: AI & Automation · Customer Success`

Pliki CV (do folderu public/cv/):
- Serhii_Likhachov_CV_AI_Automation_EN.pdf
- Serhii_Likhachov_CV_Customer_Success_EN.pdf
- Serhii_Likhachov_CV_AI_Automation.pdf (PL)
- Serhii_Likhachov_CV_Customer_Success.pdf (PL)

Telefonu NIE ma na stronie.

## STOPKA (na wszystkich stronach)
Cienka linia, pod nią jedna linijka (mono):
- po lewej: `Serhii Likhachov · Gdańsk · © 2026`
- po prawej linki: `LinkedIn` · `GitHub` · `Email`

Na telefonie linki pod imieniem.

---

# PODSTRONA: KSeF Cost Radar (case study)

Nagłówek:
`← Back`
`PROJECT 001 · AMBERLABS · 2026 · LIVE`
**KSeF Cost Radar**
A weekly cost report for a small business, built automatically from purchase invoices in KSeF, Poland's national e-invoicing system.

Pasek liczb: `79` nodes in the main workflow · `20` JavaScript Code nodes · `3` workflows · `16.11.2026` first live report

## 00 · Summary (tabela)
| | |
|---|---|
| CLIENT | Owner of a small hospitality business |
| MY ROLE | Technical co-founder: discovery, system design, build, launch and support. My business partner reviewed every technical decision. |
| TIMELINE | Customer interview in September 2026, about five weeks of building in October and November, first live report on 16 November 2026. |
| STACK | n8n Cloud, KSeF API v2, OpenAI API, Google Sheets, Gmail, Telegram Bot API, one static web page |
| STATUS | Live. Runs every Monday. |

## 01 · Problem
**The data was there. Nobody had time to read it.**

The owner tracked costs by hand in a notebook, about an hour a day. Overspending only showed up after the month had ended.

Since 2026 most purchase invoices in Poland go through KSeF, with every line item in structured XML. The information already existed, line by line. The problem was time and attention.

## 02 · Discovery
**Start with the person, not the tool.**

Before any technology, I ran a customer interview using The Mom Test: questions about what the owner does today and what it costs them, not "would you like an app that…".

Wyróżniony cytat: **The owner doesn't need a dashboard. They need one clear message, once a week, where they already are.**

That became four rules before the first node was built:
- **No new app, no login, no spreadsheets.** Email, a short phone message and one web page.
- **Explain, don't just show.** Every alert says which item, which supplier and how much more.
- **Client data stays private.** AI sees as little as possible.
- **Never send something wrong.** A human checks every report, without making the client wait.

## 03 · What it does
**Every Monday, from 5:00 to 8:00.**

| Czas | Krok | Opis |
|---|---|---|
| 05:00 | Download | Logs in to the KSeF API and downloads last week's purchase invoices. |
| | Parse | Turns every FA(3) XML invoice into line items. Corrections, foreign currencies and gross prices all become net amounts in PLN. |
| | Classify | Food, cleaning, laundry, fixed costs, other. Known items come from memory. Only new items go to AI. |
| | Compute | Plain code: totals per category, a typical week and alerts with reasons. |
| 08:00 | Send | After approval: an email, a short Telegram message and a web page with the full report. |

Formuła (mono, w ramce): `alert ⇐ cost_week vs median(last 4 weeks)`

On the web page the owner can mark any invoice as "don't count", for example a private purchase. Totals and alerts recalculate instantly, also for past weeks.

GRAFIKA: ta sama karta raportu co na stronie głównej (ten sam komponent). Maksymalnie ok. 560 px szerokości, wyrównana do lewej, legenda 1–3 pod kartą.

## 04 · Architecture
**Three workflows, one system.**

FIG. 1 — pełny rysunek architektury (w stylu strony, czytelny, na mobile w pionie albo z przewijaniem w poziomie):
KSeF API v2 → Radar workflow (79) → gałąź: OpenAI tylko dla nowych pozycji (item names only) → Google Sheets (items, memory, weeks, exclusions) → Gmail + Telegram → Owner, Mon 08:00.
Obok: Web page (static HTML) ↔ Page API (21) ↔ Google Sheets.
Linią przerywaną: Error workflow (4) → team.

| WORKFLOW | NODES | WHAT IT DOES |
|---|---|---|
| Radar | 79 | KSeF, parsing, categories, weekly calculation, approval, sending, saving |
| Page API | 21 | One webhook for the web page: 8 weeks of data, exclude or restore an invoice |
| Alerts | 4 | Any failed node sends the step, error and time to the team |

## 05 · Engineering decisions
- **D-01 · AI does one job only.** It picks a category for new line items. It never calculates, never writes report text and never sees amounts. Answers are checked against a closed list, and anything outside it becomes "other". If AI fails three times, the report still goes out on time.
- **D-02 · Privacy by design.** The KSeF token is read-only and the client can revoke it at any time. The Telegram message shows totals only.
  FIG. 2 — „What AI sees”: na wierzchu `{"id": 1, "nazwa": "Jaja L 30 szt."}`, obok przekreślone: ~~tax ID~~ ~~supplier~~ ~~amount~~.
- **D-03 · A human checks every report, without becoming a bottleneck.** At 5:00 the report reaches us with two buttons, "send at 8:00" or "hold". No click by 8:00 means it goes out automatically, and we get a notice.
  FIG. 3 — oś czasu 05:00 → 08:00: run → report to team (send / hold) → 08:00 send; brak kliknięcia → wysyłka automatyczna + powiadomienie.
- **D-04 · Safe to run twice.** Invoices are de-duplicated by KSeF number. A week that was already sent never goes out again. The week is saved only after sending, so an interrupted run leaves no half-written data.
- **D-05 · Same numbers everywhere.** The email and the web page use the same calculation. Without exclusions they match to the grosz, checked on five test weeks.
- **D-06 · Fails loudly.** KSeF down, AI failing, Telegram not delivering, empty weeks: each case has its own handling and its own message to the team.
- **D-07 · Respects API limits.** KSeF allows 16 downloads a minute and 64 an hour, so downloads run every 5 seconds with retries. A backfill mode loads past weeks for a new client without sending anything.

## 06 · Testing (lista z odhaczonymi punktami)
Correction invoices · EUR invoice · gross-price invoices · empty week · KSeF outage · AI outage and invalid answers · double run · no click on approval · "hold" · Telegram failure · web page on Safari, Chrome, Android and iPhone · email vs page totals on five test weeks

## 07 · Delivery and result
- **Written spec first:** five versions of the technical report, reviewed by my business partner.
- **Built next to a full-time job:** about five weeks, around two hours a day.
- **Fitted to the owner's routine:** a weekly report on the phone, ready to forward.
- **Support after launch:** fixes and changes based on feedback.

**The notebook is gone. The owner saves 2–5 hours a week.**

## CTA
KSeF Cost Radar is a commercial AmberLabs product, so the code is private. I'm happy to walk you through the live system.
`Ask for a walkthrough` (mailto: serhii.likhachov.dev@gmail.com, temat „KSeF Cost Radar”) · `Repository ↗`

---

# PODSTRONY: projekty JS (Journalist, Astra, Ritual) — zatwierdzone 02.12.2026

## WSPÓLNY WZÓR (Journalist, Astra, Ritual)
1. Nagłówek: etykieta (mono), tytuł, lead, przyciski Live ↗ i Code ↗
2. Pasek 4 liczb (jak na stronie głównej)
3. 00 · Summary (tabela)
4. 01 · Why I built it
5. 02 · What it does (lista w 2 kolumnach, z małym znacznikiem przed każdą pozycją)
6. 03 · Architecture (rysunki techniczne FIG. + ramki z kodem/modelem danych)
7. 04 · Hard parts (P-01, P-02… : tytuł pogrubiony + opis)
8. 05 · Self-audit (TYLKO Journalist, tabela) albo 05 · Known issue (Astra, Ritual)
9. 06 · What I learned
10. Nawigacja między arkuszami na dole: ← poprzedni · następny →

Ozdoby jak na stronie głównej: SectionMark przy każdej sekcji, narożniki przy rysunkach i ramkach z kodem, podpisy „FIG. n — …” z „NTS” po prawej, identyfikatory P-01 / A-001 w mono.

---

# JOURNALIST (/work/journalist)

Etykieta: `PROJECT 002 · 2025–26 · JS · FIREBASE`
Tytuł: **Journalist**
Lead: A journaling app with Google login, a real database and public share links. My first project built without a tutorial, and the first app I use every day.
Przyciski: `Live ↗` (https://journalist-e3348.web.app) · `Code ↗` (https://github.com/SergioAlivero-ww/Journalist-app)

Pasek liczb:
| ~1,100 | lines of JavaScript |
| 30 | commits |
| Dec ’25 – Mar ’26 | built |
| Daily | in use |

## 00 · Summary
| | |
|---|---|
| WHAT | Journaling and notes app for the phone and the web |
| MY ROLE | Solo: idea, design, code, deployment |
| STACK | Vanilla JavaScript, Firebase Auth (Google), Firestore, Firebase Hosting, service worker |
| STATUS | Live. Used every day instead of the default notes app. |

## 01 · Why I built it
Courses taught me pieces of JavaScript, but not how they fit together. Small topics, small examples, no context. So I decided to build something real, with a real purpose and real problems.

I wanted an app simple enough to finish and useful enough to use every day: notes, plans, shopping lists, learning. No framework on purpose. I wanted to understand the DOM, events, state, rendering and data flow first.

## 02 · What it does
- Google login, popup on desktop and redirect on mobile
- Write, edit and delete entries
- Search and filter by category
- Full detail view
- Public read-only share link
- Draft saved automatically while typing
- Category dropdown built from existing entries
- Light and dark theme
- App shell cached by a service worker

## 03 · Architecture
FIG. 1 — DATA FLOW
`Firestore → loadEntriesFromFirestore() → entries (app state) → refreshListUI() → renderEntries() → UI`
Pod spodem (druga linia, przepływ zapisu): `UI → persistEntry() → Firestore → reload → render`
Wyróżniony podpis na rysunku: `DATABASE → STATE → UI`
Podpisy nad liniami: `READ` (pierwsza linia, odczyt) i `WRITE` (druga linia, zapis)

FIG. 2 — DATA MODEL (ramka z modelem danych, mono):
```
users/{uid}/entries/{entryId}   private entries
publicEntries/{entryId}         shared copy, read-only
```

FIG. 3 — BOOT AND ROUTING
`boot()` → decyzja: URL has `?share=`?
- yes → `loadSharedEntry()` → public read-only view (no login)
- no → `initAuth()` → logged in: `load entries` → list view / not logged in: login view
Objaśnienie obok: `?entry=id` private view · `?share=id` public view · `history.pushState`, no page reloads

## 04 · Hard parts
- **P-01 · Login on phones.** `signInWithPopup` failed on mobile browsers. Fix: a separate mobile flow with `signInWithRedirect` and `getRedirectResult()` on load. My first lesson in environment-specific behavior.
- **P-02 · Shared links.** A link had to open one entry directly, without login and without edit buttons. Fix: `boot()` checks `?share=` before auth, `initAuth()` never overrides the public view, and the entry is copied to `publicEntries`.
- **P-03 · Events on a dynamic UI.** The detail view is rendered with `innerHTML`, and listeners went missing or got duplicated. Fix: one `bindDetailEvents()`, called once after each render.
- **P-04 · Mobile-only bugs.** Scroll jumps while typing, sticky hover states, tap highlight, long words breaking cards. Fix: `overflow-wrap`, `word-break`, touch states and reworked textarea behavior.
- **P-05 · Copying links in Safari.** `navigator.clipboard` isn't always available. Fix: a fallback with `execCommand`, then a prompt.

## 05 · Self-audit
When the app worked, I audited my own code and fixed what would break later.

| ID | PROBLEM | FIX | STATUS |
|---|---|---|---|
| A-001 | openEntry() set ?entry= even in public view | Skip it in public view | Done |
| A-002 | Listeners attached inside the render | One bindDetailEvents() after render | Done |
| A-004 | renderEntries() called in many places, even before login | One source of truth for rendering | Done |
| A-005 | showListView() mixed navigation with data | Views only switch; render runs only when entries change | Done |
| A-006 | Two different save flows | One persistEntry() for both | Done |

## 06 · What I learned
- **Think in systems.** Data, state, rendering and events are separate parts.
- **Change data, then re-render.** One source of truth makes the app predictable.
- **Real debugging.** Bugs without clear reasons, and bugs that only happen on phones.
- **From "make it work" to "make it feel right".** Spacing, interactions, small UX details.
- **What it means to finish.** Features, fixes, clean-up, documentation, deployment.

Nawigacja: `← 001 KSeF Cost Radar` · `003 Astra →`

---

# ASTRA (/work/astra)

Etykieta: `PROJECT 003 · 2026 · JS · LOCALSTORAGE`
Tytuł: **Astra**
Lead: A focus timer: create activities, set daily goals, start, pause and watch live progress.
Przyciski: `Live ↗` (https://astra-focus-tracker.netlify.app/) · `Code ↗` (https://github.com/SergioAlivero-ww/astra-focus-tracker)

Pasek liczb:
| ~420 | lines of JavaScript |
| 11 | commits |
| May – Jun ’26 | built |
| 0 | libraries |

## 00 · Summary
| | |
|---|---|
| WHAT | Minimal time tracker focused on where your time really goes |
| MY ROLE | Solo: planning, design, code, deployment |
| STACK | Vanilla JavaScript, localStorage, HTML, CSS |
| STATUS | Live. Finished as a portfolio project. |

## 01 · Why I built it
After Journalist I wanted a project with more complex state. Each activity in Astra has its own identity, timer, goal, progress and reset logic. The goal was not more features. It was to understand state: what you store, what you calculate and what you show.

## 02 · What it does
- Create and delete activities
- Daily goal per activity
- Start, pause, resume
- Live timer on the card and in the detail view
- Live progress and progress bar
- "Goal achieved" modal, once a day
- Reset with confirmation
- Automatic daily reset
- Saved in localStorage

## 03 · Architecture
FIG. 1 — STATE MODEL (trzy warstwy)
```
STORED     { id, name, goalHours, todaySeconds, isRunning, startedAt,
             lastResetDate, goalAchievedShown }
DERIVED    getDisplaySeconds()   getProgress()
RENDERED   activity cards · detail view · progress bar
```

FIG. 2 — TIMER (dwa przejścia stanu)
```
Start   isRunning = true,  startedAt = Date.now()
Pause   todaySeconds += ⌊(Date.now() − startedAt) / 1000⌋
        isRunning = false, startedAt = null
```
Formuła postępu obok (z kodu): `progress = round( todaySeconds / (goalHours × 3600) × 100 )`

FIG. 3 — STARTUP
`loadFromStorage() → dailyReset() → renderActivities()`

## 04 · Hard parts
- **P-01 · Timestamps instead of `seconds++`.** Counting seconds would have been easier, but browsers slow down timers in background tabs. Astra saves the start moment and calculates elapsed time from timestamps. It took several sessions to understand, and it was worth it.
- **P-02 · Stored vs calculated.** The timer doesn't save every second. It calculates what to display and updates stored time only on pause. Understanding this split was the main goal of the project.
- **P-03 · Two views, one truth.** Cards and the detail view update every second from the same state. Each card carries a `data-id`, so the app updates one element without re-rendering the whole view.
- **P-04 · Buttons from state.** `startBtn.disabled = isRunning` and `pauseBtn.disabled = !isRunning`, so double clicks on Start can't break the timer.

## 05 · Known issue
`lastResetDate` comes from `toISOString()`, which is UTC time. In Poland the daily reset happens at 1:00 at night (2:00 in summer), not at midnight. The fix is to build the date from local time.

## 06 · What I learned
- **Design the state before the UI.** The shape of the data decides how hard the rest will be.
- **Separate stored data from calculated values.**
- **Understand before building.** Some days I wrote almost no code and only mapped the flow. Those days saved the most time.

Nawigacja: `← 002 Journalist` · `004 Ritual →`

---

# RITUAL (/work/ritual)

Etykieta: `PROJECT 004 · 2026 · JS · LOCALSTORAGE`
Tytuł: **Ritual**
Lead: A habit tracker: add daily habits, tick them off and see today's progress. Every new day, habits reset by themselves.
Przyciski: `Live ↗` (https://ritual-by-likhachov.netlify.app) · `Code ↗` (https://github.com/SergioAlivero-ww/ritual-habit-tracker)

Pasek liczb:
| ~160 | lines of JavaScript |
| 1 | file |
| May ’26 | built |
| 0 | libraries |

## 00 · Summary
| | |
|---|---|
| WHAT | Calm, minimal habit tracker |
| MY ROLE | Solo |
| STACK | Vanilla JavaScript, localStorage, HTML, CSS |
| STATUS | Live. A small project to train the fundamentals. |

## 01 · Why I built it
After Journalist I wanted to rebuild the basics in a small, clean project: state, rendering from data, events and localStorage. Intentionally simple, but finished and polished, not another generic to-do app.

## 02 · What it does
- Add and delete habits
- Mark habits as done
- "Completed today: x / y" counter
- Automatic daily reset
- Random quote on each visit
- Saved in localStorage

## 03 · Architecture
FIG. 1 — RENDER FROM DATA
`habits[] → renderHabits() → DOM`
Każda akcja (dodaj, odhacz, usuń) wraca tą samą drogą: `change habits → save → render`

FIG. 2 — DAILY RESET
```
on load → today = getTodayDate()
if (lastResetDate ≠ today) → all habits: done = false → save today
render → "Completed today: x / y"
```

## 04 · Hard parts
- **P-01 · A reset that never deletes.** The daily reset clears only the status, never the habits themselves.
- **P-02 · Missing data.** On the first visit `localStorage` returns `null`, so the app has to start from a safe default.
- **P-03 · One array, one truth.** The whole UI comes from the `habits` array. Change the data, render again.

## 05 · Known issue
`getTodayDate()` uses `toISOString()`, which is UTC time. In Poland habits reset at 1:00 at night (2:00 in summer), not at midnight. The fix is to build the date from local time.

## 06 · What I learned
- **Small projects are the best place to train fundamentals.**
- **Render the UI from the data, never the other way round.**

Nawigacja: `← 003 Astra` · `001 KSeF Cost Radar →`
