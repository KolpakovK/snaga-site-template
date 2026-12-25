import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit({ adapter: adapter() })],
	// The CMS comes as source: Vite must not bundle it in advance, as it does with other packages.
	optimizeDeps: { exclude: ['@snaga/cms'] },
});
