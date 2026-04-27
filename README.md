# SceneCut AI Prototype

SceneCut is a validation prototype for an AI video editor that listens for spoken edit markers during recording, automatically builds a rough cut, and lets the user review everything in a timeline before export.

## Screens

- Intro
- Upload
- Workspace
- Export

## Run locally

Because this is a static prototype, you can preview it with any local file server.

Example:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Files

- `index.html` - app structure and screens
- `styles.css` - visual design and responsive layout
- `app.js` - screen switching and lightweight interactions
