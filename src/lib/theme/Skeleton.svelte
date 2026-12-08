<script lang="ts">
	let {
		variant = "cards",
		count = 3
	}: { variant?: "cards" | "rows" | "tiles"; count?: number } = $props();

	let items = $derived(Array.from({ length: count }, (_, index) => index));
</script>

<div aria-busy="true" aria-label="Loading">
	{#if variant === "cards"}
		<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each items as item (item)}
				<div class="flex flex-col border border-[var(--arc-line)] bg-[var(--arc-fill)]">
					<div class="arc-skeleton h-44 w-full"></div>
					<div class="flex flex-col gap-3 p-5">
						<div class="arc-skeleton h-5 w-2/3"></div>
						<div class="arc-skeleton h-3 w-full"></div>
						<div class="arc-skeleton h-3 w-5/6"></div>
						<div class="arc-skeleton mt-2 h-10 w-full"></div>
					</div>
				</div>
			{/each}
		</div>
	{:else if variant === "tiles"}
		<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
			{#each items as item (item)}
				<div class="arc-skeleton aspect-square w-full"></div>
			{/each}
		</div>
	{:else}
		<div class="flex flex-col divide-y divide-[var(--arc-line-soft)]">
			{#each items as item (item)}
				<div class="flex flex-col gap-2 px-5 py-4">
					<div class="arc-skeleton h-4 w-1/3"></div>
					<div class="arc-skeleton h-3 w-2/3"></div>
				</div>
			{/each}
		</div>
	{/if}
</div>
