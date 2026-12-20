// Cuts the display face (Archivo) down to what the site uses, into src/lib/fonts/ (committed: the
// site build never runs this). Latin only, the width axis narrowed to the condensed end and the
// weight axis to the heavy end, so the headline font is a small file. Re-run after bumping
// @fontsource-variable/archivo:
//   node scripts/subset-fonts.mjs
import { readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

// basic latin, latin-1, and the punctuation the site writes (quotes, dashes, arrows, ×)
const TEXT = Array.from({ length: 0xff - 0x20 }, (_, i) => String.fromCharCode(0x20 + i)).join('') + '‘’“”–—…→←↗×·•';

const src = new URL('../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', import.meta.url);
const out = new URL('../src/lib/fonts/archivo-display.woff2', import.meta.url);
const font = await subsetFont(await readFile(src), TEXT, {
	targetFormat: 'woff2',
	variationAxes: { wdth: { min: 62, max: 80, default: 62 }, wght: { min: 600, max: 900, default: 800 } },
});
await writeFile(out, font);
console.log(`archivo-display.woff2 ${font.length} bytes`);
