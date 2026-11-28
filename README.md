# HorseAI

Semi-serious AI. Thoroughly serious horse puns.

Buildless static landing page in `dist/`. Serve it with:

```sh
python3 -m http.server 5188 --directory dist
```

PricklyPete is a browser-local scripted demo, not a real model. The voting buttons
are local jokes; no data leaves the browser. The research notes are satirical.
No analytics, subscriptions, payments, external fonts or runtime dependencies.

Rye is self-hosted under the SIL Open Font License; see `dist/assets/rye-OFL.txt`.
The original horse illustration was generated using the built-in image-generation
tool; see `ARTWORK.md` for the prompt. The horseshoe favicon is original SVG.

## Hosting

GitHub Pages deploys `dist/` through `.github/workflows/pages.yml` on pushes to
`main`, or via manual workflow dispatch. No build step or package installation
is needed. All asset paths are relative, supporting both the repository URL and
a future custom domain.

Custom domain: `horseai.dev`. The deployed `dist/CNAME` records the domain;
GitHub Pages settings also specify it because Actions deployments do not infer
the custom domain from this file. Name.com DNS points the apex at GitHub Pages
and `www` at `ducks.github.io`.

Verify JavaScript with `node --check dist/app.js`. Desktop/mobile browser checks
cover font/image loading, horizontal overflow, the scripted demo, voting and the
research dialog.

The header theme toggle follows the system light/dark preference until changed.
A manual choice is saved locally in the browser; no account or server is involved.
