<script lang="ts">
	import Icon from "@iconify/svelte";
	import { projectProposalRequirements, projectProposalUrl } from "$lib/opportunities";
</script>

<section class="arc-panel">
	<div class="flex flex-col gap-6 p-5 sm:p-6 md:flex-row md:items-start md:justify-between">
		<div class="min-w-0">
			<h2 class="arc-h2">PROPOSE A PROJECT</h2>
			<p class="arc-note m-0 mt-2 max-w-xl">Have an idea you want to build? Send a proposal and the club can fund it. Include:</p>
			<ul class="m-0 mt-4 grid list-none grid-cols-1 gap-x-8 gap-y-2 p-0 sm:grid-cols-2">
				{#each projectProposalRequirements as requirement (requirement)}
					<li class="flex items-start gap-2 text-[14px] text-[var(--arc-ink-2)]">
						<Icon icon="mdi:check" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
						{requirement}
					</li>
				{/each}
			</ul>
		</div>
		<a
			href={projectProposalUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="arc-btn inline-flex shrink-0 items-center justify-center gap-2"
		>
			SUBMIT A PROPOSAL
			<Icon icon="mdi:open-in-new" class="text-base" />
		</a>
	</div>
</section>
