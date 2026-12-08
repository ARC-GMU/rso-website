<script lang="ts">
	import Icon from "@iconify/svelte";
	import { optimizedImage } from "$lib/image";

	let {
		name,
		href,
		image = "",
		subtitle = "",
		completed = false,
		hidden = false
	}: {
		name: string;
		href?: string;
		image?: string;
		subtitle?: string;
		completed?: boolean;
		hidden?: boolean;
	} = $props();
</script>

<svelte:element
	this={href ? "a" : "div"}
	href={href || undefined}
	class="group flex min-w-0 items-center gap-3 border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-2.5 no-underline {href
		? 'hover:border-[var(--arc-accent)]'
		: ''}"
>
	{#if image}
		<img
			src={optimizedImage(image, 256)}
			alt=""
			class="h-12 w-16 shrink-0 border border-[var(--arc-line)] object-cover"
			loading="lazy"
			decoding="async"
		/>
	{:else}
		<Icon icon="mdi:folder-outline" class="ml-1 shrink-0 text-xl text-[var(--arc-accent)]" />
	{/if}
	<span class="min-w-0 flex-1">
		<span class="flex items-start gap-2">
			<span class="line-clamp-2 text-[14px] leading-snug font-bold text-[var(--arc-ink)] {href ? 'group-hover:text-[var(--arc-accent)]' : ''}">{name}</span>
			{#if hidden}
				<span class="shrink-0 text-[var(--arc-faint)]" title="Not shown publicly">
					<Icon icon="mdi:lock-outline" class="text-sm" />
				</span>
			{/if}
			{#if completed}
				<span class="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[var(--arc-muted-2)]">PAST</span>
			{/if}
		</span>
		{#if subtitle}
			<span class="block truncate text-[12px] text-[var(--arc-muted)]">{subtitle}</span>
		{/if}
	</span>
	{#if href}
		<Icon icon="mdi:chevron-right" class="shrink-0 text-lg text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
	{/if}
</svelte:element>
