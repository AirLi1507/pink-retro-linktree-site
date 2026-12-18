<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="card">
	{@render children()}
</div>

<style lang="postcss">
	@reference "#layout";

	div.card {
		@apply m-auto flex w-110 max-w-fit flex-col items-center gap-3 rounded-4xl border-2 border-rose-950 bg-pink-300 p-2 shadow-[8px_8px_0] shadow-pink-800 duration-200;

		&:has(:global(a:hover)) {
			@apply w-md px-4;
		}
	}
</style>
