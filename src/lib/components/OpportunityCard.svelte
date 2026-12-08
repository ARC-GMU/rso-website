<script lang="ts">
	import Icon from "@iconify/svelte";
	import type { Opportunity } from "$lib/opportunities";

	let { opportunity }: { opportunity: Opportunity } = $props();
</script>

<a
	href={opportunity.href}
	target={opportunity.external ? "_blank" : undefined}
	rel={opportunity.external ? "noopener noreferrer" : undefined}
	class="group flex h-full flex-col gap-3 bg-[var(--arc-surface)] p-5 no-underline hover:bg-[var(--arc-fill)]"
>
	<div class="flex items-start justify-between gap-3">
		<div class="arc-label text-[11px] text-[var(--arc-muted)]">{opportunity.organization.toUpperCase()}</div>
		<Icon
			icon={opportunity.external ? "mdi:open-in-new" : "mdi:chevron-right"}
			class="shrink-0 text-base text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]"
		/>
	</div>
	<div class="text-[16px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">{opportunity.title}</div>
	<p class="arc-note m-0 line-clamp-3 text-[14px] leading-[1.6]">{opportunity.summary}</p>
	<div class="mt-auto flex flex-wrap items-center gap-2 pt-1">
		<span class="arc-tag arc-tag-accent">
			<Icon icon="mdi:clock-outline" class="text-[12px]" />
			{opportunity.timing.toUpperCase()}
		</span>
		{#each opportunity.tags ?? [] as tag (tag)}
			<span class="arc-tag">{tag.toUpperCase()}</span>
		{/each}
	</div>
</a>
