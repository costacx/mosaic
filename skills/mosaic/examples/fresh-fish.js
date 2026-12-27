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
