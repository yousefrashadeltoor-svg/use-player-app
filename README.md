# USE PLAYER

**Your media. Your universe.**

A private, offline-first progressive media application designed and engineered by **Joseph MR**.

## Run

```sh
npm install
npm run dev
```

## Production

```sh
npx esbuild src/sw.ts --bundle --minify --format=iife --outfile=public/sw.js
npm run build
```

The generated `dist` directory can be deployed to any static HTTPS host. GitHub Pages deployment is automated in `.github/workflows/deploy.yml`.

## Features

- Responsive dark media workspace with a persistent player and mobile taskbar.
- Local audio, video, image and PDF import; File System Access handles stored in IndexedDB.
- Music library, artists, albums, folders, favorites, queue, shuffle and repeat.
- Expanded glass music player based on the supplied reference template, with rotating vinyl and a visualizer.
- Editable and reorderable playlists, duplication, recovery from trash, and local metadata persistence.
- Cinematic video player with seek/volume/brightness gestures, accumulated double-tap seeking, fullscreen, PiP and suggestions.
- PDF.js high-DPI rendering with a selectable text layer, page navigation and zoom.
- Arabic and English OCR via Tesseract.js workers.
- Live filter thumbnails, PNG image export and real-time WebM video export.
- MP3 ID3 tag export, OPFS export storage, and direct downloads.
- Official platform embeds for YouTube, Spotify, SoundCloud, Vimeo and TikTok.
- A local, rule-based NLP assistant with Egyptian Arabic, English, fuzzy matching, contextual actions and visible analytical steps.
- Six structural themes and six color mixes, with miniature live previews.
- Workbox service worker, app-shell precaching, runtime caches, a web manifest and install icons.
- Storage capability reporting and numeric diagnostic logs with copy/send-to-assistant actions.

## Privacy and browser boundaries

Files are read from their original locations when File System Access handles are available. Large media files are never encoded as Base64 into localStorage. Metadata is saved locally; browser permissions and persistent storage depend on the browser and user grant. File input fallback handles do not survive a page reload; reconnect the files or use folder access where supported.

The assistant is a deterministic local NLP agent, not a remotely hosted large language model. It does not call paid APIs. OCR language models require an initial network connection and are cached afterward. External platform playback requires internet access and uses official embeds; platform restrictions prevent arbitrary format/quality extraction or full playlist downloading. Direct links that permit CORS can be downloaded. Native browser codec support determines which local formats can play. Video filter export is a real-time WebM recording, not a simulated transcoder.

## Reference and credits

Music player structure adapted from the supplied [Media-player-parts reference repository](https://github.com/yousefrashadeltoor-svg/Media-player-parts/tree/main). Reference demo names and artwork are not used. Built-in discovery tracks use SoundHelix audio samples; video samples are provided by Blender Foundation and MDN. Photography is served from Pexels and Unsplash. Brand logos are served from Simple Icons.

React • Vite • TypeScript • Tailwind CSS • Framer Motion • Lucide • Workbox • PDF.js • Tesseract.js • music-metadata • browser-id3-writer • IndexedDB / idb-keyval • Web Audio API • Media Session API • Canvas / MediaRecorder

© Joseph MR. All rights reserved.
