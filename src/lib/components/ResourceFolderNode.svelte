<script lang="ts">
	import Icon from "@iconify/svelte";
	import ResourceFolderNode from "$lib/components/ResourceFolderNode.svelte";
	import { itemIcon, type ResourceFolder } from "$lib/resourceTree";

	let {
		folder,
		expanded,
		forceOpen = false,
		onToggle
	}: {
		folder: ResourceFolder;
		expanded: Set<string>;
		forceOpen?: boolean;
		onToggle: (slug: string) => void;
	} = $props();
</script>

<ul class="m-0 list-none p-0">
	{#each folder.folders as child (child.slug)}
		{@const open = forceOpen || expanded.has(child.slug)}
		<li>
			<button
				type="button"
				aria-expanded={open}
				class="flex w-full cursor-pointer items-center gap-3 border-none bg-transparent px-4 py-3 text-left hover:bg-[var(--arc-fill)]"
				onclick={() => onToggle(child.slug)}
			>
				<Icon
					icon="mdi:chevron-right"
					class="shrink-0 text-lg text-[var(--arc-muted)] transition-transform {open ? 'rotate-90' : ''}"
				/>
				<Icon icon={open ? "mdi:folder-open-outline" : "mdi:folder-outline"} class="shrink-0 text-xl text-[var(--arc-accent)]" />
				<span class="min-w-0 flex-1 truncate text-[15px] font-bold text-[var(--arc-ink)]">{child.name}</span>
				<span class="shrink-0 text-[12px] font-bold text-[var(--arc-muted-2)]">{child.total}</span>
			</button>
			{#if open}
				<div class="mb-2 ml-[1.6rem] border-l border-[var(--arc-line)] pl-2">
					<ResourceFolderNode folder={child} {expanded} {forceOpen} {onToggle} />
				</div>
			{/if}
		</li>
	{/each}

	{#each folder.items as item (item.id)}
		<li>
			<a
				href={item.href}
				target="_blank"
				rel="noopener noreferrer"
				download={item.kind === "file" && item.extension !== "PDF" ? "" : undefined}
				class="group flex items-center gap-3 px-4 py-2 no-underline hover:bg-[var(--arc-fill)]"
			>
				<Icon icon={itemIcon(item)} class="shrink-0 text-base text-[var(--arc-muted)] group-hover:text-[var(--arc-accent)]" />
				<span class="min-w-0 flex-1">
					<span class="block truncate text-[14px] font-medium text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
						{item.title}
					</span>
					{#if item.description}
						<span class="block truncate text-[12px] text-[var(--arc-muted-2)]">{item.description}</span>
					{/if}
				</span>
				{#if item.size}
					<span class="hidden shrink-0 text-[12px] text-[var(--arc-muted-2)] sm:block">{item.size}</span>
				{/if}
				<Icon
					icon={item.kind === "file" ? "mdi:download" : "mdi:open-in-new"}
					class="shrink-0 text-base text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]"
				/>
			</a>
		</li>
	{/each}
</ul>
