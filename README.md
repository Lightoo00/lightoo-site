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

## How apps appear (automatic)
The site lists every PUBLIC repository of `Lightoo00` that has a published GitHub Release.
Nothing to edit when you publish a new program: create the repo, publish a Release with the file(s)
(`.apk`, `.exe`, `.msi`, `.dmg`, `.zip`...) and it shows up within ~10 minutes (browser cache).

Per repository (all optional):
- **Thumbnail:** put `icon.png` (square, 256-512 px) in the repo root. Without it a colored letter tile is used.
- **Short description:** the GitHub repo description. For two languages write: `وصف عربي | English description`.
- **Tags:** GitHub topics (e.g. `android`, `windows`) are shown in the details window.
- **Version / notes:** the Release name (e.g. `MyApp 1.2.0`) and body; a line `Version: 1.2.0` also works.

Hidden automatically: forks, archived repos, private repos, repos without a Release, and names in `exclude`
(`config.js`). Use `overrides` in `config.js` to force an icon or bilingual texts for a specific repo.
Direct link to an app: `https://<your-site>/#RepoName`.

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

## Cache
`publish-site.bat` runs `stamp-version.ps1`, which changes the `?v=` number in `index.html` on every update,
so browsers never keep using an old `app.js`. If you ever see a half-updated page, press Ctrl+F5.

## Look and platform marks
- Themes: `ocean` (default), `light`, `sunset`. Set the default in `config.js` (`theme`); visitors can switch with the button in the header.
  To change colors edit the variables at the top of `style.css`.
- Each card shows Android / Windows marks (logo + name). The platform comes from the release file type
  (`.apk` = Android, `.exe` / `.msi` = Windows). For `.zip` files it is guessed from the file name
  (`win`, `x64`, `portable`, `android`...) and then from the GitHub topics `windows` / `android` of the repo.
- A filter row (All / Android / Windows) appears automatically when apps exist for more than one platform.
