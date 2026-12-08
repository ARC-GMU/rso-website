<script lang="ts">
	import Icon from "@iconify/svelte";
	import { optimizedImage } from "$lib/image";

	type Person = { name: string; photoUrl?: string };

	let { people, max = 5 }: { people: Person[]; max?: number } = $props();

	let shown = $derived(people.slice(0, max));
	let extra = $derived(people.length - shown.length);
</script>

{#if people.length > 0}
	<div class="flex items-center">
		{#each shown as person, index (`${person.name}-${index}`)}
			<span
				class="-ml-2 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--arc-surface)] bg-[var(--arc-fill)] first:ml-0"
				title={person.name}
			>
				{#if person.photoUrl}
					<img
						src={optimizedImage(person.photoUrl, 256)}
						alt={person.name}
						class="h-full w-full object-cover"
						loading="lazy"
						decoding="async"
					/>
				{:else}
					<Icon icon="mdi:account" class="text-[13px] text-[var(--arc-faint)]" />
				{/if}
			</span>
		{/each}
		{#if extra > 0}
			<span
				class="-ml-2 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-[var(--arc-surface)] bg-[var(--arc-line)] px-1 text-[10px] font-bold text-[var(--arc-ink-2)]"
			>
				+{extra}
			</span>
		{/if}
	</div>
{/if}
