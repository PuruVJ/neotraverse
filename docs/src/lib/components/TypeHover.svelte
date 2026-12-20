<!--
@component
Type hovers for code blocks marked `twoslash`. Twoslash puts each type popup inside the code, where
the code box's scrolling cuts it off. This island shows a copy of it on top of the page instead,
under the name you point at. The popups inside the code stay hidden (site.css).
-->
<script lang="ts">
	import { on } from 'svelte/events';
	import { onMount } from 'svelte';

	let panel = $state<HTMLDivElement | null>(null);
	let x = $state(0);
	let y = $state(0);
	let open = $state(false);
	let hide_timer: ReturnType<typeof setTimeout> | undefined;

	function show(target: HTMLElement) {
		const popup = target.querySelector(':scope > .twoslash-popup-container');
		if (!popup || !panel) return;
		clearTimeout(hide_timer);
		const copy = popup.cloneNode(true) as HTMLElement;
		// ogygia gives every code block a copy strip, this one too: not wanted in a popup
		copy.querySelectorAll('.og-code-actions').forEach((n) => n.remove());
		panel.replaceChildren(...copy.childNodes);
		const r = target.getBoundingClientRect();
		x = r.left + window.scrollX;
		y = r.bottom + window.scrollY + 6;
		open = true;
	}

	function schedule_hide() {
		clearTimeout(hide_timer);
		hide_timer = setTimeout(() => (open = false), 120);
	}

	onMount(() => {
		const over = on(document, 'mouseover', (e) => {
			const hit = (e.target as Element)?.closest?.('.twoslash-hover') as HTMLElement | null;
			if (hit) show(hit);
		});
		const out = on(document, 'mouseout', (e) => {
			if ((e.target as Element)?.closest?.('.twoslash-hover')) schedule_hide();
		});
		return () => {
			over();
			out();
			clearTimeout(hide_timer);
		};
	});

	// keep it on screen at the right edge
	$effect(() => {
		if (!open || !panel) return;
		const w = panel.offsetWidth;
		const max = window.scrollX + document.documentElement.clientWidth - 16;
		if (x + w > max) x = Math.max(window.scrollX + 8, max - w);
	});
</script>

<div
	bind:this={panel}
	class="type-hover"
	class:open
	style:left="{x}px"
	style:top="{y}px"
	role="tooltip"
	onmouseenter={() => clearTimeout(hide_timer)}
	onmouseleave={schedule_hide}
></div>

<style>
	.type-hover {
		position: absolute;
		z-index: 50;
		display: none;
		max-width: min(40rem, calc(100vw - 2rem));
		max-height: 24rem;
		overflow: auto;
		padding: 10px 14px;
		background: var(--paper);
		color: var(--ink);
		border: 1px solid var(--rule);
		box-shadow: 4px 4px 0 var(--paper-2);
		font: 12.5px/1.55 var(--mono);
		text-align: left;
	}
	.open {
		display: block;
	}
	.type-hover :global(pre),
	.type-hover :global(code) {
		margin: 0;
		padding: 0 !important;
		border: 0;
		box-shadow: none;
		background: none !important;
		font: inherit;
		white-space: pre-wrap;
	}
	.type-hover :global(.twoslash-popup-docs) {
		margin-top: 8px;
		padding-top: 8px;
		border-top: 1px solid var(--hair);
		font: 13.5px/1.5 var(--sans);
		color: var(--ink-2);
		white-space: normal;
	}
</style>
