# Small Hours

A detective game in five scale models. Manila, 1937. Live at https://saigonosenshi.github.io/small-hours/

Three.js (WebGL 2), no framework, no backend. Progress is saved in the browser.

## Build

    npm install
    npm run test     # proves every case has exactly one answer and no dead ends
    npm run build    # writes public/small-hours

The site workflow only publishes `public/`, so run the build and commit its output after any change here.

The baked figures, music, icon and share image live only in `public/small-hours`. To change them, run the scripts in `tools/` into `assets/figs`, `assets/audio` and `assets/img`; the build copies whatever is there.

## Where things are

- `src/cases/cN.js`: a case's script. Statements, findings, contradictions, truth, hints, reveal. No drawing code.
- `src/cases/bN.js`: that case's building, furniture, clues and what changes as time passes.
- `src/logic.js`: the rules. Runs in Node, which is what the solver in `test/` uses.
- `src/stage.js`: camera, lights, figures, the "stand here" view. `src/gfx.js`: the one shared material and the lens. `src/kit.js`, `src/furn.js`: modelling parts.
- `src/main.js`: interface and flow. `src/story.js`: scenes between cases. `src/audio.js`: playback.
- `tools/sculpt.py`: sculpts the figures into `assets/figs` from `tools/cast.json`. `tools/score.py`, `tools/sfx.py`: render the music and effects.

## Adding a case

Write `cN.js` and `bN.js`, list them in `src/cases/index.js`, add the rooms to `test/solve.mjs`, and run the test. It fails on any lie nobody can expose, any statement that can't be reached, and any night with more than one solution.

## Credits

Music is original, rendered from the tonejs-instruments sample library (CC BY 3.0, https://github.com/nbrosowsky/tonejs-instruments). Effects are CC0, from the game-sound-effects and @fastmotion/sfx packages. Fonts: Sorts Mill Goudy and Courier Prime (SIL OFL).

## The workbench

- `src/hud.js` is the 3D plinth: shelf of figures, pocket watch, case file and winding key. The page's buttons are transparent and sit exactly over those objects.
- `src/inspect.js` handles picking things up. A case can export `inspect` from its building file to say how each object is turned, lifted or dusted; anything else is turned over in the hands.
- `src/cloth.js` paints the clothes on the carved bodies, `src/act.js` performs gestures and lips.

## Voices

Lines are recorded with ElevenLabs through a GitHub Action on the `small-hours-voices` branch (key in the repository secret, never in the code). `tools/voice.mjs` lists lines with no clip, `tools/voice-master.py` levels them and writes the lip track. A clip's file name is a hash of speaker and text, so a changed line needs recording again. Lines with no clip fall back to a wooden tick.

## Difficulty and events

Each case sets `rules` (see `RULES` in `src/logic.js`): how many hint steps, whether clues are ringed, whether a statement can be set down for you, how many bad accusations a suspect will take, what running the night tells you, and how many warrants the judge will read. A contradiction can list `pair`s: two proofs that only work together. `events` fire when their `when` is true and can play a scene, hand over evidence or clear the model. `npm test` proves one answer per case, that every event happens, and that no order of play can make a contradiction impossible.
