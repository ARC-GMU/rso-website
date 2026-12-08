<script lang="ts">
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import EmergencyCard from "$lib/components/EmergencyCard.svelte";
	import SafetySectionCard from "$lib/components/SafetySectionCard.svelte";
	import SafetyRuleList from "$lib/components/SafetyRuleList.svelte";
	import SafetyLinks from "$lib/components/SafetyLinks.svelte";
	import MasonContacts from "$lib/components/MasonContacts.svelte";
	import { discordUrl } from "$lib/theme/content";
	import { droneLinks, droneRules, labSections, outdoorDroneRules } from "$lib/safety";

	const jumpLinks = [
		{ id: "emergencies", title: "Emergencies" },
		...labSections.map((section) => ({ id: section.id, title: section.title })),
		{ id: "drones", title: "Drones" },
		{ id: "mason-resources", title: "Mason Resources" }
	];
</script>

<Page
	title="Lab Safety"
	description="Safety rules for the Autonomous Robotics Club lab at MARC: batteries, soldering, tools, drones, emergencies and Mason safety resources."
>
	<EmergencyCard />

	<nav aria-label="Safety sections" class="flex flex-wrap gap-2">
		{#each jumpLinks as link (link.id)}
			<a href="#{link.id}" class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]">
				{link.title.toUpperCase()}
			</a>
		{/each}
	</nav>

	<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
		{#each labSections as section (section.id)}
			<SafetySectionCard {section} />
		{/each}
	</div>

	<section id="drones" class="arc-panel scroll-mt-24">
		<div class="arc-panel-head">
			<h2 class="arc-h2">DRONES</h2>
		</div>
		<div class="flex items-start gap-3 border-b border-[var(--arc-line)] bg-[var(--arc-surface)] px-5 py-4 sm:px-6">
			<Icon icon="mdi:certificate-outline" class="mt-0.5 shrink-0 text-xl text-[var(--arc-accent)]" />
			<p class="m-0 text-[14px] font-bold text-[var(--arc-ink)]">
				Anyone who wants to fly a drone has to complete the FAA TRUST certificate first. It takes 5 to 15 minutes.
			</p>
		</div>
		<div class="grid grid-cols-1 divide-y divide-[var(--arc-line-soft)] md:grid-cols-2 md:divide-x md:divide-y-0">
			<div class="px-5 py-4 sm:px-6">
				<div class="arc-label mb-3 text-[11px]">INDOORS AND IN THE LAB</div>
				<SafetyRuleList rules={droneRules} />
			</div>
			<div class="px-5 py-4 sm:px-6">
				<div class="arc-label mb-3 text-[11px]">OUTDOORS AT MASON</div>
				<SafetyRuleList rules={outdoorDroneRules} />
			</div>
		</div>
		<div class="border-t border-[var(--arc-line)] px-5 py-4 sm:px-6">
			<SafetyLinks links={droneLinks} />
		</div>
	</section>

	<section id="mason-resources" class="scroll-mt-24">
		<Panel title="MASON RESOURCES" flush>
			<MasonContacts />
		</Panel>
	</section>

	<Panel title="QUESTIONS?">
		<p class="arc-body m-0">Not sure about something? Ask an officer before you do it, or reach us on Discord.</p>
		<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn mt-6">ASK IN DISCORD</a>
	</Panel>
</Page>
