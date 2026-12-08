<script lang="ts">
	import Icon from "@iconify/svelte";

	let {
		query = "",
		autofocus = false,
		compact = false
	}: { query?: string; autofocus?: boolean; compact?: boolean } = $props();

	const fieldId = $props.id();
	let field: HTMLInputElement | undefined = $state();

	$effect(() => {
		if (autofocus) field?.focus();
	});
</script>

<form action="/search" method="GET" role="search" class="flex w-full min-w-0">
	<label for={fieldId} class="sr-only">Search the site</label>
	<input
		id={fieldId}
		type="search"
		name="q"
		value={query}
		placeholder="Search projects, events, posts, members..."
		autocomplete="off"
		bind:this={field}
		class="min-w-0 flex-1 border border-r-0 border-[var(--arc-line)] bg-[var(--arc-surface)] px-4 font-medium text-[var(--arc-ink)] placeholder:text-[var(--arc-muted-2)] focus:border-[var(--arc-accent)] focus:ring-0 focus:outline-none {compact
			? 'py-2.5 text-[14px]'
			: 'py-3 text-[16px]'}"
	/>
	<button
		type="submit"
		aria-label="Search"
		class="flex shrink-0 cursor-pointer items-center justify-center bg-[var(--arc-accent)] px-4 text-[var(--arc-on-accent)] hover:bg-[var(--arc-accent-hover)]"
	>
		<Icon icon="mdi:magnify" class="text-xl" />
	</button>
</form>
