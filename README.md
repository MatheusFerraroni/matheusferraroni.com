# Matheus Ferraroni Sanches

My portfolio brings together research in natural language processing, software projects, teaching and professional experience. Both language versions include links to publications, academic work and selected projects.

[Visit in English](https://matheusferraroni.com/en/) · [Visitar em português](https://matheusferraroni.com/)

## How the site works

A [shared content file](content/site-content.mjs) holds the Portuguese and English versions of each entry. A [Node.js generator](scripts/build-site.mjs) checks for missing translations and duplicate identifiers, then renders static HTML from a [common template](templates/site-template.mjs). Both versions have their own URLs and can be read without waiting for a client-side translation request.

GitHub Pages serves the generated files from the root of the main branch. [CNAME](CNAME) binds the custom domain. The site serves its own styles, images and p5.js library. The [background sketch](assets/js/sketch.js) and [interface code](assets/js/site.js) run in the browser.

## Make a change

For a biography, publication or project update, edit both translations in the content file. For markup or metadata changes, edit the template. The build also generates the MaGa Chess information and privacy pages, `robots.txt` and `sitemap.xml`. Direct changes to generated files will be overwritten.

Use Node.js `^22.22.0` or `>=24.8.0` with npm. Run these commands from the repository root.

```sh
npm ci
npm run build
npm run check
python3 -m http.server 8000 --bind 127.0.0.1
```

Preview [Portuguese](http://localhost:8000/) and [English](http://localhost:8000/en/) over HTTP so paths resolve as they do on GitHub Pages. Include updated generated files when publishing a change.

| Task | Command |
| --- | --- |
| Regenerate HTML and search metadata | `npm run build:pages` |
| Compile [Tailwind source](assets/css/tailwind.css) into [styles.css](assets/css/styles.css) | `npm run build:css` |
| Recompile CSS while editing | `npm run watch:css` |
| Detect stale generated output without replacing it | `npm run build:check` and `npm run build:css:check` |
| Run the [regression tests](tests/seo.test.mjs) | `npm test` |

## Search, previews and privacy

Each portfolio page has its own canonical URL, reciprocal language links, localized sharing metadata and structured data for the site, profile and person. The [image directory](assets/image/) contains editable SVG sources and 1200 × 630 PNG previews for both languages.

After a structural change, check both live pages, [robots.txt](https://matheusferraroni.com/robots.txt) and the [sitemap](https://matheusferraroni.com/sitemap.xml). Validate the structured data. For indexing changes, use the DNS-verified domain in Google Search Console to submit the sitemap and inspect both language URLs.

The site loads Google Analytics 4 only after opt-in. Acceptance persists in the browser. Declining closes the notice for the current page. Visitors can withdraw consent from the privacy dialog in the footer. Interaction events use predefined identifiers and omit free text, email addresses and query parameters. Advertising consent stays denied, Google Signals and ad personalization are disabled, and the site sets no User-ID.

Two settings require a separate check in the GA4 property before publication. Keep enhanced measurement disabled and set user and event data retention to 14 months.
