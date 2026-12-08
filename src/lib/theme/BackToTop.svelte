<script lang="ts">
	import Icon from "@iconify/svelte";

	const showAfterPixels = 600;

	let scrollPosition = $state(0);
	let visible = $derived(scrollPosition > showAfterPixels);

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}
</script>

<svelte:window bind:scrollY={scrollPosition} />

{#if visible}
	<button
		class="arc-icon-btn fixed right-4 bottom-4 z-30 h-11 w-11 sm:right-6 sm:bottom-6"
		aria-label="Back to top"
		title="Back to top"
		onclick={scrollToTop}
	>
		<Icon icon="mdi:arrow-up" class="text-xl" />
	</button>
{/if}
