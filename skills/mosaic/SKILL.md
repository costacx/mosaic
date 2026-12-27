---
name: mosaic
description: >-
  Builds mosaic animations, videos and lettering in code: thousands of small glazed stones laid in rows that follow the
  figures, grout, bevels and reflections, stones that fall into place, and figures with joints, exported as MP4
  (vertical 9:16 or any size). Use when something should look like a mosaic, tesserae, broken tile work or a Roman or
  Mediterranean floor, or when the user asks for mosaico, teselas or trencadís. Not for stained glass, pixel art, photo
  collages made of small photos, or copies of known mosaics.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Mosaic

A mosaic is drawn with **rows**, not with lines. The eye follows the direction of the stones. `assets/tiles.js` lays them, `assets/stage.js` has the clock, and `assets/scene.js` is a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **The row draws the form.** Rows follow the edge of the figures. In skies, water and ground, use `flow` to give them a direction.
2. **Small stones for figures, large for backgrounds:** 7 to 13, and 16 to 20.
3. **No detail is smaller than two stones.** An eye is a disc with a disc inside.
4. **Each colour is a family** of two to four tones. One flat tone looks like plastic.
5. **The figure has more contrast than its ground,** with a dark line of grout round it.
6. **Grout is seen.** Do not fill it: it holds everything together.
7. **The wall is alive** because of the light, even when nothing moves.

## Steps

1. **Choose one figure and one ground.** Mosaics are generous with colour and poor in detail.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the figures, the words and the signature.
3. **Draw shapes as closed SVG paths,** from back to front, in lists. One list is one `piece`.
4. **One piece for the whole ground,** and one for each part that moves, around (0, 0).
5. **Lay them with `k`** from 0 to 1, and choose the `order`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/fresh-fish.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Laying is the great moment.** From below for landscapes, from the middle for medallions.
- **Parts turn as rigid things.** Stones never bend and never change their size.
- **Loose stones** jump where something lands: `spill`.
- **The light turns slowly,** and other stones shine each time.
- **To change the scene,** new stones fall on top of the old ones.

## Before rendering

- [ ] Far away, you see the picture. Near, you see each stone.
- [ ] Rows go round the figures, not through them.
- [ ] Letters are at least 90 tall, with stones of 6 to 9.
- [ ] There are no large black gaps.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy known mosaics, floors or benches, or the style of one living artist.
- Use a photo cut in squares: that is a filter, not a mosaic.
- Change the shapes of a `piece` in each picture. It is laid only once, with the shapes of the first time.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
