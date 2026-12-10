<script lang="ts">
	import Icon from "@iconify/svelte";
	import { learningPath } from "$lib/onboarding";
</script>

<ol class="m-0 flex list-none flex-col divide-y divide-[var(--arc-line-soft)] p-0">
	{#each learningPath as step, index (step.area)}
		<li class="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
			<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[13px] font-bold text-[var(--arc-on-accent)]">
				{index + 1}
			</span>
			<div class="min-w-0 flex-1">
				<div class="text-[15px] font-bold text-[var(--arc-ink)]">{step.area}</div>
				<p class="arc-note m-0 mt-1 text-[14px]">{step.text}</p>
			</div>
			{#if step.link}
				<a
					href={step.link.href}
					target={step.link.external ? "_blank" : undefined}
					rel={step.link.external ? "noopener noreferrer" : undefined}
					class="arc-link inline-flex shrink-0 items-center gap-1 self-start sm:self-center"
				>
					{step.link.label}
					<Icon icon="mdi:open-in-new" class="text-sm" />
				</a>
			{/if}
		</li>
	{/each}
</ol>
