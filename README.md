# Lumi

Lumi is a free, open-source studio for recording and finishing a talking-head or screen video in the browser.

It runs as a desktop-style app in **Chrome or Edge on Windows** (and other current Chromium browsers). Camera, microphone, screen, and system audio use the capture APIs the browser already exposes to the desktop. Footage, captions, and grades stay in this browser. There is no account and no upload server.

## What it does

- Record a camera, a screen, or both, with the camera in a corner.
- Pick an external microphone and camera. Turn echo cancel off for a dedicated mic.
- Clean the voice: browser noise suppression plus a high-pass, compressor, and noise gate.
- Optional countdown, mirror preview, and teleprompter.
- Live captions in Chrome or Edge (English, Spanish, French, German, Portuguese, Hindi, Japanese, and more via the language list).
- Waveform editor that cuts unwanted pauses, with split, drop, undo, and restore.
- Caption styles: bold, clean, boxed, lower third, cinema, karaoke.
- Color grades: natural, sky, mist, tide, mint, mono, fern, foam.
- Render a graded cut and hand it to YouTube: the file downloads, the title and description copy, and YouTube's upload page opens. YouTube does not allow a silent upload without your own Google API client, so the handoff is deliberate.

A **sample take** is built in the browser (synthesized voice and a stand-in set) so the editor works with no camera.

## Privacy

Takes are stored in IndexedDB on the device. Preferences sit in localStorage. Rendering happens locally. Lumi does not phone home.

If Lumi is useful, you can [buy me a coffee](https://buymeacoffee.com/arjunviswanaths).

## Source

The project lives at [github.com/arjunviswanaths/lumi](https://github.com/arjunviswanaths/lumi). It is MIT licensed.

## Develop

```bash
npm install
npm run dev
```

The dev server listens on port 8080. `npm run build` produces the production bundle. `npm run typecheck` runs the TypeScript check.

## Desktop note

A native `.exe` is not required. Chrome and Edge on Windows already reach cameras, mics, and (when you tick **Share audio**) system sound. Because the project is MIT-licensed, a Tauri or Electron window can wrap this UI later without rewriting the studio. Loopback of every desktop app, global hotkeys, and game capture are browser limits, not something this repo pretends to solve.

## License

[MIT](LICENSE)
