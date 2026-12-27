# Mini manual

## 1. Lay your first wall

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/fresh-fish.js`:

```js
import { run, ease, ramp, pop, sway } from './stage.js';
import { piece, at, spill, disc, rect, petal, letters } from './tiles.js';

// 1. the wall: rows that follow waves. The shapes go from back to front
const sea = () => [
  { d: 'M0 0H720V1280H0Z', colors: ['#bfe6ee', '#6cc0dc', '#2f8fc4', '#14508e'], size: 20, long: 1.4, flow: (x, y) => y + 18 * Math.sin(x / 60) + 8 * Math.sin(x / 27 + y / 80), shade: (x, y) => y / 900 },
  { d: rect(60, 960, 600, 210, 40), colors: ['#c8901e', '#f0c040'], size: 13 },                       // the sign: a border…
  { d: rect(82, 982, 556, 166, 26), colors: ['#7a1a2a', '#96243a'], size: 14 },                       // …its ground…
  { d: letters('FRESH FISH', 360, 1104, 120, 490), colors: ['#fff6e0', '#ffe8b0'], size: 8 },          // …and its words
];
// 2. a fish, around (0, 0). It is one piece, so it can swim
const fish = () => [
  { d: 'M150 0L262 -92Q236 0 262 92Z', colors: ['#d8401a', '#ff8a3a', '#ffc050'], size: 11, shade: (x) => (x - 150) / 110 },
  { d: 'M-60 -92Q20 -178 96 -72Z', colors: ['#d8401a', '#ff8a3a'], size: 11 }, { d: petal(-10, 60, 0.9, 110, 40), colors: ['#d8401a', '#ff8a3a'], size: 10 },
  { d: 'M-222 6Q-150 -122 0 -112Q110 -100 172 0Q110 100 0 112Q-150 122 -222 6Z', colors: ['#fff2c0', '#ffc62a', '#f28a1a', '#e05a1a'], size: 13, shade: (x, y) => (1 - (y + 110) / 220) },
  ...[-40, 30, 98].map((x, i) => ({ d: `M${x} ${-104 + i * 14}Q${x + 44} 0 ${x} ${104 - i * 14}Q${x + 14} 0 ${x} ${-104 + i * 14}Z`, colors: ['#1a5a9a', '#3a9ad8'], size: 10 })),
  { d: disc(-138, -28, 26), colors: ['#ffffff', '#e8f0f4'], size: 9 }, { d: disc(-142, -26, 12), colors: ['#14203a', '#22335a'], size: 7 },
];
// 3. the story: the wall is laid, the fish jumps, and stones splash
function draw(t) {
  piece('sea', 0, 0, 720, 1280, sea, { k: ramp(t, 0, 1.8), base: 0 });                                 // k: how much is laid
  const j = ramp(t, 1.6, 1.3), x = 860 - 500 * ease(j), y = 1000 - 480 * Math.sin(Math.PI * 0.62 * ease(j)) + 10 * sway(t, 2);
  if (j > 0) at(x, y, () => piece('fish', -240, -190, 520, 380, fish, { base: 9 }), { r: 0.5 * (1 - ease(ramp(t, 2.3, 0.7))) + 0.05 * sway(t, 1.2), s: 1.15 });
  for (const [i, X] of [[1, 560], [2, 300], [3, 420]]) spill(X, 900, ramp(t, 1.7 + i * 0.22, 0.9), ['#ffffff', '#8ad8f0', '#2f8fc4'], { s: i, n: 34 });
}
run({ draw, dur: 5, sounds: [[0, 'tiles', 0.8, 1.7], [1.7, 'whoosh', 0.6], [2.2, 'tiles', 0.6, 0.6], ...[57, 60, 64, 69, 67, 64, 65, 62, 64, 57].map((n, i) => [1.2 + i * 0.3, 'guitar', 0.7, n]), ...[45, 57, 64, 69].map((n) => [4.2, 'guitar', 0.7, n])] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.8 1.6 2.4 3 4.6`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are closed SVG paths, such as `'M10 10H200V90Z'`. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `piece(name, x, y, w, h, shapes, {k, order, base, shine})` | lays a list of shapes, and keeps it. `x, y, w, h`: the space that it needs. `k`: how much is laid. `order`: `'up'`, `'out'`, or `(x, y) => 0 to 1`. `base`: width of the grout round it. `shine`: reflections |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |
| `spill(x, y, k, colors, {n, r, s, size})` | loose stones that jump. `k`: their life, 0 to 1 |

**A shape** is `{ d, colors, size, long, shade, flow }`

| Part | What it is |
|---|---|
| `d` | the closed path |
| `colors` | two to four tones of a family |
| `size` · `long` | side of the stone · 1.4 makes it longer |
| `shade` | `(x, y) => 0 to 1`: which of the colours goes there. Without it, by chance |
| `flow` | `(x, y) => height`: rows follow the places of equal height, as in a map. `y` gives flat rows, `Math.hypot(x - 360, y - 500)` gives circles. Without it, rows follow the edge |

**Paths ready to use:** `disc(x, y, a, b)` · `rect(x, y, w, h, corner)` · `petal(x, y, angle, long, wide)` · `letters(text, x, y, size, width)` · and `...flower(x, y, r, n, colors, middle)`, which gives several shapes

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. An arm that moves

```js
const arm = () => [{ d: rect(-13, -10, 26, 92, 12), colors: ['#c8401a', '#ee6a24'], size: 11 }, { d: disc(0, 92, 20), colors: ['#eef2f4', '#ffffff'], size: 10 }];
at(300, 500, () => piece('arm', -26, -16, 52, 130, arm, { base: 9 }), { r: 0.8 * sway(t, 1) });
```

(0, 0) is the shoulder. The name is the same in every picture, so the stones are the same too. For two equal arms, use the same name twice.

## 4. Choose the wall

| Wall | Colours | Rows |
|---|---|---|
| Roman floor | cream, black, red earth, a little ochre | small stones, straight ground |
| Mediterranean | blue, white, orange, green | waves and circles |
| Gold | gold in three tones, deep blue | circles round the figure, `shine: 1.5` |
| Pool | turquoise, white | wide waves, `size: 20` |

## 5. The sounds

Each sound is `[second, type, volume, more]`: `tile` one stone, `tiles` many of them with their seconds, `guitar` and `pluck` with their note, `drum`, `whoosh`, `chime`, `thud`. Note 64 is an E. For a Spanish air: 64, 65, 67, 65, 64, 62, 60, 59, 57.

## Prompts to copy

**A fish restaurant**
> Use the mosaic skill. Vertical 5-second video: a sea of blue stones is laid, an orange fish jumps from the right and stones splash. Below, a red sign with a gold border: "FRESH FISH".

**A swimming pool or a hotel**
> Use the mosaic skill. The bottom of a pool in turquoise stones. A big sun in the middle opens its rays, two dolphins turn round it, and light moves over everything. Leave room for our name. 10 seconds, 1080x1920.

**A ceramics shop**
> Use the mosaic skill. Broken plates fall on a table, and their pieces make a large vase with flowers. Title: "NOTHING IS LOST".

**A city guide**
> Use the mosaic skill. Five round floors, one for each district, with one symbol each: a ship, a guitar, an orange, a bull and a lighthouse. Each one becomes the next, stone by stone.

**A still**
> Use the mosaic skill. One vertical poster for a summer festival: a lizard of many colours over a white wall, with the sun at the top.

To correct a result, name the piece and the change: "smaller stones in the face", "the rows of the sky in circles", "more gold", "the stones fall slower".

## If it does not look right

| You see | Do this |
|---|---|
| It looks like pixels|Take `flow` away, so that rows follow the edges |
| The figure is not clear|Larger, fewer colours, and `base: 9` |
| Large black gaps|The shape is thinner than a stone. Make `size` smaller |
| The words cannot be read|Letters of 90 or more, and stones of 6 to 8 |
| A change in a shape is not seen|The piece keeps its first drawing. Give it another name |
| The first picture is slow|It is laying all the stones. The next ones are fast |
