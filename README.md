# Sumanth Bandla - Personal Portfolio

A responsive, cinematic portfolio built with HTML, CSS, JavaScript, and a Python standard-library backend. It has no package dependencies.

## Run locally

From the project folder, start the Python app:

```powershell
python app.py
```

Open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C` in the terminal. Python 3.9 or newer is recommended.

## Python backend

- `GET /api/health` reports whether the Python backend is running.
- `POST /api/contact` validates and saves contact form messages as JSON Lines in `.private_data/messages.jsonl` (or the directory set by `PORTFOLIO_DATA_DIR`).
- The contact API limits request size and repeat submissions. Messages are stored on the server and are not emailed.
- `.private_data/` is excluded from Git and blocked from static file requests.
- Set `PORT` to change the port. Set `HOST=0.0.0.0` when running behind a hosting provider's proxy.

## Scroll video

The two supplied MP4s fill the viewport behind the portfolio and are scrubbed by page scroll. The head-turn clip plays through the first half of the page; the camera-pan clip follows through the second half. Scrolling backward reverses both clips. The videos do not autoplay, and no player controls are shown.

The media folder contains the two supplied scroll-scrubbed videos and the supplied portrait:

- `media/subject-turning.mp4` — head-turn video, used through the first half of the page.
- `media/camera-panning.mp4` — camera-pan video, used through the second half of the page.
- `media/sumanth-portrait.jpg` — profile image and video poster.
- `media/portrait-frame-sequence.zip` — supplied 50-image frame archive retained as source material; the page uses the two MP4s for its scroll animation.

## Portfolio content and updates

- The site includes your education, internships, workshops, current learning, skills, career interests, and five projects.
- Project statuses follow the supplied portfolio details. AEGIS X features described as planned are not presented as verified live functionality. MediVision AI is an educational project under development, not a clinically validated diagnostic system.
- Contact and resume details remain marked as pending until supplied.
- Edit `index.html` for portfolio copy and project cards, `script.js` for project modal details and scroll video behavior, and `styles.css` for layout and responsive styling.
- Replace files in `media/` to use different portrait or video assets. Keep filenames in sync with `index.html` and leave the source archive intact unless you no longer need it.

## GitHub Pages

GitHub Pages can publish the static portfolio from the repository root (**Settings > Pages > Deploy from a branch**, then select `main` and `/(root)`). GitHub Pages cannot run `app.py`, so the contact API requires a separate Python-capable host. Configure that host before presenting the deployed contact form as active; the GitHub Pages URL alone cannot save messages.
