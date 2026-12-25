<script lang="ts">
	import type { SiteMenu, SiteMenuItem, SiteMetadata } from '@snaga/cms/server';
	import { page } from '$app/state';
	import config from '../../../snaga.config.ts';

	interface Props {
		home: string;
		locale: string;
		menu: SiteMenu | undefined;
	}
	let { home, locale, menu }: Props = $props();

	/** The same page in the other languages, or their home page when it is not translated. */
	const languages = $derived.by(() => {
		const metadata = page.data.metadata as SiteMetadata | undefined;
		return config.sites.map(({ locale, prefix }) => ({
			locale,
			href: metadata?.alternates.find((one) => one.locale === locale)?.href ?? (prefix || '/'),
		}));
	});
</script>

<header>
	<a href={home}>{config.name}</a>
	{#if menu && menu.items.length > 0}
		<nav aria-label="Primary">{@render list(menu.items)}</nav>
	{/if}
	<nav aria-label="Language">
		<ul>
			{#each languages as { locale: language, href } (language)}
				<li>
					<a {href} hreflang={language} aria-current={language === locale ? 'true' : undefined}>
						{language.toUpperCase()}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>

{#snippet list(items: SiteMenuItem[])}
	<ul>
		{#each items as { label, href, items: nested }, index (index)}
			<li>
				{#if href}<a {href}>{label}</a>{:else}{label}{/if}
				{#if nested.length > 0}{@render list(nested)}{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<style>
	header,
	nav > :global(ul) {
		display: flex;
		flex-wrap: wrap;
		gap: var(--snaga-gap) calc(2 * var(--snaga-gap));
	}
	header {
		justify-content: space-between;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	ul ul {
		font-size: 0.875rem;
	}
	a {
		color: inherit;
	}
	[aria-current] {
		font-weight: 600;
		text-decoration: none;
	}
</style>
