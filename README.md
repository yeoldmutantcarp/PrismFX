# PrismFX — Creative Studio

PrismFX is a free, standalone browser studio for voice effects, photo filters and video filters.

## Features

- **Voice changer:** 250 voice presets, live microphone processing, pitch adjustment, optional monitoring and processed audio recording.
- **Photo editor:** 250 photo filter presets, search and categories, adjustable intensity, vignette and grain overlays, and PNG export.
- **Video editor:** 250 video filter presets, search and categories, adjustable intensity, vignette and grain overlays, and local WebM rendering.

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

- 250 geometric presets in Photo mode and 250 in Video mode (25 distortion families with 10 strengths each).
- Lens and spatial effects such as fisheye, barrel, pincushion, swirl, vortex, pinch, bulge, ripple, kaleidoscope, mirror tunnel, spiral, waves, stretch, squeeze, and pixelation.
- Live webcam preview with adjustable intensity and camera selection.
- Take photos directly from the live preview and save PNG files.
- Record the filtered live preview and save WebM videos.
- The effects remap image geometry rather than applying colour tints. Each of the 25 effect families has its own three parameter sliders (75 effect-specific controls total), plus manual distortion strength (0–300%), effect mix (0–100%), edge handling, and preview orientation.

Camera access requires a secure HTTPS origin and browser permission. Video recording is supported in modern browsers that provide `MediaRecorder` and canvas capture.
