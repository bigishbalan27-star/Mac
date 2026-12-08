# World Labs Atlas — setup and how-to

Last updated: 2026-12-08.

## Access in cloud sessions (the `mac` environment)

- API: `https://api.atlas.worldlabs.ai/api/v2`. The API key is **not** in any file or variable: it is
  a network secret on the `mac` environment (host `api.atlas.worldlabs.ai`, header `WLT-Api-Key`),
  added to every request by the proxy. Never ask for the key in chat or put it in a command.
- Docs host `docs.atlas.worldlabs.ai` is blocked by the proxy; read docs with Firecrawl scrape
  (e.g. `https://docs.atlas.worldlabs.ai/quickstart.md`).
- The environment sets `WLT_API_KEY=proxy-injected` (a placeholder the proxy overwrites).

## CLI (`@worldlabsai/cli`, `worldlabs`)

- Installed by the `mac` environment's setup script (`npm i -g @worldlabsai/cli`).
- Node's built-in fetch ignores the proxy, so every CLI command needs:
  `export NODE_USE_ENV_PROXY=1 WLT_API_KEY=proxy-injected NODE_NO_WARNINGS=1`
  Without it every call fails with `fetch failed`. (`NODE_USE_ENV_PROXY` cannot be set on the
  environment from a session; the user can add it in Settings.)
- `worldlabs operations wait` can drop with `fetch failed` mid-wait: wait again on the same ID,
  never resubmit.
- Tasks: `atlasChisel`, `atlasComposePrompt`, `atlasGenerate`, `atlasTextToImage`,
  `images2PosedRGBD`, `posedImages2Splats`, `splats2Mesh`.

## Skills

- `worldlabs skills install --client claude-code --yes` installs four skills to
  `~/.claude/skills/` (container-local, reinstalled by the setup script each session):
  - `atlas-flythrough` — camera-move video from photos (atlasGenerate path).
  - `atlas-splats` — photos to a 3D Gaussian-splat scene (.spz, posedImages2Splats, 15–25 min).
  - `atlas-blender` — work on Atlas scenes in Blender (no Blender in the cloud container).
  - `worldlabs-cli` — any other Atlas task from the terminal.
- Method (both skills): pose image → build the scene out in rounds of 3–5 `atlasGenerate` views
  with `returnDepth: true` → drop views that disagree (stray objects) → path or reconstruction.

## Work done so far (PR bigishbalan27-star/Mac#23, branch `claude/pensive-bell-i5dilm`)

- `atlas-quickstart/` — quickstart images2PosedRGBD outputs (signed URLs stripped).
- `atlas-quickstart/torii-flythrough/` — 12 s flythrough of the quickstart torii photo.
- `atlas-quickstart/paper-diorama-3d/` — paper-cut diorama as 2M-splat `.spz`, plus a 10 s
  flythrough video.

## Rendering an .spz to check it

- Spark (`@sparkjsdev/spark` + `three`) in headless Chromium via Playwright works with
  `--use-gl=angle --use-angle=swiftshader`; map `three/addons/` in the import map. Software
  rendering is slow (~1 min per frame for 2M splats).
- Users can drag an .spz into SuperSplat (superspl.at/editor) to look around.
