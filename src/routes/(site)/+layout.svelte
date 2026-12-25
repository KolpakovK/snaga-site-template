<script lang="ts">
	import { Preview } from '@snaga/cms/preview';
	import { Scripts, Theme } from '@snaga/cms/site';
	import Header from '#lib/components/Header.svelte';

	let { data, children } = $props();
</script>

<!-- Without it the visual editor cannot show the page. -->
<Preview />
<Theme value={data.theme} />
<Scripts value={data.scripts} />
<Header home={data.home} locale={data.locale} menu={data.menu} />
<main>{@render children()}</main>

<style>
	:global(:root) {
		color-scheme: light dark;
	}
	:global(body) {
		max-width: 44rem;
		margin: 0 auto;
		padding: var(--snaga-gap);
		background: var(--snaga-paper);
		color: var(--snaga-ink);
		font-family: system-ui, sans-serif;
		line-height: 1.5;
	}
	main {
		padding-block: 2rem;
	}
</style>
