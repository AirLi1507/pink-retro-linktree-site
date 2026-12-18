<script>
	import { title } from '#lib/data.ts';
</script>

<div class="windowBar">
	<span id="windowTitle">{title}</span>
	<span class="deco ml-auto">_</span>
	<span class="deco">
		<span class="block translate-y-0.5">■</span>
	</span>
	<span class="deco">
		<span class="block translate-y-0.5">⨯</span>
	</span>
</div>

<style lang="postcss">
	@reference "#layout";

	div.windowBar {
		@apply flex h-fit w-full items-center gap-1 rounded-3xl border-2 bg-violet-400 p-2 pl-4;
		& > span#windowTitle {
			@apply cursor-pointer text-lg duration-50 select-none active:scale-105 active:text-pink-500 active:text-shadow-black/10 active:text-shadow-md;
		}
		& > span.deco {
			@apply inline w-11 overflow-hidden rounded-xl border-2 bg-pink-200 p-0.5 px-3 text-center leading-tight font-extrabold duration-75 select-none hover:scale-110 hover:rotate-2 hover:cursor-pointer;
		}
	}
</style>
