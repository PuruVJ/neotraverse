<!--
@component
The top of every page: three blocks split by ink rules. The name and version, the search box,
then the links, the theme switch and GitHub. Static HTML; the search box and the theme switch are
ogygia's own islands.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { Search } from '@ogygia/content' with { wake: 'idle' };
	import { ThemeToggle } from '@ogygia/content' with { wake: 'load' };
	import Mark from './Mark.svelte';
	import { LINKS } from '$lib/links';
	import pkg from '../../../../packages/neotraverse/package.json';

</script>

<header class="nt-header">
	<a class="nt-brand fleck" href="/" aria-label="neotraverse home">
		<Mark />
		<span class="nt-wordmark">neotraverse</span>
		<span class="nt-version">v{pkg.version}</span>
	</a>
	<div class="nt-search"><Search base="" /></div>
	<nav class="nt-links" aria-label="Primary">
		{#each LINKS as l (l.href)}
			<a
				href={l.href}
				aria-current={l.match?.test(page.url.pathname) ? 'page' : undefined}
				target={l.href.startsWith('http') ? '_blank' : undefined}
				rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
				>{l.text}{#if l.href.startsWith('http')}<span class="ext" aria-hidden="true">↗</span>{/if}</a
			>
		{/each}
		<span class="nt-tools">
			<ThemeToggle />
			<a
				class="nt-github"
				href="https://github.com/PuruVJ/neotraverse"
				target="_blank"
				rel="noreferrer"
				aria-label="neotraverse on GitHub"
			>
				<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
					<path
						fill="currentColor"
						d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"
					/>
				</svg>
			</a>
		</span>
	</nav>
</header>

<style>
	.nt-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: grid;
		grid-template-columns: var(--side-w) minmax(0, 1fr) auto;
		height: var(--top-h);
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
	}
	.nt-header > * + * {
		border-left: 1px solid var(--rule);
	}
	.nt-brand {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 0 22px 0 24px;
		color: var(--ink);
		text-decoration: none;
		--fleck-at: 100% 100%;
		--fleck-size: 120px 40px;
	}
	.nt-search {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 24px;
		min-width: 0;
	}
	.nt-links {
		display: flex;
		align-items: center;
		gap: 22px;
		padding: 0 14px 0 24px;
	}
	.nt-links > a {
		font: 500 16px/1 var(--sans);
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--hair);
		text-decoration-thickness: 1px;
		text-underline-offset: 6px;
		white-space: nowrap;
	}
	.nt-links > a:hover {
		text-decoration-color: var(--ink);
	}
	.nt-links > a[aria-current='page'] {
		text-decoration-color: var(--gold);
		text-decoration-thickness: 2px;
	}
	.ext {
		font-size: 0.8em;
		margin-left: 2px;
		color: var(--ink-3);
	}
	.nt-tools {
		display: flex;
		align-items: center;
		gap: 2px;
		margin-left: 2px;
	}
	.nt-github {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		color: var(--ink);
		border: 1px solid transparent;
	}
	.nt-github:hover {
		border-color: var(--rule);
	}
	@media (max-width: 1100px) {
		.nt-header {
			grid-template-columns: auto minmax(0, 1fr) auto;
		}
		.nt-links {
			gap: 16px;
		}
	}
	@media (max-width: 900px) {
		.nt-header {
			display: none;
		}
	}
</style>
