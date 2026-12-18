<script lang="ts">
	import type { Icon as IconType } from '@tabler/icons-svelte-runes';

	let { name, icon: Icon, url }: { name: string; icon: IconType; url: string } = $props();
</script>

<a href={url} rel="external" target="_blank">
	<Icon class="size-6 md:size-8" />
	<span>{name}</span>
</a>

<style lang="postcss">
	@reference "#layout";

	@keyframes enter {
		0% {
			scale: 0;
		}
		50% {
			scale: 1.02;
			opacity: 1;
		}
		100% {
			scale: 1;
			opacity: 1;
		}
	}

	a {
		@apply flex w-full scale-0 items-center justify-center gap-2 rounded-3xl border-2 bg-yellow-200 p-2 text-xl duration-200 hover:w-[105%] hover:py-3 md:text-2xl;
		animation: enter 0.25s forwards normal ease-in;
		&:nth-of-type(1) {
			@apply mt-auto;
		}
		& > span {
			@apply text-center leading-none;
			text-box: trim-both cap alphabetic;
		}
	}
</style>
