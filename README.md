# NHA Master Chatbot — Demo

Interactive prototype of a master orchestrator chatbot for the National Health Authority ecosystem (ABDM · PMJAY · HEM · BIS · TMS · LMS · UMP).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

---

## Deployment

### Option 1 — Vercel (recommended, fastest)

**Without Git (drag & drop):**
1. Run `npm run build` locally
2. Go to https://vercel.com/new
3. Drag the `dist/` folder into the browser window
4. Get a live URL in ~30 seconds

**With Git (auto-deploy on push):**
1. Push this repo to GitHub
2. Go to https://vercel.com/new
3. Import the repo — Vercel auto-detects Vite, no config needed
4. Every `git push` redeploys automatically

### Option 2 — Netlify

**Drag & drop:**
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder

**With Git:**
1. Push to GitHub
2. https://app.netlify.com/start → connect repo
3. Build command: `npm run build`, publish directory: `dist`

### Option 3 — Cloudflare Pages

1. Push to GitHub
2. https://pages.cloudflare.com → "Create a project"
3. Framework preset: **Vite**
4. Build command: `npm run build`, output: `dist`

### Option 4 — GitHub Pages

GitHub Pages serves from a subpath (e.g. `username.github.io/repo-name`), so you need to set the base path in `vite.config.js`:

```js
base: '/your-repo-name/',  // change from './'
```

Then:
```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```

Then run `npm run deploy`. Enable GitHub Pages in repo Settings → Pages → Branch: `gh-pages`.

### Option 5 — StackBlitz (already running)

Already deployed when you opened it. Click the **Share** button in StackBlitz to get a permanent URL.
