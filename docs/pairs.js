/**
 * Lays a docs page out in pairs: each section's words on the left, its code in a darker column on
 * the right. Runs on the page's markdown before ogygia reads it.
 *
 * The page is cut at each `## ` and `### ` heading. Every code fence that starts at column 0 moves to that
 * section's code column. Everything else stays with the words: lists, tables, components, and any
 * `:::` note box (with the code inside it). A page with no such fence is left alone.
 *
 * site.css does the layout, keyed off `.og-pair`.
 */

const PAGE_RE = /[/\\]src[/\\]content[/\\]docs[/\\].*\+doc\.svx$/;
const FENCE_RE = /^(`{3,}|~{3,})/;

/** the end of a block that starts at `i` and closes on a line starting with `mark` */
function close(lines, i, mark) {
	let end = i + 1;
	while (end < lines.length && !lines[end].startsWith(mark)) end++;
	return end;
}

/** The page's markdown with its sections wrapped in pairs, or null to leave it as it is. */
export function pairUp(source) {
	const lines = source.replace(/\r\n/g, '\n').split('\n');
	let i = 0;

	// frontmatter and a top-level <script> stay at the top, outside the pairs
	if (lines[0] === '---') {
		i = lines.indexOf('---', 1) + 1;
		if (i === 0) return null;
	}
	while (i < lines.length) {
		if (lines[i].trim() === '') i++;
		else if (lines[i].startsWith('<script')) {
			while (i < lines.length && !lines[i].includes('</script>')) i++;
			i++;
		} else break;
	}
	const head = lines.slice(0, i).join('\n');

	const sections = [{ words: [], codes: [] }];
	let found = false;
	while (i < lines.length) {
		const line = lines[i];
		const fence = FENCE_RE.exec(line);
		if (fence) {
			const end = close(lines, i, fence[1]);
			sections.at(-1).codes.push(lines.slice(i, end + 1).join('\n'));
			found = true;
			i = end + 1;
			continue;
		}
		if (line.startsWith(':::')) {
			// a note box stays whole, code and all
			const end = close(lines, i, ':::');
			sections.at(-1).words.push(...lines.slice(i, end + 1));
			i = end + 1;
			continue;
		}
		if (/^#{2,3} /.test(line)) sections.push({ words: [], codes: [] });
		sections.at(-1).words.push(line);
		i++;
	}
	if (!found) return null;

	// a small section that is only a heading and code would sit alone with nothing beside its
	// heading, so its heading goes over its code, in the section before it
	const merged = [];
	for (const section of sections) {
		const text = section.words.join('\n').trim();
		const prev = merged.at(-1);
		if (prev && section.codes.length && /^### [^\n]*$/.test(text)) {
			prev.codes.push(text, ...section.codes);
		} else merged.push(section);
	}

	const out = [head];
	for (const { words, codes } of merged) {
		const text = words.join('\n').replace(/\n{3,}/g, '\n\n').trim();
		if (!text && !codes.length) continue;
		const code = codes.length ? `\n\n${codes.join('\n\n')}\n\n` : '';
		out.push(
			`<section class="og-pair">\n<div class="og-words">\n\n${text}\n\n</div>\n<div class="og-codes">${code}</div>\n</section>`,
		);
	}
	return out.join('\n\n') + '\n';
}

/** The Vite plugin. It goes before ogygia's `content()`, so ogygia reads the paired markdown. */
export function pairs() {
	return {
		name: 'neotraverse-docs-pairs',
		enforce: 'pre',
		transform(code, id) {
			if (!PAGE_RE.test(id.split('?')[0])) return null;
			const out = pairUp(code);
			return out === null ? null : { code: out, map: null };
		},
	};
}
