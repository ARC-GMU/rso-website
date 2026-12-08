<script lang="ts">
	import Icon from "@iconify/svelte";
	import { joinSteps } from "$lib/joinSteps";
</script>

<ol class="m-0 grid list-none grid-cols-1 gap-[2px] border-2 border-[var(--arc-line)] bg-[var(--arc-line)] p-0 sm:grid-cols-2 lg:grid-cols-4">
	{#each joinSteps as step, index (step.title)}
		<li class="flex min-w-0 flex-col gap-3 bg-[var(--arc-surface)] p-5">
			<div class="flex items-center gap-3">
				<span
					class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[14px] font-bold text-[var(--arc-on-accent)]"
				>
					{index + 1}
				</span>
				<Icon icon={step.icon} class="text-2xl text-[var(--arc-accent)]" />
			</div>
			<div class="text-[15px] font-bold text-[var(--arc-ink)]">{step.title}</div>
			<p class="arc-note m-0 flex-1 text-[14px]">{step.text}</p>
			{#if step.action}
				<a
					href={step.action.href}
					target={step.action.external ? "_blank" : undefined}
					rel={step.action.external ? "noopener noreferrer" : undefined}
					class="arc-link self-start"
				>
					{step.action.label}
				</a>
			{/if}
		</li>
	{/each}
</ol>
