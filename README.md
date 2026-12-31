# Marwa — New Year Greeting Website

A romantic, elegant Bengali New Year greeting page with:
- Your supplied photo as a full-screen background with a dark overlay.
- Animated fireworks made with native Canvas (no animation library).
- Sequentially revealed Bengali message cards.
- Responsive mobile and desktop layout.
- Reduced-motion accessibility support.

## Files
- `index.html` — page content
- `style.css` — styling and responsive layout
- `script.js` — fireworks and reveal animation
- `assets/marwa-background.jpg` — supplied background photo

## Run locally
You can double-click `index.html` to preview it. For a local web server, run from this folder:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy to almost any static hosting
Upload the contents of this folder, keeping the `assets` folder in the same location:
- Netlify: deploy the folder or connect its Git repository.
- Cloudflare Pages: upload/connect the folder; no build command is required.
- GitHub Pages: push the files to a repository and enable Pages.
- cPanel/shared hosting: upload all files into `public_html`.

No Python, database, environment variables, or backend server are required.

## Personalize
Edit the Bengali text directly in `index.html`. Change the signature `ZARIF` near the end to your preferred name. The displayed year is currently 2027; update it in the title, header and footer if needed.
