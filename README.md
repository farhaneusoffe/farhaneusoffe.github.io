# Farhan Yusoff, portfolio

Live at https://farhaneusoffe.github.io/

Built with React and Vite. Every page is rendered to finished HTML at build time, then React takes over in the browser for the interactive parts.

## Where things are

- `src/site.js`: the list of pages, with each page's title and description
- `src/pages/`: one component per page
- `src/components/`: shared pieces (layout, case study cards, phone screens)
  - `tiles/`: the illustrated tiles on the homepage cards
  - `art/`: the large illustrations at the top of each case study
  - `interactive/`: the cursor, gallery, reel player and animated Momoji
- `public/`: files served as they are: `css/site.css`, images, video, the CV
- `scripts/prerender.mjs`: writes the HTML file for each page

## Work on it

```bash
npm install
npm start
```

That builds the site and serves it at http://localhost:4173.

## Publish

Push to `main`. GitHub Actions builds the site and publishes it, which takes about a minute.
