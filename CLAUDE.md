# Portfolio – Serhii Likhachov

## Kim jestem
Serhii Likhachov, Gdańsk. Co-Founder & CTO w AmberLabs („Modern tech & AI for SMEs”). Recepcjonista w hotelu Dom Zdrojowy w Gdańsku. Wcześniej sprzedaż door to door (4eco), bar, piekarnia, budowa. Od 2 lat samodzielnie uczę się JS, od kilku miesięcy n8n i AI.

## Cel strony
Portfolio techniczne, które będzie rosło razem z moimi projektami. Ma pokazać, CO zrobiłem, JAK i DLACZEGO.
- Rekruter techniczny: „mocny technicznie, a do tego umie w sprzedaż i ludzi”.
- Rekruter od customer success / onboardingu: „zna się na technice i umie pracować z klientem”.
Technika jest główna, praca z klientem i sprzedaż to mocny dodatek.

## Styl
Arkusz techniczny / zeszyt inżyniera, ale CZYSTY i spokojny dla oka.
- Tło: ciepła biel, gładkie. BEZ siatki, bez ozdobnych linii. Linie tylko tam, gdzie oddzielają treść.
- Kolory: grafit #2A2926 (tekst), ciepła biel (tło), bursztyn #E0A852 jako zakreślacz, najwyżej 1–2 razy na ekran.
- Typografia: tekst bezszeryfowy (IBM Plex Sans), detale techniczne w monospace (IBM Plex Mono): etykiety, numery sekcji (§ 01), liczby, podpisy FIG.
- Ostre rogi, bez cieni, bez gradientów. Animacja tylko wtedy, gdy coś wyjaśnia.
- Projekty pokazujemy GRAFIKAMI zbudowanymi w kodzie, w stylu rysunku technicznego produktu (z objaśnieniami). Nie screenshotami.
- Strona MUSI wyglądać inaczej niż amberlabs-site.pages.dev: zero nagłówków szeryfowych, zero ciemnych sekcji, zero zaokrąglonych kart i przycisków-pigułek.
- Najpierw telefon. Wszystko czytelne na mobile, tekst w grafikach minimum 13 px.

## Technika
- Astro + Tailwind CSS + MDX. Komponenty React tylko tam, gdzie coś się rusza (np. karta Radaru).
- Projekty jako pliki MDX w content collection. Nowy plik = nowy projekt, który sam pojawia się w rejestrze na stronie głównej.
- Fonty IBM Plex hostowane lokalnie.
- Strona po angielsku.
- Hosting: Cloudflare Pages (https://portfolio-likhachov.pages.dev), automatyczny deploy z gałęzi main. netlify.toml zostaje tylko po to, żeby stary adres na Netlify przekierowywał na nowy.
- Kod ma być prosty i czytelny. Muszę go rozumieć i umieć obronić na rozmowie.

## Treść
- Jedynym źródłem tekstów jest content.md. Wstawiaj teksty słowo w słowo.
- content.md ma pierwszeństwo przed CV i README Radaru.
- Nie wymyślaj, nie skracaj i nie „ulepszaj” tekstów. Jeśli czegoś brakuje albo coś nie pasuje, zapytaj mnie.

## Zasady treści
- Prawda ponad wszystko. Nie wymyślaj stanowisk, dat, liczb ani umiejętności. Liczby biorę z CV i z README Radaru: https://github.com/SergioAlivero-ww/ksef-cost-radar
- Nigdy nie piszemy, dla kogo jest Radar Kosztów. Publicznie: „owner of a small hospitality business”.
- Nazwa hotelu, w którym pracuję (Dom Zdrojowy), może być.
- CV do pobrania na stronie.
- AmberLabs opisujemy jako „Modern tech & AI for SMEs”, a nie „budujemy automatyzacje”.
- O wspólniku piszemy zawsze „my business partner”. Nigdy z imienia.

## Jak ze mną pracujesz
- Piszesz do mnie po polsku, krótko i konkretnie.
- Jeden krok naraz. Przed większą zmianą pokaż plan i poczekaj na moje „ok”.
- Po zmianach w kodzie wyjaśnij w 2–3 zdaniach, co zrobiłeś i dlaczego, żebym to rozumiał.
- Nie rób commitów ani pushy bez mojej zgody. Nic nie idzie na main bez mojego „ok”.
