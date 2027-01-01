<script lang="ts">
	import { about, imageUrl, name } from '#lib/data.ts';
	import { resolve } from '$app/paths';
</script>

<section>
	<img src={imageUrl || resolve('/assets/pfp.png')} alt="{name}'s profile" />
	<span>{name}</span>
	<p>{about}</p>
</section>

<style lang="postcss">
	@reference "#layout";

	section {
		@apply flex w-full flex-col items-center gap-4 rounded-3xl border-2 bg-gray-100 p-6 text-center text-xl;
		& > img {
			@apply size-36 rounded-full shadow-[4px_4px] shadow-pink-600;
		}
		& > span {
			@apply text-2xl text-pink-600 md:text-3xl;
		}
		& > p {
			@apply max-w-[90%] text-xl leading-5 md:text-2xl;
		}
	}
</style>
