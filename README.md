# Mariana R. Neves — Personal Academic Website

Source for [marianarneves.github.io](https://marianarneves.github.io/), a lightweight static personal website hosted on GitHub Pages with no build step required.

## Structure

- `data/content.js` — **All site content** (bio, affiliations, links, publications, theses, projects, teaching, and CV). Edit this single file to update the site.
- `index.html` — Page structure and SEO metadata.
- `assets/css/styles.css` — Warm editorial academic design system and print-friendly CV styles.
- `assets/js/app.js` — Client-side rendering, publication topic filtering/search, and citation copy.
- `about/`, `cv/`, `publications/`, `teaching/` — Redirect stubs preserving legacy AcademicPages URLs.

## How to Update

### Edit bio, papers, projects, teaching, or CV
Open `data/content.js` (directly on GitHub or locally), edit the relevant entry, and commit. GitHub Pages publishes automatically within a minute.

### Add or update your headshot photo
1. Add your image to `assets/img/` (for example, `assets/img/profile.jpg`).
2. In `data/content.js`, set `profile.photo` to `"assets/img/profile.jpg"`.

It renders as a compact (`132×132px`) portrait beside your name in the top hero section.

### Update your downloadable CV PDF
Replace `assets/files/CV_marianaraniere_extended.pdf` (or update `profile.cvPdf` in `data/content.js`).

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
