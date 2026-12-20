<script lang="ts">
	import UsedBy from '$lib/components/UsedBy.svelte';
	import { bolt, forks, line, VW, VH } from '$lib/storm/storm.js';
	import stormLight from '$lib/storm/storm-light.svg?url';
	import stormDark from '$lib/storm/storm-dark.svg?url';
	import results from '../../../packages/neotraverse/bench/results.json';
	import bundleSizes from '../../../packages/neotraverse/bench/bundle-sizes.json';

	// the gold path drawn over the baked print, from the same seeded bolt
	const path = bolt().filter((b) => b.onPath);
	const keys = forks();

	const speed = results.summary['neotraverse modern'];
	const memory = results.summary.memory.traversal['neotraverse modern'];
	const brotli = bundleSizes.summary.brotliKb.allFunctionsMax;

	const inside = [
		{ href: '/api/core', label: 'core', title: 'The everyday ones', fns: ['map', 'forEach', 'reduce', 'paths', 'clone', 'get'] },
		{ href: '/api/walk', label: 'walks', title: 'Other ways to walk', fns: ['walk', 'breadthFirst', 'skipWhere', 'groupBy', 'merge', 'dereference'] },
		{ href: '/api/query', label: 'queries', title: 'Ask the whole object', fns: ['find', 'filter', 'some', 'every', 'reduce'] },
		{ href: '/api/paths', label: 'paths', title: 'Find where things are', fns: ['findPaths', 'getPath', 'setPath', 'count', 'select'] },
		{ href: '/api/structural', label: 'structural', title: 'Compare, cut, patch', fns: ['deleteWhere', 'pruneDeep', 'deepEqual', 'freeze', 'diff', 'patch'] },
		{ href: '/api/iteration', label: 'lazy', title: 'One value at a time', fns: ['values', 'entries'] },
		{ href: '/api/async', label: 'async', title: 'Await inside the walk', fns: ['forEachAsync', 'mapAsync'] },
	];

	const imports = [
		{ name: 'neotraverse', what: 'The functions. Fast, small, and safe with input you did not write. Start here.', href: '/guide/introduction' },
		{ name: 'neotraverse/safe', what: 'For huge or very deep objects. It never runs out of stack, and it can stop early.', href: '/safe/why' },
		{ name: 'neotraverse/modern', what: 'The old Traverse class. Only if you already use it. It goes away in v2.', href: '/migrating/migration' },
		{ name: 'neotraverse/legacy', what: 'A drop-in for traverse. Change the import, keep the rest of your code.', href: '/migrating/legacy' },
	];
</script>

<svelte:head>
	<title>neotraverse · Walk any object</title>
	<meta
		name="description"
		content="Go through every value inside an object, and read or change it. About 50 small functions, zero dependencies, about 5 times faster than traverse."
	/>
</svelte:head>

<main id="main" class="home" style:--storm-light="url({stormLight})" style:--storm-dark="url({stormDark})">
	<section class="hero" aria-labelledby="hero-title">
		<div class="art" aria-hidden="true">
			<svg viewBox="0 0 {VW} {VH}" preserveAspectRatio="xMaxYMid slice">
				<defs>
					<filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
						<feGaussianBlur stdDeviation="10" />
					</filter>
				</defs>
				<g class="glow" filter="url(#glow)">
					{#each path as b (b.d)}<path d={line(b.pts)} />{/each}
				</g>
				<g class="gold">
					{#each path as b (b.d)}<path d={line(b.pts)} pathLength="1" style:--d={b.d} />{/each}
				</g>
				<g class="keys">
					{#each keys as k, i (k.key)}
						<g style:--d={i + 1}>
							<circle cx={k.x} cy={k.y} r="5" />
							<text x={k.x + 14} y={k.y + 5}>{k.key}</text>
						</g>
					{/each}
				</g>
			</svg>
		</div>

		<p class="label top-left">the library · zero dependencies</p>
		<p class="label top-right">ctx.path → users.0.profile.address.city</p>

		<div class="copy">
			<h1 id="hero-title">neotraverse</h1>
			<p class="headline">Find your way through any object.</p>
			<p class="sub">
				It goes through every value inside, lets you read or change it, and always tells you the path
				it took to get there.
			</p>
			<div class="btns">
				<a class="go" href="/guide/introduction">get started →</a>
				<span class="npm">npm i neotraverse</span>
				<a href="https://github.com/PuruVJ/neotraverse">github ↗</a>
			</div>
		</div>
	</section>

	<section class="row three">
		<div>
			<p class="label">coming from traverse</p>
			<h2>Change one line</h2>
			<p>Your code keeps working, quirks and all.</p>
			<pre><span class="rm">-import traverse from 'traverse';</span>
<span class="ad">+import traverse from 'neotraverse/legacy';</span></pre>
		</div>
		<div>
			<p class="label">starting fresh</p>
			<h2>Import only what you use</h2>
			<p>About 50 small functions. Use <code>get</code>, and only <code>get</code> ends up in your bundle.</p>
			<pre><span class="k">import</span> {'{'} map, get, clone {'}'} <span class="k">from</span> <span class="s">'neotraverse'</span>;</pre>
		</div>
		<a class="stat" href="/reference/benchmarks">
			<p class="label">against traverse</p>
			<p class="big">{speed}×<small>faster on average</small></p>
			<p>
				And about {memory} times less memory on walks. All the functions together are {brotli} KB with
				brotli.
			</p>
			<span class="more">see the benchmarks →</span>
		</a>
	</section>

	<section class="block" aria-labelledby="inside-title">
		<header class="block-head">
			<p class="label">what's inside</p>
			<h2 id="inside-title">One walk, a lot of jobs</h2>
		</header>
		<div class="grid inside">
			{#each inside as g (g.href)}
				<a href={g.href}>
					<p class="label">{g.label}</p>
					<h3>{g.title}</h3>
					<p class="fns">{#each g.fns as f, i (f)}<code>{f}</code>{i < g.fns.length - 1 ? ' ' : ''}{/each}</p>
				</a>
			{/each}
			<a class="all" href="/api/core">
				<p class="label">all of it</p>
				<h3>Read the API →</h3>
			</a>
		</div>
	</section>

	<section class="block" aria-labelledby="which-title">
		<header class="block-head">
			<p class="label">four doors</p>
			<h2 id="which-title">Which one should I import?</h2>
		</header>
		<div class="grid four">
			{#each imports as m, i (m.name)}
				<a href={m.href} class:first={i === 0}>
					<p class="label">{i === 0 ? 'the default' : 'import from'}</p>
					<h3><code>{m.name}</code></h3>
					<p>{m.what}</p>
				</a>
			{/each}
		</div>
	</section>

	<section class="row two">
		<a href="/concepts/security">
			<p class="label">safe with strangers</p>
			<h2>Hostile JSON can't make you an admin</h2>
			<p>
				A key called <code>__proto__</code> can sneak onto every object you have. neotraverse never
				lets it.
			</p>
			<pre><span class="k">const</span> evil = JSON.parse(<span class="s">'&#123;"__proto__":&#123;"isAdmin":true&#125;&#125;'</span>);
<span class="k">const</span> copy = clone(evil);
copy.isAdmin; <span class="d">// undefined</span></pre>
		</a>
		<a href="/safe/why">
			<p class="label">neotraverse/safe</p>
			<p class="big">200,000<small>levels deep</small></p>
			<p>
				The default walk stops at about 2,000 levels, because JavaScript runs out of stack.
				<code>/safe</code> keeps going, and can stop the moment it has what you need.
			</p>
			<span class="more">why /safe exists →</span>
		</a>
	</section>

	<UsedBy />
</main>

<style>
	.home {
		--pad: 28px;
	}

	/* the storm: a baked print behind, the gold path drawn live on top */
	.hero {
		position: relative;
		min-height: 600px;
		border-bottom: 1px solid var(--rule);
		overflow: hidden;
		isolation: isolate;
	}
	.art {
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--storm-light) right center / cover no-repeat;
	}
	:global(:root[data-theme='dark']) .art {
		background-image: var(--storm-dark);
	}
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .art {
			background-image: var(--storm-dark);
		}
	}
	.art svg {
		width: 100%;
		height: 100%;
		display: block;
		fill: none;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.glow path {
		stroke: var(--gold);
		stroke-width: 14;
		opacity: 0.45;
	}
	.gold path {
		stroke: var(--gold);
		stroke-width: 5;
		stroke-dasharray: 1;
		animation: draw 0.18s cubic-bezier(0.5, 0, 1, 1) calc(0.15s + var(--d) * 0.14s) both;
	}
	.keys g {
		animation: show 0.3s ease calc(0.3s + var(--d) * 0.14s) both;
	}
	.keys circle {
		fill: var(--paper);
		stroke: var(--gold);
		stroke-width: 3;
	}
	.keys text {
		font: 500 15px var(--mono);
		fill: var(--gold-ink);
		paint-order: stroke;
		stroke: var(--paper);
		stroke-width: 5px;
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes show {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.gold path,
		.keys g {
			animation: none;
		}
	}

	.top-left,
	.top-right {
		position: absolute;
		top: 30px;
		margin: 0;
	}
	.top-left {
		left: var(--pad);
	}
	.top-right {
		right: var(--pad);
		background: var(--paper);
		padding: 2px 6px;
		border: 1px solid var(--hair);
	}

	.copy {
		padding: 96px var(--pad) 56px;
		max-width: 640px;
	}
	h1 {
		font: 800 clamp(64px, 11vw, 148px) / 0.86 var(--display);
		font-stretch: 64%;
		letter-spacing: -0.035em;
		margin: 0;
	}
	.headline {
		font: 700 clamp(30px, 3.4vw, 44px) / 1 var(--display);
		font-stretch: 70%;
		color: var(--gold-ink);
		letter-spacing: -0.015em;
		margin: 18px 0 0;
	}
	.sub {
		font-size: 19px;
		line-height: 1.5;
		color: var(--ink-2);
		margin: 16px 0 0;
		max-width: 520px;
	}
	.btns {
		display: flex;
		flex-wrap: wrap;
		margin-top: 26px;
	}
	.btns > * {
		border: 1px solid var(--rule);
		padding: 10px 18px;
		font-weight: 600;
		color: var(--ink);
		text-decoration: none;
		background: var(--paper);
	}
	.btns > * + * {
		border-left: 0;
	}
	.btns .go {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--on-gold);
	}
	.btns .go:hover {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--paper);
	}
	.btns a:not(.go):hover {
		background: var(--paper-2);
	}
	.btns .npm {
		font: 500 14px var(--mono);
		display: flex;
		align-items: center;
		user-select: all;
	}

	/* blocks split by 1px rules */
	.row {
		display: grid;
		border-bottom: 1px solid var(--rule);
	}
	.three {
		grid-template-columns: repeat(3, 1fr);
	}
	.two {
		grid-template-columns: repeat(2, 1fr);
	}
	.row > *,
	.grid > a {
		padding: 26px var(--pad) 30px;
		color: inherit;
		text-decoration: none;
		display: block;
		min-width: 0;
	}
	.row > * + * {
		border-left: 1px solid var(--rule);
	}
	a.stat:hover,
	.two > a:hover,
	.grid > a:hover {
		background: var(--paper-2);
	}
	.row h2,
	.block-head h2 {
		font: 700 clamp(28px, 2.6vw, 36px) / 1.02 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.01em;
		margin: 14px 0 8px;
	}
	.row p:not(.label),
	.grid p:not(.label) {
		color: var(--ink-2);
		margin: 0;
		max-width: 420px;
	}
	.label {
		margin: 0;
	}
	code {
		font: 500 0.86em var(--mono);
		background: var(--paper-2);
		padding: 1px 5px;
		border: 1px solid var(--hair);
	}
	pre {
		font: 13px/1.6 var(--mono);
		margin: 16px 0 0;
		padding: 12px 14px;
		border: 1px solid var(--rule);
		background: var(--paper);
		overflow-x: auto;
	}
	pre .k,
	pre .ad {
		color: var(--gold-ink);
	}
	pre .s {
		color: var(--ink-2);
	}
	pre .d {
		color: var(--ink-3);
	}
	pre .rm {
		color: var(--red-ink);
	}
	.big {
		font: 800 clamp(56px, 6vw, 84px) / 0.9 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.03em;
		margin: 12px 0 14px !important;
		color: var(--ink) !important;
	}
	.big small {
		font: 500 15px var(--sans);
		color: var(--ink-2);
		letter-spacing: 0;
		margin-left: 8px;
	}
	.more {
		display: inline-block;
		margin-top: 14px;
		font: 500 13px var(--mono);
		text-decoration: underline;
		text-decoration-color: var(--gold);
		text-underline-offset: 4px;
	}

	.block {
		border-bottom: 1px solid var(--rule);
	}
	.block-head {
		padding: 26px var(--pad) 24px;
		border-bottom: 1px solid var(--rule);
	}
	.block-head h2 {
		margin-bottom: 0;
	}
	.grid {
		display: grid;
	}
	/* inner rules: each cell draws its own right and bottom line, the grid hides the outer ones */
	.grid {
		overflow: hidden;
	}
	.grid > a {
		box-shadow:
			1px 0 0 var(--rule),
			0 1px 0 var(--rule);
	}
	.inside {
		grid-template-columns: repeat(4, 1fr);
	}
	.four {
		grid-template-columns: repeat(4, 1fr);
	}
	.grid h3 {
		font: 700 24px / 1.05 var(--display);
		font-stretch: 72%;
		margin: 12px 0 10px;
	}
	.grid h3 code {
		font: 600 15px var(--mono);
		background: none;
		border: 0;
		padding: 0;
	}
	.fns {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.fns code {
		font-size: 12.5px;
	}
	.all {
		background: var(--paper-2);
	}
	.all h3 {
		text-decoration: underline;
		text-decoration-color: var(--gold);
		text-underline-offset: 6px;
	}
	.four .first {
		position: relative;
	}
	.four .first::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 5px;
		background: var(--gold);
	}

	@media (max-width: 1100px) {
		.inside,
		.four {
			grid-template-columns: repeat(2, 1fr);
		}
		.three {
			grid-template-columns: 1fr;
		}
		.three > * + * {
			border-left: 0;
			border-top: 1px solid var(--rule);
		}
	}
	@media (max-width: 900px) {
		.hero {
			min-height: 0;
			display: flex;
			flex-direction: column;
		}
		.art {
			position: relative;
			order: 2;
			height: 300px;
			z-index: 0;
			border-top: 1px solid var(--rule);
		}
		.top-right {
			display: none;
		}
		.copy {
			padding: 72px var(--pad) 36px;
		}
	}
	@media (max-width: 700px) {
		.home {
			--pad: 18px;
		}
		.two,
		.inside,
		.four {
			grid-template-columns: 1fr;
		}
		.two > * + * {
			border-left: 0;
			border-top: 1px solid var(--rule);
		}
		.btns .npm {
			display: none;
		}
	}
</style>
