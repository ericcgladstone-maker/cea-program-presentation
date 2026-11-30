# Collective evidence assurance: the proposed program

Eric Gladstone · Research presentation · Collective inference & AI reliability · Proposed to DARPA's Defense Sciences Office · November 2026.

A reader-paced presentation of Collective Evidence Assurance, a research program proposed to DARPA's Defense Sciences Office. It follows the program's Heilmeier questions across 18 scenes and 50 passages: why a network of agreeing AI agents can still be wrong, what existing controlled experiments establish, the proposed collective-error envelope, how its predictions would be tested on held-out configurations against simpler baselines, and the program's risks, cost, stages, and examinations. Each scene states whether it shows a reported finding, a schematic, or a proposed test.

- **Live:** https://ceaprogram.eric-c-gladstone.workers.dev
- **Also at:** https://graystoneindustries.co/talks/#cea-program (embedded)

## Use

Read each passage, then press Next (or the right arrow key). Each passage plays one animation step in the stage beside it. The scene menu jumps to any scene, the progress bar to any passage, and every passage has a direct link (`#scene.passage`, for example `#10.2`). "Full text" opens the whole text. `?embed=1` hides the page header and the full text.

Run locally with any static server, for example `python3 -m http.server 8990 --directory public`.

## Files

`public/` is the whole site: the player (`index.html`, `player.js`, `player.css`), the text (`reader.js`), and the stage (`deck/index.html`, a single file with its Geist fonts inlined). It makes no third-party requests.
