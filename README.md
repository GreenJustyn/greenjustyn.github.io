# Justyn Green: Technical Cloud Insights & Knowledge Hub

> A zero-build static web platform hosted on GitHub Pages (`justyn.space`) for publishing Cloud, AI Infrastructure, Agentic AI, and Strategy white papers alongside interactive YouTube walkthroughs.

---

## Architecture & Content Workflow

- **Homepage (`index.html`)**: Dynamically loads and filters the technical library from `articles.json` via `assets/js/main.js`, with an embedded YouTube walkthrough catalog.
- **Articles (`articles/*.html`)**: Pure semantic HTML pages sharing `assets/css/style.css` and `assets/css/article.css`.
- **Media (`assets/images/*.webp`)**: Optimized WebP visuals with lazy-loaded library cards.
- **SEO & Routing**: Includes `robots.txt`, `sitemap.xml`, `404.html`, `favicon.svg`, and Open Graph / Twitter Card metadata.
- **CI Validation (`.github/workflows/site-check.yml`)**: Automatically verifies `articles.json` schema, internal links, image references, orphan articles, and HTML hygiene on pushes and pull requests.

## Adding a New Article

1. Add the article HTML file under `articles/<slug>.html`, linking `../assets/css/style.css` and `../assets/css/article.css`.
2. Save optimized WebP artwork under `assets/images/`.
3. Register the article metadata (with `tags` as a JSON array of strings) in `articles.json` and add its URL to `sitemap.xml`.
4. Commit and push — GitHub Actions validates links and metadata automatically.
