<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import CardContent from '#lib/components/CardContent.svelte';
	import CardWindowBar from '#lib/components/CardWindowBar.svelte';
	import LinkButton from '#lib/components/LinkButton.svelte';
	import { links, name, title } from '#lib/data.ts';
	import { browser } from '$app/env';
	import type { Icon } from '@tabler/icons-svelte-runes';

	let socialList: { name: string; icon: Icon; url: string }[] = $state([]);

	function pushItem() {
		setTimeout(
			() => {
				socialList.push(links[socialList.length]);
				if (socialList.length < links.length) pushItem();
			},
			socialList.length == 0 ? 0 : 200
		);
	}

	if (browser) pushItem();
</script>

<svelte:head>
	<title>{name} - {title}</title>
</svelte:head>

<div class="m-auto flex h-svh flex-col justify-center">
	<Card>
		<CardWindowBar />
		<CardContent />
		{#each socialList as link (link)}
			<LinkButton name={link.name} icon={link.icon} url={link.url} />
		{/each}
	</Card>
</div>
