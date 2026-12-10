<script lang="ts">
	import Icon from "@iconify/svelte";
	import type { InfoItem } from "$lib/onboarding";

	let { items, columns = "sm:grid-cols-2 lg:grid-cols-3" }: { items: InfoItem[]; columns?: string } = $props();
</script>

<div class="grid grid-cols-1 gap-x-8 gap-y-5 {columns}">
	{#each items as item (item.title)}
		<div class="flex gap-3">
			<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
				<Icon icon={item.icon} class="text-xl" />
			</span>
			<div class="min-w-0">
				<div class="text-[15px] font-bold text-[var(--arc-ink)]">{item.title}</div>
				<p class="arc-note m-0 mt-1 text-[14px] leading-[1.6]">{item.text}</p>
			</div>
		</div>
	{/each}
</div>
