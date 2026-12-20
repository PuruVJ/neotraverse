// Writes the home page's storm (src/lib/storm/storm.js) to one SVG file per theme, in
// src/lib/storm/. The page shows them as plain pictures: about 8 KB each with brotli, and the
// browser draws one in about 30 ms. Run it after a change to the drawing:
//   node scripts/bake-storm.mjs
import { writeFileSync } from 'node:fs';
import { print } from '../src/lib/storm/storm.js';

// the same inks as the site's --ink in each theme (src/lib/styles/tokens.css)
const INKS = { light: '#151515', dark: '#e7e7e4' };

for (const [name, ink] of Object.entries(INKS)) {
	const file = new URL(`../src/lib/storm/storm-${name}.svg`, import.meta.url);
	writeFileSync(file, print({ ink }));
	console.log(`storm-${name}.svg`);
}
