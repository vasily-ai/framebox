# framebox

A lightweight, local browser video player for timestamped review notes and relative bounding-box annotations — exported cleanly to Markdown (`.md`).

No build step, no dependencies, no backend, no uploads. Open `index.html` (or host it on GitHub Pages), drop in a video, leave timestamped notes with optional boxes, and export a `.review.md` for your editor or AI agent.

## Features

- **Local-first & offline:** Videos stay in your browser via `URL.createObjectURL`. Notes auto-save in `localStorage` per video file (`name + size + duration`) and restore when you reopen the same file.
- **Button-first controls:**
  - Play / Pause button (plus instant `Space` play/pause anywhere outside text inputs)
  - Frame-by-frame stepping (`−10`, `−1 frame`, `+1 frame`, `+10`)
  - FPS selector (`23.976` / `24` / `25` / `29.97` / `30` / `50` / `60`) with optional stream FPS estimation via `requestVideoFrameCallback`
  - Volume slider & mute toggle
  - Playback speed from `0.5×` to `3.0×` (preset chips + slider)
- **Timestamp + bounding-box notes:**
  - While paused, drag directly on the video frame to draw a bounding box (or use the **Draw box** button).
  - Relative coordinates are computed strictly against the rendered video frame (excluding letterbox/pillarbox bars), so coordinates remain accurate at any window size.
  - Saved boxes display during `[timestamp, timestamp + 2s]`.
  - Submit comments with the button or `Shift+Enter` (`Cmd+Enter` / `Ctrl+Enter` also works; plain `Enter` inserts a newline).
  - Magnetic marker dots above the timeline let you jump straight to any note.
  - Latest notes appear at the top of the sidebar; `#1..#N` numbering and exported `.md` stay in video order.
- **Markdown export:**
  - **Preview**, **Copy `.md`**, and **Download `.md`** (`<video>.review.md`).
  - Coordinate format options: `0–1 + % + px`, `0–1` only, `%` only, or `0–1 + %`.
- **Bilingual UI:** Instant `RU · EN` toggle in the top bar.

## Quick Start

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/framebox.git
   cd framebox
   ```
2. Open `index.html` directly in Chrome, Safari, Firefox, or Edge.
3. Drag & drop a video file (or click **Open video**).

Optional local server:
```bash
python3 -m http.server 8000
```

## Relative Coordinate Format

Each bounding box is stored relative to the top-left corner of the video frame itself (`[0, 1]`):

```text
x: left edge   (0 = left, 1 = right)
y: top edge    (0 = top,  1 = bottom)
w: width       (fraction of video frame width)
h: height      (fraction of video frame height)
```

Example exported Markdown:

```markdown
## 1. `[00:12.400]`
- **Comment:** Cropped footage on the left side
- **Region (normalized 0–1):** `x=0.1825, y=0.1250, w=0.3400, h=0.4150`
- **Region (%):** `x=18.3%, y=12.5%, w=34.0%, h=41.5%`
- **Region (px @ 1920x1080):** `x=350, y=135, w=653, h=448`
```

## Supported Formats

Framebox uses the browser's built-in video decoder (hardware-accelerated on Apple Silicon Macs):

- **MP4 (H.264 / HEVC)** — well supported (Safari handles HEVC/MOV especially well on macOS)
- **MOV / M4V** — great on Safari; codec-dependent on Chrome
- **WebM (VP8/VP9/AV1)** — great on Chrome & Firefox
- **MKV / AVI** — not natively supported by most browsers (remux first: `ffmpeg -i input.mkv -c copy output.mp4`)

> **Note on FPS:** HTML5 `<video>` does not expose exact container frame rate. Select the matching FPS manually or play a second of video to let Framebox estimate it automatically.

## Hosting on GitHub Pages

Since there is no build step or backend, you can host Framebox for free in two clicks:

1. Push this repo to GitHub.
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save**.

Videos remain strictly local in each visitor's browser.

## Contributing

Issues and pull requests are welcome. Please keep the core zero-dependency and `file://`-compatible (no required bundler or external network calls).

## Contact

Questions, feedback, or ideas? Feel free to reach out:

- Telegram: https://t.me/vasily_ryazanov
- Email: ryazanov.vasily.ai@gmail.com

## License

MIT — see [LICENSE](LICENSE).
