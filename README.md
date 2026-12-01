# Lightoo download site

Static site (no server, no database). It reads the **latest GitHub Release** of each app and shows the
download buttons, version, notes and SHA-256 fingerprint.

## Files
- `config.js`  – list of apps (`repo`, icon, texts) and the donation entry. Edit this to add apps.
- `index.html`, `style.css`, `app.js` – the site.
- `_headers`   – security headers for Cloudflare Pages / Netlify (GitHub Pages ignores it).

## Publish (GitHub Pages, free)
1. Create a repo, e.g. `Lightoo00/lightoo-site`, and upload all files here.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Optional: add your own domain under Pages > Custom domain (HTTPS is automatic).

## Add another app
Copy the block in `config.js`, change `id`, `repo`, `icon`, `name`, `desc`.
Its GitHub Release must contain files such as `.apk`, `.exe`, `.msi`, `.dmg`, `.zip`.

## Search / sharing (SEO)
The site assumes it is published at `https://lightoo00.github.io/lightoo-site/`.
If your address is different (other repo name or your own domain), replace that address in:
`index.html` (canonical, og:url, og:image, twitter:image, JSON-LD), `robots.txt`, `sitemap.xml`.
Then add the site in Google Search Console and submit `sitemap.xml`.

## Publish and update from CMD (Windows)
Double-click `publish-site.bat` (or run it from CMD in this folder). After ANY change to the site files:

    publish-site.bat "Added a new app"

It commits, pushes to GitHub and the site updates in 1-2 minutes. With the GitHub CLI (`gh`) installed and
logged in (`gh auth login`) it also creates the repo and turns on Pages the first time.
