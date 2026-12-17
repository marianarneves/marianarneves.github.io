# Mariana R. Neves — Personal Academic Website

Source for [marianarneves.github.io](https://marianarneves.github.io/), a lightweight static personal website hosted on GitHub Pages with no build step required.

## Structure

- `data/content.js` — **All site content** (bio, affiliations, links, publications, theses, projects, teaching, and CV). Edit this single file to update the site.
- `index.html` — Page structure and SEO metadata.
- `assets/css/styles.css` — Warm editorial academic design system and print-friendly CV styles.
- `assets/js/app.js` — Client-side rendering, publication topic filtering/search, citation copy, and interactive causal influence diagram.
- `about/`, `cv/`, `publications/`, `teaching/` — Redirect stubs preserving legacy AcademicPages URLs.

## How to Update

### Edit bio, papers, projects, teaching, or CV
Open `data/content.js` (directly on GitHub or locally), edit the relevant entry, and commit. GitHub Pages publishes automatically within a minute.

### Add a headshot photo
1. Add your image to `assets/img/` (for example, `assets/img/profile.jpg`).
2. In `data/content.js`, set `profile.photo` to `"assets/img/profile.jpg"`.

When `profile.photo` is blank, the hero displays an interactive causal decision-modeling influence diagram.

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
