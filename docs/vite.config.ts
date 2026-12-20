import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sveltekit } from '@sveltejs/kit/vite';
import { content } from '@ogygia/content/vite';
import { ogygia } from 'ogygia/vite';
import { defineConfig, type Plugin } from 'vite';
import { fetchNpmDownloads } from './scripts/fetch-npm-downloads.mjs';
import { pairs } from './pairs.js';
import { transformerTwoslash } from '@shikijs/twoslash';

const DOCS_DIR = dirname(fileURLToPath(import.meta.url));
const NPM_DOWNLOADS_JSON = join(DOCS_DIR, 'src/lib/data/npm-downloads.json');
const LIB = join(DOCS_DIR, '../packages/neotraverse/src');

// Type hovers on code blocks marked `twoslash`. The types come straight from the library's source,
// so they are always the ones in this repo, and the docs need no build of the package first.
const twoslash = transformerTwoslash({
	explicitTrigger: true,
	twoslashOptions: {
		compilerOptions: {
			target: 99,
			module: 99,
			moduleResolution: 100,
			strict: true,
			skipLibCheck: true,
			paths: {
				neotraverse: [join(LIB, 'index.ts')],
				'neotraverse/safe': [join(LIB, 'safe/index.ts')],
				'neotraverse/modern': [join(LIB, 'modern.ts')],
				'neotraverse/legacy': [join(LIB, 'legacy/index.ts')],
			},
		},
	},
});

// Re-fetch the npm download total at build time, so the daily redeploy bakes a fresh number.
// Offline builds fall back to the committed JSON.
function npmDownloads(): Plugin {
	// Kit builds two environments (server, client), and each runs buildStart: fetch once.
	let fetched: Promise<unknown> | undefined;
	return {
		name: 'npm-downloads-fetch',
		apply: 'build',
		async buildStart() {
			await (fetched ??= fetchNpmDownloads({ outFile: NPM_DOWNLOADS_JSON, quiet: true }).catch(
				(err) => {
					if (!existsSync(NPM_DOWNLOADS_JSON)) throw err;
					console.warn(
						'[npm-downloads] fetch failed; using committed data:',
						(err as Error).message,
					);
				},
			));
		},
	};
}

export default defineConfig({
	// the benchmarks page imports bench/*.json and package.json from the library package
	server: { fs: { allow: ['..'] } },
	plugins: [pairs(), npmDownloads(), ogygia(), content({ markdown: { code: { transformers: [twoslash] } } }), sveltekit()],
});
