# Offline QR Text Transfer

Two fully **offline** web pages — no server, no hosting, no internet:
- `index.html` — **encoder**: compresses arbitrary text and turns it into QR code(s).
- `decoder.html` — **decoder** (works on a phone): reads the code(s) from a photo or
  live camera and shows the original text, including **Compressed** codes that a
  normal phone scanner cannot read.

## What it does
- **Encode**: text → gzip (pako) → base64 → split into chunks → QR code(s).
- Each chunk is tagged `QRT1:<index>:<total>:<base64>` so `decoder.html` can
  reassemble and gunzip it losslessly (gzip's CRC-32 guarantees an exact result).
- **Plain mode** (encoder): skips compression so any normal phone scanner reads the
  text directly (more QR codes, no custom decoder needed).
- **Private & offline**: all libraries are vendored in `lib/`. Works with Wi‑Fi off.

## Usage
### Encode (`index.html`)
1. Open `index.html` (double-click — runs from `file://`).
2. Pick a **Mode**: *Plain text* (any scanner) or *Compressed* (fewer codes).
3. Paste text → *Generate QR* → optionally *Download PNG(s)*.

### Decode on a phone (`decoder.html`)
1. Copy this whole folder (with `lib/`) to the phone, or just `decoder.html` + `lib/`.
2. Open `decoder.html` in the phone browser.
3. Tap **Take / choose photo(s)** and capture every QR code → the original text appears.
   (Or **Use live camera** where permitted.)

Everything runs locally on each device — no install, no network.

## Notes
- ~5–10 KB of link-like text typically compresses to **1–2 QR codes**.
- Error-correction level: **M** for screens, **Q/H** for print.
- Vendored libraries: [pako](https://github.com/nodeca/pako),
  [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator),
  [jsQR](https://github.com/cozmo/jsQR).
