# Tamilselvan A — Personal Portfolio (React + Vite)

Frontend-only personal portfolio built with **React** and **Vite** (`base: './'` configured in `vite.config.js` so the static `dist/` folder deploys cleanly to GitHub Pages, Vercel, Netlify, Cloudflare Pages, or Nginx).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The production static files are generated inside `dist/`.

## Before Deploying — Quick Checklist

Update your personal placeholders in `src/data/portfolioData.js`:
- `profile.links.linkedin` — add your LinkedIn profile URL
- `profile.links.codeforces` — add your Codeforces profile URL
- `profile.links.email` — add your public contact email
- `education.cgpa` — add your verified latest CGPA (optional)
- `projects[].liveDemo` — add live demo URLs when hosted

## Deployment Options

- **Vercel / Netlify / Cloudflare Pages**: Connect your GitHub repo with build command `npm run build` and output directory `dist`.
- **GitHub Pages**: Build with `npm run build` and publish the `dist/` folder (or use a GitHub Actions workflow).
- **Nginx (Ubuntu / WSL2)**: Copy `dist/*` into your Nginx web root (e.g. `/var/www/portfolio`) and point `root` to it.
