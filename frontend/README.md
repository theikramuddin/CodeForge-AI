# CodeForge AI — React prototype

A component based React application for the CodeForge AI coding task factory prototype.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Project structure

```text
src/
  components/
    ChallengeCard.jsx
    Sidebar.jsx
    Topbar.jsx
    Pages.jsx
  data/
    challenges.js
  App.jsx
  main.jsx
  styles.css
index.html
package.json
vite.config.js
```

The repository analysis, challenge generation and validation flows are prototype simulations. They do not clone repositories, call an LLM, or execute code.
