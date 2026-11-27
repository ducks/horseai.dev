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

No custom domain has been registered or connected. Once owned, configure it in
GitHub Settings → Pages, then set the registrar DNS records and enable HTTPS.

Verify JavaScript with `node --check dist/app.js`. Desktop/mobile browser checks
cover font/image loading, horizontal overflow, the scripted demo, voting and the
research dialog.
