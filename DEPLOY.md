# Deploying & Offline (GitHub Pages + Service Worker)

This app runs **100% client-side** — nothing you scan or type ever leaves the browser.
To use the **live camera on mobile** you must open it from a **secure context** (HTTPS or
`http://localhost`). Opening the file directly (`file://`) blocks the camera and can stop the
`lib/` scripts from loading. GitHub Pages gives you free HTTPS and fixes both.

---

## Part 1 — Host on GitHub Pages

### What you need
- A **GitHub account** (free): https://github.com/signup
- The repo must be **public** (Pages on private repos needs a paid plan)
- Git set up locally (already done); `decoder.html`, `index.html`, and `lib/*.js` committed

### Steps

1. **Create an empty repo** at https://github.com/new
   - Name: e.g. `qr-offline-transfer`
   - Visibility: **Public**
   - Do **not** add a README / .gitignore (they already exist)

2. **Push the local repo** (replace `YOUR-USERNAME`):
   ```powershell
   cd "c:\Users\FIH6ZEA\learning\qr-offline-transfer"
   git remote add origin https://github.com/YOUR-USERNAME/qr-offline-transfer.git
   git push -u origin master
   ```

3. **Enable Pages**: repo → **Settings** → **Pages**
   - **Source:** *Deploy from a branch*
   - **Branch:** `master`, folder `/ (root)` → **Save**
   - Wait ~1 minute for "Your site is live at …"

4. **Open on your phone**
   - Encoder: `https://YOUR-USERNAME.github.io/qr-offline-transfer/`
   - Decoder: `https://YOUR-USERNAME.github.io/qr-offline-transfer/decoder.html`
   - Tap **Use live camera** → **Allow** the permission prompt. It works because the page is HTTPS.

### Updating the site
After any change:
```powershell
git add -A
git commit -m "your message"
git push
```
Pages redeploys automatically in ~1 minute.

---

## Part 2 — Offline PWA (Service Worker)

A service worker caches the app's files on first visit, so it opens **with no internet** after
that, and becomes **installable** ("Add to Home Screen").

### Files in this repo
- [`sw.js`](sw.js) — cache-first service worker. Pre-caches the app shell
  (`index.html`, `decoder.html`, `lib/*.js`, `manifest.json`) and serves from cache, falling
  back to the network.
- [`manifest.json`](manifest.json) — PWA metadata (name, theme, `standalone` display) so the
  page can be installed to the home screen.
- Registration snippet — added near the end of `index.html` and `decoder.html`:
  ```html
  <script>
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js").catch(function () {});
      });
    }
  </script>
  ```
  plus `<link rel="manifest" href="./manifest.json" />` in each `<head>`.

### How to use it
1. Open the Pages URL **once while online** — the service worker caches everything.
2. After that, the app opens **offline**; the browser offers **Install / Add to Home Screen**.

### Important notes
- **Secure context only:** service workers (like the camera) run **only on HTTPS or
  `localhost`** — not `file://`.
- **Relative paths on purpose:** registration (`./sw.js`) and every cached URL are relative so
  the SW works under the Pages subpath (`/qr-offline-transfer/`). Do **not** change them to
  absolute `/…` paths or it will break on Pages.
- **Updating the cache:** browsers cache the SW aggressively. Whenever you change **any**
  cached file, bump the version in `sw.js` (`qr-offline-v1` → `qr-offline-v2` → …). On the next
  visit the old cache is deleted and the new files are fetched.
- **First load needs internet:** offline works only *after* the SW has cached the files once.
- **Custom icon (optional):** add a 192×192 and 512×512 PNG and list them in
  `manifest.json` → `"icons"` for a branded home-screen icon. Without icons, install still
  works with a default icon.

---

## Quick reference

| Goal | Requirement |
|------|-------------|
| Live camera on mobile | HTTPS / localhost (GitHub Pages) |
| `lib/*.js` load reliably | Served over http(s), not `file://` |
| Works offline after first load | Service worker cached the shell |
| Installable (home screen) | `manifest.json` + registered SW on HTTPS |
| Push an update | edit → commit → push, **and bump `CACHE` in `sw.js`** |
