# Serhii Likhachov · Portfolio

Personal portfolio: AI automations, n8n and API integrations.
Live: https://serhii-likhachov-portfolio.netlify.app

Plain HTML and CSS: no frameworks, no build step, no JavaScript.
Deployed by Netlify from the `main` branch.

## Structure

```
index.html              home page
style.css               all styles (mobile first)
projects/               case study pages
  _template.html        copy this to start a new case study
imgs/<project>/         screenshots, one folder per project
cv/                     CV files to download
_redirects              Netlify: old page addresses -> new ones
```

## Adding a project

1. In `index.html`, copy one `<article class="project">` block in the Projects section and change the text and links.
2. For a case study, copy `projects/_template.html`, fill it in and put screenshots in `imgs/<project>/`.
3. A new main project replaces the Featured section; the old one moves to the list.
