<script lang="ts">
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import JoinSteps from "$lib/components/JoinSteps.svelte";
	import FaqList from "$lib/components/FaqList.svelte";
	import { discordUrl } from "$lib/theme/content";
	import type { FAQ } from "$lib/faq";

	let { data }: { data: { faqs: FAQ[] } } = $props();
</script>

<Page
	title="FAQ"
	heading="New Member FAQ"
	description="How to join the Autonomous Robotics Club and answers to common questions from new members."
>
	<Panel title="HOW TO JOIN" flush>
		<JoinSteps />
	</Panel>

	<Panel title="FREQUENTLY ASKED QUESTIONS" flush>
		{#if data.faqs.length === 0}
			<p class="arc-table-empty">Questions are coming soon.</p>
		{:else}
			<FaqList faqs={data.faqs} />
		{/if}
	</Panel>

	<Panel title="STILL HAVE QUESTIONS?">
		<p class="arc-body m-0">Ask in the Discord and an officer or member will help you out.</p>
		<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn mt-6">ASK IN DISCORD</a>
	</Panel>
</Page>
