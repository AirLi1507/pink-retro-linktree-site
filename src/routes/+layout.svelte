<script lang="ts">
	import './layout.css';
	import '@fontsource/coiny';
	import type { LayoutProps } from './$types';
	import { imageUrl, name } from '#lib/data.ts';
	import { resolve } from '$app/paths';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/x-icon" href={imageUrl || resolve('/assets/pfp.png')} />
	<meta name="description" content={`The personal landing page of ${name}.`} />
</svelte:head>

<main>
	{@render children()}
</main>

<style lang="postcss">
	@reference "#layout";

	:global(body) {
		font-family: 'Coiny', system-ui;
		font-weight: 400;
	}

	main {
		@apply flex h-svh w-svw flex-col items-center justify-center bg-pink-50/90 text-rose-950;
	}
</style>
