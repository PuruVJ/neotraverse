// The home page's storm, cut like an old engraved print: clouds made of level lines (a second set
// across them where they are darkest), rain, a sea of wavy lines, and a bolt of lightning that forks
// on its way down. One fork is the path neotraverse walks; the page draws that one in gold on top.
//
// Pure, seeded functions: `print()` is baked to a picture per theme (scripts/bake-storm.mjs), and
// `bolt()` gives the page the same forks to draw the gold path over it.

export const VW = 1600;
export const VH = 640;

/** where the sea starts */
export const SEA = 540;

/** the keys written along the gold path, one per fork */
export const KEYS = ['users', '0', 'profile', 'address', 'city'];

const f1 = (n) => +n.toFixed(1);

/** seeded, so every bake and every render draws the same storm */
export function rng(seed) {
	return () => {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * The bolt, shaped like real lightning: one long main channel that zig-zags hard, with short side
 * streamers that split once or twice and die out. The main channel is the path the walk takes; it
 * is cut into six branches, and the joints between them are the forks where a key is written.
 * Returns every branch with its points, width, depth, and whether it is on the path.
 */
export function bolt() {
	const r = rng(23);
	const out = [];
	/** a run of short straight pieces, each pointing a sharp random way off the heading */
	function zig(x, y, a, len, pieces, jag) {
		const pts = [[x, y]];
		for (let k = 0; k < pieces; k++) {
			const pa = a + (r() - 0.5) * jag;
			x += (Math.cos(pa) * len) / pieces;
			y += (Math.sin(pa) * len) / pieces;
			pts.push([f1(x), f1(y)]);
		}
		return pts;
	}
	/** a side streamer: thin, short, splits at most twice */
	function streamer(x, y, a, len, w, d, left) {
		const pts = zig(x, y, a, len, 4, 1.3);
		out.push({ pts, w, d, onPath: false });
		if (left <= 0) return;
		const [ex, ey] = pts.at(-1);
		streamer(ex, ey, a + (r() - 0.5) * 0.5, len * 0.7, w * 0.7, d + 1, left - 1);
		if (r() < 0.45) streamer(ex, ey, a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.4), len * 0.5, w * 0.6, d + 1, left - 2);
	}
	let x = 1190;
	let y = 30;
	const heading = Math.PI / 2 + 0.42;
	for (let d = 0; d < 6; d++) {
		const pts = zig(x, y, heading + (r() - 0.5) * 0.3, 106, 5, 1.5);
		out.push({ pts, w: 7 - d * 0.5, d, onPath: true });
		[x, y] = pts.at(-1);
		// a streamer leaves the channel at every joint but the last, on alternating sides
		if (d < 5) {
			const side = d % 2 ? -1 : 1;
			streamer(x, y, heading + side * (0.6 + r() * 0.5), 70 + r() * 70, 2.6, d + 1, d < 2 ? 2 : 1);
		}
	}
	return out;
}

export const line = (pts) => 'M' + pts.map(([x, y]) => `${x} ${y}`).join('L');

/** the forks on the path, where a key is written: the start of every path branch after the first */
export function forks() {
	return bolt()
		.filter((b) => b.onPath && b.d > 0 && b.d <= KEYS.length)
		.map((b) => ({ x: b.pts[0][0], y: b.pts[0][1], key: KEYS[b.d - 1] }));
}

/**
 * The print, without the gold path, in `ink` lines. The bolt is cut out of the lines around it
 * and the picture is see-through elsewhere, so the page's own paper shows through.
 */
export function print({ ink }) {
	const r = rng(81);
	let lightClouds = '';
	let darkClouds = '';
	for (let i = 0; i < 115; i++) {
		// clouds across the whole sky, a little thicker on the right where the bolt comes out
		const x = -150 + Math.pow(r(), 0.85) * 1900;
		const y = -30 + r() * 250;
		const rx = 70 + r() * 160;
		const ry = 22 + r() * 48;
		lightClouds += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#fff" opacity="${f1(0.4 + r() * 0.5)}"/>`;
		if (r() < 0.55)
			darkClouds += `<ellipse cx="${f1(x + 20)}" cy="${f1(y + ry * 0.5)}" rx="${f1(rx * 0.7)}" ry="${f1(ry * 0.55)}" fill="#fff" opacity="${f1(0.5 + r() * 0.5)}"/>`;
	}
	let rain = '';
	for (let i = 0; i < 400; i++) {
		const x = -40 + r() * 1700;
		const y = 170 + r() * 360;
		const l = 30 + r() * 60;
		rain += `<path d="M${f1(x)} ${f1(y)}l${f1(-l * 0.2)} ${f1(l)}" stroke-width=".7"/>`;
	}
	let waves = '';
	for (let y = SEA + 6; y < VH; y += 5) {
		let d = `M-10 ${y}`;
		for (let x = -10; x < VW + 20; x += 40) d += `q10 ${f1((r() - 0.5) * 3)} 20 0t20 0`;
		waves += `<path d="${d}" stroke-width="${f1(0.8 + (y - SEA) / 60)}"/>`;
	}
	const b = bolt();
	// the bolt is cut out of the lines around it, then its side forks are drawn in ink
	const casing = b
		.map((s) => `<path d="${line(s.pts)}" stroke-width="${f1(Math.max(4, (s.onPath ? 6 : s.w * 0.7) + 6))}"/>`)
		.join('');
	const forksInk = b
		.filter((s) => !s.onPath)
		.map((s) => `<path d="${line(s.pts)}" stroke-width="${f1(Math.max(1.1, s.w * 0.55))}"/>`)
		.join('');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${VH}" width="${VW}" height="${VH}"><defs>
<pattern id="h1" width="8" height="4.2" patternUnits="userSpaceOnUse"><path d="M0 2h8" stroke="${ink}" stroke-width="1.1"/></pattern>
<pattern id="h2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 2.5h5" stroke="${ink}" stroke-width=".9"/></pattern>
<filter id="wob" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".03 .2" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
<radialGradient id="lit" cx="1120" cy="260" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<mask id="mc1" maskUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><g filter="url(#soft)">${lightClouds}</g><rect width="${VW}" height="${VH}" fill="url(#lit)"/></mask>
<mask id="mc2" maskUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><g filter="url(#soft)">${darkClouds}</g><rect width="${VW}" height="${VH}" fill="url(#lit)"/></mask>
<linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff"/></linearGradient>
<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><rect width="${VW}" height="${VH}" fill="url(#fade)"/></mask>
<mask id="cut" maskUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><rect width="${VW}" height="${VH}" fill="#fff"/><g stroke="#000" fill="none" stroke-linejoin="round" stroke-linecap="round">${casing}</g></mask></defs>
<g mask="url(#cut)"><g mask="url(#m)" filter="url(#wob)">
<rect width="${VW}" height="330" fill="url(#h1)" mask="url(#mc1)"/>
<rect width="${VW}" height="330" fill="url(#h2)" mask="url(#mc2)"/>
<g stroke="${ink}" opacity=".45">${rain}</g>
<g stroke="${ink}" fill="none" opacity=".75">${waves}</g>
</g></g>
<g stroke="${ink}" fill="none" stroke-linejoin="round" stroke-linecap="round">${forksInk}</g>
</svg>`.replace(/\n/g, '');
}
