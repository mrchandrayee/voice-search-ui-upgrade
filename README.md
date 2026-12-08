# Voice Search UI Upgrade

Runnable recreation of the supplied 13.57-second UI tutorial video.

## Video-derived layout
- Main heading: **VOICE SEARCH UI UPGRADE**
- Subtitle: **HTML | CSS | JS**
- Basic Voice Search: neutral rounded search input and grey microphone button.
- Premium Voice Search: teal outlined search input, teal microphone button and animated waveform while listening.
- Three dark code panels labelled HTML, CSS and JavaScript.
- The demonstrated sample query visible in the video is “Design And Code With AV”.

## Working interactions
- Click either microphone to start browser speech recognition.
- Speech is transcribed into the corresponding input.
- Premium waveform animates while listening.
- Click the microphone again to stop.
- Search forms accept typed text and show the submitted query.
- Permission, unsupported-browser, no-speech and network errors are surfaced as status messages.
- Basic and Premium recognition run independently.

## Run
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in Chrome or Edge. Speech recognition requires a supported browser and microphone permission. Browser speech recognition is generally available on HTTPS or localhost; some browsers rely on an online speech service. Typed search remains available if speech recognition is unsupported.

## Structure
```text
voice-search-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video clearly shows the Basic and Premium voice search interfaces and small HTML/CSS/JS code panels. The code text is too small to read reliably frame-by-frame, so the included source is a complete working reconstruction of the visible design and interaction, not a verbatim extraction of the original creator's code.
