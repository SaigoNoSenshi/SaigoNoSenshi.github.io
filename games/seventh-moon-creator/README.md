# Seventh Moon character creator (test page)

Modified fork of [Human Lab](https://github.com/ndr3svt/humanLab) (branch `airy-realism-enhanced`, Apache 2.0). Published from `public/seventh-moon-creator/`.

- `moon/` is our interface and fighting code, `js/` is the modified Human Lab engine.
- `changes-to-humanlab.patch` lists our edits to the original files (new files such as `js/moonface.js` are not in it).
- To rebuild: clone Human Lab, copy this folder over it (also `data/ink.webp`, `data/muscle.*`, `moon/heroes`, `moon/fonts` from the published folder), then run `node pack.mjs <output folder>`.
- `test.mjs` runs the page on an emulated phone.
