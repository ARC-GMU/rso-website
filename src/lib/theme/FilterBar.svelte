<script lang="ts">
	import type { Snippet } from "svelte";
	import Icon from "@iconify/svelte";

	let {
		resultLabel = "",
		canClear = false,
		onClear,
		children
	}: { resultLabel?: string; canClear?: boolean; onClear?: () => void; children: Snippet } = $props();
</script>

<section class="arc-panel" aria-label="Filters">
	<div class="flex flex-wrap items-end gap-x-6 gap-y-4 p-4 sm:p-5">
		{@render children()}
	</div>
	{#if resultLabel || (canClear && onClear)}
		<div
			class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--arc-line-soft)] px-4 py-3 sm:px-5"
		>
			<span class="arc-label text-[12px]">{resultLabel}</span>
			{#if canClear && onClear}
				<button
					type="button"
					class="inline-flex cursor-pointer items-center gap-1 border-none bg-transparent p-0 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-accent)] hover:underline"
					onclick={onClear}
				>
					<Icon icon="mdi:close" class="text-sm" />
					CLEAR FILTERS
				</button>
			{/if}
		</div>
	{/if}
</section>
