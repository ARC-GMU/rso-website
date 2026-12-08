<script lang="ts">
	import Icon from "@iconify/svelte";
	import SponsorContact from "$lib/components/SponsorContact.svelte";
	import { inKindOptions, sponsorSteps, sponsorTiers, tierBenefits, tierHighlights } from "$lib/sponsorship";
	import { donateUrl } from "$lib/theme/content";

	let showComparison = $state(false);
</script>

<section id="sponsor" class="arc-panel scroll-mt-24">
	<div class="arc-panel-head">
		<h2 class="arc-h2">SPONSORSHIP TIERS</h2>
		<span class="arc-label text-[11px]">2026-27 SEASON</span>
	</div>
	<div class="p-4 sm:p-6">
		<p class="arc-note m-0 text-[14px]">
			About 65% of support goes straight into vehicles and testing, and 10% funds community outreach.
		</p>
		<div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
			{#each sponsorTiers as tier, index (tier.name)}
				<div class="flex flex-col border border-[var(--arc-line)] bg-[var(--arc-fill)]">
					<div class="h-2 border-b border-[var(--arc-line)] {tier.swatchClass}"></div>
					<div class="flex flex-1 flex-col gap-2 p-4">
						<div class="arc-label text-[11px]">{tier.name.toUpperCase()}</div>
						<div class="text-[26px] leading-none font-bold text-[var(--arc-ink)]">{tier.price}</div>
						<p class="m-0 text-[12px] leading-[1.5] text-[var(--arc-muted)]">{tier.bestFor}</p>
						<ul class="m-0 mt-2 flex list-none flex-col gap-1.5 border-t border-[var(--arc-line-soft)] p-0 pt-3">
							{#each tierHighlights(index) as highlight}
								<li class="flex items-start gap-1.5 text-[12px] leading-snug text-[var(--arc-ink-2)]">
									<Icon icon="mdi:check" class="mt-0.5 shrink-0 text-sm text-[var(--arc-accent)]" />
									{highlight}
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>

		<button
			type="button"
			aria-expanded={showComparison}
			class="mt-4 inline-flex cursor-pointer items-center gap-1 border-none bg-transparent p-0 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-accent)] hover:underline"
			onclick={() => (showComparison = !showComparison)}
		>
			{showComparison ? "HIDE" : "COMPARE ALL"} BENEFITS
			<Icon icon="mdi:chevron-down" class="text-base transition-transform {showComparison ? 'rotate-180' : ''}" />
		</button>

		{#if showComparison}
			<div class="mt-3 overflow-x-auto border border-[var(--arc-line)]">
				<table class="arc-table min-w-[680px] text-[13px]">
					<thead>
						<tr>
							<th>BENEFIT</th>
							{#each sponsorTiers as tier (tier.name)}
								<th class="text-center">{tier.name.toUpperCase()}</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each tierBenefits as benefit (benefit.label)}
							<tr>
								<td class="py-2.5 font-bold text-[var(--arc-ink)]">{benefit.label}</td>
								{#each benefit.values as value, index (index)}
									<td class="py-2.5 text-center {value ? 'font-bold text-[var(--arc-accent)]' : 'text-[var(--arc-faint)]'}">
										{value || "-"}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="arc-note m-0 mt-2 text-[12px]">
				Social media credit means we credit you in posts and videos about the projects your contribution funds.
			</p>
		{/if}
	</div>
</section>

<section class="arc-panel">
	<div class="arc-panel-head">
		<h2 class="arc-h2">OTHER WAYS TO PARTNER</h2>
	</div>
	<div class="p-4 sm:p-6">
		<p class="arc-note m-0 text-[14px]">In-kind support is recognized at the tier that matches its value.</p>
		<div class="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each inKindOptions as option (option.title)}
				<div class="flex items-start gap-3">
					<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
						<Icon icon={option.icon} class="text-lg" />
					</span>
					<div class="min-w-0">
						<div class="text-[14px] font-bold text-[var(--arc-ink)]">{option.title}</div>
						<p class="m-0 text-[13px] leading-[1.5] text-[var(--arc-muted)]">{option.text}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
	<section class="arc-panel">
		<div class="arc-panel-head">
			<h2 class="arc-h2">HOW IT WORKS</h2>
		</div>
		<ol class="m-0 flex list-none flex-col gap-4 p-5">
			{#each sponsorSteps as step, index (step)}
				<li class="flex items-center gap-3">
					<span
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[13px] font-bold text-[var(--arc-on-accent)]"
					>
						{index + 1}
					</span>
					<span class="text-[14px] font-bold text-[var(--arc-ink)]">{step}</span>
				</li>
			{/each}
		</ol>
	</section>

	<SponsorContact />

	<section id="donate" class="arc-panel flex scroll-mt-24 flex-col">
		<div class="arc-panel-head">
			<h2 class="arc-h2">JUST DONATE</h2>
		</div>
		<div class="flex flex-1 flex-col gap-4 p-5">
			<Icon icon="mdi:hand-heart-outline" class="text-4xl text-[var(--arc-accent)]" />
			<p class="arc-note m-0 text-[14px]">
				Gifts of any amount help pay for parts, testing and competition travel. No tier or agreement needed.
			</p>
			<a
				href={donateUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="arc-btn mt-auto inline-flex items-center justify-center gap-2"
			>
				<Icon icon="mdi:paypal" class="text-lg" />
				DONATE
			</a>
		</div>
	</section>
</div>
