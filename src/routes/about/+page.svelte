<script lang="ts">
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import FaqList from "$lib/components/FaqList.svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import InfoGrid from "$lib/components/InfoGrid.svelte";
	import MeetingTypes from "$lib/components/MeetingTypes.svelte";
	import WorkspaceList from "$lib/components/WorkspaceList.svelte";
	import { focusAreas, highlight } from "$lib/aboutContent";
	import { clubFacts, clubHistory, communicationChannels, githubUrl, guideFaqs, mergeFaqs } from "$lib/onboarding";
	import { meetingsFromSchedule } from "$lib/meetings";
	import { discordUrl, mason360Url } from "$lib/theme/content";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	let stats = $derived(
		[
			{ value: String(data.stats.projects), label: "PROJECTS", detail: "Current and past builds", icon: "mdi:folder-outline", href: "/projects", external: false },
			{ value: String(data.stats.subTeams), label: "SUB TEAMS", detail: "Groups building together", icon: "mdi:account-multiple-outline", href: "/subteams", external: false },
			{ value: String(data.stats.members), label: "MEMBERS", detail: "Students building together", icon: "mdi:account-group-outline", href: "/team", external: false }
		].filter((stat) => stat.value !== "0")
	);

	const largeColumns: Record<number, string> = {
		1: "lg:grid-cols-1",
		2: "lg:grid-cols-2",
		3: "lg:grid-cols-3",
		4: "lg:grid-cols-4",
		5: "lg:grid-cols-5"
	};

	let faqs = $derived(mergeFaqs(guideFaqs, data.faqs));
	let meetings = $derived(meetingsFromSchedule(data.schedule));

	let tileCount = $derived(stats.length + 1);
	let highlightSpansRow = $derived(tileCount % 2 === 1);

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}

	function formatDate(dateText: string) {
		return new Date(dateText).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
			timeZone: "America/New_York"
		});
	}
</script>

<Page title="About" description="Learn about the Autonomous Robotics Club at George Mason University.">
	<div class="arc-grid md:grid-cols-3">
		<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-2">
			{#if data.whatWeDo}
				<div class="arc-label text-[var(--arc-accent)]">{data.whatWeDo.toUpperCase()}</div>
			{/if}
			{#if data.missionStatement}
				<p class="arc-body m-0 mt-3 text-[17px]">{data.missionStatement}</p>
			{/if}
			<p class="arc-note m-0 mt-4 text-[15px]">{clubHistory}</p>
		</section>

		<section class="flex flex-col gap-3 bg-[var(--arc-surface)] p-5 text-[14px] font-medium text-[var(--arc-ink-2)] sm:p-8">
			{#if data.location}
				<div class="flex items-start gap-2">
					<Icon icon="mdi:map-marker-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
					<LocationLink location={data.location} showIcon={false} />
				</div>
			{/if}
			{#each data.schedule as entry}
				<div class="flex items-start gap-2">
					<Icon icon="mdi:clock-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
					{entry.title ? `${entry.title}: ` : ""}{entry.day}, {entry.time}
				</div>
			{/each}
		</section>
	</div>

	<div class="arc-grid grid-cols-1 sm:grid-cols-2 {largeColumns[tileCount]}">
		<div class="relative flex flex-col bg-[var(--arc-surface)] p-5 sm:p-6 {highlightSpansRow ? 'sm:col-span-2 lg:col-span-1' : ''}">
			<Icon icon={highlight.icon} class="absolute top-5 right-5 text-2xl text-[var(--arc-accent)] sm:top-6 sm:right-6" />
			<div class="text-[34px] leading-none font-bold text-[var(--arc-accent)]">{highlight.value}</div>
			<div class="arc-label mt-3 text-[11px]">{highlight.label}</div>
			<p class="m-0 mt-1 text-[13px] text-[var(--arc-muted)]">{highlight.detail}</p>
			<span class="mt-auto pt-4 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-accent)]">CHAMPIONS</span>
		</div>
		{#each stats as stat (stat.label)}
			<a
				href={stat.href}
				target={stat.external ? "_blank" : undefined}
				rel={stat.external ? "noopener noreferrer" : undefined}
				class="group relative flex flex-col bg-[var(--arc-surface)] p-5 no-underline hover:bg-[var(--arc-fill)] sm:p-6">
				<Icon icon={stat.icon} class="absolute top-5 right-5 text-2xl text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)] sm:top-6 sm:right-6" />
				<div class="text-[34px] leading-none font-bold text-[var(--arc-ink)]">{stat.value}</div>
				<div class="arc-label mt-3 text-[11px]">{stat.label}</div>
				<p class="m-0 mt-1 text-[13px] text-[var(--arc-muted)]">{stat.detail}</p>
				<span class="mt-auto inline-flex items-center gap-1 pt-4 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-accent)]">
					{stat.external ? "JOIN" : "VIEW"}
					<Icon icon="mdi:chevron-right" class="text-base transition-transform group-hover:translate-x-0.5" />
				</span>
			</a>
		{/each}
	</div>

	<Panel>
		<InfoGrid items={clubFacts} columns="sm:grid-cols-2 lg:grid-cols-4" />
	</Panel>

	<Panel title="WHAT WE WORK ON">
		<p class="arc-note m-0">Projects change every year. These are the areas they span.</p>
		<div class="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each focusAreas as area (area.title)}
				<div class="flex gap-3">
					<span
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]"
					>
						<Icon icon={area.icon} class="text-xl" />
					</span>
					<div class="min-w-0">
						<div class="text-[15px] font-bold text-[var(--arc-ink)]">{area.title}</div>
						<p class="arc-note m-0 mt-1 text-[14px] leading-[1.6]">{area.text}</p>
					</div>
				</div>
			{/each}
		</div>
	</Panel>

	<Panel title="MEETINGS" flush>
		{#snippet action()}
			<a href="/events" class="arc-link">ALL EVENTS</a>
		{/snippet}
		<MeetingTypes {meetings} />
	</Panel>

	<Panel title="WHERE WE BUILD" flush>
		<WorkspaceList />
	</Panel>

	<Panel title="STAY CONNECTED">
		{#snippet action()}
			<a href={githubUrl} target="_blank" rel="noopener noreferrer" class="arc-link">GITHUB</a>
		{/snippet}
		<InfoGrid items={communicationChannels} columns="sm:grid-cols-2 lg:grid-cols-4" />
	</Panel>

	<a
		href="/safety"
		class="group flex flex-col gap-4 border border-[var(--arc-accent)] bg-[var(--arc-accent)] p-5 text-[var(--arc-on-accent)] no-underline hover:bg-[var(--arc-accent-hover)] sm:flex-row sm:items-center sm:p-6"
	>
		<Icon icon="mdi:shield-check-outline" class="shrink-0 text-4xl" />
		<div class="min-w-0 flex-1">
			<div class="text-[12px] font-bold tracking-[0.12em] opacity-80">BEFORE YOU BUILD</div>
			<div class="mt-1 text-[20px] font-bold">Lab Safety Rules</div>
			<p class="m-0 mt-1 text-[14px] opacity-90">Batteries, soldering, tools and drones, plus what to do in an emergency.</p>
		</div>
		<span class="inline-flex shrink-0 items-center gap-1 border border-current px-4 py-2 text-[12px] font-bold tracking-[0.1em]">
			READ THE RULES
			<Icon icon="mdi:chevron-right" class="text-base transition-transform group-hover:translate-x-0.5" />
		</span>
	</a>

	<a
		href="/opportunities"
		class="arc-panel group flex items-center gap-4 p-5 no-underline hover:bg-[var(--arc-fill)] sm:px-6"
	>
		<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
			<Icon icon="mdi:star-four-points-outline" class="text-xl" />
		</span>
		<div class="min-w-0 flex-1">
			<div class="text-[15px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">Opportunities</div>
			<p class="arc-note m-0 mt-1 text-[14px]">Open projects, competitions, internships and research.</p>
		</div>
		<Icon icon="mdi:chevron-right" class="shrink-0 text-xl text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
	</a>

	{#if data.pages.length > 0}
		<Panel title="LEARN MORE" flush>
			<ul class="m-0 list-none divide-y divide-[var(--arc-line-soft)] p-0">
				{#each data.pages as aboutPage (aboutPage.slug)}
					<li>
						<a
							href="/about/{aboutPage.slug}"
							class="group flex items-center gap-4 px-4 py-4 no-underline hover:bg-[var(--arc-fill)] sm:px-6"
						>
							<Icon icon="mdi:file-document-outline" class="shrink-0 text-xl text-[var(--arc-accent)]" />
							<div class="min-w-0 flex-1">
								<div class="text-[15px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
									{aboutPage.title}
								</div>
								{#if aboutPage.excerpt}
									<p class="arc-note m-0 mt-1 line-clamp-1 text-[14px]">{stripHtml(aboutPage.excerpt)}</p>
								{/if}
							</div>
							{#if aboutPage.updatedAt || aboutPage.createdAt}
								<span class="hidden shrink-0 text-[12px] text-[var(--arc-muted-2)] sm:block">
									{formatDate(aboutPage.updatedAt || aboutPage.createdAt || "")}
								</span>
							{/if}
							<Icon icon="mdi:chevron-right" class="shrink-0 text-lg text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
						</a>
					</li>
				{/each}
			</ul>
		</Panel>
	{/if}

	<Panel title="FAQ" flush>
		{#snippet action()}
			<a href="/faq" class="arc-link">NEW MEMBER GUIDE</a>
		{/snippet}
		<FaqList {faqs} />
	</Panel>

	<Panel>
		<div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
			<div>
				<h2 class="arc-h2">WANT TO BUILD WITH US?</h2>
				<p class="arc-note m-0 mt-2">Sign up on Mason360, join the Discord, and come to a General Meeting.</p>
			</div>
			<div class="flex flex-wrap gap-3">
				<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn">JOIN THE DISCORD</a>
				<a href={mason360Url} target="_blank" rel="noopener noreferrer" class="arc-btn-ghost">MASON360</a>
			</div>
		</div>
	</Panel>
</Page>
