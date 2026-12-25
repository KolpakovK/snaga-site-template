import { error } from '@sveltejs/kit';
import { cms } from '#lib/server/cms.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const entry = await cms.findLiveEntry(url.pathname);
	if (!entry) error(404, 'Page not found');
	const { title, intro } = entry.data;
	return {
		locale: entry.locale,
		metadata: await cms.findMetadata(entry),
		title,
		intro: typeof intro === 'string' ? intro : undefined,
		body: await cms.findComposition(entry, 'editor'),
		// Undefined without a template: then the page has the markup in +page.svelte.
		layout: await cms.findLayout(entry),
	};
};
