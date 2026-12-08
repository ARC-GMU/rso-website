<script lang="ts">
	import { optimizedImage } from "$lib/image";
	import type { Sponsor } from "$lib/theme/content";
	import { groupSponsorsByTier } from "$lib/sponsorship";

	let { sponsors, centered = false }: { sponsors: Sponsor[]; centered?: boolean } = $props();

	let groups = $derived(groupSponsorsByTier(sponsors));
</script>

<div class="flex flex-col gap-8">
	{#each groups as group (group.tier?.name ?? "other")}
		<section>
			{#if group.tier}
				<div class="arc-label flex items-center gap-3 {centered ? 'justify-center' : ''}">
					<span class="inline-block h-3 w-3 border border-[var(--arc-line)] {group.tier.swatchClass}"></span>
					{group.tier.name.toUpperCase()}
				</div>
			{/if}

			{#if group.tier?.name === "Supporter"}
				<ul class="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 {centered ? 'justify-center' : ''}">
					{#each group.sponsors as sponsor (sponsor.name)}
						<li class="text-[15px] font-bold">
							{#if sponsor.url}
								<a href={sponsor.url} target="_blank" rel="noopener noreferrer" class="arc-link text-[15px]">
									{sponsor.name}
								</a>
							{:else}
								<span class="text-[var(--arc-ink)]">{sponsor.name}</span>
							{/if}
						</li>
					{/each}
				</ul>
			{:else}
				<div class="flex flex-wrap items-center justify-center gap-6 sm:gap-10 {centered ? '' : 'sm:justify-start'} {group.tier ? 'mt-4' : ''}">
					{#each group.sponsors as sponsor (sponsor.name)}
						<svelte:element
							this={sponsor.url ? "a" : "div"}
							href={sponsor.url || undefined}
							target={sponsor.url ? "_blank" : undefined}
							rel={sponsor.url ? "noopener noreferrer" : undefined}
							class="flex flex-col items-center gap-2 no-underline"
							title={sponsor.name}
						>
							{#if sponsor.imageUrl}
								<img
									src={optimizedImage(sponsor.imageUrl, 640)}
									alt={sponsor.name}
									class="w-auto object-contain {group.tier?.logoClass || 'h-16 max-w-[200px]'}"
									loading="lazy"
									decoding="async"
								/>
							{:else}
								<span class="text-[15px] font-bold text-[var(--arc-ink)]">{sponsor.name}</span>
							{/if}
						</svelte:element>
					{/each}
				</div>
			{/if}
		</section>
	{/each}
</div>
