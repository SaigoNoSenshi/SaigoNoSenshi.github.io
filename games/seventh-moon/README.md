# Seventh Moon

Browser action RPG. Payaw, levels 1 to 20, Bakawan, levels 20 to 30, and Abuhan, levels 30 to 40. Eight jobs, each male and female. Served from `public/seventh-moon`.

- `src/sim.js`, `src/data.js`, `src/terrain.js`: all game rules, no rendering. Commands in, events out, so a co-op server can run the same code.
- `src/main.js`: loop, camera, input, cinematics. `world.js`, `chars.js`, `serpent.js`, `fx.js`, `render.js`: visuals (Three.js WebGPU renderer, falls back to WebGL 2). `ui.js`, `audio.js`: interface and sound. `vfx.js`: textured sparks, flipbook explosions, blade trails. `skillfx.js`: what each skill looks and sounds like, beat by beat. `art/bake_fx.py` bakes the effect plates; `art/sndpack.py` masters and packs the recordings into `assets/snd` and `assets/mus`.
- Build: `npm i && npm run build`, then bump `?v=` in `public/seventh-moon/index.html`.
- `npm run bot` plays the whole zone headless with each job and prints timings and damage taken. Run it after balance changes.
- URL flags: `?gl=1` forces WebGL 2, `?low=1` turns off bloom and antialiasing, `?light=1` / `?light=0` forces the light or full version, `?touch=1` shows touch controls, `?ct=1200` shortens the shader preparation limit in ms.
- Light version (`assets/light`, made by `pack-light.mjs`): default on touch devices only. Computers always get the full version unless the player switches it or startup failed twice.
- Startup must never wait without a limit. `R.compile()` prepares shaders in the background and has to restore the render target straight away, or WebGPU draws black.
- Balance numbers live in `src/data.js`.
- Phones: `gov()` in `main.js` lowers resolution only when a trial shows it helps, with a floor of 1.2 pixels per CSS pixel. A steady 30 fps is accepted because iOS Low Power Mode caps the browser there.
- iPhone sound: needs a click or touchend (pointerdown does not count) and a `playback` audio session, or the silent switch mutes it. See `audio.js`.
- Animation: base clips must restart after an override ends and weights must sum to 1, or the hero shows the bind pose.
- `src/auto.js`: path finding (2 m grid, A*), quest goals, auto path and auto fight. Pure logic, also drives the playtest bot, which plays every main, side and job quest.
- `src/ui2.js`: quests, forge, materials, conversation. `src/data.js` holds items, rarity values (`RK`, `RSOCK`, `RMAX`), sets, stones, recipes and quests.
- Voices: dialogue clips are `assets/voice/<hash of speaker + text>.mp3`. After changing dialogue, run `voice/eleven.mjs <out.json>` to list the lines, put that file on the `voice-lab` branch as `voice/eleven/request.json`, then `voice/master.py` trims, levels and checks the results. A line without a clip stays silent. Hero lines and voices live in `src/heroes.js`.
- Logo, loading picture and interface frames are generated: see `art/` (Python for the shapes, `bake.mjs` for the final images).
- The opening lives in `src/intro.js`, one entry per shot. The sky follows the camera, so moons stay put when a shot moves far from the village.
- ElevenLabs recording runs only on the `voice-lab` branch through GitHub Actions and reads the key from the repository secret. Results land on `voice-out`.
- Mountains, their erosion and their baked light come from `art/erode.mjs`, which writes `assets/land.bin`. Run it again after changing `src/terrain.js`.
- Physics: rules (momentum, launches, collisions, breakables) are in `src/sim.js`; bodies, planted feet, cloth and debris are in `src/physics.js`; jars and crates in `src/wares.js`, placed by `PROPS` in `src/data.js`.
- Zones: one page load holds one zone. `setZone` in `src/terrain.js` and `src/data.js` runs before `TR.build()`. Travel saves, stores the destination in `sm_go` and reloads, so a phone never holds both. `?zone=2` opens Bakawan directly. Bakawan's layout, people, quests and lines are in `src/zone2.data.js`, its scenery in `src/bakawan.js`, its baked light in `assets/land2.bin` (from `art/light2.mjs`; run again after changing its terrain). Chests there are saved as 100 and up.
- `Z=2 M=45 node playtest-bot.mjs .55 marksman 1` plays Bakawan from a level 20 character made by `playtest-save.mjs`. `M` is the limit in minutes.
- Adding a job: `JOBS`, `SKILLS`, `WN`, `ON`, `JOBQ` in `data.js`; `basic`, `alt`, `cast`, `derive` in `sim.js`; ranges in `auto.js`; `LOOKS`, `HER`, `weapon` in `chars.js`; lines in `heroes.js`; performances in `stage.js`; idles (`ACTS`) in `main.js`; `ALT` in `ui.js`.
- Use `fuse()` in `chars.js` on anything made of many small parts, or the draw count climbs fast.
- Abuhan: layout, people, quests and lava paths in `src/zone3.data.js`, scenery in `src/abuhan.js`, the seven-headed boss in `src/dragon.js`, baked light from `art/light3.mjs`. `?zone=3` opens it directly. `lavaDist` in `src/terrain.js` is what burns players and what auto fight steers around.
- Levels: `xpNeed` in `src/data.js`. The curve steepens after level 20. Kills of your own level needed per level: about 56 at 25, 100 at 40, 134 at 50, 200 near 100, before quests and bounties.
- `voice/master.py` trims, levels and checks the recorded lines. The dragon's lines are four copies of one voice at different pitches.
