# HorseAI

Semi-serious AI. Thoroughly serious horse puns.

Buildless static landing page in `dist/`. Serve it with:

```sh
python3 -m http.server 5188 --directory dist
```

Peanut is a browser-local scripted demo, not a real model. The voting buttons
are local jokes; no data leaves the browser. The research notes are satirical.
No analytics, subscriptions, payments, external fonts or runtime dependencies.

Rye is self-hosted under the SIL Open Font License; see `dist/assets/rye-OFL.txt`.
The original horse illustration was generated using the built-in image-generation
tool; see `ARTWORK.md` for the prompt. The horseshoe favicon is original SVG.

Private Sites hosting is configured in `.openai/hosting.json`. No custom domain
has been registered or connected. The source can be deployed to any static host.
