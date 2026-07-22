# Offline QR Decoder — GitHub Pages deploy

## Deploy steps
1. Create a new GitHub repo (public, or private with GitHub Pro/Team/Enterprise —
   Pages on free private repos isn't supported).
2. Push these files to the root of the `main` branch (or a `docs/` folder — your choice):
   - `index.html`
   - `manifest.json`
   - `service-worker.js`
   - `icons/` (all 5 PNGs)
   - `.nojekyll` (keep this — stops GitHub from running Jekyll over the files)
3. In the repo: **Settings → Pages → Source** → select the branch/folder you pushed to → Save.
4. GitHub gives you a URL like:
   `https://<your-username>.github.io/<repo-name>/`
   (takes ~1–2 minutes to go live after the first push)

## On your phone
1. Open that URL in Chrome (Android) or Safari (iOS).
2. **Android/Chrome**: tap the install icon in the address bar, or Menu → "Install app."
   **iOS/Safari**: Share button → "Add to Home Screen."
3. Launch it from the home screen icon — it opens standalone (no browser bar).
4. Tap "Use live camera" — since the site is served over HTTPS, the browser
   will prompt for camera permission and it'll work normally.

## Notes
- All paths in `manifest.json` and `service-worker.js` are relative, so this
  works whether GitHub serves it at the root of `username.github.io` or under
  a `/repo-name/` subpath — no path edits needed either way.
- The service worker caches everything on first visit, so after that the app
  keeps working even with the phone offline (airplane mode) — except the
  camera itself, which always works regardless of network since it's just
  reading from the device hardware.
- If you update the code later, bump `CACHE_NAME` in `service-worker.js`
  (e.g. `qr-decoder-v3`) so returning visitors actually get the new version
  instead of a stale cached copy.
