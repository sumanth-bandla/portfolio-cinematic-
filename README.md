# Bandla Sumanth — Personal Portfolio

A responsive, cinematic portfolio site built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies.

## Run locally

From this folder, start any static HTTP server. For example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Personalize before publishing

- Replace `media/sumanth-portrait.jpg` or the two MP4s in `media/` if you want different portrait footage.
- Add confirmed contact and social URLs in `index.html` when you have them. The contact button currently opens a new email draft without filling in a recipient.
- Add live project links to the project cards once those repositories or demos are ready.
- Project descriptions and statuses reflect the supplied portfolio brief. Planned AEGIS X features are labeled as planned; MediVision AI is identified as under development and not clinically validated.

## GitHub Pages

This is a static site, so GitHub Pages can serve the repository root directly. In the repository settings, choose **Pages → Deploy from a branch**, then select the default branch and `/(root)`. The asset paths are relative so the site also works from a GitHub Pages project URL.

The supplied media files are copied into `media/` for the site. The original source files remain in the workspace root.
