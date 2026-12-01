# Likhachov / Pathway

Portfolio of Serhii Likhachov: AI & automation, n8n, API integrations, client work.

Live: https://serhii-likhachov-portfolio.netlify.app

## Structure

```
index.html                 sheet 01: index (hero, selected work, register, method, field, log, contact)
work/<project>.html        one sheet per project (case study)
assets/css/sheet.css       design system: paper, graphite ink, one amber highlighter
assets/js/sheet.js         diagram draw-in + active section in navigation
assets/fonts/              IBM Plex Sans + Mono, self-hosted (SIL OFL 1.1)
assets/img/<project>/      figures and screenshots (test data only)
Journalist.html, Ritual.html, Astra.html, style.css, imgs/   rev 1 case notes (to be redrawn)
```

Rev 1 (junior frontend portfolio, June 2026) is commit `d8bfe23` in the history.

## Adding a project

1. Copy `work/ksef-cost-radar.html` to `work/<slug>.html` and replace the content.
2. Add a row to the register in `index.html` (`§ 02`), next number in sequence.
3. Put images in `assets/img/<slug>/`.

Plain HTML, CSS and JavaScript. No build step.
