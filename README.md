# silashayri.com

Personal website of Silas Hayri — a single static page with a bento-grid layout, built with plain HTML, CSS and a little vanilla JavaScript (no build step).

## Structure

- `index.html` – home page
- `privacy-policy.html` – privacy policy
- `style.css` – shared styles (automatic light/dark theme)
- `script.js` – tile hover spotlight and live public repos from the GitHub API
- `avatar.png` – profile photo

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

Deployed with GitHub Pages (custom domain in `CNAME`).
