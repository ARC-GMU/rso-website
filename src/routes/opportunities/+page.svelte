<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import FilterBar from "$lib/theme/FilterBar.svelte";
	import FilterSegment from "$lib/theme/FilterSegment.svelte";
	import OpportunityCard from "$lib/components/OpportunityCard.svelte";
	import ClubBenefits from "$lib/components/ClubBenefits.svelte";
	import ProjectProposalCard from "$lib/components/ProjectProposalCard.svelte";
	import { loadClubContent } from "$lib/theme/content";
	import { sponsorEmail } from "$lib/sponsorship";
	import {
		opportunities,
		opportunityCategories,
		recruitingProjectOpportunities,
		type Opportunity
	} from "$lib/opportunities";

	let projectOpportunities = $state<Opportunity[]>([]);
	let selectedCategory = $state("all");

	let allOpportunities = $derived([...projectOpportunities, ...opportunities]);

	let categoryOptions = $derived([
		{ value: "all", label: "All" },
		...opportunityCategories.map((category) => ({ value: category.id, label: category.title }))
	]);

	let visibleCategories = $derived(
		opportunityCategories
			.filter((category) => selectedCategory === "all" || category.id === selectedCategory)
			.map((category) => ({
				...category,
				items: allOpportunities.filter((opportunity) => opportunity.category === category.id)
			}))
			.filter((category) => category.items.length > 0)
	);

	let visibleCount = $derived(visibleCategories.reduce((total, category) => total + category.items.length, 0));

	onMount(async () => {
		const content = await loadClubContent();
		projectOpportunities = recruitingProjectOpportunities(content.projects);
	});
</script>

<Page
	title="Opportunities"
	description="Ways to build, compete, and grow with the Autonomous Robotics Club: open projects, competitions, internships, research and more."
>
	<p class="arc-body m-0 -mt-2 max-w-2xl">Ways to build, compete, and grow with ARC and at Mason.</p>

	<ClubBenefits />

	<FilterBar resultLabel="{visibleCount} OPPORTUNITIES">
		<FilterSegment label="CATEGORY" options={categoryOptions} bind:selected={selectedCategory} />
	</FilterBar>

	{#each visibleCategories as category (category.id)}
		<section class="arc-panel">
			<div class="flex items-center gap-3 border-b border-[var(--arc-line)] px-4 py-4 sm:px-6">
				<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
					<Icon icon={category.icon} class="text-lg" />
				</span>
				<div class="min-w-0">
					<h2 class="arc-h2">{category.title.toUpperCase()}</h2>
					<p class="arc-note m-0 mt-0.5 text-[13px]">{category.description}</p>
				</div>
			</div>
			<div class="grid grid-cols-1 gap-px bg-[var(--arc-line)] sm:grid-cols-2 lg:grid-cols-3">
				{#each category.items as opportunity (opportunity.title)}
					<OpportunityCard {opportunity} />
				{/each}
			</div>
		</section>
	{/each}

	<ProjectProposalCard />

	<Panel>
		<div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
			<div>
				<h2 class="arc-h2">HAVE AN OPPORTUNITY FOR OUR MEMBERS?</h2>
				<p class="arc-note m-0 mt-2">Internships, research spots, competitions or events. Send it our way.</p>
			</div>
			<a href="mailto:{sponsorEmail}?subject=Opportunity%20for%20ARC%20members" class="arc-btn shrink-0">EMAIL US</a>
		</div>
	</Panel>
</Page>
