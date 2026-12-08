<script lang="ts">
	let { rules }: { rules: string[] } = $props();
</script>

<ul class="m-0 flex list-none flex-col gap-2.5 p-0">
	{#each rules as rule (rule)}
		<li class="flex items-start gap-2.5 text-[14px] leading-relaxed text-[var(--arc-ink-2)]">
			<span class="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-[var(--arc-accent)]"></span>
			<span>{rule}</span>
		</li>
	{/each}
</ul>
