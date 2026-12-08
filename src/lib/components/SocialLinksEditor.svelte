<script lang="ts">
	import Icon from "@iconify/svelte";
	import { LINK_TYPES, emptySocialLink, socialLinkIcon, type SocialLink } from "$lib/socialLink";

	let { links = $bindable() }: { links: SocialLink[] } = $props();

	function addLink() {
		links = [...links, emptySocialLink()];
	}

	function removeLink(index: number) {
		links = links.filter((_, position) => position !== index);
	}
</script>

<div class="flex flex-col gap-2">
	{#each links as link, index}
		<div class="flex flex-wrap items-center gap-2 sm:flex-nowrap">
			<span class="flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-[var(--arc-line)] bg-[var(--arc-surface)] text-[var(--arc-accent)]">
				<Icon icon={socialLinkIcon(link)} class="text-lg" />
			</span>
			<select class="arc-input w-auto min-w-[130px] flex-1 sm:flex-none" bind:value={link.type} aria-label="Link type">
				{#each LINK_TYPES as option}
					<option value={option.value}>{option.label}</option>
				{/each}
			</select>
			{#if link.type === "custom"}
				<input class="arc-input w-full sm:w-[140px]" type="text" bind:value={link.label} placeholder="Label" aria-label="Link label" />
			{/if}
			<input
				class="arc-input min-w-0 flex-[2]"
				type="text"
				bind:value={link.url}
				placeholder="https://github.com/you"
				aria-label="Link URL"
			/>
			<button
				type="button"
				class="arc-icon-btn h-[42px] w-[42px]"
				aria-label="Remove link"
				title="Remove"
				onclick={() => removeLink(index)}
			>
				<Icon icon="mdi:close" class="text-base" />
			</button>
		</div>
	{/each}

	<button
		class="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[var(--arc-line)] bg-transparent py-2.5 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-muted)] hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
		type="button"
		onclick={addLink}
	>
		<Icon icon="mdi:plus" class="text-base" />
		ADD LINK
	</button>
</div>
