# Rohan Hazarika — Data Engineering Portfolio

Personal portfolio hosted with GitHub Pages: https://rohanhrk.github.io/

## Stack
- Semantic HTML, CSS, and vanilla JavaScript
- Responsive dark/light themes
- Client-side project filters and diagram gallery
- Static assets served directly by GitHub Pages

## Local preview
No build step or package installation is required.

1. Clone this repository.
2. Open `index.html` in a browser, or run a local static server from the repository root:
   `python -m http.server 8000`
3. Visit `http://localhost:8000`.

## Deployment
The repository is named `rohanhrk.github.io`, so GitHub Pages can serve the root of the default branch at the matching user site URL.

1. Open **Settings → Pages**.
2. Confirm the source is **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Push or merge updates to `main`.
5. Check the Pages deployment status under the repository's **Actions** tab and verify https://rohanhrk.github.io/.

The site is static; there is no Node build, environment variable, or server-side runtime requirement.

## Content accuracy
Project descriptions distinguish implemented pipelines from proposed architecture. The Enterprise P2P Lakehouse is presented as a design, not a deployed AWS workload.