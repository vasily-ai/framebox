<div align="center">

# framebox

**Point at the frame. Draw a box. Ship the `.md`.**

A tiny, zero-dependency browser player for timestamped video review notes and relative bounding boxes — built because alt-tabbing between VLC and chat gets old fast.

<p>
  <a href="https://vasily-ai.github.io/framebox/">
    <img src="https://img.shields.io/badge/Try_it_now-%E2%96%B6_Live_Demo-ff6b4a?style=for-the-badge" alt="Try it now — Live Demo" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-1b1f28?style=for-the-badge" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/deps-zero-1b1f28?style=for-the-badge" alt="Zero dependencies" />
  <img src="https://img.shields.io/badge/uploads-never-1b1f28?style=for-the-badge" alt="No uploads" />
</p>

**[▶ Open framebox in your browser →](https://vasily-ai.github.io/framebox/)** · no install, no account, videos never leave your machine

</div>

![framebox — local video review player with timestamped notes and bounding boxes](docs/screenshot.png)

---

## Why this exists

Sending edits to a video editor or an AI agent usually looks like: pause in VLC → eyeball the timestamp → copy it into chat → try to explain *"that weird flicker in the top-left corner, no the other corner"*.

**framebox** shrinks that loop to one tab: drop a local file in, leave notes with optional boxes right on the frame, and export a clean `<video>.review.md` ready to paste or attach.

## 🎛 What you get

- **100% local & offline** — videos open via `URL.createObjectURL` and never leave your browser. Notes auto-save in `localStorage` per file (`name + size + duration`), so reopening the same video brings them right back.
- **Button-first playback** — Play/Pause (plus `Space` anywhere outside text inputs), frame stepping (`−10`, `−1 frame`, `+1 frame`, `+10`), FPS selector (`23.976`–`60`) with optional stream estimation via `requestVideoFrameCallback`, volume & mute, and `0.5×–3.0×` speed (chips + slider).
- **Timestamp + bounding-box notes** — pause and drag straight over the frame (or click **Draw box**). Coords are normalized strictly against the rendered video frame — letterbox/pillarbox bars are ignored, so values stay exact at any window size.
- **Built for fast review loops** — saved boxes show up across `[timestamp, timestamp + 2s]`, magnetic dots on the timeline jump straight to any note, newest notes sit at the top of the sidebar while `#1..#N` and exported `.md` stay in video order.
- **Clean `.md` export** — Preview, Copy `.md`, or Download `<video>.review.md`. Pick your coordinate format: `0–1 + % + px`, `0–1`, `%`, or `0–1 + %`.
- **Keyboard where it helps** — `Shift+Enter` (or `Cmd/Ctrl+Enter`) submits a note; plain `Enter` adds a newline.
- **Bilingual UI** — one-click `RU · EN` switch in the top bar.

## 📐 Coordinate format

Every box is stored relative to the top-left corner of the video frame itself (`[0, 1]`):

```text
x: left edge   (0 = left, 1 = right)
y: top edge    (0 = top,  1 = bottom)
w: width       (fraction of video frame width)
h: height      (fraction of video frame height)
```

Example `.review.md` output:

```markdown
## 1. `[00:12.400]`
- **Comment:** Cropped footage on the left side
- **Region (normalized 0–1):** `x=0.1825, y=0.1250, w=0.3400, h=0.4150`
- **Region (%):** `x=18.3%, y=12.5%, w=34.0%, h=41.5%`
- **Region (px @ 1920x1080):** `x=350, y=135, w=653, h=448`
```

## Run it your way

**Fastest:** open the [live demo](https://vasily-ai.github.io/framebox/) — everything runs client-side.

**Locally (`file://`):**

```bash
git clone https://github.com/vasily-ai/framebox.git
cd framebox
# open index.html in Chrome, Safari, Firefox, or Edge
```

Or serve it if you prefer localhost:

```bash
python3 -m http.server 8000
```

## 🎞 Supported formats

Uses your browser's built-in hardware-accelerated video decoder (smooth on Apple Silicon too):

- **MP4 (H.264 / HEVC)** — well supported (`HEVC` shines in Safari on macOS)
- **MOV / M4V** — great in Safari; codec-dependent in Chrome
- **WebM (VP8 / VP9 / AV1)** — great in Chrome & Firefox
- **MKV / AVI** — browsers usually skip these; remux first:
  ```bash
  ffmpeg -i input.mkv -c copy output.mp4
  ```

> **Tip on FPS:** HTML5 `<video>` doesn't expose exact container frame rate. Pick the right FPS manually, or play ~1 second so framebox estimates it automatically via `requestVideoFrameCallback`.

## Self-host on GitHub Pages

No build step, no config. Fork or push the repo, then go to:

**Settings → Pages → Build and deployment → Source:** `Deploy from a branch` → `main` / `/ (root)` → **Save**.

## Contributing

Issues and PRs are welcome. One ground rule: keep the core zero-dependency and `file://`-compatible (no required bundler, no backend, no external network calls from the app).

## 💬 Say hi

Questions, feedback, or feature ideas?

- Telegram: https://t.me/vasily_ryazanov
- Email: ryazanov.vasily.ai@gmail.com

## License

MIT — see [LICENSE](LICENSE).
