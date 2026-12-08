<script lang="ts">
	import Icon from "@iconify/svelte";
	import SafetyRuleList from "$lib/components/SafetyRuleList.svelte";
	import SafetyLinks from "$lib/components/SafetyLinks.svelte";
	import type { SafetySection } from "$lib/safety";

	let { section }: { section: SafetySection } = $props();
</script>

<section id={section.id} class="arc-panel flex scroll-mt-24 flex-col">
	<div class="flex items-center gap-2.5 border-b border-[var(--arc-line)] px-5 py-3">
		<Icon icon={section.icon} class="text-lg text-[var(--arc-accent)]" />
		<h2 class="arc-label m-0 text-[12px] text-[var(--arc-ink)]">{section.title.toUpperCase()}</h2>
	</div>
	<div class="flex flex-1 flex-col gap-4 px-5 py-4">
		<SafetyRuleList rules={section.rules} />
		{#if section.links}
			<div class="mt-auto">
				<SafetyLinks links={section.links} />
			</div>
		{/if}
	</div>
</section>
