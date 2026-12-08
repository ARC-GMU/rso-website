<script lang="ts">
	import type { FAQ } from "$lib/faq";

	let { faqs }: { faqs: FAQ[] } = $props();
</script>

<div class="flex flex-col divide-y divide-[var(--arc-line-soft)]">
	{#each faqs as faq (faq.question)}
		<details class="group px-4 py-4 sm:px-6">
			<summary
				class="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-[var(--arc-ink)] [&::-webkit-details-marker]:hidden"
			>
				{faq.question}
				<span class="shrink-0 text-[var(--arc-muted)] transition-transform group-open:rotate-45">+</span>
			</summary>
			<p class="arc-body m-0 mt-3 text-[15px] whitespace-pre-line">{faq.answer}</p>
		</details>
	{/each}
</div>
