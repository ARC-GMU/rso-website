<script lang="ts">
	import type { FilterOption } from "$lib/theme/filters";

	let {
		label,
		options,
		selected = $bindable()
	}: { label: string; options: FilterOption[]; selected: string } = $props();

	const fieldId = $props.id();
</script>

<div class="flex w-full min-w-0 flex-col gap-2 sm:w-56">
	<label for={fieldId} class="arc-label text-[11px]">{label}</label>
	<select
		id={fieldId}
		bind:value={selected}
		class="w-full min-w-0 cursor-pointer border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-2.5 text-[13px] font-bold text-[var(--arc-ink)] focus:border-[var(--arc-accent)] focus:ring-0 focus:outline-none"
	>
		{#each options as option (option.value)}
			<option value={option.value}>
				{option.label.toUpperCase()}{option.count !== undefined ? ` (${option.count})` : ""}
			</option>
		{/each}
	</select>
</div>
