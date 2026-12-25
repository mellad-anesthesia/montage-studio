# استوديو المونتاج — Montage Studio

A small video edit-planning studio that runs entirely in the browser.

- Load a video from your device (nothing is uploaded; the page has no network access at all).
- See it on a thumbnail timeline with a draggable playhead.
- Select a range and stack edits: cut, speed, zoom, on-screen text, mute, music.
- Export the plan as JSON plus a readable cut list with timecodes.

The page plans the edit. The final render happens afterwards with ffmpeg — the browser
never re-encodes and never keeps a copy of the file.

Arabic-first RTL interface with an English toggle. No build step, no dependencies,
self-hosted fonts. Open `index.html` and it works.

Files: `index.html`, `styles.css`, `app.js`, `fonts/` (IBM Plex Sans Arabic, OFL),
`sample.mp4` (generated demo clip used by the "try a sample" button).
