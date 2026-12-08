<script lang="ts">
	import type { FilterOption } from "$lib/theme/filters";

	let {
		label,
		options,
		selected = $bindable()
	}: { label: string; options: FilterOption[]; selected: string } = $props();
</script>

<div class="flex w-full min-w-0 flex-col gap-2 sm:w-auto">
	<span class="arc-label text-[11px]">{label}</span>
	<div class="flex max-w-full overflow-x-auto border border-[var(--arc-line)] bg-[var(--arc-fill)]" role="group" aria-label={label}>
		{#each options as option, index (option.value)}
			<button
				type="button"
				aria-pressed={selected === option.value}
				class="flex-1 cursor-pointer px-4 py-2.5 text-[12px] whitespace-nowrap sm:flex-none font-bold tracking-[0.08em] {index > 0
					? 'border-l border-[var(--arc-line)]'
					: ''} {selected === option.value
					? 'bg-[var(--arc-accent)] text-[var(--arc-on-accent)]'
					: 'bg-transparent text-[var(--arc-ink-2)] hover:text-[var(--arc-accent)]'}"
				onclick={() => (selected = option.value)}
			>
				{option.label.toUpperCase()}
			</button>
		{/each}
	</div>
</div>
