<script lang="ts">
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import JoinSteps from "$lib/components/JoinSteps.svelte";
	import FaqList from "$lib/components/FaqList.svelte";
	import InfoGrid from "$lib/components/InfoGrid.svelte";
	import MeetingTypes from "$lib/components/MeetingTypes.svelte";
	import LearningPath from "$lib/components/LearningPath.svelte";
	import OfficerContacts from "$lib/components/OfficerContacts.svelte";
	import { clubRules, guideFaqs, helpLinks, mergeFaqs, workshopTopics } from "$lib/onboarding";
	import { meetingsFromSchedule } from "$lib/meetings";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	let faqs = $derived(mergeFaqs(guideFaqs, data.faqs));
	let meetings = $derived(meetingsFromSchedule(data.schedule));
</script>

<Page
	title="FAQ"
	heading="New Member Guide"
	description="How to join the Autonomous Robotics Club, when we meet, how to learn the basics, and answers to common questions from new members."
>
	<p class="arc-body m-0 -mt-2 max-w-3xl">
		Whether you have built robots for years or have never touched a circuit board, there is a place for you here. No experience
		required: come to a meeting, pick a project, and start building with the team.
	</p>

	<Panel title="YOUR FIRST WEEK" flush>
		<JoinSteps />
	</Panel>

	<Panel title="MEETINGS" flush>
		<MeetingTypes {meetings} />
	</Panel>

	<Panel title="NO EXPERIENCE? START HERE" flush>
		<p class="arc-note m-0 border-b border-[var(--arc-line-soft)] px-4 py-4 sm:px-6">
			Most of us started from zero. Pick one area that sounds fun, join a team, and learn by doing.
		</p>
		<LearningPath />
	</Panel>

	<Panel title="WORKSHOPS">
		{#snippet action()}
			<a href="/resources" class="arc-link">WORKSHOP INTEREST FORM</a>
		{/snippet}
		<p class="arc-note m-0 mb-5">Beginner friendly workshops run throughout the semester. Vote for the ones you want.</p>
		<InfoGrid items={workshopTopics} columns="sm:grid-cols-2" />
	</Panel>

	<Panel title="DISCORD RULES">
		<InfoGrid items={clubRules} />
	</Panel>

	<Panel title="FREQUENTLY ASKED QUESTIONS" flush>
		<FaqList {faqs} />
	</Panel>

	<Panel title="WHO TO CONTACT" flush>
		<p class="arc-note m-0 border-b border-[var(--arc-line-soft)] px-4 py-4 sm:px-6">
			The easiest way to reach us is to post in Discord or talk to an officer at a General Meeting.
		</p>
		<OfficerContacts />
	</Panel>

	<Panel title="STILL HAVE QUESTIONS?">
		<p class="arc-body m-0">Ask in the Discord and an officer or member will help you out.</p>
		<div class="mt-6 flex flex-wrap gap-3">
			{#each helpLinks as link, index (link.label)}
				<a
					href={link.href}
					target={link.external ? "_blank" : undefined}
					rel={link.external ? "noopener noreferrer" : undefined}
					class={index === 0 ? "arc-btn" : "arc-btn-ghost"}
				>
					{link.label}
				</a>
			{/each}
		</div>
	</Panel>
</Page>
