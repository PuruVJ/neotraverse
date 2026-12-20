<!--
@component
The "used in production" band on the home page: headline, the download counter, a logo marquee
(CSS only) and the list of direct npm dependents. Static HTML; only the counter is an island.
-->
<script lang="ts">
	import usedBy from '../data/used-by.json';
	import npmDependents from '../data/npm-dependents-curated.json';
	import NpmDownloads from './NpmDownloads.svelte' with { wake: 'visible' };

	type Company = (typeof usedBy.companies)[number] & { logoSlug?: string; logoUrl?: string };

	const LOGO_GREY = '6b7280';
	const companies = usedBy.companies as Company[];

	const spotlight = companies
		.filter((c) => c.tier === 'enterprise' || c.tier === 'featured')
		.sort((a, b) => (b.weeklyDownloads ?? 0) - (a.weeklyDownloads ?? 0));

	const withLogo = spotlight.filter((c) => c.logoSlug || c.logoUrl);

	const textOnly = [
		...spotlight.filter((c) => !c.logoSlug && !c.logoUrl),
		...companies.filter((c) => c.tier === 'community'),
	];

	/** Twice over, so the marquee loops without a seam. */
	const marqueeItems = [...withLogo, ...withLogo];

	const enterprise = companies
		.filter((c) => c.tier === 'enterprise')
		.slice(0, 3)
		.map((c) => c.company);
	const headlineNames = enterprise.length ? enterprise.join(', ') : 'open-source teams';

	function logoSrc(c: Company) {
		if (c.logoUrl) return c.logoUrl;
		if (c.logoSlug) return `https://cdn.simpleicons.org/${c.logoSlug}/${LOGO_GREY}`;
		return '';
	}

	function cardLabel(c: Company) {
		const parts: (string | undefined)[] = [c.company, c.product, c.subtitle, c.npm];
		if (c.weeklyDownloads)
			parts.push(`${c.weeklyDownloads.toLocaleString('en-US')} downloads/wk on npm`);
		return parts.filter(Boolean).join(' · ');
	}

	/** Short name under the logo: the brand people know, not the full evidence line. */
	function logoLabel(c: Company) {
		if (c.company === 'SmartBear') return 'Swagger';
		return c.company;
	}
</script>

<section class="used" aria-labelledby="used-by-heading">
	<div class="top">
		<div class="intro">
			<p class="label">used in production</p>
			<h2 id="used-by-heading">Used by {headlineNames}, and more</h2>
			<p>Every name here links to a real <code>neotraverse</code> line in that project's <code>package.json</code>.</p>
		</div>
		<div class="count">
			<NpmDownloads variant="band" />
			<p class="stats">
				<span><b>{usedBy.summary.directNpmDependents}</b> packages on npm use it directly</span>
				<span><b>{usedBy.summary.totalRepos}+</b> repos on GitHub</span>
			</p>
		</div>
	</div>

	{#if withLogo.length}
		<div class="marquee" role="region" aria-label="Projects using neotraverse">
			<div class="track">
				{#each marqueeItems as c, i (`${c.repo}-${i}`)}
					<a
						href={c.evidenceUrl}
						target="_blank"
						rel="noreferrer"
						aria-label={cardLabel(c)}
						aria-hidden={i >= withLogo.length ? 'true' : undefined}
						tabindex={i >= withLogo.length ? -1 : undefined}
					>
						<img src={logoSrc(c)} alt="" width="120" height="32" loading="lazy" decoding="async" />
						<span>{logoLabel(c)}</span>
					</a>
				{/each}
			</div>
		</div>
	{/if}

	<div class="bottom">
		{#if textOnly.length}
			<div>
				<p class="label">also used by</p>
				<p class="also">
					{#each textOnly as c, idx (c.repo)}<a href={c.evidenceUrl} target="_blank" rel="noreferrer" title={cardLabel(c)}
							>{c.company}{#if c.product !== c.company}&nbsp;({c.product}){/if}</a
						>{#if idx < textOnly.length - 1}{' · '}{/if}{/each}
				</p>
			</div>
		{/if}
		<div>
			<p class="label">direct npm dependents · checked {npmDependents.lastReviewed}</p>
			<ul class="deps">
				{#each npmDependents.packages as pkg (pkg.name)}
					<li><a href={pkg.npmUrl} target="_blank" rel="noreferrer">{pkg.name}</a></li>
				{/each}
			</ul>
			<p class="more">
				<a href={usedBy.moreUrl} target="_blank" rel="noreferrer">browse on GitHub ↗</a>
				<a href="https://www.npmjs.com/package/neotraverse?activeTab=dependents" target="_blank" rel="noreferrer"
					>all npm dependents ↗</a
				>
			</p>
		</div>
	</div>
</section>

<style>
	.used {
		border-bottom: 1px solid var(--rule);
	}
	.label {
		margin: 0;
	}
	.top {
		display: grid;
		grid-template-columns: 1.3fr 1fr;
		border-bottom: 1px solid var(--rule);
	}
	.top > div {
		padding: 26px var(--pad, 28px) 30px;
	}
	.count {
		border-left: 1px solid var(--rule);
	}
	h2 {
		font: 700 clamp(28px, 2.6vw, 36px) / 1.02 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.01em;
		margin: 14px 0 10px;
	}
	.intro p:not(.label) {
		color: var(--ink-2);
		margin: 0;
		max-width: 480px;
	}
	code {
		font: 500 0.86em var(--mono);
		background: var(--paper-2);
		padding: 1px 5px;
		border: 1px solid var(--hair);
	}
	.count :global(.nt-downloads--band) {
		margin: 0;
		display: flex;
		flex-direction: column;
	}
	.count :global(.nt-downloads__count) {
		font: 800 clamp(44px, 5vw, 72px) / 0.95 var(--display);
		font-stretch: 70%;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
	}
	.count :global(.nt-downloads__label) {
		font: 12px var(--mono);
		color: var(--ink-3);
		margin-top: 8px;
	}
	.stats {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 22px;
		margin: 18px 0 0;
		color: var(--ink-2);
		font-size: 15px;
	}
	.stats b {
		color: var(--ink);
	}

	.marquee {
		overflow: hidden;
		border-bottom: 1px solid var(--rule);
		mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
	}
	.track {
		display: flex;
		width: max-content;
		animation: slide 60s linear infinite;
	}
	.marquee:hover .track,
	.marquee:focus-within .track {
		animation-play-state: paused;
	}
	.track a {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 20px 30px;
		border-right: 1px solid var(--hair);
		color: var(--ink-3);
		text-decoration: none;
		font: 12px var(--mono);
	}
	.track a:hover {
		color: var(--ink);
		background: var(--paper-2);
	}
	.track img {
		height: 28px;
		width: auto;
		max-width: 120px;
		object-fit: contain;
	}
	:global(:root[data-theme='dark']) .track img {
		filter: brightness(1.6);
	}
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .track img {
			filter: brightness(1.6);
		}
	}
	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.track {
			animation: none;
		}
		.marquee {
			overflow-x: auto;
		}
	}

	.bottom {
		display: grid;
		grid-template-columns: 1fr 1.3fr;
	}
	.bottom > div {
		padding: 26px var(--pad, 28px) 30px;
		min-width: 0;
	}
	.bottom > div + div {
		border-left: 1px solid var(--rule);
	}
	.also {
		margin: 12px 0 0;
		color: var(--ink-3);
		line-height: 1.8;
	}
	.bottom a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--hair);
		text-underline-offset: 4px;
	}
	.bottom a:hover {
		text-decoration-color: var(--gold);
	}
	.deps {
		list-style: none;
		padding: 0;
		margin: 12px 0 0;
		columns: 3 180px;
		column-gap: 20px;
		font: 13px/1.9 var(--mono);
	}
	.more {
		display: flex;
		gap: 20px;
		margin: 16px 0 0;
		font: 13px var(--mono);
	}
	@media (max-width: 900px) {
		.top,
		.bottom {
			grid-template-columns: 1fr;
		}
		.count,
		.bottom > div + div {
			border-left: 0;
			border-top: 1px solid var(--rule);
		}
	}
</style>
