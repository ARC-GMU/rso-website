<script lang="ts">
	import { untrack } from "svelte";
	import Icon from "@iconify/svelte";
	import ResourceFolderNode from "$lib/components/ResourceFolderNode.svelte";
	import { filterTree, type ResourceFolder } from "$lib/resourceTree";

	let { root, initiallyOpen }: { root: ResourceFolder; initiallyOpen: string[] } = $props();

	let expanded = $state(new Set<string>(untrack(() => initiallyOpen)));
	let filter = $state("");

	let query = $derived(filter.trim());
	let visibleRoot = $derived(filterTree(root, query));

	function toggle(slug: string) {
		const next = new Set(expanded);
		if (next.has(slug)) next.delete(slug);
		else next.add(slug);
		expanded = next;
	}
</script>

<div class="border-b border-[var(--arc-line)] p-4">
	<div class="relative">
		<Icon
			icon="mdi:magnify"
			class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-lg text-[var(--arc-muted)]"
		/>
		<input
			type="text"
			bind:value={filter}
			placeholder="Filter resources..."
			aria-label="Filter resources"
			class="arc-input pl-9"
		/>
	</div>
</div>

{#if visibleRoot.total === 0}
	<p class="arc-table-empty">Nothing matches "{query}".</p>
{:else}
	<div class="py-2">
		<ResourceFolderNode folder={visibleRoot} {expanded} forceOpen={Boolean(query)} onToggle={toggle} />
	</div>
{/if}
