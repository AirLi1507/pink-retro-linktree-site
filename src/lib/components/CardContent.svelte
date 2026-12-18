<script lang="ts">
	import { about, imageUrl, name } from '#lib/data.ts';
</script>

<section>
	<img src={imageUrl || '/assets/pfp.png'} alt="Profile Picture" />
	<span>{name}</span>
	<p>{about}</p>
</section>

<style lang="postcss">
	@reference "#layout";

	section {
		@apply flex w-full flex-col items-center gap-4 rounded-3xl border-2 bg-gray-100 p-6 text-center text-xl;
		& > img {
			@apply size-36 rounded-full;
		}
		& > span {
			@apply text-3xl text-pink-600;
		}
		& > p {
			@apply max-w-[90%] leading-4.5;
		}
	}
</style>
