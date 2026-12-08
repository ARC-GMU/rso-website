<script lang="ts">
	import Icon from "@iconify/svelte";
	import { clubBenefits } from "$lib/opportunities";
</script>

<section class="arc-panel">
	<div class="arc-panel-head">
		<h2 class="arc-h2">CONNECTIONS AND REAL EXPERIENCE</h2>
	</div>
	<div class="grid grid-cols-1 gap-px bg-[var(--arc-line)] sm:grid-cols-2 lg:grid-cols-5">
		{#each clubBenefits as benefit (benefit.title)}
			<div class="flex flex-col items-center gap-2 bg-[var(--arc-surface)] p-5 text-center">
				<span class="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
					<Icon icon={benefit.icon} class="text-xl" />
				</span>
				<div class="mt-1 text-[15px] font-bold text-[var(--arc-ink)]">{benefit.title}</div>
				<p class="arc-note m-0 text-[14px] leading-[1.6]">{benefit.text}</p>
			</div>
		{/each}
	</div>
</section>
