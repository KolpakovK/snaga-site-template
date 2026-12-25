import { cms } from '#lib/server/cms.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ url }) => {
	const { locale, home } = cms.findSite(url.pathname);
	return {
		locale,
		home,
		menu: await cms.findMenu('primary', locale),
		theme: await cms.findTheme(),
		scripts: await cms.findScripts(url.pathname),
	};
};
