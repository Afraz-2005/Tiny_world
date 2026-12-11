# Tiny World

A small, painterly floating island you can explore, plant, weather and step inside. Built with Three.js and Vite; everything in the world is generated at runtime, with no external art or API keys.

## Run locally

```bash
npm install
npm run dev
```

The dev server prints the local URL (Vite defaults to `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

## Deploy to Vercel

The repository is ready for Vercel:

1. Push the project to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset. The settings in `vercel.json` pin the build command to `npm run build` and the output directory to `dist`.
4. Deploy. No environment variables are required.

Node 22 is requested through `package.json` (`engines.node`). The app is a single static page, so no SPA rewrites or server functions are needed.

## Controls

- Drag to orbit, scroll or pinch to zoom.
- Click a cottage to go inside; drag in a room to look around.
- Choose Tree, Flowers, House or Grass and click the meadow to build.
- Scrub the light, toggle the day cycle, or call up rain, snow and thunder.
- Five relics are hidden around the island.
