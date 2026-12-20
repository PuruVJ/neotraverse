<script lang="ts">
	import { page } from '$app/state';
	import DocsShell from '@ogygia/content/docs-shell';
	// The shell's own islands, imported from our code: ogygia scans src/ before it builds the
	// runtime, so the `keep` marks are seen in time (inside DocsShell they are found too late).
	import { Sidebar } from '@ogygia/content' with { wake: 'load', keep: 'og-sidebar' };
	import { ShellBar } from '@ogygia/content' with { wake: 'load', keep: 'og-shell-bar' };
	import TypeHover from '$lib/components/TypeHover.svelte' with { wake: 'idle' };
	import displayFont from '$lib/fonts/archivo-display.woff2?url';
	import '@ogygia/content/theme.css';
	import '@ogygia/content/shell.css';
	import '$lib/styles/tokens.css';
	import '@shikijs/twoslash/style-rich.css';
	import '$lib/styles/site.css';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import { LINKS } from '$lib/links';
	import { meta } from '$lib/docs.remote';

	let { children } = $props();

	const shellMeta = await meta();
	const home = $derived(page.url.pathname === '/');
	// the phone menu: the same links as the header, the docs one opening the page list
	const menu = LINKS.map((l) => ({ text: l.text, href: l.href, nav: l.text === 'docs' }));
</script>

<svelte:head>
	<link rel="preload" href={displayFont} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{#if home}
	<div class="og-shell nt-home">
		<a class="og-skip" href="#main">Skip to content</a>
		<SiteHeader />
		{@render children()}
		<SiteFooter />
		<ShellBar nav={shellMeta.nav} base="" home="/" brand="neotraverse" links={menu} />
	</div>
{:else}
	<DocsShell meta={shellMeta} base="" home="/" title="neotraverse" links={menu} tools={null}>
		{#snippet header()}
			<SiteHeader />
		{/snippet}
		{#snippet sidebar(tree, base)}
			<Sidebar nav={tree} {base} />
		{/snippet}
		{@render children()}
		<SiteFooter />
		<TypeHover />
	</DocsShell>
{/if}
