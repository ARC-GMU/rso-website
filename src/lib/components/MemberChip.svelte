<script lang="ts">
	import Icon from "@iconify/svelte";
	import { optimizedImage } from "$lib/image";

	let {
		name,
		photoUrl = "",
		role = "",
		detail = "",
		href = ""
	}: { name: string; photoUrl?: string; role?: string; detail?: string; href?: string } = $props();
</script>

<svelte:element
	this={href ? "a" : "div"}
	href={href || undefined}
	class="group flex min-w-0 items-center gap-3 border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-2.5 no-underline {href
		? 'hover:border-[var(--arc-accent)]'
		: ''}"
>
	{#if photoUrl}
		<img
			src={optimizedImage(photoUrl, 256)}
			alt={name}
			class="h-10 w-10 shrink-0 rounded-full border border-[var(--arc-line)] object-cover"
			loading="lazy"
			decoding="async"
		/>
	{:else}
		<span
			class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--arc-line)] bg-[var(--arc-surface)]"
		>
			<Icon icon="mdi:account" class="text-lg text-[var(--arc-faint)]" />
		</span>
	{/if}
	<span class="min-w-0 flex-1">
		<span class="block truncate text-[14px] font-bold text-[var(--arc-ink)] {href ? 'group-hover:text-[var(--arc-accent)]' : ''}">
			{name}
		</span>
		{#if role}
			<span class="block truncate text-[11px] font-bold tracking-[0.08em] text-[var(--arc-accent)]">{role.toUpperCase()}</span>
		{/if}
		{#if detail}
			<span class="block truncate text-[12px] text-[var(--arc-muted)]">{detail}</span>
		{/if}
	</span>
</svelte:element>
