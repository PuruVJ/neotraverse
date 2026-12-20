<!--
@component
The foot of every page: a strip of engraved sea, then three blocks. Static HTML.
-->
<script lang="ts">
	import Mark from './Mark.svelte';
	import NpmDownloads from './NpmDownloads.svelte';
</script>

<footer class="nt-foot">
	<div class="sea" aria-hidden="true"></div>
	<div class="row">
		<div class="cell fleck">
			<p class="label">neotraverse</p>
			<p class="name"><Mark /> Walk any object.</p>
			<p class="small">MIT licensed. Made by <a href="https://puruvj.dev">Puru Vijayvargia</a>.</p>
		</div>
		<div class="cell">
			<p class="label">elsewhere</p>
			<ul>
				<li><a href="https://github.com/PuruVJ/neotraverse">GitHub</a></li>
				<li><a href="https://www.npmjs.com/package/neotraverse">npm</a></li>
				<li><a href="https://puruvj.dev/blog/neotraverse-1-0">The 1.0 post</a></li>
				<li><a href="https://github.com/PuruVJ/neotraverse/blob/main/SECURITY.md">Security policy</a></li>
				<li><a href="/llms.txt">llms.txt</a></li>
			</ul>
		</div>
		<div class="cell">
			<p class="label">downloads</p>
			<NpmDownloads variant="footer" />
		</div>
	</div>
</footer>

<style>
	.nt-foot {
		position: relative;
		border-top: 1px solid var(--rule);
	}
	/* the sea at the foot of the print: wavy engraved lines, thicker as they come closer */
	.sea {
		height: 46px;
		border-bottom: 1px solid var(--rule);
		background:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='46'%3E%3Cg fill='none' stroke='%23000'%3E%3Cpath d='M0 4q10 -1.5 20 0t20 0 20 0 20 0' stroke-width='.6'/%3E%3Cpath d='M0 9q10 1.5 20 0t20 0 20 0 20 0' stroke-width='.7'/%3E%3Cpath d='M0 14q10 -1.5 20 0t20 0 20 0 20 0' stroke-width='.8'/%3E%3Cpath d='M0 19q10 1.5 20 0t20 0 20 0 20 0' stroke-width='1'/%3E%3Cpath d='M0 24q10 -1.5 20 0t20 0 20 0 20 0' stroke-width='1.1'/%3E%3Cpath d='M0 29q10 1.5 20 0t20 0 20 0 20 0' stroke-width='1.3'/%3E%3Cpath d='M0 34q10 -1.5 20 0t20 0 20 0 20 0' stroke-width='1.5'/%3E%3Cpath d='M0 39q10 1.5 20 0t20 0 20 0 20 0' stroke-width='1.7'/%3E%3Cpath d='M0 44q10 -1.5 20 0t20 0 20 0 20 0' stroke-width='1.9'/%3E%3C/g%3E%3C/svg%3E")
			0 0 / 80px 46px repeat-x;
		opacity: 0.55;
	}
	:global(:root[data-theme='dark']) .sea {
		filter: invert(1);
	}
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .sea {
			filter: invert(1);
		}
	}
	.row {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
	}
	.cell {
		padding: 24px 28px 30px;
		--fleck-at: 0 100%;
		--fleck-size: 130px 44px;
	}
	.cell + .cell {
		border-left: 1px solid var(--rule);
	}
	.name {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 12px 0 8px;
		font: 800 30px/1 var(--display);
		font-stretch: 68%;
		letter-spacing: -0.015em;
		color: var(--ink);
	}
	.small {
		margin: 0;
		font-size: 14.5px;
		color: var(--ink-2);
	}
	ul {
		list-style: none;
		margin: 12px 0 0;
		padding: 0;
		display: grid;
		gap: 4px;
	}
	a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--hair);
		text-underline-offset: 4px;
	}
	a:hover {
		text-decoration-color: var(--gold);
	}
	.cell :global(.nt-downloads) {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin-top: 12px;
		font: 400 12.5px var(--mono);
		color: var(--ink-3);
	}
	.cell :global(.nt-downloads__count) {
		font: 800 52px/0.9 var(--display);
		font-stretch: 64%;
		letter-spacing: -0.03em;
		color: var(--ink);
	}
	@media (max-width: 900px) {
		.row {
			grid-template-columns: 1fr;
			padding-bottom: 64px;
		}
		.cell + .cell {
			border-left: 0;
			border-top: 1px solid var(--rule);
		}
	}
</style>
