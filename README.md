# DARPA program proposal: collective evidence assurance

Eric Gladstone · Research presentation · Collective inference & AI reliability · Defense Sciences Office · November 2026.

A presentation of Collective Evidence Assurance, a research program proposed to DARPA's Defense Sciences Office. It follows the program's Heilmeier questions across 18 scenes and 50 passages: why a network of agreeing AI agents can still be wrong, what existing controlled experiments establish, the proposed collective-error envelope, how its predictions would be tested on held-out configurations against simpler baselines, and the program's risks, cost, stages, and examinations. Each scene states whether it shows a reported finding, a schematic, or a proposed test.

- **Live:** https://ceaprogram.eric-c-gladstone.workers.dev
- **Also at:** https://graystoneindustries.co/talks/#cea-program (embedded)

## Use

The presentation runs in the same player as the Sandia talk: ▶ plays it with the text beside the slides, ‹ › step one passage at a time (each passage plays one animation step), and the menu below jumps to any scene. The speed menu sets the pace. `?embed=1` hides the page header and the full text.

Run locally with any static server, for example `python3 -m http.server 8990 --directory public`.

## Files

`public/` is the whole site: the Sandia player (`index.html`, `player.js`, `player.css`), the text and timing (`timeline.js`, built from the project's `reader.js`), `beats.js` (plays each passage's animation step), and the stage (`deck/index.html`, a single file with its Geist fonts inlined). `sync.sh` assembles it from `player-src/` and the project's deck. It makes no third-party requests.
