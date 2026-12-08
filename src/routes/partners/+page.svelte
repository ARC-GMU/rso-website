<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import SponsorWall from "$lib/components/SponsorWall.svelte";
	import SponsorshipTiers from "$lib/components/SponsorshipTiers.svelte";
	import { optimizedImage } from "$lib/image";
	import { apiRoot, type Partner, type Sponsor } from "$lib/theme/content";

	let partners = $state<Partner[]>([]);
	let sponsors = $state<Sponsor[]>([]);
	let loading = $state(true);

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}

	onMount(async () => {
		try {
			const res = await fetch(`${apiRoot}/public/club/about`, { cache: "no-store" });
			if (res.ok) {
				const data = await res.json();
				partners = data.partners ?? [];
				sponsors = data.sponsors ?? [];
			}
		} catch (e) {
			console.error("Error fetching partners:", e);
		} finally {
			loading = false;
		}
	});
</script>

<Page
	title="Partners"
	heading="Partners and Sponsors"
	description="The partners and sponsors who support the Autonomous Robotics Club, and how to become one."
>
	<div class="-mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<p class="arc-body m-0 max-w-2xl text-[15px]">
			Our sponsors and partners fund the parts, testing and travel behind every robot we build.
		</p>
		<div class="flex shrink-0 flex-wrap gap-2">
			<a href="#sponsor" class="arc-btn inline-flex items-center gap-2 px-5 py-2.5">
				<Icon icon="mdi:handshake-outline" class="text-base" />
				BECOME A SPONSOR
			</a>
			<a href="#donate" class="arc-btn-ghost inline-flex items-center gap-2 px-5 py-2.5">
				<Icon icon="mdi:hand-heart-outline" class="text-base" />
				DONATE
			</a>
		</div>
	</div>

	{#if loading}
		<Panel>
			<Skeleton variant="rows" count={3} />
		</Panel>
	{:else}
		{#if sponsors.length > 0}
			<Panel title="OUR SPONSORS">
				<SponsorWall {sponsors} />
			</Panel>
		{/if}

		{#if partners.length > 0}
			<Panel title="OUR PARTNERS" padding="p-4 sm:p-6">
				<div class="grid grid-cols-1 gap-3 md:grid-cols-2">
					{#each partners as partner (partner.name)}
						<a
							href="/partner/{partner.slug}"
							class="group flex min-w-0 items-center gap-4 border border-[var(--arc-line)] bg-[var(--arc-fill)] p-3 no-underline hover:border-[var(--arc-accent)]"
						>
							<span class="flex h-16 w-24 shrink-0 items-center justify-center border border-[var(--arc-line)] bg-[var(--arc-surface)] p-2">
								{#if partner.imageUrl}
									<img
										src={optimizedImage(partner.imageUrl, 256)}
										alt={partner.name}
										class="max-h-full max-w-full object-contain"
										loading="lazy"
										decoding="async"
									/>
								{:else}
									<Icon icon="mdi:domain" class="text-2xl text-[var(--arc-faint)]" />
								{/if}
							</span>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-[15px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
									{partner.name}
								</span>
								{#if partner.bio}
									<span class="mt-0.5 line-clamp-2 text-[13px] leading-[1.5] text-[var(--arc-muted)]">
										{stripHtml(partner.bio)}
									</span>
								{/if}
							</span>
							<Icon icon="mdi:chevron-right" class="shrink-0 text-xl text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
						</a>
					{/each}
				</div>
			</Panel>
		{/if}
	{/if}

	<SponsorshipTiers />
</Page>
