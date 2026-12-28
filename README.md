# PrismFX — Creative Studio

PrismFX is a free, standalone browser studio for voice effects, photo filters and video filters.

## Features

- **Voice changer:** 250 voice presets, live microphone processing, pitch adjustment, optional monitoring and processed audio recording.
- **Photo camera:** 250 unique geometric effects applied to a live webcam preview, with direct PNG capture and no photo importing.
- **Video camera:** the same 250 individually distinct effect recipes applied live, with WebM recording and no video importing.

Media is processed in your browser. The app does not upload your recordings, photos or videos to a server, and does not require an account, API key, paid service or build step.

## Use the website

After GitHub Pages is enabled, open:

https://yeoldmutantcarp.github.io/PrismFX/

Use a recent version of Chrome or Edge for the best browser API support. Allow microphone permission when asked. Microphone permissions require a secure context such as HTTPS or localhost.

## Enable GitHub Pages

The source is committed to the `main` branch at the repository root. To publish the website:

1. Open **Settings** in this repository.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then click **Save**.
5. After GitHub finishes deploying, use the website address above.

## How the published app loads

The complete self-contained app is gzip-compressed and stored as text bundle segments beside `index.html`. The launcher fetches the segments, checks the assembled bundle length, decompresses it in the browser, and loads the app. No third-party runtime or external CDN is used.

## Browser notes

- The app uses browser audio, canvas, file input and media-recording APIs.
- WebM video export and capture of the video's audio track depend on browser support.
- High-resolution video can require substantial memory and processing power.

## Camera-first photo and video studio

The Photo and Video tabs now open the live Camera Lab. They use the device camera directly; there is no photo or video import workflow in these modes.

- 250 separately named effects are available in both Photo and Video modes. The catalogue no longer uses numbered strength variants or a 25-by-10 family/level layout.
- Every effect has its own unique two-stage warp recipe, selected from 32 different geometric mapping operators. All 250 operator pairings are unique.
- Signature effects include Fisheye, Swirl, Vortex, Barrel Lens, Pincushion Lens, Bubble Lens, Tiny Planet, Kaleidoscope, Mirror Tunnel, Starburst Lens, Honeycomb Mosaic, Gravity Well and many more.
- Every effect has seven individual controls with its own saved starting values: warp depth, scale, pattern frequency, phase, rotation and X/Y focus.
- Global controls include manual distortion strength (0–300%), effect mix (0–100%), edge handling (clamp/mirror/wrap) and preview orientation.
- Live webcam preview, direct PNG photo capture and filtered WebM video recording. No photo or video importing in these modes.
- Effects remap image geometry rather than applying colour tints.

Camera access requires a secure HTTPS origin and browser permission. Video recording is supported in modern browsers that provide `MediaRecorder` and canvas capture.
