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

		<p class="path-tag">ctx.path → users.0.profile.address.city</p>

		<div class="copy">
			<h1 id="hero-title">neotraverse</h1>
			<p class="headline">Find your way through any object.</p>
			<p class="sub">
				It goes through every value inside, lets you read or change it, and always tells you the path
				it took to get there. Zero dependencies.
			</p>
			<div class="btns">
				<a class="go" href="/guide/introduction">get started →</a>
				<span class="npm">npm i neotraverse</span>
				<a href="https://github.com/PuruVJ/neotraverse">github ↗</a>
			</div>
		</div>
	</section>

	<div class="sheet">
		<section class="start">
			<div>
				<h2>Coming from traverse? Change one line.</h2>
				<p>Your code keeps working, quirks and all.</p>
				<pre><span class="rm">-import traverse from 'traverse';</span>
<span class="ad">+import traverse from 'neotraverse/legacy';</span></pre>
			</div>
			<div>
				<h2>Starting fresh? Import only what you use.</h2>
				<p>About 50 small functions. Use <code>get</code>, and only <code>get</code> ends up in your bundle.</p>
				<pre><span class="k">import</span> {'{'} map, get, clone {'}'} <span class="k">from</span> <span class="s">'neotraverse'</span>;</pre>
			</div>
		</section>

		<a class="speed" href="/reference/benchmarks">
			<span class="big">{speed}×</span>
			<span class="speed-text">
				faster than traverse on average, with about {memory} times less memory on walks. All the
				functions together are {brotli} KB with brotli.
				<span class="more">see the benchmarks →</span>
			</span>
		</a>
	</div>

	<div class="strip" aria-hidden="true"></div>

	<div class="sheet">
		<section aria-labelledby="inside-title">
			<h2 id="inside-title" class="title">One walk, a lot of jobs.</h2>
			<ul class="list">
				{#each inside as g (g.href)}
					<li>
						<a href={g.href}>
							<span class="name">{g.title} <span class="arrow">→</span></span>
							<span class="fns">{#each g.fns as f (f)}<code>{f}</code>{/each}</span>
						</a>
					</li>
				{/each}
			</ul>
			<a class="cta" href="/api/core">read the whole API →</a>
		</section>

		<section aria-labelledby="which-title">
			<h2 id="which-title" class="title">Which one should I import?</h2>
			<ul class="list">
				{#each imports as m, i (m.name)}
					<li class:first={i === 0}>
						<a href={m.href}>
							<span class="name"><code>{m.name}</code>{#if i === 0}<span class="tag">start here</span>{/if}</span>
							<span class="what">{m.what}</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="pair">
			<a href="/concepts/security">
				<h2>Hostile JSON can't make you an admin.</h2>
				<p>
					A key called <code>__proto__</code> can sneak onto every object you have. neotraverse never
					lets it.
				</p>
				<pre><span class="k">const</span> evil = JSON.parse(<span class="s">'&#123;"__proto__":&#123;"isAdmin":true&#125;&#125;'</span>);
<span class="k">const</span> copy = clone(evil);
copy.isAdmin; <span class="d">// undefined</span></pre>
				<span class="more">how it stays safe →</span>
			</a>
			<a href="/safe/why">
				<h2>Walk 200,000 levels deep.</h2>
				<p>
					The default walk stops at about 2,000 levels, because JavaScript runs out of stack.
					<code>neotraverse/safe</code> keeps going, and can stop the moment it has what you need.
				</p>
				<span class="more">why /safe exists →</span>
			</a>
		</section>
	</div>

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
		overflow: hidden;
		isolation: isolate;
	}
	.art {
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--storm-light) right center / cover no-repeat;
	}
	:global(:root[data-theme='dark']) .art,
	:global(:root[data-theme='dark']) .strip {
		background-image: var(--storm-dark);
	}
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .art,
		:global(:root:not([data-theme='light'])) .strip {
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

	.path-tag {
		position: absolute;
		top: 30px;
		right: var(--pad);
		margin: 0;
		font: 12px var(--mono);
		color: var(--ink-3);
		background: var(--paper);
		padding: 2px 6px;
		border: 1px solid var(--hair);
	}

	.copy {
		padding: 110px var(--pad) 64px max(var(--pad), calc((100% - 76rem) / 2 + var(--pad)));
		max-width: calc(640px + max(0px, (100% - 76rem) / 2));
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

	/* the rest: one centred sheet that flows down, no boxes */
	.sheet {
		max-width: 76rem;
		margin: 0 auto;
		padding: 0 var(--pad);
	}
	.sheet > section,
	.sheet > .speed {
		padding: 88px 0 0;
	}
	.sheet:last-of-type {
		padding-bottom: 96px;
	}
	h2 {
		font: 700 clamp(28px, 2.6vw, 36px) / 1.05 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.01em;
		margin: 0 0 10px;
	}
	.title {
		font-size: clamp(36px, 4vw, 56px);
		margin-bottom: 28px;
	}
	p {
		color: var(--ink-2);
		margin: 0;
		max-width: 34rem;
	}
	code {
		font: 500 0.86em var(--mono);
		background: var(--paper-2);
		padding: 1px 5px;
		border: 1px solid var(--hair);
	}
	pre {
		font: 13px/1.6 var(--mono);
		margin: 20px 0 0;
		padding: 14px 16px;
		border: 1px solid var(--rule);
		background: var(--paper);
		box-shadow: 6px 6px 0 var(--paper-2);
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
	.more {
		display: inline-block;
		margin-top: 16px;
		font: 500 13px var(--mono);
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--gold);
		text-underline-offset: 4px;
	}

	.start {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 64px;
	}
	.start > div {
		min-width: 0;
	}

	.speed {
		display: flex;
		align-items: baseline;
		gap: 28px;
		color: inherit;
		text-decoration: none;
	}
	.big {
		font: 800 clamp(72px, 9vw, 128px) / 0.85 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.03em;
		color: var(--ink);
		flex: none;
	}
	.speed-text {
		font-size: 19px;
		line-height: 1.5;
		color: var(--ink-2);
		max-width: 34rem;
	}
	.speed:hover .more {
		text-decoration-thickness: 2px;
	}

	/* a strip of the sea from the print, between the two halves */
	.strip {
		height: 50px;
		margin-top: 96px;
		background: var(--storm-light) left bottom / 1600px auto repeat-x;
		opacity: 0.7;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--hair);
	}
	.list li {
		border-bottom: 1px solid var(--hair);
	}
	.list a {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
		gap: 24px;
		align-items: baseline;
		padding: 18px 0;
		color: inherit;
		text-decoration: none;
	}
	.list .name {
		font: 700 24px / 1.1 var(--display);
		font-stretch: 72%;
		color: var(--ink);
	}
	.list .name code {
		font: 600 16px var(--mono);
		background: none;
		border: 0;
		padding: 0;
	}
	.arrow {
		display: inline-block;
		color: var(--gold-ink);
		opacity: 0;
		transform: translateX(-6px);
		transition:
			opacity 0.15s,
			transform 0.15s;
	}
	.list a:hover .arrow,
	.list a:focus-visible .arrow {
		opacity: 1;
		transform: none;
	}
	.list a:hover .name {
		text-decoration: underline;
		text-decoration-color: var(--gold);
		text-underline-offset: 5px;
	}
	.fns {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.fns code {
		font-size: 12.5px;
	}
	.what {
		color: var(--ink-2);
	}
	.tag {
		margin-left: 10px;
		font: 500 11px var(--mono);
		background: var(--gold);
		color: var(--on-gold);
		padding: 2px 6px;
		vertical-align: 2px;
	}
	.cta {
		display: inline-block;
		margin-top: 28px;
		border: 1px solid var(--rule);
		padding: 10px 18px;
		font: 500 14px var(--mono);
		color: var(--ink);
		text-decoration: none;
	}
	.cta:hover {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--on-gold);
	}

	.pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 64px;
	}
	.pair > a {
		color: inherit;
		text-decoration: none;
		min-width: 0;
	}
	.pair > a:hover h2 {
		text-decoration: underline;
		text-decoration-color: var(--gold);
		text-underline-offset: 6px;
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
		}
		.path-tag {
			display: none;
		}
		.copy {
			padding: 72px var(--pad) 36px;
		}
		.start,
		.pair {
			grid-template-columns: 1fr;
			gap: 56px;
		}
		.speed {
			flex-direction: column;
			gap: 12px;
		}
		.list a {
			grid-template-columns: 1fr;
			gap: 10px;
		}
	}
	@media (max-width: 700px) {
		.home {
			--pad: 18px;
		}
		.btns .npm {
			display: none;
		}
	}
</style>
